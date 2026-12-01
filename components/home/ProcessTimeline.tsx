"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

export type TimelineStep = {
  number: string;
  key: string;
  title: string;
  summary: string;
  listTitle: string;
  list: string[];
  note?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Desktop: a horizontal track of four nodes (WAI-ARIA tabs) with an animated
 * progress line and a detail panel. Mobile: a vertical stepped list with
 * every summary visible. No autoplay.
 */
export function ProcessTimeline({
  steps,
  visuals,
}: {
  steps: TimelineStep[];
  visuals: ReactNode[];
}) {
  const [selected, setSelected] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const reduce = useReducedMotion();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const total = steps.length;

  const select = (i: number, focus = false) => {
    setInteracted(true);
    setSelected(i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % total;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (i - 1 + total) % total;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  const progress = total > 1 ? selected / (total - 1) : 0;

  return (
    <>
      {/* ---------------- Desktop / tablet ---------------- */}
      <div className="hidden md:block">
        <div
          role="tablist"
          aria-label="Our method, step by step"
          className="relative grid grid-cols-4"
        >
          {/* Track */}
          <div
            aria-hidden="true"
            className="absolute top-7 right-[12.5%] left-[12.5%] h-px bg-forest/15"
          >
            <motion.div
              className="absolute inset-y-[-1px] left-0 origin-left rounded-full bg-terracotta"
              style={{ width: "100%" }}
              initial={false}
              animate={{ scaleX: progress }}
              transition={reduce ? { duration: 0 } : { duration: 0.7, ease }}
            />
          </div>

          {steps.map((s, i) => {
            const active = i === selected;
            const done = i < selected;
            return (
              <button
                key={s.key}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`process-tab-${s.key}`}
                aria-selected={active}
                aria-controls={`process-panel-${s.key}`}
                tabIndex={active ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group relative flex flex-col items-center gap-4 rounded-2xl px-2 pb-2 text-center"
              >
                <span
                  className={cn(
                    "relative z-10 flex size-14 items-center justify-center rounded-full font-display text-sm font-bold tabular-nums transition-all duration-500 ease-[var(--ease-out-soft)]",
                    active
                      ? "scale-110 bg-forest text-marigold shadow-lift"
                      : done
                        ? "bg-terracotta text-white"
                        : "bg-ivory text-forest ring-1 ring-forest/20 group-hover:ring-forest/50",
                  )}
                >
                  {s.number}
                </span>
                <span
                  className={cn(
                    "font-display text-lg font-bold tracking-[-0.01em] transition-colors lg:text-xl",
                    active
                      ? "text-forest"
                      : "text-forest/80 group-hover:text-forest",
                  )}
                >
                  {s.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          {steps.map((s, i) => {
            const active = i === selected;
            const animateIn = active && interacted && !reduce;
            return (
              <div
                key={s.key}
                role="tabpanel"
                id={`process-panel-${s.key}`}
                aria-labelledby={`process-tab-${s.key}`}
                hidden={!active}
                tabIndex={0}
                className="rounded-[var(--radius-panel)]"
              >
                <motion.div
                  key={active ? "on" : "off"}
                  initial={animateIn ? { opacity: 0, y: 14 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease }}
                  className="grid overflow-hidden rounded-[var(--radius-panel)] bg-ivory shadow-soft ring-1 ring-line md:grid-cols-[1.1fr_1fr]"
                >
                  <div className="flex flex-col gap-6 p-9 lg:p-12">
                    <p className="font-display text-sm font-bold tracking-[0.14em] text-terracotta-ink tabular-nums">
                      STEP {s.number}{" "}
                      <span className="text-ink-subtle">
                        / {String(total).padStart(2, "0")}
                      </span>
                    </p>
                    <h3 className="font-display text-display-md font-bold text-forest">
                      {s.title}
                    </h3>
                    <p className="max-w-md text-lead text-ink-muted">
                      {s.summary}
                    </p>
                    <div className="mt-2 flex flex-col gap-3">
                      <p className="text-sm font-semibold text-forest">
                        {s.listTitle}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {s.list.map((item) => (
                          <li
                            key={item}
                            className="rounded-full bg-cream px-3.5 py-1.5 text-sm text-forest ring-1 ring-inset ring-line-strong/70"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {s.note && (
                      <p className="text-[0.8125rem] leading-snug text-ink-subtle">
                        {s.note}
                      </p>
                    )}
                  </div>
                  <div className="relative flex items-center justify-center bg-sage/60 p-8 lg:p-10">
                    <div
                      aria-hidden="true"
                      className="blueprint absolute inset-0 opacity-60"
                    />
                    <div className="relative w-full max-w-[22rem]">
                      {visuals[i]}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ---------------- Mobile: vertical stepped list ---------------- */}
      <ol className="relative flex flex-col gap-10 md:hidden">
        <span
          aria-hidden="true"
          className="absolute top-6 bottom-6 left-6 w-px bg-forest/15"
        />
        {steps.map((s) => (
          <li key={s.key} className="relative grid grid-cols-[3rem_1fr] gap-5">
            <span className="relative z-10 flex size-12 items-center justify-center rounded-full bg-forest font-display text-sm font-bold text-marigold tabular-nums">
              {s.number}
            </span>
            <div className="flex flex-col gap-2 pt-2.5">
              <h3 className="font-display text-xl font-bold text-forest">
                {s.title}
              </h3>
              <p className="text-base leading-relaxed text-ink-muted">
                {s.summary}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
