import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { stats, statsSourceUrl } from "@/lib/stats";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp } from "./CountUp";

export function ScaleSection() {
  return (
    <section
      aria-labelledby="scale-title"
      data-tone="dark"
      className="grain relative isolate overflow-hidden bg-forest text-ivory section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="blueprint-dark absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <div className="absolute -top-64 -right-48 aspect-square w-[42rem] rounded-full border border-ivory/[0.07]" />
        <div className="absolute -top-44 -right-28 aspect-square w-[30rem] rounded-full border border-ivory/[0.07]" />
        <div className="absolute -bottom-72 -left-40 aspect-square w-[40rem] rounded-full bg-forest-soft/50 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          tone="dark"
          size="xl"
          eyebrow="The scale"
          title={
            <span id="scale-title">
              A challenge affecting millions of lives.
            </span>
          }
          intro={
            <p>
              India is ageing quickly, and many older adults already find
              routine tasks hard. These are the published national figures
              behind our work.
            </p>
          }
        />

        <ul className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4 lg:gap-x-8 xl:gap-x-12">
          {stats.map((s, i) => {
            const pct = s.suffix.trim() === "%";
            return (
              <Reveal
                as="li"
                key={s.id}
                delay={i * 0.08}
                className="flex flex-col border-t border-ivory/15 pt-7"
              >
                <p
                  className={cn(
                    "flex items-baseline gap-2 font-display leading-none font-extrabold tracking-[-0.04em] proportional-nums",
                    i < 2 ? "text-marigold" : "text-ivory",
                  )}
                >
                  <span className="text-[clamp(4rem,2.6rem+4vw,6rem)]">
                    <CountUp value={s.value} />
                    {pct && (
                      <span className="ml-1 text-[0.6em] tracking-[-0.02em]">
                        %
                      </span>
                    )}
                  </span>
                  {!pct && (
                    <span className="text-[clamp(1.25rem,1rem+0.8vw,1.6rem)] font-bold tracking-[-0.02em]">
                      {s.suffix.trim()}
                    </span>
                  )}
                </p>
                <p className="mt-5 font-display text-lg leading-snug font-semibold text-ivory">
                  {s.label}
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ivory/70">
                  {s.detail}
                </p>
                <p className="mt-auto flex flex-col gap-1 pt-6 text-[0.8125rem] leading-snug text-ivory/65">
                  <span className="border-l-2 border-marigold/50 pl-3 font-semibold text-ivory/85">
                    {s.year}
                  </span>
                  <span className="border-l-2 border-ivory/10 pl-3">
                    <span className="sr-only">Source: </span>
                    {s.source}
                  </span>
                </p>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-16 flex flex-col gap-6 border-t border-ivory/15 pt-8 lg:mt-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-1.5 text-sm text-ivory/70">
            <p>
              Sources:{" "}
              <a
                href={statsSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-marigold underline decoration-marigold/40 underline-offset-4 hover:decoration-marigold"
              >
                LASI Wave 1 India Report – Executive Summary (IIPS et al., 2020)
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-0.5 inline size-3.5 align-[-0.15em]"
                />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              , including Census of India 2011 figures and 2050 projections.
            </p>
            <p>Published survey and census figures — not live data.</p>
          </div>
          <Link
            href="/research"
            className="group inline-flex min-h-11 w-fit items-center gap-2 font-display font-semibold text-ivory underline decoration-ivory/30 underline-offset-[6px] hover:decoration-marigold"
          >
            Read the research behind our work
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
