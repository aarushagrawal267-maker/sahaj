import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Compact, reusable development & safety disclosure. Use wherever products
 * are presented. The full principles live on /safety.
 */
export function SafetyDisclosure({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <aside
      aria-label="Development and safety disclosure"
      className={cn(
        "flex flex-col gap-4 rounded-[var(--radius-card)] p-6 sm:flex-row sm:gap-5 md:p-8",
        dark ? "bg-ivory/[0.06] text-ivory ring-1 ring-ivory/12" : "bg-cream text-ink ring-1 ring-line-strong/70",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-flex size-11 shrink-0 items-center justify-center rounded-2xl",
          dark ? "bg-marigold/15 text-marigold" : "bg-forest text-marigold",
        )}
      >
        <ShieldCheck className="size-5" />
      </span>
      <div className="flex flex-col gap-2">
        <p className={cn("font-display text-lg font-bold", dark ? "text-ivory" : "text-forest")}>
          Concepts in development — not approved products
        </p>
        <p className={cn("max-w-3xl text-[0.9375rem] leading-relaxed", dark ? "text-ivory/75" : "text-ink-muted")}>
          Every Sahaj Kit design is a concept or prototype concept. None is clinically validated, certified or available
          to buy, and none should be used in real life until it has passed appropriate safety review and user testing.
          Suitability always depends on the individual and the household object.
        </p>
        <Link
          href="/safety"
          className={cn(
            "mt-1 w-fit text-[0.9375rem] font-semibold underline decoration-2 underline-offset-4",
            dark ? "text-marigold hover:text-ivory" : "text-forest decoration-terracotta/60 hover:decoration-terracotta",
          )}
        >
          Our safety & transparency principles
        </Link>
      </div>
    </aside>
  );
}
