"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * On phones, wide diagrams are shown at a readable size inside a sideways
 * scrolling strip (with snap points at start / middle / end) instead of being
 * shrunk until their labels are unreadable. From `sm` up the strip is inert
 * and the diagram simply fits its column.
 *
 * The strip is only made keyboard-focusable while it actually scrolls, so
 * desktop keyboard users don't meet a pointless tab stop.
 */
export function DiagramScroller({
  children,
  label,
  minWidthClass,
}: {
  children: ReactNode;
  label: string;
  /** Tailwind min-width for phones, e.g. "min-w-[36rem]". Removed from `sm` up. */
  minWidthClass: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScrollable(el.scrollWidth > el.clientWidth + 4);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <div
        ref={ref}
        role={scrollable ? "region" : undefined}
        aria-label={scrollable ? `${label} (scrolls sideways)` : undefined}
        tabIndex={scrollable ? 0 : undefined}
        className={cn(
          "-mx-4 snap-x snap-mandatory overflow-x-auto overscroll-x-contain px-4 [scrollbar-width:none] sm:mx-0 sm:snap-none sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden",
          "rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
        )}
      >
        <div className={cn("relative sm:min-w-0", minWidthClass)}>
          {/* Snap targets: start, middle and end of the diagram */}
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px snap-start sm:hidden" />
          <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px snap-center sm:hidden" />
          <span aria-hidden="true" className="absolute inset-y-0 right-0 w-px snap-end sm:hidden" />
          {children}
        </div>
      </div>
      <p aria-hidden="true" className="flex items-center gap-2 text-xs font-medium text-ink-muted sm:hidden">
        <MoveHorizontal className="size-4" />
        Swipe to see the whole diagram
      </p>
    </div>
  );
}
