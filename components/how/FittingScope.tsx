import { Check, Minus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const is = [
  "A simple, low-cost way to choose comfortable dimensions for a grip, handle or lever.",
  "Two measurements and a printed set of reference circles — no special equipment.",
  "A conversation about how the person prefers to hold and use the object.",
  "A starting point that we refine with them, print by print.",
];

const isnt = [
  "A medical or clinical assessment of the hand, joints or any condition.",
  "A diagnosis, a treatment or a prescription of any kind.",
  "A substitute for an occupational therapist, physiotherapist or doctor.",
  "A place where we ask for or record medical history.",
];

/** "What fitting is — and isn't": a plain two-column statement of scope. */
export function FittingScope() {
  return (
    <section aria-labelledby="fitting-scope-title" className="section-y">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-5 lg:col-span-4">
            <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              Clear boundaries
            </p>
            <h2 id="fitting-scope-title" className="font-display text-display-lg font-bold text-forest">
              <span className="whitespace-nowrap">What fitting is —</span> and isn’t.
            </h2>
            <p className="text-lead text-ink-muted">
              Fitting helps us size a design. It does not tell anyone what is happening in their hands, and we will
              always say so.
            </p>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-2 lg:col-span-8">
            <Reveal className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-sage p-7 md:p-9">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-2xl bg-forest text-marigold"
                >
                  <Check className="size-5" strokeWidth={2.5} />
                </span>
                <h3 className="font-display text-2xl font-bold text-forest">What it is</h3>
              </div>
              <ul className="flex flex-col divide-y divide-forest/10">
                {is.map((t) => (
                  <li key={t} className="py-3.5 text-[0.9875rem] leading-relaxed text-ink first:pt-0 last:pb-0">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-auto rounded-2xl bg-ivory/70 px-4 py-3.5 text-sm leading-relaxed text-ink">
                <span className="font-semibold text-forest">What we would note down:</span> two hand measurements, a
                preferred grip size and comments about the tool — nothing about anyone’s health.
              </p>
            </Reveal>

            <Reveal
              delay={0.08}
              className="flex flex-col gap-6 rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-line md:p-9"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-2xl bg-cream text-terracotta-ink ring-1 ring-line-strong"
                >
                  <Minus className="size-5" strokeWidth={2.5} />
                </span>
                <h3 className="font-display text-2xl font-bold text-forest">What it isn’t</h3>
              </div>
              <ul className="flex flex-col divide-y divide-line">
                {isnt.map((t) => (
                  <li key={t} className="py-3.5 text-[0.9875rem] leading-relaxed text-ink first:pt-0 last:pb-0">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-auto rounded-2xl bg-cream px-4 py-3.5 text-sm leading-relaxed text-ink">
                Seek occupational-therapy or other relevant clinical input where appropriate — especially after a
                stroke, a recent injury or a change in symptoms.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
