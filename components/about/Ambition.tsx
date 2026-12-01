import { Reveal } from "@/components/ui/Reveal";

const horizons = [
  {
    when: "Now",
    title: "Design concepts",
    text: "Concepts and prototype concepts for six everyday objects, described openly on this site so they can be questioned.",
    state: "current",
  },
  {
    when: "Next",
    title: "A supervised pilot",
    text: "Small, consented pilot sessions with elderly participants and caregivers, with findings published as they come.",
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
    <section id="ambition" aria-labelledby="ambition-title" className="section-y relative isolate overflow-hidden pt-0!">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 560 240"
        className="pointer-events-none absolute top-24 right-0 md:top-40 -z-10 hidden w-[56%] max-w-[52rem] [mask-image:linear-gradient(to_left,black_30%,transparent)] md:block"
      >
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.lit ? 3.4 : 1.6}
            fill={p.lit ? "#E9BD63" : "rgb(23 61 50 / 0.16)"}
          />
        ))}
      </svg>

      <div className="container-page">
        <div aria-hidden="true" className="mb-6 h-px bg-line max-lg:bg-transparent lg:mb-24" />
        <Reveal className="flex max-w-3xl flex-col gap-6">
          <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
            <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
            Long-term ambition
          </p>
          <h2 id="ambition-title" className="font-display text-display-xl font-bold text-forest">
            An open library of everyday adaptations, fitted close to home.
          </h2>
          <p className="max-w-[56ch] text-lead text-ink-muted">
            This is where we hope to go, not where we are. We are an early-stage team, and every step below depends on
            doing the previous one carefully.
          </p>
        </Reveal>

        <ol className="relative mt-14 grid gap-10 md:mt-20 md:max-w-2xl lg:max-w-none lg:grid-cols-3 lg:gap-0">
          {/* Track: solid for where we are, dashed for what is still ahead */}
          <span
            aria-hidden="true"
            className="absolute top-[0.6875rem] left-[0.6875rem] hidden h-px w-[calc(100%/3)] bg-forest lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute top-[0.6875rem] right-0 left-[calc(100%/3+0.6875rem)] hidden border-t border-dashed border-forest/30 lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[0.6875rem] border-l border-dashed border-forest/30 lg:hidden"
          />
          {horizons.map((h, i) => (
            <Reveal as="li" key={h.when} delay={i * 0.08} className="relative pl-12 lg:pr-10 lg:pl-0">
              <span
                aria-hidden="true"
                className={
                  h.state === "current"
                    ? "absolute top-0 left-0 flex size-[1.375rem] items-center justify-center rounded-full bg-forest ring-4 ring-ivory lg:relative"
                    : "absolute top-0 left-0 flex size-[1.375rem] items-center justify-center rounded-full bg-ivory ring-2 ring-forest/35 outline-4 outline-ivory lg:relative"
                }
              >
                <span
                  className={
                    h.state === "current" ? "size-2 rounded-full bg-marigold" : "size-2 rounded-full bg-forest/35"
                  }
                />
              </span>
              <div className="flex flex-col gap-3 lg:mt-8">
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-sm font-bold tracking-[0.04em] text-terracotta-ink uppercase">
                    {h.when}
                  </span>
                  <span className="text-sm text-ink-muted">
                    {h.state === "current" ? "In progress" : h.state === "planned" ? "Planned" : "Ambition"}
                  </span>
                </p>
                <h3 className="font-display text-2xl font-bold tracking-[-0.015em] text-forest md:text-[1.75rem]">
                  {h.title}
                </h3>
                <p className="max-w-[36ch] leading-relaxed text-ink-muted">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
