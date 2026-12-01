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
 * Privacy: message bodies and email addresses are never written to logs.
 */

const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const TIMEOUT_MS = 10_000;

function reasonLabel(reason: ContactPayload["reason"]) {
  return contactReasons.find((r) => r.value === reason)?.label ?? reason;
}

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
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  return res.ok ? null : res.status;
}

async function deliverWithResend(
  apiKey: string,
  to: string,
  from: string,
  data: ContactPayload,
) {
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
      to: to.split(",").map((s) => s.trim()).filter(Boolean),
      reply_to: data.email,
      subject: `Sahaj Kit enquiry — ${label}`,
      text,
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  return res.ok ? null : res.status;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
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

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  try {
    let failedStatus: number | null;
    if (webhook) {
      failedStatus = await deliverToWebhook(webhook, data);
    } else if (resendKey && to && from) {
      failedStatus = await deliverWithResend(resendKey, to, from, data);
    } else {
      return json({ error: "not_configured" }, 503);
    }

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
