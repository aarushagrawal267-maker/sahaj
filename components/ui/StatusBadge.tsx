import { developmentStages, type DevelopmentStageIndex } from "@/lib/products";
import { cn } from "@/lib/cn";

/** Compact pill showing a product's development stage. */
export function StatusBadge({
  stage,
  tone = "light",
  className,
}: {
  stage: DevelopmentStageIndex;
  tone?: "light" | "dark";
  className?: string;
}) {
  const s = developmentStages[stage];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        tone === "dark" ? "bg-ivory/10 text-ivory ring-1 ring-inset ring-ivory/15" : "bg-cream text-forest ring-1 ring-inset ring-line-strong",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("size-1.5 rounded-full", stage === 0 ? "bg-steel-400" : "bg-marigold ring-2 ring-marigold/30")}
      />
      {s.label}
    </span>
  );
}

/**
 * Four-step meter showing where a product sits in the development path.
 * Makes it visually explicit that nothing has reached "Validated".
 */
export function StageMeter({
  stage,
  tone = "light",
  className,
}: {
  stage: DevelopmentStageIndex;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("w-full", className)}>
      <p className="sr-only">
        Development stage {stage + 1} of {developmentStages.length}: {developmentStages[stage].label}.
      </p>
      <ol aria-hidden="true" className="grid grid-cols-4 gap-1.5">
        {developmentStages.map((s, i) => (
          <li key={s.key} className="flex flex-col gap-2">
            <span
              className={cn(
                "h-1.5 rounded-full",
                i <= stage ? (dark ? "bg-marigold" : "bg-forest") : dark ? "bg-ivory/15" : "bg-line-strong/70",
              )}
            />
            <span
              className={cn(
                "text-[0.6875rem] leading-tight font-medium",
                i === stage
                  ? dark
                    ? "text-ivory"
                    : "text-forest"
                  : dark
                    ? "text-ivory/60"
                    : "text-ink-subtle",
              )}
            >
              {s.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
