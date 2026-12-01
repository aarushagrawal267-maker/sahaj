import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { developmentStages, type Product } from "@/lib/products";
import { StatusBadge, StageMeter } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { productVisuals } from "./productVisuals";

type Tint = "ivory" | "sage" | "cream";

const tints: Record<Tint, { section: string; panel: string; card: string; rule: string }> = {
  ivory: { section: "bg-ivory", panel: "bg-cream", card: "bg-cream/60", rule: "border-line-strong/70" },
  sage: { section: "bg-sage/55", panel: "bg-ivory", card: "bg-ivory/70", rule: "border-forest/15" },
  cream: { section: "bg-cream/70", panel: "bg-ivory", card: "bg-ivory/70", rule: "border-line-strong" },
};

const CAPTION = "Conceptual illustration — not a photograph of a tested product.";

export function ProductSection({ product, position, tint }: { product: Product; position: number; tint: Tint }) {
  const p = product;
  const t = tints[tint];
  const flip = position % 2 === 1;
  const visuals = productVisuals[p.slug];
  const titleId = `${p.slug}-title`;

  return (
    <section
      id={p.slug}
      aria-labelledby={titleId}
      className={cn("relative scroll-mt-[8.5rem] py-20 md:py-28 lg:scroll-mt-[9rem] xl:py-32", t.section)}
    >
      <div className="container-page flex flex-col gap-14 md:gap-20">
        {/* A — introduction + hero render */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className={cn("flex flex-col gap-6 lg:col-span-5", flip && "lg:order-2 lg:col-start-8")}>
            <Reveal className="flex flex-col gap-5">
              <p className="eyebrow inline-flex items-center gap-3 text-terracotta-ink">
                <span className="tabular-nums">{p.index}</span>
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                {p.category}
              </p>
              <h2 id={titleId} className="font-display text-display-lg font-bold text-forest">
                {p.name}
              </h2>
              <p className="max-w-md text-lead text-ink-muted">{p.purpose}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className={cn("flex flex-col gap-4 rounded-[1.25rem] p-5 ring-1 ring-inset ring-line-strong/60", t.card)}>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge stage={p.stage} />
                  <Tag kind="concept">Not for sale</Tag>
                </div>
                <StageMeter stage={p.stage} />
                <p className="text-sm leading-relaxed text-ink-muted">{p.status}</p>
              </div>
            </Reveal>

            {p.importantNote && (
              <Reveal delay={0.12}>
                <div
                  role="note"
                  aria-label="Important safety note"
                  className="flex gap-4 rounded-[1.25rem] border-l-4 border-terracotta-ink bg-cream p-5 ring-1 ring-inset ring-line-strong/60"
                >
                  <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-terracotta-ink" />
                  <div className="flex flex-col gap-1.5">
                    <p className="eyebrow text-terracotta-ink">Important</p>
                    <p className="text-[0.9375rem] leading-relaxed font-medium text-ink">{p.importantNote}</p>
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={0.1} className={cn("lg:col-span-7", flip && "lg:order-1 lg:col-start-1")}>
            <figure className="flex flex-col gap-3">
              <div
                className={cn(
                  "relative isolate aspect-square overflow-hidden rounded-[var(--radius-panel)] sm:aspect-[5/4]",
                  t.panel,
                )}
              >
                <div aria-hidden="true" className="blueprint absolute inset-0 -z-10 opacity-70" />
                {/* Plinth */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-[16%] bottom-[9%] -z-10 h-[18%] rounded-[50%] bg-gradient-to-b from-forest/[0.07] to-forest/[0.02] ring-1 ring-forest/[0.06]"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-5 font-display text-[clamp(4rem,9vw,8.5rem)] leading-none font-extrabold tracking-[-0.05em] text-transparent tabular-nums [-webkit-text-stroke:1.25px_rgb(23_61_50/0.16)] sm:top-7",
                    flip ? "right-6 sm:right-8" : "left-6 sm:left-8",
                  )}
                >
                  {p.index}
                </span>
                <div className="absolute inset-0 flex items-center justify-center p-[8%] sm:p-[6%]">
                  <div className="w-[82%] max-w-[30rem] sm:w-[68%]">{visuals.render}</div>
                </div>
              </div>
              <figcaption className="px-2 text-xs text-ink-muted">{CAPTION}</figcaption>
            </figure>
          </Reveal>
        </div>

        {/* B — product-specific diagram */}
        <Reveal>
          <figure
            className={cn(
              "grid gap-6 overflow-hidden rounded-[var(--radius-card)] p-5 sm:gap-8 sm:rounded-[var(--radius-panel)] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12",
              t.panel,
            )}
          >
            <figcaption className={cn("order-2 flex flex-col gap-3 lg:col-span-4", !flip && "lg:order-1")}>
              <Tag kind="concept">{visuals.diagram.label}</Tag>
              <span className="block font-display text-display-md font-bold text-forest">{visuals.diagram.title}</span>
              <span className="block text-[0.9375rem] leading-relaxed text-ink-muted">{visuals.diagram.text}</span>
              <span className="mt-2 block border-t border-line-strong/70 pt-3 text-xs text-ink-muted">{CAPTION}</span>
            </figcaption>
            <div className={cn("order-1 -mx-1 sm:mx-0 lg:col-span-8", !flip && "lg:order-2")}>{visuals.diagram.node}</div>
          </figure>
        </Reveal>

        {/* C — specification */}
        <Reveal>
          <div className="flex flex-col gap-6">
            <h3 className="eyebrow text-forest">Concept specification</h3>
            <dl className={cn("border-b", t.rule)}>
              <SpecRow label="Intended problem" rule={t.rule}>
                <p className="max-w-3xl text-base leading-relaxed text-ink md:text-[1.0625rem]">{p.problem}</p>
              </SpecRow>

              <SpecRow label="How the concept works" rule={t.rule}>
                <p className="max-w-3xl text-base leading-relaxed text-ink md:text-[1.0625rem]">{p.concept}</p>
                <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                  {p.howItWorks.map((step, i) => (
                    <li
                      key={step.title}
                      className={cn("flex flex-col gap-2 rounded-[1.25rem] p-5 ring-1 ring-inset ring-line-strong/60", t.card)}
                    >
                      <span className="flex items-center gap-3">
                        <span className="grid size-8 place-items-center rounded-full bg-forest font-display text-xs font-bold text-ivory tabular-nums">
                          {i + 1}
                        </span>
                        <span className="font-display text-base font-bold text-forest">{step.title}</span>
                      </span>
                      <span className="text-sm leading-relaxed text-ink-muted">{step.text}</span>
                    </li>
                  ))}
                </ol>
              </SpecRow>

              <SpecRow label="Relevant household object" rule={t.rule}>
                <p className="font-display text-lg font-semibold text-forest">{p.householdObject}</p>
              </SpecRow>

              <SpecRow label="Personalisation possibilities" rule={t.rule}>
                <ul className="grid gap-x-8 gap-y-3 md:grid-cols-3">
                  {p.personalisation.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
                      <span aria-hidden="true" className="mt-[0.6rem] h-px w-3 shrink-0 bg-terracotta" />
                      {item}
                    </li>
                  ))}
                </ul>
              </SpecRow>

              <SpecRow label="Current development status" rule={t.rule}>
                <div className="flex max-w-3xl flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusBadge stage={p.stage} />
                    <span className="text-sm font-medium text-ink-muted tabular-nums">
                      Stage {p.stage + 1} of {developmentStages.length}
                    </span>
                  </div>
                  <p className="text-[0.9375rem] leading-relaxed text-ink">{developmentStages[p.stage].description}</p>
                </div>
              </SpecRow>

              <SpecRow label="Safety considerations" rule={t.rule}>
                <ul className="flex max-w-3xl flex-col gap-3">
                  {p.safety.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-ink">
                      <span aria-hidden="true" className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-forest/50" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/safety"
                  className="group mt-5 inline-flex min-h-11 items-center gap-2 font-display text-[0.9375rem] font-semibold text-forest underline decoration-terracotta/60 decoration-2 underline-offset-4 hover:decoration-terracotta"
                >
                  Our safety &amp; transparency principles
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </SpecRow>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SpecRow({ label, rule, children }: { label: string; rule: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid gap-3 border-t py-6 md:grid-cols-12 md:gap-8 md:py-8", rule)}>
      <dt className="eyebrow pt-1 text-ink-muted md:col-span-3">{label}</dt>
      <dd className="md:col-span-9">{children}</dd>
    </div>
  );
}
