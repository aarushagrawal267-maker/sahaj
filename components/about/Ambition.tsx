import { Reveal } from "@/components/ui/Reveal";

const horizons = [
  {
    when: "Now",
    title: "Design concepts",
    text: "Concepts and prototype concepts for six everyday objects, shared openly so they can be questioned.",
    state: "current",
  },
  {
    when: "Next",
    title: "A supervised pilot",
    text: "Small, consented trials with elderly participants and caregivers, with findings published as they come.",
    state: "planned",
  },
  {
    when: "Over time",
    title: "An open, growing library",
    text: "Adaptations for Indian everyday objects, fitted locally and affordable for the families who need them, across many Indian cities.",
    state: "ambition",
  },
] as const;

/** Deterministic constellation: a few lit points among many, suggesting growth without implying real locations. */
const points = Array.from({ length: 84 }, (_, i) => {
  const col = i % 14;
  const row = Math.floor(i / 14);
  const jx = ((i * 37) % 11) - 5;
  const jy = ((i * 53) % 9) - 4;
  return { x: 20 + col * 40 + jx, y: 20 + row * 40 + jy, lit: (i * 29) % 13 === 0 };
});

export function Ambition() {
  return (
    <section id="ambition" aria-labelledby="ambition-title" className="section-y pt-0!">
      <div className="container-page">
        <div
          data-tone="dark"
          className="grain relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-forest-deep px-6 py-14 text-ivory sm:px-10 md:py-20 lg:px-16 lg:py-24"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 560 240"
            className="pointer-events-none absolute top-0 right-0 -z-10 hidden w-[44rem] max-w-none opacity-90 [mask-image:linear-gradient(to_left,black_35%,transparent)] md:block md:w-[58%] md:max-w-[52rem]"
          >
            {points.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={p.lit ? 3.2 : 1.6}
                fill={p.lit ? "#E9BD63" : "rgb(248 246 239 / 0.18)"}
              />
            ))}
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-forest-deep via-forest-deep/95 to-transparent"
          />

          <Reveal className="flex max-w-3xl flex-col gap-6">
            <p className="eyebrow inline-flex items-center gap-2.5 text-marigold">
              <span aria-hidden="true" className="h-px w-6 bg-marigold/60" />
              Long-term ambition
            </p>
            <h2 id="ambition-title" className="font-display text-display-xl font-bold text-ivory">
              An open library of everyday adaptations, fitted close to home.
            </h2>
            <p className="max-w-[56ch] text-lead text-ivory/75">
              This is where we hope to go, not where we are. We are an early-stage team, and every step below depends on
              doing the previous one carefully.
            </p>
          </Reveal>

          <ol className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
            {horizons.map((h, i) => (
              <Reveal as="li" key={h.when} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-[var(--radius-card)] bg-ivory/[0.05] p-6 ring-1 ring-ivory/10 md:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-bold tracking-[0.04em] text-marigold uppercase">{h.when}</span>
                    <span className="text-xs text-ivory/70">
                      {h.state === "current" ? "In progress" : h.state === "planned" ? "Planned" : "Ambition"}
                    </span>
                  </div>
                  <div aria-hidden="true" className="flex items-center gap-1.5">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className={
                          d <= i
                            ? "h-1 flex-1 rounded-full bg-marigold"
                            : "h-1 flex-1 rounded-full bg-ivory/15"
                        }
                        style={{ opacity: d <= i ? 1 - (i - d) * 0.3 : 1 }}
                      />
                    ))}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ivory">{h.title}</h3>
                  <p className="leading-relaxed text-ivory/75">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
