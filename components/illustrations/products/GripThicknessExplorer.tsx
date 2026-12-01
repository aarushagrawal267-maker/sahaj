"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { gripThicknesses } from "@/lib/products";
import { cn } from "@/lib/cn";
import {
  GRIP_OBJECT_TONE,
  GRIP_TONES,
  GripDefs,
  GripObjectArt,
  GripObjectGlyph,
  SLEEVE_LEN,
  SLEEVE_MAX_R,
  SLEEVE_TOP,
  sleeveScale,
  type GripObject,
  type GripThickness,
  type ScaleGroup,
} from "./ThickGrips";

/**
 * Interactive explorer for the four grip-sleeve thicknesses.
 * One object at a time, drawn large; a segmented radiogroup picks the
 * thickness and a small fitting-template row shows all four circles to scale.
 */

const OBJECTS: { key: GripObject; label: string }[] = [
  { key: "spoon", label: "Spoon" },
  { key: "pen", label: "Pen" },
  { key: "toothbrush", label: "Toothbrush" },
];

const SPRING = { type: "spring", stiffness: 170, damping: 22, mass: 0.9 } as const;
const INSTANT = { duration: 0 } as const;

/** Sleeve scale that animates between thicknesses. */
const AnimatedScale: ScaleGroup = ({ k, children }) => {
  const reduce = useReducedMotion();
  return (
    <motion.g
      initial={false}
      animate={{ scaleX: k }}
      transition={reduce ? INSTANT : SPRING}
      style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}
    >
      {children}
    </motion.g>
  );
};

const ANGLE = 50; // object tilt, degrees (head to the upper right)
const DIM_Y = SLEEVE_TOP + SLEEVE_LEN + 22; // dimension line, local space

/* ------------------------------------------------------------------ */
/* Large visual                                                        */
/* ------------------------------------------------------------------ */

function Stage({ id, object, mm }: { id: string; object: GripObject; mm: GripThickness }) {
  const reduce = useReducedMotion();
  const k = sleeveScale(mm);
  const half = SLEEVE_MAX_R * 0.9 * k; // sleeve half-width at its foot
  const t = reduce ? INSTANT : SPRING;
  // The label sits just below the lower end of the (widest) dimension line,
  // fixed so it doesn't drift while the sleeve animates.
  const rad = (ANGLE * Math.PI) / 180;
  const endX = SLEEVE_MAX_R * 0.9 * Math.cos(rad) - DIM_Y * Math.sin(rad);
  const endY = SLEEVE_MAX_R * 0.9 * Math.sin(rad) + DIM_Y * Math.cos(rad);
  const lx = endX + 12;
  const lyy = endY + 22;

  return (
    <svg viewBox="-196 -178 392 362" className="block h-auto w-full" aria-hidden="true" focusable="false">
      <GripDefs id={id} />
      <defs>
        <marker
          id={`${id}-arr`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5" fill="none" stroke="#173D32" strokeWidth="1.5" />
        </marker>
      </defs>

      <ellipse cx="30" cy="156" rx="150" ry="11" fill={`url(#${id}-floor)`} />

      <g transform={`rotate(${ANGLE})`}>
        <AnimatePresence initial={false}>
          <motion.g
            key={object}
            initial={{ opacity: 0, y: reduce ? 0 : -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 18 }}
            transition={reduce ? INSTANT : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <GripObjectArt id={id} object={object} k={k} Scale={AnimatedScale} />
          </motion.g>
        </AnimatePresence>

        {/* dimension across the sleeve foot */}
        <g stroke="#173D32" fill="none" strokeWidth="1.3">
          <motion.line
            initial={false}
            animate={{ x1: -half, x2: -half }}
            transition={t}
            y1={SLEEVE_TOP + SLEEVE_LEN + 6}
            y2={DIM_Y + 8}
            strokeOpacity="0.5"
          />
          <motion.line
            initial={false}
            animate={{ x1: half, x2: half }}
            transition={t}
            y1={SLEEVE_TOP + SLEEVE_LEN + 6}
            y2={DIM_Y + 8}
            strokeOpacity="0.5"
          />
          <motion.line
            initial={false}
            animate={{ x1: -half + 1, x2: half - 1 }}
            transition={t}
            y1={DIM_Y}
            y2={DIM_Y}
            markerStart={`url(#${id}-arr)`}
            markerEnd={`url(#${id}-arr)`}
          />
        </g>
      </g>

      <text
        x={lx}
        y={lyy}
        textAnchor="start"
        fontSize="22"
        fontWeight="700"
        fill="#173D32"
        style={{ fontFamily: "var(--font-display), ui-sans-serif, system-ui, sans-serif" }}
      >
        Ø {mm} mm
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Fitting-template row: all four circles at relative scale            */
/* ------------------------------------------------------------------ */

function TemplateRow({ mm, object }: { mm: GripThickness; object: GripObject }) {
  const tone = GRIP_TONES[GRIP_OBJECT_TONE[object]];
  const f = 0.8; // radius per mm (relative scale only)
  return (
    <svg viewBox="0 0 320 96" className="block h-auto w-full" aria-hidden="true" focusable="false">
      {gripThicknesses.map((g, i) => {
        const cx = 40 + i * 80;
        const r = g.mm * f;
        const on = g.mm === mm;
        return (
          <g key={g.mm}>
            <circle cx={cx} cy={38} r={r} fill="#173D32" fillOpacity="0.05" />
            <circle
              cx={cx}
              cy={38}
              r={r}
              style={{
                fill: on ? tone.base : "transparent",
                stroke: on ? tone.deep : "#173D32",
                strokeOpacity: on ? 0.6 : 0.45,
                transition: "fill 300ms, stroke 300ms, stroke-opacity 300ms",
              }}
              strokeWidth="1.3"
              strokeDasharray={on ? undefined : "3 3"}
            />
            {on && <circle cx={cx - r * 0.3} cy={38 - r * 0.32} r={r * 0.28} fill="#FFFFFF" opacity="0.35" />}
            <path d={`M ${cx - 3} 38 H ${cx + 3} M ${cx} 35 V 41`} stroke="#173D32" strokeOpacity="0.5" strokeWidth="1" />
            <text
              x={cx}
              y={90}
              textAnchor="middle"
              fontSize="13"
              fontWeight={on ? 700 : 500}
              fill={on ? "#173D32" : "#545D59"}
            >
              {g.mm}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

function ThicknessRadios({
  value,
  onChange,
  labelledBy,
}: {
  value: GripThickness;
  onChange: (mm: GripThickness) => void;
  labelledBy: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const pillId = useId();
  const index = gripThicknesses.findIndex((g) => g.mm === value);

  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = gripThicknesses.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(gripThicknesses[next].mm);
    refs.current[next]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelledBy}
      onKeyDown={move}
      className="grid grid-cols-4 gap-1 rounded-2xl bg-white/60 p-1 ring-1 ring-forest/10 backdrop-blur-sm"
    >
      {gripThicknesses.map((g, i) => {
        const on = g.mm === value;
        return (
          <button
            key={g.mm}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={`${g.label}, ${g.mm} millimetres`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(g.mm)}
            className={cn(
              "relative flex min-h-14 flex-col items-center justify-center rounded-xl px-1 py-2 text-center transition-colors duration-300",
              on ? "text-ivory" : "text-forest hover:bg-white/70",
            )}
          >
            {on && (
              <motion.span
                layoutId={pillId}
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-forest shadow-soft"
                transition={reduce ? INSTANT : { type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className={cn("relative text-[0.75rem] leading-tight", on ? "text-sage" : "text-ink-muted")}>
              {g.label}
            </span>
            <span className="relative font-display text-[0.95rem] font-bold leading-tight tabular-nums">
              {g.mm} mm
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ObjectSwitch({
  value,
  onChange,
  labelledBy,
}: {
  value: GripObject;
  onChange: (o: GripObject) => void;
  labelledBy: string;
}) {
  return (
    <div role="group" aria-labelledby={labelledBy} className="flex flex-wrap gap-2">
      {OBJECTS.map((o) => {
        const on = o.key === value;
        const tone = GRIP_TONES[GRIP_OBJECT_TONE[o.key]];
        return (
          <button
            key={o.key}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.key)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium min-[420px]:pl-2.5 transition-all duration-300 ease-[var(--ease-out-soft)]",
              on
                ? "bg-white text-forest shadow-soft ring-1 ring-forest/15"
                : "bg-white/40 text-ink-muted ring-1 ring-forest/10 hover:bg-white/70 hover:text-forest",
            )}
          >
            <span
              className="hidden size-7 place-items-center rounded-full transition-colors duration-300 min-[420px]:grid"
              style={{ backgroundColor: on ? tone.base : "rgba(23,61,50,0.06)", color: on ? tone.deep : "currentColor" }}
            >
              <GripObjectGlyph object={o.key} className="size-4" />
            </span>
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function Label({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className="eyebrow mb-3 text-ink-muted">
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Explorer                                                            */
/* ------------------------------------------------------------------ */

export function GripThicknessExplorer({ className }: { className?: string }) {
  const [mm, setMm] = useState<GripThickness>(30);
  const [object, setObject] = useState<GripObject>("spoon");
  // A fixed id base (the explorer appears once per page). useId() would be
  // tied to the shape of the tree above, which can differ between the server
  // render and hydration (e.g. reduced-motion wrappers), and every SVG gradient
  // id below would then mismatch.
  const uid = "grip-explorer";
  const thicknessLabel = `${uid}-thickness`;
  const objectLabel = `${uid}-object`;
  const current = gripThicknesses.find((g) => g.mm === mm) ?? gripThicknesses[2];
  const objectName = OBJECTS.find((o) => o.key === object)?.label ?? "";

  return (
    <div className={cn("grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14", className)}>
      <figure className="relative">
        <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-white/45 ring-1 ring-forest/10">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-60" />
          <div className="relative px-4 pt-6 pb-2 sm:px-10 sm:pt-10">
            <Stage id={`${uid}-stage`} object={object} mm={mm} />
          </div>
        </div>
        <figcaption className="sr-only">
          {objectName} with a {current.label.toLowerCase()} {mm} millimetre grip sleeve (illustrative).
        </figcaption>
      </figure>

      <div className="min-w-0">
        <p className="eyebrow text-ink-muted">Sleeve diameter</p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <span className="font-display text-display-lg font-bold text-forest tabular-nums">
            {mm}
            <span className="ml-1.5 text-[0.45em] font-semibold tracking-normal text-ink-muted">mm</span>
          </span>
          <span className="relative -top-1.5 rounded-full bg-sage px-3 py-1 font-display text-sm font-semibold text-forest">
            {current.label}
          </span>
        </p>

        <div className="mt-6">
          <Label id={thicknessLabel}>Choose a thickness</Label>
          <ThicknessRadios value={mm} onChange={setMm} labelledBy={thicknessLabel} />
        </div>

        <div className="mt-6">
          <Label id={objectLabel}>Everyday object</Label>
          <ObjectSwitch value={object} onChange={setObject} labelledBy={objectLabel} />
        </div>

        <div className="mt-7 rounded-2xl border border-dashed border-forest/25 bg-white/50 px-4 pt-4 pb-3">
          <div className="flex items-baseline justify-between gap-3">
            <p className="eyebrow text-ink-muted">Fitting template</p>
            <p className="text-xs text-ink-muted">Relative scale, mm</p>
          </div>
          <div className="mx-auto mt-2 max-w-[22rem]">
            <TemplateRow mm={mm} object={object} />
          </div>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-ink-muted">
          Illustrative sizes. Final dimensions are chosen during fitting and testing.
        </p>
      </div>
    </div>
  );
}
