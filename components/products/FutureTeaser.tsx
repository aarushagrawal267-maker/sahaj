import { futureCategories } from "@/lib/products";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

/** "What's next": possible future categories — explicitly not in development. */
export function FutureTeaser() {
  return (
    <section aria-labelledby="whats-next-title" className="section-y">
      <div className="container-page flex flex-col gap-12 md:gap-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="flex max-w-2xl flex-col gap-5">
            <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              What’s next
            </p>
            <h2 id="whats-next-title" className="font-display text-display-lg font-bold text-forest">
              The house is full of small handles.
            </h2>
            <p className="text-lead text-ink-muted">
              These are directions we would like to explore once the first six concepts have been properly tested. None
              of them is being designed yet.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/partnerships#future" variant="secondary" arrow>
              Future directions
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-[var(--radius-card)] bg-line-strong/70 ring-1 ring-line-strong/70 sm:grid-cols-2 lg:grid-cols-5">
          {futureCategories.map((c, i) => (
            <Reveal as="li" key={c.name} delay={0.05 * i} className="flex flex-col gap-4 bg-ivory p-6 sm:min-h-56 sm:last:col-span-2 lg:min-h-64 lg:last:col-span-1">
              <span
                aria-hidden="true"
                className="hidden size-10 rounded-full border border-dashed border-line-strong bg-cream/60 sm:block"
              />
              <div className="flex flex-col gap-2 sm:mt-6">
                <h3 className="font-display text-lg leading-snug font-bold text-forest">{c.name}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{c.note}</p>
              </div>
              <div className="mt-auto flex flex-col gap-2 border-t border-dashed border-line-strong pt-4">
                <Tag kind="future">Future possibility</Tag>
                <p className="text-xs font-medium text-ink-muted">Not in development yet</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
