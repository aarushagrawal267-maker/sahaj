/**
 * Contact pathways and form reasons. Shared by the contact page, the form
 * (client) and the /api/contact route (server) so validation stays in sync.
 */

export const contactReasons = [
  { value: "pilot", label: "Registering for the pilot" },
  { value: "clinical", label: "Reviewing concepts (healthcare)" },
  { value: "partnership", label: "Partnering as an organisation" },
  { value: "design", label: "Designing or making with us" },
  { value: "safety", label: "Raising a safety concern" },
  { value: "general", label: "Something else" },
] as const;

export type ContactReason = (typeof contactReasons)[number]["value"];

export const isContactReason = (v: unknown): v is ContactReason =>
  typeof v === "string" && contactReasons.some((r) => r.value === v);

export type ContactPayload = {
  name: string;
  email: string;
  organisation?: string;
  reason: ContactReason;
  message: string;
};

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  organisation: 150,
  messageMin: 20,
  message: 3000,
} as const;

/** Basic pragmatic email check; the server re-validates. */
/** Excludes characters that could change meaning in an address header (<>,;"() etc.). */
export const EMAIL_PATTERN = /^[^\s@<>()",;:\\[\]]+@[^\s@<>()",;:\\[\]]+\.[^\s@<>()",;:\\[\]]{2,}$/;

export type ContactFieldErrors = Partial<Record<keyof ContactPayload, string>>;

export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): {
  ok: boolean;
  errors: ContactFieldErrors;
  data?: ContactPayload;
} {
  const errors: ContactFieldErrors = {};
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const organisation = typeof input.organisation === "string" ? input.organisation.trim() : "";
  const message = typeof input.message === "string" ? input.message.trim() : "";
  const reason = input.reason;

  if (!name) errors.name = "Please enter your full name.";
  else if (name.length > CONTACT_LIMITS.name) errors.name = `Please keep your name under ${CONTACT_LIMITS.name} characters.`;

  if (!email) errors.email = "Please enter your email address so we can reply.";
  else if (email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(email))
    errors.email = "Please enter a valid email address, for example name@example.com.";

  if (organisation.length > CONTACT_LIMITS.organisation)
    errors.organisation = `Please keep the organisation name under ${CONTACT_LIMITS.organisation} characters.`;

  if (!isContactReason(reason)) errors.reason = "Please choose the reason you are getting in touch.";

  if (!message) errors.message = "Please write a short message.";
  else if (message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Please write at least ${CONTACT_LIMITS.messageMin} characters so we understand how to help.`;
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Please keep your message under ${CONTACT_LIMITS.message} characters.`;

  const ok = Object.keys(errors).length === 0;
  return {
    ok,
    errors,
    data: ok
      ? { name, email, organisation: organisation || undefined, reason: reason as ContactReason, message }
      : undefined,
  };
}
