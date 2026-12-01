import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/brand/Logo";

/** Mission (forest) and vision (sage) as two large panels, followed by the philosophy line. */
export function MissionVision() {
  const [first, ...rest] = site.philosophy.split(". ");
  const second = rest.join(". ");

  return (
    <section id="mission" aria-labelledby="mission-title" className="section-y pt-0!">
      <h2 id="mission-title" className="sr-only">
        Mission and vision
      </h2>
      <div className="container-page">
        <div className="grid gap-4 md:gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <article
              data-tone="dark"
              aria-labelledby="mission-label"
              className="grain relative flex h-full min-h-[26rem] flex-col justify-between gap-12 overflow-hidden rounded-[var(--radius-panel)] bg-forest p-8 text-ivory sm:p-10 md:p-14"
            >
              <div aria-hidden="true" className="blueprint-dark pointer-events-none absolute inset-0 -z-10" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-80 rounded-full border border-ivory/10"
              />
              <div className="flex items-center justify-between gap-4">
                <h3 id="mission-label" className="eyebrow text-marigold">
                  Our mission
                </h3>
                <LogoMark tone="dark" className="size-10" />
              </div>
              <p className="max-w-[30ch] font-display text-[clamp(1.5rem,1.15rem+1.3vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-ivory">
                {site.mission}
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article
              aria-labelledby="vision-label"
              className="relative flex h-full min-h-[26rem] flex-col justify-between gap-12 overflow-hidden rounded-[var(--radius-panel)] bg-sage p-8 sm:p-10 md:p-14"
            >
              <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-marigold/50 blur-[1px]"
              />
              <h3 id="vision-label" className="eyebrow relative text-forest">
                Our vision
              </h3>
              <p className="relative max-w-[30ch] font-display text-[clamp(1.5rem,1.15rem+1.3vw,2.25rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-forest">
                {site.vision}
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-20 text-center md:mt-28">
          <figure>
            <p className="eyebrow text-ink-muted">Our philosophy</p>
            <blockquote className="mt-6">
              <p className="font-display text-display-xl font-bold text-forest">
                <span className="block">{first}.</span>
                <span className="block text-terracotta">{second}</span>
              </p>
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
