import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { developmentStages, products } from "@/lib/products";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * The development-status legend that sits directly under the products hero.
 * Explains the four stages and shows, honestly, which designs sit where.
 */
export function StageLegend() {
  return (
    <section aria-labelledby="stages-title" className="relative pb-20 md:pb-28">
      <div className="container-page">
        <div className="grid gap-8 border-t border-line-strong/70 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-4 lg:col-span-4">
            <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              Development status
            </p>
            <h2 id="stages-title" className="font-display text-display-md font-bold text-forest">
              Four stages. Every design is still in the first two.
            </h2>
            <p className="max-w-md text-[0.9375rem] leading-relaxed text-ink-muted">
              Each design carries a label for how far it has actually progressed — so nothing on this page is mistaken
              for a finished product.
            </p>
          </Reveal>

          <ol className="relative grid gap-0 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {developmentStages.map((stage, i) => {
              const reached = products.some((p) => p.stage === i);
              const inStage = products.filter((p) => p.stage === i);
              return (
                <Reveal
                  as="li"
                  key={stage.key}
                  delay={0.06 * i}
                  className="relative flex gap-5 pb-8 last:pb-0 sm:flex-col sm:gap-4 sm:pr-6 sm:pb-10 lg:pb-0"
                >
                  {/* Track: vertical on phones, horizontal from sm up */}
                  <div aria-hidden="true" className="relative flex shrink-0 flex-col items-center sm:w-full sm:flex-row">
                    <span
                      className={cn(
                        "relative z-10 grid size-9 place-items-center rounded-full font-display text-xs font-bold tabular-nums",
                        reached
                          ? "bg-forest text-ivory shadow-[0_0_0_5px_var(--color-ivory)]"
                          : "bg-ivory text-ink-muted ring-1 ring-inset ring-line-strong shadow-[0_0_0_5px_var(--color-ivory)]",
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < developmentStages.length - 1 && (
                      <span
                        className={cn(
                          "absolute top-9 bottom-[-2rem] left-1/2 w-px -translate-x-1/2 sm:top-1/2 sm:right-[-1.5rem] sm:bottom-auto sm:left-9 sm:h-px sm:w-auto sm:translate-x-0",
                          i === 0 ? "bg-forest" : "border-l border-dashed border-line-strong sm:border-t sm:border-l-0",
                          i === 1 && "sm:hidden lg:block",
                        )}
                      />
                    )}
                  </div>

                  <div className="flex min-w-0 flex-col gap-2 pt-1.5 sm:pt-0">
                    <h3 className="font-display text-lg font-bold text-forest">{stage.label}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{stage.description}</p>
                    <div className="mt-2">
                      {inStage.length > 0 ? (
                        <ul aria-label={`Designs at the ${stage.label} stage`} className="flex flex-wrap gap-1.5">
                          {inStage.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`#${p.slug}`}
                                className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-cream px-2.5 text-xs font-semibold text-forest ring-1 ring-inset ring-line-strong/80 transition-colors hover:bg-sage"
                              >
                                <span className="tabular-nums text-ink-muted">{p.index}</span>
                                {p.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="inline-flex items-center gap-2 text-xs font-semibold text-ink-muted">
                          <span aria-hidden="true" className="size-1.5 rounded-full border border-ink-subtle" />
                          No design here yet
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <aside
            aria-label="Availability and safety"
            className="mt-12 flex flex-col gap-5 rounded-[var(--radius-card)] bg-forest p-6 text-ivory sm:flex-row sm:items-center sm:justify-between sm:p-8 md:mt-16 lg:px-10"
            data-tone="dark"
          >
            <div className="flex gap-4 sm:gap-5">
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-marigold/15 text-marigold"
              >
                <ShieldCheck className="size-5" />
              </span>
              <div className="flex flex-col gap-1.5">
                <p className="font-display text-lg leading-snug font-bold text-ivory md:text-xl">
                  No Sahaj Kit product has reached user testing or validation yet, and none is available to buy.
                </p>
                <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-ivory/75">
                  These are concepts. None should be used in real life until it has passed appropriate safety review and
                  supervised user testing — and suitability always depends on the person and the object.
                </p>
              </div>
            </div>
            <Link
              href="/safety"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full px-1 font-display text-[0.9375rem] font-semibold text-marigold underline decoration-marigold/40 decoration-2 underline-offset-4 hover:decoration-marigold sm:self-center"
            >
              Safety principles
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}
