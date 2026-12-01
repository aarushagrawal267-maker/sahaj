import Link from "next/link";
import { products } from "@/lib/products";
import { ProductIllustration } from "@/components/illustrations/products";
import { cn } from "@/lib/cn";

/**
 * Hero visual for /products: the six concepts on small plinth tiles,
 * each one a shortcut to its section further down the page.
 */
export function CollectionGrid({ className }: { className?: string }) {
  return (
    <nav aria-label="Jump to a design" className={cn("relative", className)}>
      <ul className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {products.map((p, i) => (
          <li key={p.slug} className={cn(i % 3 === 1 && "lg:translate-y-6")}>
            <Link
              href={`#${p.slug}`}
              className="group relative flex aspect-[4/5] min-h-min flex-col justify-between overflow-hidden rounded-[1.25rem] bg-ivory/80 p-2.5 ring-1 ring-line-strong/60 backdrop-blur-sm transition-[transform,box-shadow,background-color] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:bg-ivory hover:shadow-lift sm:rounded-[1.5rem] sm:p-3"
            >
              <span className="flex items-center justify-between font-display text-[0.6875rem] font-bold tracking-[0.12em] text-ink-muted tabular-nums">
                {p.index}
                <span
                  aria-hidden="true"
                  className={cn("size-1.5 rounded-full", p.stage === 0 ? "bg-steel-300" : "bg-marigold")}
                />
              </span>
              <span aria-hidden="true" className="relative mx-auto -my-1 block w-[92%]">
                <span className="absolute inset-x-[14%] bottom-[8%] h-[10%] rounded-[50%] bg-forest/10 blur-[6px]" />
                <ProductIllustration
                  slug={p.slug}
                  className="relative h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                />
              </span>
              <span className="font-display text-[0.75rem] leading-tight font-semibold tracking-[-0.01em] text-balance text-forest sm:text-[0.8125rem]">
                {p.name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-2 text-xs text-ink-muted lg:mt-10">
        <span aria-hidden="true" className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-marigold" /> Prototype concept
        </span>
        <span aria-hidden="true" className="text-line-strong">
          /
        </span>
        <span aria-hidden="true" className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-steel-300" /> Design concept
        </span>
        <span className="sr-only">
          Three designs are prototype concepts and three are design concepts. Illustrations are conceptual.
        </span>
      </p>
    </nav>
  );
}
