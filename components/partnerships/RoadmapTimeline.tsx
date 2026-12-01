"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { cn } from "@/lib/cn";

export type RoadmapPhase = {
  title: string;
  text: string;
  /** Optional extra label shown alongside "Planned", e.g. "Starting point". */
  label?: string;
};

/**
 * Growth roadmap. The connecting line draws as the section scrolls through
 * the viewport and each phase reveals once. Vertical on small screens,
 * horizontal from `lg`. With reduced motion everything is shown statically.
 */
export function RoadmapTimeline({ phases }: { phases: RoadmapPhase[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <ol ref={ref} className="relative grid gap-10 pl-14 lg:grid-cols-5 lg:gap-6 lg:pt-16 lg:pl-0">
      {/* Track + drawn line — vertical (mobile) */}
      <div aria-hidden="true" className="absolute top-2 bottom-2 left-[1.1875rem] w-px bg-line-strong lg:hidden">
        <motion.div
          className="absolute inset-0 origin-top bg-forest"
          style={reduce ? undefined : { scaleY: progress }}
        />
      </div>
      {/* Track + drawn line — horizontal (desktop) */}
      <div aria-hidden="true" className="absolute top-[1.1875rem] right-0 left-0 hidden h-px bg-line-strong lg:block">
        <motion.div
          className="absolute inset-0 origin-left bg-forest"
          style={reduce ? undefined : { scaleX: progress }}
        />
      </div>

      {phases.map((phase, i) => {
        const first = i === 0;
        return (
          <motion.li
            key={phase.title}
            className="relative flex flex-col gap-4"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.7, delay: reduce ? 0 : 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Node */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute top-0 -left-14 flex size-10 items-center justify-center rounded-full font-display text-sm font-bold ring-[6px] ring-ivory lg:-top-16 lg:left-0",
                first ? "bg-forest text-marigold" : "bg-ivory text-forest ring-offset-0 outline outline-1 outline-line-strong",
              )}
            >
              {i + 1}
              {first && !reduce && (
                <span className="absolute inset-0 animate-ping rounded-full bg-forest/25 [animation-duration:2.6s]" />
              )}
            </span>

            <div className="flex flex-wrap items-center gap-2 pt-1.5 lg:pt-4">
              <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-subtle">
                Phase {i + 1}
              </span>
              <span aria-hidden="true" className="text-line-strong">
                ·
              </span>
              <span className="inline-flex items-center rounded-full bg-cream px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink-muted ring-1 ring-inset ring-line-strong">
                Planned
              </span>
              {phase.label && (
                <span className="inline-flex items-center rounded-full bg-forest px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-marigold lg:absolute lg:-top-[3.45rem] lg:left-[3.25rem] lg:ring-[6px] lg:ring-ivory">
                  {phase.label}
                </span>
              )}
            </div>
            <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-forest lg:text-[1.3125rem] lg:leading-snug">
              {phase.title}
            </h3>
            <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{phase.text}</p>
          </motion.li>
        );
      })}
    </ol>
  );
}
