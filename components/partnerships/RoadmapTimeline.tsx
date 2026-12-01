"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

export type RoadmapPhase = {
  title: string;
  text: string;
  /** Optional extra label shown beside the phase number, e.g. "Starting point". */
  label?: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/* Dashed connectors read as "planned", not as progress already made. */
const dashedX = { backgroundImage: "repeating-linear-gradient(to right, currentColor 0 6px, transparent 6px 12px)" };
const dashedY = { backgroundImage: "repeating-linear-gradient(to bottom, currentColor 0 6px, transparent 6px 12px)" };

const viewport = { once: true, margin: "0px 0px -15% 0px" } as const;

/** Draws a connector in once on entering view; shown at once with reduced motion. */
function drawIn(reduce: boolean | null, delay: number) {
  const shown = { clipPath: "inset(0% 0% 0% 0%)" };
  return reduce
    ? { animate: shown, transition: { duration: 0 } }
    : { whileInView: shown, viewport, transition: { duration: 0.9, delay: delay + 0.25, ease: EASE } };
}

/**
 * Growth roadmap. Each phase reveals in turn and a dashed connector draws
 * to the next one, once, as the timeline enters the viewport. The drawing is
 * deliberately not tied to scroll position, so it never suggests a phase is
 * complete. Vertical up to `xl`, horizontal from `xl`. With reduced motion,
 * everything appears without movement.
 */
export function RoadmapTimeline({ phases }: { phases: RoadmapPhase[] }) {
  const reduce = useReducedMotion();

  return (
    <ol className="relative grid max-w-3xl gap-10 pl-14 md:gap-12 xl:max-w-none xl:grid-cols-5 xl:gap-6 xl:pt-16 xl:pl-0">
      {phases.map((phase, i) => {
        const first = i === 0;
        const last = i === phases.length - 1;
        const delay = 0.12 * i;
        return (
          <motion.li
            key={phase.title}
            className="relative flex flex-col gap-4"
            initial={{ opacity: 0, y: 18 }}
            {...(reduce
              ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
              : { whileInView: { opacity: 1, y: 0 }, viewport, transition: { duration: 0.7, delay, ease: EASE } })}
          >
            {/* Connector to the next phase */}
            {!last && (
              <>
                <motion.span
                  aria-hidden="true"
                  className="absolute top-12 -bottom-8 -left-[2.25rem] w-px text-forest/40 md:-bottom-10 xl:hidden"
                  style={dashedY}
                  initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                  {...drawIn(reduce, delay)}
                />
                <motion.span
                  aria-hidden="true"
                  className="absolute -top-[2.8125rem] -right-4 left-12 hidden h-px text-forest/40 xl:block"
                  style={dashedX}
                  initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
                  {...drawIn(reduce, delay)}
                />
              </>
            )}

            {/* Node */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-0 -left-14 flex size-10 items-center justify-center rounded-full font-display text-sm font-bold xl:-top-16 xl:left-0",
                first ? "bg-forest text-marigold" : "bg-ivory text-forest ring-1 ring-line-strong ring-inset",
              )}
            >
              {i + 1}
            </span>

            <div className="flex flex-wrap items-center gap-2 pt-1.5 xl:pt-4">
              <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
                Phase {i + 1}
                <span className="sr-only"> (planned)</span>
              </span>
              {phase.label && (
                <span className="inline-flex items-center rounded-full bg-forest px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-marigold xl:absolute xl:-top-[3.45rem] xl:left-[3.25rem] xl:ring-[6px] xl:ring-ivory">
                  {phase.label}
                </span>
              )}
            </div>
            <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-forest xl:text-[1.3125rem] xl:leading-snug">
              {phase.title}
            </h3>
            <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{phase.text}</p>
          </motion.li>
        );
      })}
    </ol>
  );
}
