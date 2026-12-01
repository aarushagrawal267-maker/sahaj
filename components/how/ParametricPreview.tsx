"use client";

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { gripThicknesses } from "@/lib/products";
import { cn } from "@/lib/cn";

type Preference = "fuller" | "slimmer";

const MIN = 65;
const MAX = 95;
const PX = 3; // svg units per mm

/**
 * Illustrative "parametric preview": a slider and a grip-preference toggle
 * resize a grip sleeve outline with live dimension labels. The maths is a
 * simple demonstration of how a parametric model responds — not a fitting tool.
 */
export function ParametricPreview({ className }: { className?: string }) {
  const id = useId();
  const reduce = useReducedMotion();
  const [width, setWidth] = useState(80);
  const [pref, setPref] = useState<Preference>("fuller");

  const base = 20 + ((width - MIN) / (MAX - MIN)) * 12;
  const diameter = Math.round(Math.min(35, Math.max(18, base + (pref === "fuller" ? 3 : -3))));
  const length = Math.round(width + 14);
  const nearest = gripThicknesses.reduce((a, b) => (Math.abs(b.mm - diameter) < Math.abs(a.mm - diameter) ? b : a));

  const d = diameter * PX;
  const l = length * PX;
  const x0 = 112;
  const cy = 150;
  const top = cy - d / 2;
  const csx = 528;
  const t = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 170, damping: 24 };

  return (
    <div className={cn("flex h-full w-full flex-col gap-4", className)}>
      <div className="relative min-h-0 flex-1">
        <svg viewBox="0 0 600 300" className="h-full max-h-full w-full" role="img" aria-labelledby={`${id}-desc`}>
          <desc id={`${id}-desc`}>
            Illustrative grip sleeve on a spoon handle: {length} millimetres long and {diameter} millimetres in
            diameter.
          </desc>
          {/* Spoon: bowl and handle */}
          <ellipse cx="54" cy={cy} rx="40" ry="24" fill="#DDE1DF" stroke="#A7AFAB" strokeWidth="1.5" />
          <ellipse cx="48" cy={cy - 6} rx="18" ry="7" fill="#FFFFFF" opacity="0.7" />
          <rect x="90" y={cy - 4} width="380" height="8" rx="4" fill="#C5CBC8" stroke="#A7AFAB" />

          {/* Sleeve */}
          <motion.rect
            initial={false}
            animate={{ y: top, width: l, height: d, rx: d / 2 }}
            transition={t}
            x={x0}
            fill="#C77B5B"
          />
          <motion.rect
            initial={false}
            animate={{ y: top + d * 0.16, width: l - d * 0.5, height: d * 0.16, rx: d * 0.08 }}
            transition={t}
            x={x0 + d * 0.25}
            fill="#FFFFFF"
            opacity={0.18}
          />
          {/* Grip ribs */}
          {Array.from({ length: 9 }).map((_, i) => (
            <motion.line
              key={i}
              initial={false}
              animate={{ x1: x0 + (l * (i + 1)) / 10, x2: x0 + (l * (i + 1)) / 10, y1: top + 6, y2: top + d - 6 }}
              transition={t}
              stroke="#9B5235"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity={0.45}
            />
          ))}

          {/* Length dimension */}
          <motion.g initial={false} animate={{ y: cy + d / 2 + 26 }} transition={t}>
            <line x1={x0} x2={x0} y1={-8} y2={8} stroke="#173D32" strokeWidth="1.5" />
            <motion.line initial={false} animate={{ x2: x0 + l }} transition={t} x1={x0} y1={0} y2={0} stroke="#173D32" strokeWidth="1.5" />
            <motion.line initial={false} animate={{ x1: x0 + l, x2: x0 + l }} transition={t} y1={-8} y2={8} stroke="#173D32" strokeWidth="1.5" />
            <motion.g initial={false} animate={{ x: x0 + l / 2 }} transition={t}>
              <rect x="-50" y="-13" width="100" height="26" rx="13" fill="#173D32" />
              <text x="0" y="5" textAnchor="middle" className="font-display fill-ivory" fontSize="13" fontWeight="700">
                L {length} mm
              </text>
            </motion.g>
          </motion.g>

          {/* Cross-section */}
          <text x={csx} y="44" textAnchor="middle" className="font-sans fill-ink" fontSize="11" opacity="0.7">
            Cross-section
          </text>
          <circle cx={csx} cy={cy} r={(35 * PX) / 2} fill="none" stroke="#CFC8B8" strokeDasharray="3 4" />
          <motion.circle initial={false} animate={{ r: d / 2 }} transition={t} cx={csx} cy={cy} fill="#C77B5B" />
          <circle cx={csx} cy={cy} r="5" fill="#C5CBC8" stroke="#A7AFAB" />
          <motion.g initial={false} animate={{ y: cy + d / 2 + 26 }} transition={t}>
            <rect x={csx - 44} y="-13" width="88" height="26" rx="13" fill="#E9BD63" />
            <text x={csx} y="5" textAnchor="middle" className="font-display fill-forest" fontSize="13" fontWeight="800">
              Ø {diameter} mm
            </text>
          </motion.g>
        </svg>
      </div>

      <div className="grid gap-4 rounded-2xl bg-white/85 p-4 ring-1 ring-line sm:grid-cols-[1fr_auto] sm:items-end">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <label htmlFor={`${id}-width`} className="text-sm font-semibold text-forest">
              Hand width across knuckles
            </label>
            <output htmlFor={`${id}-width`} className="font-display text-sm font-bold text-forest tabular-nums">
              {width} mm
            </output>
          </div>
          <input
            id={`${id}-width`}
            type="range"
            min={MIN}
            max={MAX}
            step={1}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            aria-valuetext={`${width} millimetres`}
            className="h-11 w-full cursor-pointer accent-forest"
          />
        </div>
        <fieldset className="flex flex-col gap-1.5">
          <legend className="mb-1.5 text-sm font-semibold text-forest">Grip preference</legend>
          <div className="inline-flex rounded-full bg-cream p-1 ring-1 ring-line-strong/70">
            {(["fuller", "slimmer"] as const).map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={pref === p}
                onClick={() => setPref(p)}
                className={cn(
                  "h-11 rounded-full px-4 text-sm font-semibold transition-colors duration-300",
                  pref === p ? "bg-forest text-ivory shadow-soft" : "text-ink-muted hover:text-forest",
                )}
              >
                {p === "fuller" ? "Fuller" : "Slimmer"}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="text-xs leading-relaxed text-ink-muted sm:col-span-2" aria-live="polite">
          Nearest printed reference circle: <strong className="font-semibold text-forest">{nearest.mm} mm ({nearest.label.toLowerCase()})</strong>. The numbers here are a demonstration, not a recommendation.
        </p>
      </div>
    </div>
  );
}
