import { contactReasons, validateContact, type ContactPayload } from "@/lib/contact";

/**
 * Contact form endpoint.
 *
 * Delivery is configured with environment variables (see .env.example):
 *  - CONTACT_WEBHOOK_URL: any HTTPS endpoint that accepts a JSON POST, or
 *  - RESEND_API_KEY + CONTACT_TO_EMAIL + CONTACT_FROM_EMAIL: email via Resend.
 *
 * When neither is configured the endpoint answers 503 {error:"not_configured"}
 * so the form can tell the visitor honestly that nothing was sent.
 *
 * Robustness: JSON only, bodies over 20 KB are rejected, upstream calls time
 * out after 10 s, and a light per-client limit slows down repeated posting.
 *
 * Privacy: message bodies, names, email addresses and IP addresses are never
 * written to logs. Only upstream status codes and error class names are.
 */

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const TIMEOUT_MS = 10_000;
const MAX_BODY_BYTES = 20 * 1024;

/* ---------- Light in-memory rate limit (best effort, per server instance) ---------- */

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;
const RATE_TRACKED_MAX = 5_000;
const hits = new Map<string, number[]>();

/**
 * Best-effort client key for rate limiting. Only used as an in-memory map
 * key; never logged or forwarded.
 *
 * Prefers `x-real-ip` (set by Vercel and most reverse proxies), then the LAST
 * `x-forwarded-for` hop (the one appended by the trusted proxy — the first
 * entry is client-controlled and trivially spoofed). Returns null when no
 * proxy information exists (e.g. plain `next start`), in which case we skip
 * rate limiting rather than lock the form for every visitor at once.
 */
function clientKey(request: Request): string | null {
  const real = request.headers.get("x-real-ip")?.trim();
  const lastHop = request.headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const key = real || lastHop;
  return key ? key.slice(0, 64) : null;
}

function rateLimited(key: string, now: number) {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > RATE_TRACKED_MAX) {
    // Drop the oldest entries so the map cannot grow without bound.
    const excess = hits.size - RATE_TRACKED_MAX;
    let i = 0;
    for (const k of hits.keys()) {
      if (i++ >= excess) break;
      hits.delete(k);
    }
  }
  return false;
}

/* ---------- Sanitising ---------- */

/** Single-line values: no CR/LF or other control characters (header-injection safe). */
const oneLine = (v: string) =>
  v
    .replace(/[\u0000-\u001F\u007F\u2028\u2029]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();

/** Multi-line values: keep newlines and tabs, drop other control characters. */
const multiLine = (v: string) =>
  v
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();

function sanitise(data: ContactPayload): ContactPayload {
  return {
    name: oneLine(data.name),
    email: oneLine(data.email),
    organisation: data.organisation ? oneLine(data.organisation) : undefined,
    reason: data.reason,
    message: multiLine(data.message),
  };
}

function reasonLabel(reason: ContactPayload["reason"]) {
  return contactReasons.find((r) => r.value === reason)?.label ?? "Something else";
}

/* ---------- Delivery ---------- */

async function deliverToWebhook(url: string, data: ContactPayload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      organisation: data.organisation ?? "",
      reason: data.reason,
      reasonLabel: reasonLabel(data.reason),
      message: data.message,
      submittedAt: new Date().toISOString(),
      source: "sahaj-kit-website",
    }),
    redirect: "error",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  return res.ok ? null : res.status;
}

async function deliverWithResend(apiKey: string, to: string, from: string, data: ContactPayload) {
  const label = reasonLabel(data.reason);
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Organisation: ${data.organisation || "—"}`,
    `Reason: ${label}`,
    `Submitted: ${new Date().toISOString()}`,
    "",
    data.message,
    "",
    "— Sent from the Sahaj Kit website contact form",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      from,
      to: to
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      // Already validated (no whitespace) and stripped of control characters.
      reply_to: data.email,
      // The subject uses only a fixed label, never visitor-supplied text.
      subject: `Sahaj Kit enquiry — ${label}`,
      text,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  return res.ok ? null : res.status;
}

/* ---------- Handler ---------- */

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!/^application\/json\b/i.test(contentType)) {
    return json({ error: "unsupported_media_type" }, 415);
  }

  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return json({ error: "payload_too_large" }, 413);
  }

  // Read the body with a hard cap, in case content-length is absent or wrong.
  let raw: string;
  try {
    raw = await readCapped(request, MAX_BODY_BYTES);
  } catch (err) {
    if (err instanceof PayloadTooLarge) return json({ error: "payload_too_large" }, 413);
    return json({ error: "invalid_json" }, 400);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "invalid_json" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "invalid_json" }, 400);
  }

  const input = body as Record<string, unknown>;

  // Honeypot: real visitors never see or fill this field. Pretend success.
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return json({ ok: true });
  }

  const { ok, errors, data } = validateContact({
    name: input.name,
    email: input.email,
    organisation: input.organisation,
    reason: input.reason,
    message: input.message,
  });
  if (!ok || !data) return json({ errors }, 400);

  const clean = sanitise(data);
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const useWebhook = Boolean(webhook && /^https:\/\//i.test(webhook));
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  const useResend = Boolean(resendKey && to && from);

  if (!useWebhook && !useResend) {
    if (webhook) console.error("[contact] CONTACT_WEBHOOK_URL must start with https://");
    return json({ error: "not_configured" }, 503);
  }

  // Only rate-limit when something would actually be delivered.
  const key = clientKey(request);
  if (key && rateLimited(key, Date.now())) {
    return json({ error: "rate_limited" }, 429, { "Retry-After": String(RATE_WINDOW_MS / 1000) });
  }

  try {
    const failedStatus = useWebhook
      ? await deliverToWebhook(webhook!, clean)
      : await deliverWithResend(resendKey!, to!, from!, clean);

    if (failedStatus !== null) {
      // Log only the upstream status — never the message or the sender's details.
      console.error(`[contact] delivery failed with upstream status ${failedStatus}`);
      return json({ error: "delivery_failed" }, 502);
    }
  } catch (err) {
    const kind = err instanceof Error ? err.name : "UnknownError";
    console.error(`[contact] delivery error: ${kind}`);
    return json({ error: "delivery_failed" }, 502);
  }

  return json({ ok: true });
}

class PayloadTooLarge extends Error {}

async function readCapped(request: Request, limit: number) {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel().catch(() => {});
      throw new PayloadTooLarge();
    }
    chunks.push(value);
  }
  const buf = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    buf.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(buf);
}
