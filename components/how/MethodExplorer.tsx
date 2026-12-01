"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Info } from "lucide-react";
import type { ProcessStep } from "@/lib/process";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

export type StageVisual = {
  /** The visual itself (server-rendered where possible). */
  node: ReactNode;
  /**
   * Optional alternative for small screens, where the stage visual is stacked
   * under its text — e.g. real HTML text instead of an SVG whose labels would
   * shrink below a legible size on a phone.
   */
  mobileNode?: ReactNode;
  /** Short caption shown under the visual. */
  caption: string;
};

/**
 * Four-stage scrollytelling explorer.
 * - Desktop: stage text scrolls on the left; a sticky panel on the right swaps
 *   its visual for the stage nearest the middle of the viewport.
 * - Mobile / no JS: every stage is stacked with its own visual. All text is
 *   always in the DOM; the sticky panel only adds emphasis.
 */
export function MethodExplorer({ steps, visuals }: { steps: ProcessStep[]; visuals: StageVisual[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLLIElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.index);
            if (!Number.isNaN(i)) setActive(i);
          }
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const total = String(steps.length).padStart(2, "0");

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-14 xl:gap-20">
      <ol className="flex flex-col gap-16 md:gap-20 lg:col-span-5 lg:gap-0 lg:pb-[8svh]">
        {steps.map((s, i) => (
          <li
            key={s.key}
            id={`stage-${s.key}`}
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="lg:flex lg:min-h-[86svh] lg:flex-col lg:justify-center lg:py-16"
          >
            <article aria-labelledby={`stage-${s.key}-title`} className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={cn(
                    "font-display text-[3.5rem] leading-none font-extrabold tracking-[-0.04em] text-forest tabular-nums transition-colors duration-500 md:text-[4.5rem]",
                    active === i ? "lg:text-forest" : "lg:text-sage-deep",
                  )}
                >
                  {s.number}
                </span>
                <span className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-ink-subtle tabular-nums">
                    Stage {s.number} / {total}
                  </span>
                  <Tag kind="approach">Proposed method</Tag>
                </span>
              </div>

              <h3 id={`stage-${s.key}-title`} className="font-display text-display-md font-bold text-forest">
                {s.stageTitle}
              </h3>
              <p className="max-w-xl text-lead text-ink-muted">{s.detail}</p>

              <div className="flex flex-col gap-3">
                <p className="eyebrow text-terracotta-ink">{s.listTitle}</p>
                <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {s.list.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-white/70 px-4 py-3 text-[0.9375rem] leading-snug text-ink ring-1 ring-line"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sage text-forest"
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {s.note && (
                <aside
                  aria-label="Important note about these measurements"
                  className="flex gap-4 rounded-[var(--radius-card)] bg-[#faefd6] p-5 ring-1 ring-marigold/50 md:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-forest text-marigold"
                  >
                    <Info className="size-5" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <p className="font-display font-bold text-forest">Not a clinical assessment</p>
                    <p className="text-[0.9375rem] leading-relaxed text-ink">{s.note}</p>
                  </div>
                </aside>
              )}

              {/* Mobile: the stage's own visual, stacked under its text */}
              <figure className="flex flex-col gap-3 lg:hidden">
                <div className="blueprint rounded-[var(--radius-card)] bg-cream/70 p-4 ring-1 ring-line sm:p-6">
                  {visuals[i]?.mobileNode ?? visuals[i]?.node}
                </div>
                <figcaption className="px-1 text-xs leading-relaxed text-ink-muted">{visuals[i]?.caption}</figcaption>
              </figure>
            </article>
          </li>
        ))}
      </ol>

      {/* Desktop: sticky visual panel */}
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-24 flex h-[calc(100svh-7.5rem)] max-h-[50rem] min-h-[36rem] flex-col py-2">
          <div className="blueprint relative flex flex-1 flex-col overflow-hidden rounded-[var(--radius-panel)] bg-cream/70 p-7 ring-1 ring-line xl:p-9">
            <nav aria-label="Method stages">
              <ol className="grid grid-cols-4 gap-2">
                {steps.map((s, i) => (
                  <li key={s.key}>
                    <a
                      href={`#stage-${s.key}`}
                      aria-current={active === i ? "step" : undefined}
                      className="group flex min-h-11 flex-col gap-2 rounded-lg pt-1"
                    >
                      <span className="relative h-1 overflow-hidden rounded-full bg-forest/10">
                        <span
                          className={cn(
                            "absolute inset-y-0 left-0 rounded-full bg-forest transition-[width] duration-700 ease-[var(--ease-out-soft)]",
                            i < active ? "w-full opacity-40" : i === active ? "w-full" : "w-0",
                          )}
                        />
                      </span>
                      <span className="flex items-baseline gap-2 xl:gap-2.5">
                        <span
                          className={cn(
                            "font-display text-sm font-extrabold tabular-nums transition-colors",
                            active === i ? "text-terracotta-ink" : "text-ink-subtle group-hover:text-forest",
                          )}
                        >
                          {s.number}
                        </span>
                        <span
                          className={cn(
                            "text-sm leading-snug font-semibold text-balance transition-colors",
                            active === i ? "text-forest" : "text-ink-subtle group-hover:text-forest",
                          )}
                        >
                          {s.title}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="relative mt-6 min-h-0 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={active}
                  className="absolute inset-0 flex flex-col"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.99 }}
                  transition={{
                    duration: reduce ? 0.01 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="flex min-h-0 flex-1 items-center justify-center">{visuals[active]?.node}</div>
                  <figcaption className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
                    <span aria-hidden="true" className="h-px w-5 bg-ink-subtle/50" />
                    {visuals[active]?.caption}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
