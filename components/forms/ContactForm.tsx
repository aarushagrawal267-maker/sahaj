"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowRight, Check, ChevronDown, Loader2, Mail, RotateCcw } from "lucide-react";
import {
  CONTACT_LIMITS,
  contactReasons,
  isContactReason,
  validateContact,
  type ContactFieldErrors,
  type ContactPayload,
} from "@/lib/contact";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

type Field = keyof ContactPayload;
type Values = Record<Field, string> & { website: string };
type Status = "idle" | "submitting" | "success" | "not_configured" | "rate_limited" | "error";

const FIELD_ORDER: Field[] = ["name", "email", "organisation", "reason", "message"];
const FIELD_LABELS: Record<Field, string> = {
  name: "Full name",
  email: "Email address",
  organisation: "Organisation",
  reason: "Reason for contacting",
  message: "Message",
};
const fieldId = (f: Field) => `contact-${f}`;

const reasonFrom = (v: string | null) => (isContactReason(v) ? v : "");

/**
 * Contact form that reads its initial reason from `?reason=` in the URL.
 * Must be rendered inside <Suspense> (useSearchParams + cacheComponents).
 */
export function ContactForm() {
  const params = useSearchParams();
  return <ContactFormView urlReason={reasonFrom(params.get("reason"))} />;
}

/** Same form without reading the URL — used as the Suspense fallback. */
export function ContactFormFallback() {
  return <ContactFormView urlReason="" />;
}

function ContactFormView({ urlReason }: { urlReason: string }) {
  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    organisation: "",
    reason: urlReason,
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [sentName, setSentName] = useState("");

  // Keep the selected reason in sync when a pathway card changes ?reason=.
  const [lastUrlReason, setLastUrlReason] = useState(urlReason);
  if (urlReason !== lastUrlReason) {
    setLastUrlReason(urlReason);
    if (urlReason) {
      setValues((v) => ({ ...v, reason: urlReason }));
      setErrors((e) => ({ ...e, reason: undefined }));
    }
  }

  const summaryRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const validateField = (field: Field, next: Values) => {
    const { errors: all } = validateContact(next);
    setErrors((e) => ({ ...e, [field]: all[field] }));
  };

  const update = (field: Field | "website", value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Once the visitor has tried to submit, clear errors as soon as they are fixed.
    if (attempted && field !== "website" && errors[field]) {
      const { errors: all } = validateContact(next);
      if (!all[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    }
    if (status === "not_configured" || status === "rate_limited" || status === "error") setStatus("idle");
  };

  const onBlur = (field: Field) => {
    if (attempted) validateField(field, values);
  };

  const focusField = (field: Field) => {
    const el = document.getElementById(fieldId(field));
    el?.focus();
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  const showErrors = (errs: ContactFieldErrors) => {
    setErrors(errs);
    setShowSummary(true);
    // Wait for the summary to render, then move focus to it.
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setAttempted(true);

    const result = validateContact(values);
    if (!result.ok) {
      showErrors(result.errors);
      return;
    }
    setErrors({});
    setShowSummary(false);
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...result.data, website: values.website }),
      });
      const body: { ok?: boolean; error?: string; errors?: ContactFieldErrors } = await res
        .json()
        .catch(() => ({}));

      if (res.ok && body.ok) {
        setSentName(result.data!.name.split(/\s+/)[0] ?? "");
        setStatus("success");
        requestAnimationFrame(() => successRef.current?.focus());
        return;
      }
      if (res.status === 400 && body.errors && Object.keys(body.errors).length) {
        setStatus("idle");
        showErrors(body.errors);
        return;
      }
      setStatus(
        res.status === 503 && body.error === "not_configured"
          ? "not_configured"
          : res.status === 429
            ? "rate_limited"
            : "error",
      );
    } catch {
      setStatus("error");
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const reset = () => {
    setValues({ name: "", email: "", organisation: "", reason: urlReason, message: "", website: "" });
    setErrors({});
    setAttempted(false);
    setShowSummary(false);
    setStatus("idle");
  };

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-6 rounded-[var(--radius-card)] bg-white/70 p-8 ring-1 ring-line shadow-soft outline-none md:p-12"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-forest text-marigold">
          <Check aria-hidden="true" className="size-6" strokeWidth={2.5} />
        </span>
        <div className="flex flex-col gap-3">
          <h3 className="font-display text-display-md font-bold text-forest">
            Thank you{sentName ? `, ${sentName}` : ""}. Your message has reached us.
          </h3>
          <p className="max-w-xl text-lg leading-relaxed text-ink-muted">
            A member of the Sahaj Kit team will read it personally, and we aim to reply by email. There is nothing
            else you need to do for now.
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center gap-2 font-display font-semibold text-forest underline decoration-terracotta/60 decoration-2 underline-offset-4 hover:decoration-terracotta"
        >
          Write another message
        </button>
      </div>
    );
  }

  const summaryErrors = FIELD_ORDER.filter((f) => errors[f]);
  const messageLength = values.message.trim().length;
  const submitting = status === "submitting";

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-busy={submitting}
      aria-labelledby="contact-form-title"
      className="relative flex flex-col gap-8 rounded-[var(--radius-card)] bg-white/75 p-6 shadow-soft ring-1 ring-line sm:p-8 md:p-10"
    >
      <div className="flex flex-col gap-2">
        <h3 id="contact-form-title" className="font-display text-2xl font-bold tracking-[-0.02em] text-forest">
          Write to us
        </h3>
        <p className="text-[0.9375rem] text-ink-muted">
          Fields marked with <span className="font-semibold text-terracotta-ink">*</span> are required.
        </p>
      </div>

      {showSummary && summaryErrors.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="contact-error-summary-title"
          className="rounded-2xl bg-[#fbeee8] p-5 ring-1 ring-terracotta/40 outline-none focus-visible:ring-2 focus-visible:ring-terracotta md:p-6"
        >
          <p
            id="contact-error-summary-title"
            className="flex items-center gap-2 font-display font-bold text-terracotta-ink"
          >
            <AlertCircle aria-hidden="true" className="size-5 shrink-0" />
            {summaryErrors.length === 1
              ? "There is 1 thing to fix before we can send this"
              : `There are ${summaryErrors.length} things to fix before we can send this`}
          </p>
          <ul className="mt-3 flex flex-col gap-1.5 pl-7">
            {summaryErrors.map((f) => (
              <li key={f}>
                <a
                  href={`#${fieldId(f)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    focusField(f);
                  }}
                  className="text-[0.9375rem] text-ink underline decoration-terracotta/60 underline-offset-4 hover:decoration-terracotta"
                >
                  {FIELD_LABELS[f]}: {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <TextField
          field="name"
          label="Full name"
          required
          autoComplete="name"
          value={values.name}
          error={errors.name}
          maxLength={CONTACT_LIMITS.name + 20}
          onChange={(v) => update("name", v)}
          onBlur={() => onBlur("name")}
        />
        <TextField
          field="email"
          label="Email address"
          type="email"
          inputMode="email"
          required
          autoComplete="email"
          value={values.email}
          error={errors.email}
          hint="We’ll only use this to reply to you."
          maxLength={CONTACT_LIMITS.email + 20}
          onChange={(v) => update("email", v)}
          onBlur={() => onBlur("email")}
        />
      </div>

      <div className="grid gap-6">
        <TextField
          field="organisation"
          label="Organisation"
          optional
          autoComplete="organization"
          value={values.organisation}
          error={errors.organisation}
          maxLength={CONTACT_LIMITS.organisation + 20}
          onChange={(v) => update("organisation", v)}
          onBlur={() => onBlur("organisation")}
        />

        <FieldShell field="reason" label="Reason for contacting" required error={errors.reason}>
          {(describedBy) => (
            <div className="relative">
              <select
                id={fieldId("reason")}
                name="reason"
                required
                aria-required="true"
                aria-invalid={errors.reason ? true : undefined}
                aria-describedby={describedBy}
                value={values.reason}
                onChange={(e) => update("reason", e.target.value)}
                onBlur={() => onBlur("reason")}
                className={cn(inputClass(!!errors.reason), "appearance-none pr-12", !values.reason && "text-ink-subtle")}
              >
                <option value="" disabled>
                  Choose a reason
                </option>
                {contactReasons.map((r) => (
                  <option key={r.value} value={r.value} className="text-ink">
                    {r.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-forest/70"
              />
            </div>
          )}
        </FieldShell>
      </div>

      <FieldShell
        field="message"
        label="Message"
        required
        error={errors.message}
        hintFirst
        hint={`Tell us a little about yourself and what you have in mind. At least ${CONTACT_LIMITS.messageMin} characters.`}
      >
        {(describedBy) => (
          <div className="flex flex-col gap-2">
            <textarea
              id={fieldId("message")}
              name="message"
              rows={7}
              required
              aria-required="true"
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={`${describedBy} contact-privacy-note`}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              onBlur={() => onBlur("message")}
              className={cn(inputClass(!!errors.message), "h-auto min-h-44 resize-y py-4 leading-relaxed")}
            />
            <div className="flex items-start justify-between gap-4">
              <p id="contact-privacy-note" className="flex max-w-md gap-2 text-sm leading-relaxed text-ink-muted">
                <span aria-hidden="true" className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-terracotta" />
                Please don’t include medical diagnoses or health details — we don’t need them at this stage.
              </p>
              <p
                aria-hidden="true"
                className={cn(
                  "shrink-0 font-display text-sm tabular-nums",
                  messageLength > CONTACT_LIMITS.message ? "font-bold text-terracotta-ink" : "text-ink-muted",
                )}
              >
                {messageLength.toLocaleString("en-IN")} / {CONTACT_LIMITS.message.toLocaleString("en-IN")}
              </p>
            </div>
            <p className="sr-only" aria-live="polite">
              {messageLength > CONTACT_LIMITS.message
                ? `Your message is ${messageLength - CONTACT_LIMITS.message} characters over the limit.`
                : CONTACT_LIMITS.message - messageLength <= 100
                  ? `${CONTACT_LIMITS.message - messageLength} characters remaining.`
                  : ""}
            </p>
          </div>
        )}
      </FieldShell>

      {/* Honeypot — hidden from people and assistive technology; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      {(status === "not_configured" || status === "rate_limited" || status === "error") && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="flex flex-col gap-4 rounded-2xl bg-cream p-5 ring-1 ring-line-strong outline-none focus-visible:ring-2 focus-visible:ring-forest md:p-6"
        >
          {status === "not_configured" ? (
            <NotConfigured values={values} />
          ) : (
            <GenericError rateLimited={status === "rate_limited"} />
          )}
        </div>
      )}

      <div className="flex flex-col-reverse items-stretch gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
          We use your details only to reply to this message. We never sell or share them.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="group/btn inline-flex h-13 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-forest px-7 font-display font-semibold text-ivory shadow-[0_10px_24px_-12px_rgb(23_61_50/0.6)] transition-[background-color,transform] duration-300 ease-[var(--ease-out-soft)] hover:bg-forest-soft active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          {submitting ? (
            <>
              <Loader2 aria-hidden="true" className="size-[1.05em] animate-spin" />
              Sending…
            </>
          ) : status === "error" ? (
            <>
              <RotateCcw aria-hidden="true" className="size-[1.05em]" />
              Try again
            </>
          ) : (
            <>
              Send message
              <ArrowRight
                aria-hidden="true"
                className="size-[1.05em] transition-transform duration-300 group-hover/btn:translate-x-1"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function NotConfigured({ values }: { values: Values }) {
  const reason = contactReasons.find((r) => r.value === values.reason)?.label ?? "General enquiry";
  const mailto = site.contactEmail
    ? `mailto:${site.contactEmail}?subject=${encodeURIComponent(`Sahaj Kit enquiry — ${reason}`)}&body=${encodeURIComponent(
        `${values.message.trim()}\n\n— ${values.name.trim()}${values.organisation.trim() ? `, ${values.organisation.trim()}` : ""}`,
      )}`
    : null;
  return (
    <>
      <p className="flex items-start gap-2.5 font-display font-bold text-forest">
        <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-terracotta-ink" />
        Your message has not been sent — our contact form isn’t connected yet.
      </p>
      <p className="pl-7.5 text-[0.9375rem] leading-relaxed text-ink-muted">
        {mailto ? (
          <>Your words are still in the form. You can send the same message from your own email app instead:</>
        ) : (
          <>
            Your words are still in the form, but there is no other way to reach us here just yet. Please copy your
            message somewhere safe and try again later.
          </>
        )}
      </p>
      {mailto && (
        <a
          href={mailto}
          className="ml-7.5 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-forest px-5 font-display text-[0.9375rem] font-semibold text-ivory hover:bg-forest-soft"
        >
          <Mail aria-hidden="true" className="size-4" />
          Email {site.contactEmail}
        </a>
      )}
    </>
  );
}

function GenericError({ rateLimited }: { rateLimited?: boolean }) {
  return (
    <>
      <p className="flex items-start gap-2.5 font-display font-bold text-forest">
        <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-terracotta-ink" />
        {rateLimited
          ? "We’ve received several messages from this connection, so this one has not been sent."
          : "Something went wrong, and your message has not been sent."}
      </p>
      <p className="pl-7.5 text-[0.9375rem] leading-relaxed text-ink-muted">
        {rateLimited
          ? "This limit helps protect us from automated spam. Everything you wrote is still here — please try again in about ten minutes."
          : "This is likely a temporary problem on our side or with the connection. Everything you wrote is still here — please try again in a moment."}
        {site.contactEmail && (
          <>
            {" "}
            You can also email us at{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-semibold text-forest underline decoration-terracotta/60 underline-offset-4"
            >
              {site.contactEmail}
            </a>
            .
          </>
        )}
      </p>
    </>
  );
}

/* ---------------------------------------------------------------- */

const inputClass = (invalid: boolean) =>
  cn(
    "block h-13 w-full rounded-2xl bg-ivory px-4 text-base text-ink ring-1 ring-inset transition-[box-shadow,background-color] duration-200 placeholder:text-ink-subtle/70",
    "hover:bg-white focus:bg-white focus:outline-none focus-visible:outline-none focus:ring-2",
    invalid ? "ring-terracotta-ink/70 focus:ring-terracotta-ink" : "ring-line-strong focus:ring-forest",
  );

function FieldShell({
  field,
  label,
  required,
  optional,
  hint,
  hintFirst,
  error,
  children,
}: {
  field: Field;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  /** Show the hint above the control (default: below it). */
  hintFirst?: boolean;
  error?: string;
  children: (describedBy: string) => ReactNode;
}) {
  const hintId = `${fieldId(field)}-hint`;
  const errorId = `${fieldId(field)}-error`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ");
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={fieldId(field)} className="flex items-baseline gap-2 font-display text-[0.9375rem] font-semibold text-forest">
        {label}
        {required && (
          <span aria-hidden="true" className="text-terracotta-ink">
            *
          </span>
        )}
        {optional && <span className="text-sm font-medium text-ink-muted">(optional)</span>}
      </label>
      {hint && hintFirst && (
        <p id={hintId} className="-mt-1 text-sm leading-relaxed text-ink-muted">
          {hint}
        </p>
      )}
      {children(describedBy)}
      {hint && !hintFirst && (
        <p id={hintId} className="text-sm leading-relaxed text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-sm font-medium text-terracotta-ink">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

function TextField({
  field,
  label,
  required,
  optional,
  hint,
  error,
  value,
  onChange,
  onBlur,
  type = "text",
  inputMode,
  autoComplete,
  maxLength,
}: {
  field: Field;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  type?: string;
  inputMode?: "email" | "text";
  autoComplete?: string;
  maxLength?: number;
}) {
  return (
    <FieldShell field={field} label={label} required={required} optional={optional} hint={hint} error={error}>
      {(describedBy) => (
        <input
          id={fieldId(field)}
          name={field}
          type={type}
          inputMode={inputMode}
          autoComplete={autoComplete}
          required={required}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          maxLength={maxLength}
          spellCheck={type === "email" ? false : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          className={inputClass(!!error)}
        />
      )}
    </FieldShell>
  );
}
