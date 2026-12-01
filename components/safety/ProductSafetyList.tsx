import Link from "next/link";
import { AlertTriangle, ArrowRight, Plus } from "lucide-react";
import { products } from "@/lib/products";
import { StatusBadge } from "@/components/ui/StatusBadge";

/**
 * Product-by-product safety summary as a native <details> accordion:
 * keyboard operable and readable without JavaScript.
 */
export function ProductSafetyList() {
  return (
    <div className="flex flex-col border-t border-line-strong/70">
      {products.map((p) => (
        <details key={p.slug} className="group border-b border-line-strong/70">
          <summary className="flex min-h-20 cursor-pointer list-none items-center gap-4 py-5 transition-colors hover:text-forest md:gap-6 md:py-6 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="w-8 shrink-0 font-display text-sm font-semibold tabular-nums text-terracotta-ink">
              {p.index}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
              <span className="font-display text-lg font-bold tracking-[-0.015em] text-forest md:text-xl">{p.name}</span>
              <span className="flex shrink-0 items-center gap-3">
                <StatusBadge stage={p.stage} />
                <span className="hidden text-sm whitespace-nowrap text-ink-muted sm:inline">
                  {p.safety.length} considerations
                </span>
              </span>
            </span>
            <span
              aria-hidden="true"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full ring-1 ring-line-strong transition-[transform,background-color] duration-300 ease-[var(--ease-out-soft)] group-open:rotate-45 group-open:bg-forest group-open:text-ivory group-open:ring-forest"
            >
              <Plus className="size-4" />
            </span>
          </summary>

          <div className="grid gap-6 pb-8 md:grid-cols-12 md:gap-10 md:pl-14">
            <div className="flex flex-col gap-4 md:col-span-5">
              <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                <span className="font-semibold text-forest">Status: </span>
                {p.status}
              </p>
              {p.importantNote && (
                <p className="flex gap-3 rounded-2xl bg-[#fbeee8] p-4 text-[0.9375rem] leading-relaxed text-ink ring-1 ring-terracotta/30">
                  <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-terracotta-ink" />
                  {p.importantNote}
                </p>
              )}
              <Link
                href={`/products#${p.slug}`}
                className="group/link inline-flex min-h-11 w-fit items-center gap-2 font-display text-[0.9375rem] font-semibold text-forest underline decoration-terracotta/50 decoration-2 underline-offset-4 hover:decoration-terracotta"
              >
                View the {p.name} concept
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover/link:translate-x-0.5" />
              </Link>
            </div>
            <div className="md:col-span-7">
              <p className="mb-3 eyebrow text-ink-muted">Must be addressed before any real-world use</p>
              <ul className="flex flex-col">
                {p.safety.map((s) => (
                  <li
                    key={s}
                    className="flex gap-3 border-t border-line py-3 text-[0.9375rem] leading-relaxed text-ink first:border-t-0 first:pt-0"
                  >
                    <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-terracotta" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
