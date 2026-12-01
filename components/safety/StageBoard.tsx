import Link from "next/link";
import { developmentStages, products } from "@/lib/products";
import { ProductIllustration } from "@/components/illustrations/products";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Four-column board showing every product under its current development
 * stage. The "User testing" and "Validated" columns are intentionally empty.
 */
export function StageBoard() {
  return (
    <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {developmentStages.map((stage, i) => {
        const items = products.filter((p) => p.stage === i);
        const empty = items.length === 0;
        return (
          <Reveal
            as="li"
            key={stage.key}
            delay={i * 0.06}
            className={cn(
              "flex flex-col gap-5 rounded-[var(--radius-card)] p-5 md:p-6",
              empty ? "border border-dashed border-line-strong bg-transparent" : "bg-white/70 ring-1 ring-line shadow-soft",
            )}
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex size-7 items-center justify-center rounded-full font-display text-xs font-bold",
                      empty ? "text-ink-muted ring-1 ring-line-strong" : "bg-forest text-marigold",
                    )}
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-forest">{stage.label}</h3>
                </span>
                <span className="font-display text-sm font-semibold tabular-nums text-ink-muted">
                  {items.length}
                  <span className="sr-only"> {items.length === 1 ? "product" : "products"}</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">{stage.description}</p>
            </div>

            {empty ? (
              <div className="mt-auto flex min-h-16 items-center justify-center rounded-2xl bg-cream/50 px-4 py-4 text-center md:min-h-24 md:py-6">
                <p className="font-display text-sm font-semibold text-ink-muted">
                  None yet
                  <span className="mt-1 block font-sans text-xs font-normal text-ink-muted">
                    {i === 2 ? "No user testing has taken place." : "No product has reached this stage."}
                  </span>
                </p>
              </div>
            ) : (
              <ul className="mt-auto flex flex-col gap-2">
                {items.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products#${p.slug}`}
                      className="group flex min-h-14 items-center gap-3 rounded-2xl bg-ivory py-1.5 pr-4 pl-1.5 ring-1 ring-line transition-[box-shadow,background-color] duration-300 hover:bg-white hover:ring-line-strong"
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-cream">
                        <ProductIllustration slug={p.slug} className="h-auto w-10" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-display text-[0.9375rem] leading-snug font-semibold text-balance text-forest">{p.name}</span>
                        <span className="text-xs text-ink-muted">{p.category}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        );
      })}
    </ol>
  );
}
