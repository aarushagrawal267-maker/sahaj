import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Kind =
  | "research" // existing research
  | "approach" // our proposed approach
  | "concept" // conceptual product / illustration
  | "intended" // intended impact (not yet measured)
  | "future" // future possibility
  | "neutral";

const kinds: Record<Kind, string> = {
  research: "bg-sage text-forest ring-sage-deep",
  approach: "bg-forest/[0.06] text-forest ring-forest/15",
  concept: "bg-[#f6e3d9] text-terracotta-ink ring-terracotta/25",
  intended: "bg-[#faefd6] text-[#6e5313] ring-marigold/40",
  future: "bg-cream text-ink-muted ring-line-strong",
  neutral: "bg-ivory text-ink-muted ring-line-strong",
};

/**
 * Small label used to make the nature of a claim explicit:
 * existing research vs. our approach vs. concept vs. intended impact.
 */
export function Tag({ kind = "neutral", children, className }: { kind?: Kind; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] ring-1 ring-inset",
        kinds[kind],
        className,
      )}
    >
      {children}
    </span>
  );
}
