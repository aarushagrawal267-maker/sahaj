import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Kind =
  | "research" // existing research
  | "approach" // our proposed approach
  | "concept" // conceptual product / illustration
  | "intended" // intended impact (not yet measured)
  | "future" // future possibility
  | "neutral";

/** For ivory, cream, sage and white surfaces. Every pairing meets WCAG AA for small text. */
const light: Record<Kind, string> = {
  research: "bg-sage text-forest ring-sage-deep",
  approach: "bg-forest/[0.06] text-forest ring-forest/15",
  concept: "bg-[#f6e3d9] text-terracotta-ink ring-terracotta/25",
  intended: "bg-[#faefd6] text-[#6e5313] ring-marigold/40",
  future: "bg-cream text-ink-muted ring-line-strong",
  neutral: "bg-ivory text-ink-muted ring-line-strong",
};

/** For forest / forest-deep surfaces. Every pairing meets WCAG AA for small text. */
const dark: Record<Kind, string> = {
  research: "bg-sage/[0.14] text-sage ring-sage/30",
  approach: "bg-ivory/10 text-ivory ring-ivory/20",
  concept: "bg-terracotta/20 text-[#f4cdbb] ring-terracotta/45",
  intended: "bg-marigold/[0.14] text-marigold ring-marigold/35",
  future: "bg-ivory/[0.05] text-ivory/80 ring-ivory/15",
  neutral: "bg-transparent text-ivory/80 ring-ivory/25",
};

/**
 * Small label used to make the nature of a claim explicit:
 * existing research vs. our approach vs. concept vs. intended impact.
 * Use `tone="dark"` on forest-coloured surfaces.
 */
export function Tag({
  kind = "neutral",
  tone = "light",
  children,
  className,
}: {
  kind?: Kind;
  tone?: "light" | "dark";
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] ring-1 ring-inset",
        tone === "dark" ? dark[kind] : light[kind],
        className,
      )}
    >
      {children}
    </span>
  );
}
