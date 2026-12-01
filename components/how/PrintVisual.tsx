"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const LAYERS = 16;
const LAYER_H = 11;
const BASE_Y = 352; // top of the build plate
const STEP = 0.16; // seconds per layer

/**
 * Stage 4 — a print head laying down layers of a terracotta grip sleeve.
 * Builds once when first seen; static and complete for reduced motion.
 * Explicit `initial` values (not initial={false}) keep the server HTML and the
 * first client render identical even when reduced motion is on.
 */
export function PrintVisual({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const done = reduce || inView;
  const topY = BASE_Y - LAYERS * LAYER_H;

  return (
    <svg ref={ref} viewBox="20 10 400 372" className={cn("h-auto w-full", className)} role="img">
      <title>Illustration: a 3D printer nozzle laying down layers of a terracotta grip sleeve.</title>

      {/* Frame */}
      <rect x="46" y="30" width="14" height="340" rx="5" fill="#24513F" />
      <rect x="380" y="30" width="14" height="340" rx="5" fill="#24513F" />
      <rect x="40" y="22" width="360" height="20" rx="7" fill="#173D32" />
      {/* Filament spool */}
      <circle cx="356" cy="76" r="22" fill="#F8F6EF" stroke="#173D32" strokeWidth="3" />
      <circle cx="356" cy="76" r="15" fill="#C77B5B" />
      <circle cx="356" cy="76" r="5" fill="#F8F6EF" stroke="#173D32" strokeWidth="2" />

      {/* Gantry (moves up with the print) */}
      <motion.g
        initial={{ y: BASE_Y - 222 }}
        animate={{ y: (done ? topY : BASE_Y) - 222 }}
        transition={reduce ? { duration: 0 } : { duration: LAYERS * STEP, ease: "linear", delay: 0.2 }}
      >
        <rect x="52" y="150" width="336" height="10" rx="5" fill="#59625E" />
        <motion.g
          initial={{ x: 0 }}
          animate={done && !reduce ? { x: [0, 64, -64, 0] } : { x: 0 }}
          transition={{
            duration: (LAYERS * STEP) / 3,
            repeat: reduce ? 0 : 2,
            ease: "easeInOut",
            delay: 0.2,
          }}
        >
          <rect x="184" y="132" width="72" height="50" rx="10" fill="#242A27" />
          <rect x="194" y="142" width="22" height="6" rx="3" fill="#E9BD63" />
          <path d="M206 182 L234 182 L226 204 L214 204 Z" fill="#A7AFAB" />
          <path d="M214 204 L226 204 L221 216 L219 216 Z" fill="#C5CBC8" />
          <circle cx="220" cy="220" r="3" fill="#C77B5B" />
        </motion.g>
      </motion.g>

      {/* Printed layers */}
      {Array.from({ length: LAYERS }).map((_, i) => {
        const y = BASE_Y - (i + 1) * LAYER_H;
        const inset = i === 0 ? 4 : i === LAYERS - 1 ? 6 : 0;
        return (
          <motion.rect
            key={i}
            x={130 + inset}
            y={y}
            width={180 - inset * 2}
            height={LAYER_H - 1}
            rx="5"
            fill={i % 2 ? "#C77B5B" : "#BB7051"}
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: done ? 1 : 0, scaleX: done ? 1 : 0.4 }}
            style={{
              transformOrigin: "220px center",
              transformBox: "view-box",
            }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, delay: 0.2 + i * STEP }}
          />
        );
      })}
      {/* Bore through the sleeve */}
      <motion.rect
        x="208"
        y={topY}
        width="24"
        height={LAYERS * LAYER_H}
        rx="4"
        fill="#9B5235"
        opacity="0.35"
        initial={{ opacity: 0 }}
        animate={{ opacity: done ? 0.35 : 0 }}
        transition={reduce ? { duration: 0 } : { duration: 0.6, delay: 0.2 + LAYERS * STEP }}
      />

      {/* Build plate */}
      <rect x="70" y={BASE_Y} width="300" height="14" rx="4" fill="#242A27" />
      <rect x="82" y={BASE_Y + 14} width="276" height="8" rx="3" fill="#59625E" />
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={86 + i * 26.8} x2={86 + i * 26.8} y1={BASE_Y + 3} y2={BASE_Y + 11} stroke="#545D59" />
      ))}
    </svg>
  );
}
