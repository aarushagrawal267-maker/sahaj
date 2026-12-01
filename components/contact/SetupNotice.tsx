import { Wrench } from "lucide-react";

/**
 * Development-only notice for the site owner explaining how to connect the
 * contact form. Rendered by the contact page only when NODE_ENV is "development".
 */
export function SetupNotice() {
  const webhook = Boolean(process.env.CONTACT_WEBHOOK_URL);
  const resend = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
  const connected = webhook || resend;
  const publicEmail = Boolean(process.env.NEXT_PUBLIC_CONTACT_EMAIL);

  return (
    <aside
      aria-labelledby="setup-notice-title"
      className="rounded-[var(--radius-card)] border-2 border-dashed border-steel-300 bg-steel-50 p-6 font-sans text-ink md:p-8"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex size-9 items-center justify-center rounded-xl bg-charcoal text-ivory">
          <Wrench aria-hidden="true" className="size-4" />
        </span>
        <p id="setup-notice-title" className="font-display text-lg font-bold text-charcoal">
          Site owner setup
        </p>
        <span className="rounded-full bg-charcoal px-2.5 py-1 font-mono text-[0.6875rem] font-semibold uppercase tracking-wider text-ivory">
          Visible in development only
        </span>
        <span
          className={
            connected
              ? "rounded-full bg-sage px-2.5 py-1 text-xs font-semibold text-forest ring-1 ring-sage-deep"
              : "rounded-full bg-[#fbeee8] px-2.5 py-1 text-xs font-semibold text-terracotta-ink ring-1 ring-terracotta/40"
          }
        >
          {connected ? `Form connected via ${webhook ? "webhook" : "Resend"}` : "Form not connected"}
        </span>
      </div>
      <div className="mt-5 grid gap-6 text-[0.9375rem] leading-relaxed md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <p>
            Until delivery is configured, the form validates input and then tells visitors plainly that their message
            was <strong>not</strong> sent. Configure one option in <code className="font-mono text-sm">.env.local</code>{" "}
            (or your host’s dashboard) before launch — see <code className="font-mono text-sm">.env.example</code>.
          </p>
          <p className="text-ink-muted">
            Optional: set <code className="font-mono text-sm">NEXT_PUBLIC_CONTACT_EMAIL</code> to offer visitors an email
            fallback {publicEmail ? "(currently set)." : "(currently not set)."}
          </p>
        </div>
        <dl className="flex min-w-0 flex-col gap-3 font-mono text-[0.8125rem] [overflow-wrap:anywhere]">
          <div className="rounded-xl bg-white p-3 ring-1 ring-steel-200">
            <dt className="mb-1 font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Option A — any JSON webhook
            </dt>
            <dd>CONTACT_WEBHOOK_URL=https://…</dd>
          </div>
          <div className="rounded-xl bg-white p-3 ring-1 ring-steel-200">
            <dt className="mb-1 font-sans text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Option B — email via Resend
            </dt>
            <dd>RESEND_API_KEY=…</dd>
            <dd>CONTACT_TO_EMAIL=…</dd>
            <dd>CONTACT_FROM_EMAIL=… (verified domain)</dd>
          </div>
        </dl>
      </div>
    </aside>
  );
}
