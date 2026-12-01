"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type Step = { title: string; text: string };

const C = 300; // centre
const R = 196; // ring radius

function polar(angleDeg: number, r = R) {
  const a = (angleDeg * Math.PI) / 180;
  // Rounded so server and client render identical path strings.
  return {
    x: Math.round((C + r * Math.cos(a)) * 100) / 100,
    y: Math.round((C + r * Math.sin(a)) * 100) / 100,
  };
}

/**
 * The continuous feedback loop as a ring diagram (desktop) with an ordered
 * list that is both the accessible alternative and the control. Hovering or
 * focusing a step highlights it; the loop steps through once when first seen.
 */
export function FeedbackLoop({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const touched = useRef(false);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, amount: 0.45 });
  const reduce = useReducedMotion();
  const n = steps.length;
  const step = 360 / n;

  // Cycle through the loop once, then rest on the first step. No autoplay loop.
  useEffect(() => {
    if (!inView || reduce) return;
    let i = 0;
    const id = window.setInterval(() => {
      if (touched.current) return window.clearInterval(id);
      i += 1;
      if (i > n) return window.clearInterval(id);
      setActive(i % n);
    }, 1100);
    return () => window.clearInterval(id);
  }, [inView, reduce, n]);

  const pick = (i: number) => {
    touched.current = true;
    setActive(i);
  };

  return (
    <div ref={wrap} className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
      {/* Ring diagram (decorative mirror of the list) */}
      <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-[44rem] lg:col-span-7 lg:block">
        <svg viewBox="-40 10 680 580" className="h-auto w-full overflow-visible">
          <circle cx={C} cy={C} r={R} fill="none" stroke="rgb(248 246 239 / 0.035)" strokeWidth="64" />
          <circle cx={C} cy={C} r={R} fill="none" stroke="rgb(248 246 239 / 0.12)" strokeWidth="1" />
          <circle cx={C} cy={C} r={R - 46} fill="none" stroke="rgb(248 246 239 / 0.06)" strokeDasharray="2 6" />
          {steps.map((_, i) => {
            const a0 = -90 + i * step + 11;
            const a1 = -90 + (i + 1) * step - 11;
            const p0 = polar(a0);
            const p1 = polar(a1);
            const tip = polar(a1 + 0.5);
            const back = polar(a1 - 3.5, R + 6);
            const back2 = polar(a1 - 3.5, R - 6);
            const lit = i === active;
            return (
              <g key={i}>
                <path
                  d={`M${p0.x} ${p0.y} A${R} ${R} 0 0 1 ${p1.x} ${p1.y}`}
                  fill="none"
                  stroke={lit ? "#E9BD63" : "rgb(248 246 239 / 0.32)"}
                  strokeWidth={lit ? 2.5 : 1.5}
                  strokeLinecap="round"
                  style={{ transition: "stroke 400ms" }}
                />
                <path
                  d={`M${back.x} ${back.y} L${tip.x} ${tip.y} L${back2.x} ${back2.y}`}
                  fill="none"
                  stroke={lit ? "#E9BD63" : "rgb(248 246 239 / 0.45)"}
                  strokeWidth={lit ? 2.5 : 1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: "stroke 400ms" }}
                />
              </g>
            );
          })}
          {steps.map((s, i) => {
            const ang = -90 + i * step;
            const p = polar(ang);
            const lp = polar(ang, R + 62);
            const cos = Math.cos((ang * Math.PI) / 180);
            const anchor = Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
            const isActive = i === active;
            return (
              <g key={s.title} onMouseEnter={() => pick(i)} style={{ cursor: "default" }}>
                <motion.circle
                  cx={p.x}
                  cy={p.y}
                  initial={false}
                  animate={{ r: isActive ? 38 : 29 }}
                  transition={{
                    duration: reduce ? 0 : 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  fill={isActive ? "#E9BD63" : "#24513F"}
                  stroke={isActive ? "#E9BD63" : "rgb(248 246 239 / 0.3)"}
                  strokeWidth="1.5"
                  style={{ transition: "fill 400ms" }}
                />
                <text
                  x={p.x}
                  y={p.y + 5}
                  textAnchor="middle"
                  className="font-display"
                  fontSize="15"
                  fontWeight="800"
                  fill={isActive ? "#0F2A22" : "#F8F6EF"}
                  style={{ transition: "fill 400ms" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </text>
                <text
                  x={lp.x}
                  y={lp.y + 7}
                  textAnchor={anchor}
                  className="font-display"
                  fontSize="20"
                  fontWeight="700"
                  fill={isActive ? "#E9BD63" : "rgb(248 246 239 / 0.75)"}
                  style={{ transition: "fill 400ms" }}
                >
                  {s.title}
                </text>
              </g>
            );
          })}
        </svg>
        {/* Centre read-out */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="flex w-[42%] flex-col items-center text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduce ? 0 : 0.3 }}
                className="flex flex-col items-center gap-2"
              >
                <span className="eyebrow text-marigold">Step {String(active + 1).padStart(2, "0")}</span>
                <span className="font-display text-2xl font-bold text-ivory xl:text-[1.75rem]">
                  {steps[active].title}
                </span>
                <span className="text-sm leading-relaxed text-ivory/70">{steps[active].text}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Ordered list: accessible alternative and the interactive control */}
      <ol className="relative flex flex-col lg:col-span-5">
        <span aria-hidden="true" className="absolute top-6 bottom-6 left-[1.375rem] w-px bg-ivory/15" />
        {steps.map((s, i) => {
          const isActive = i === active;
          return (
            <li key={s.title} className="relative">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                className={cn(
                  "flex w-full items-start gap-5 rounded-2xl py-3.5 pr-4 text-left transition-colors duration-300",
                  isActive ? "bg-ivory/[0.06]" : "hover:bg-ivory/[0.03]",
                )}
              >
                <span
                  className={cn(
                    "relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold tabular-nums ring-1 transition-colors duration-300",
                    isActive ? "bg-marigold text-forest-deep ring-marigold" : "bg-forest text-ivory ring-ivory/25",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-col gap-1 pt-1.5">
                  <span
                    className={cn(
                      "font-display text-lg font-bold transition-colors",
                      isActive ? "text-marigold" : "text-ivory",
                    )}
                  >
                    {s.title}
                  </span>
                  <span className="text-[0.9375rem] leading-relaxed text-ivory/70">{s.text}</span>
                </span>
              </button>
            </li>
          );
        })}
        <li aria-hidden="true" className="flex items-center gap-5 pt-2 pl-[0.6875rem] text-sm text-ivory/55">
          <svg viewBox="0 0 24 24" className="relative z-10 size-6 rounded-full bg-forest text-marigold" fill="none">
            <path d="M18 9a7 7 0 1 0 1 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M19 4v5h-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          …and back to Observe
        </li>
      </ol>
    </div>
  );
}
