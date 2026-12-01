import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm, ContactFormFallback } from "@/components/forms/ContactForm";
import { PathwayCards } from "@/components/contact/PathwayCards";
import { SetupNotice } from "@/components/contact/SetupNotice";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact & Pilot",
  description:
    "Get in touch with Sahaj Kit — register interest in a pilot, review our assistive-product concepts as a healthcare professional, or explore a partnership or design collaboration.",
  path: "/contact",
});

const nextSteps = [
  {
    title: "We read every message",
    text: "A person on the Sahaj Kit team reads what you send — no automated triage, no mailing list.",
  },
  {
    title: "We reply by email",
    text: "We aim to reply personally, with a clear answer or a few questions to understand your situation better.",
  },
  {
    title: "Nothing happens without your consent",
    text: "Before any pilot, we will explain exactly what is involved, what is being tested and the risks, and ask for your consent before anything begins. You can stop at any time.",
  },
];

export default function ContactPage() {
  const isDev = process.env.NODE_ENV === "development";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Be part of something meaningful."
        intro={
          <p>
            We are looking to connect with families, elderly participants, rehabilitation professionals, designers and
            organisations who believe everyday independence deserves better solutions.
          </p>
        }
      />

      <section aria-labelledby="pathways-title" className="pb-20 md:pb-28">
        <div className="container-page">
          <Reveal>
            <h2 id="pathways-title" className="mb-8 font-display text-xl font-bold tracking-[-0.015em] text-forest md:mb-10">
              Choose the way you’d like to be involved
            </h2>
          </Reveal>
          <PathwayCards />
        </div>
      </section>

      <section
        id="contact-form"
        aria-labelledby="contact-section-title"
        className="relative border-t border-line bg-cream/50 py-20 md:py-28"
      >
        <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
        <div className="container-page relative grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-14">
          <Reveal className="flex flex-col gap-5 lg:col-span-5 lg:row-start-1">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                Start a conversation
              </p>
              <h2 id="contact-section-title" className="font-display text-display-lg font-bold text-forest">
                Tell us a little about you.
              </h2>
              <p className="max-w-md text-lead text-ink-muted">
                A few sentences are plenty. We are an early-stage team, so every conversation genuinely shapes what we
                design next.
              </p>
            </Reveal>

          <div className="flex flex-col gap-8 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            {isDev && <SetupNotice />}
            <Suspense fallback={<ContactFormFallback />}>
              <ContactForm />
            </Suspense>
          </div>
          <div className="flex flex-col gap-10 lg:sticky lg:top-28 lg:col-span-5 lg:row-start-2 lg:self-start">
            <Reveal delay={0.08}>
              <div className="flex flex-col gap-6 border-t border-line-strong/70 pt-8">
                <h3 className="font-display text-lg font-bold text-forest">What happens after you write to us</h3>
                <ol className="flex flex-col gap-6">
                  {nextSteps.map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-10 items-center justify-center rounded-full bg-forest font-display text-sm font-bold text-marigold"
                      >
                        {i + 1}
                      </span>
                      <div className="flex flex-col gap-1 pt-1.5">
                        <p className="font-display font-semibold text-forest">{s.title}</p>
                        <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            {site.contactEmail && (
              <Reveal delay={0.12}>
                <p className="text-[0.9375rem] text-ink-muted">
                  Prefer email?{" "}
                  <a
                    href={`mailto:${site.contactEmail}`}
                    className="font-semibold text-forest underline decoration-terracotta/60 decoration-2 underline-offset-4 hover:decoration-terracotta"
                  >
                    {site.contactEmail}
                  </a>
                </p>
              </Reveal>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
