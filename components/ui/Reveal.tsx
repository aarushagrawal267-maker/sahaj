"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  /** Vertical offset in px before reveal. */
  y?: number;
  as?: "div" | "li" | "section" | "article" | "span";
};

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Fades and lifts content into view once, the first time it enters the
 * viewport. For people who prefer reduced motion, content is shown at once
 * with no movement.
 *
 * The same element is rendered on the server and the client in both cases
 * (the reduced-motion preference is only known in the browser), so hydration
 * always matches and nothing can be left stuck at opacity 0.
 */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: Props) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      {...(reduce
        ? { animate: { opacity: 1, y: 0 }, transition: { duration: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, margin: "0px 0px -12% 0px" },
            transition: { duration: 0.8, delay, ease: EASE },
          })}
    >
      {children}
    </Component>
  );
}
