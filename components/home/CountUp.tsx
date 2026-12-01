"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

/**
 * Counts a published figure up from zero once, the first time it scrolls into
 * view, then stops for good. The server HTML already contains the final value
 * (for no-JS, search engines and screen readers); the animated digits are
 * hidden from assistive technology so only the final number is announced.
 */
export function CountUp({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (!inView) {
      el.textContent = "0";
      return;
    }
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = Math.round(v).toString();
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <>
      {/* The invisible final value reserves the width, so nothing shifts while counting. */}
      <span
        aria-hidden="true"
        className={cn("relative inline-block", className)}
      >
        <span className="invisible">{value}</span>
        <span
          ref={ref}
          className="absolute inset-y-0 right-0 whitespace-nowrap"
        >
          {value}
        </span>
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
