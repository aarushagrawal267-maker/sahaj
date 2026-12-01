import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/brand/Logo";

/**
 * Keeps hyphenated compounds ("stroke-related", "age-related") on one line so
 * large display text never breaks after a hyphen.
 */
function keepCompounds(text: string): ReactNode[] {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    /\S+-\S+/.test(part) ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

const statement =
  "max-w-[30ch] font-display text-[clamp(1.375rem,1.1rem+1.3vw,2.25rem)] leading-[1.22] font-semibold tracking-[-0.02em]";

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
              className="grain relative flex h-full min-h-[22rem] flex-col justify-between gap-10 overflow-hidden rounded-[var(--radius-panel)] bg-forest p-7 text-ivory sm:p-10 md:p-14"
            >
              <div aria-hidden="true" className="blueprint-dark pointer-events-none absolute inset-0 -z-10" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-80 rounded-full border border-ivory/10"
              />
              <div className="flex min-h-10 items-center justify-between gap-4">
                <h3 id="mission-label" className="eyebrow text-marigold">
                  Our mission
                </h3>
                <LogoMark tone="dark" className="size-10" />
              </div>
              <p className={`${statement} text-ivory`}>{keepCompounds(site.mission)}</p>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article
              aria-labelledby="vision-label"
              className="relative flex h-full min-h-[22rem] flex-col justify-between gap-10 overflow-hidden rounded-[var(--radius-panel)] bg-sage p-7 sm:p-10 md:p-14"
            >
              <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-marigold/50 blur-[1px]"
              />
              <div className="relative flex min-h-10 items-center">
                <h3 id="vision-label" className="eyebrow text-forest">
                  Our vision
                </h3>
              </div>
              <p className={`relative ${statement} text-forest`}>{keepCompounds(site.vision)}</p>
            </article>
          </Reveal>
        </div>

        <Reveal className="mx-auto mt-20 sm:text-center md:mt-28">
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
