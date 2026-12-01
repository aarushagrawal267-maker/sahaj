import Link from "next/link";
import { ArrowRight, ShieldAlert } from "lucide-react";
import { developmentStages, type Product } from "@/lib/products";
import { StatusBadge, StageMeter } from "@/components/ui/StatusBadge";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { productVisuals } from "./productVisuals";
import { DiagramScroller } from "./DiagramScroller";

type Tint = "ivory" | "sage" | "cream";

const tints: Record<Tint, { section: string; panel: string; card: string; rule: string }> = {
  ivory: { section: "bg-ivory", panel: "bg-cream", card: "bg-cream/60", rule: "border-line-strong/70" },
  sage: { section: "bg-sage/55", panel: "bg-ivory", card: "bg-ivory/70", rule: "border-forest/15" },
  cream: { section: "bg-cream/70", panel: "bg-ivory", card: "bg-ivory/70", rule: "border-line-strong" },
};

const CAPTION = "Conceptual illustration — not a photograph of a tested product.";
const DIAGRAM_CAPTION = "Conceptual diagram — not a record of a tested product.";

export function ProductSection({ product, position, tint }: { product: Product; position: number; tint: Tint }) {
  const p = product;
  const t = tints[tint];
  const flip = position % 2 === 1;
  const visuals = productVisuals[p.slug];
  const diagram = visuals.diagram;
  const titleId = `${p.slug}-title`;

  return (
    <section
      id={p.slug}
      aria-labelledby={titleId}
      // The scroll margin lets the section's own top padding slide under the
      // sticky bars, so an anchor jump lands with the heading close below them.
      className={cn(
        "relative scroll-mt-[5.5rem] py-20 md:scroll-mt-[4.5rem] md:py-28 xl:py-32",
        // The first section follows the status legend and the sticky index directly.
        position === 0 && "pt-16 md:pt-20 xl:pt-24",
        t.section,
      )}
    >
      <div className="container-page flex flex-col gap-14 md:gap-20">
        {/* A — introduction, hero render, status. On phones: intro → render → status. */}
        <div className="grid gap-y-8 md:gap-y-10 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16 lg:gap-y-8">
          <Reveal
            className={cn(
              "flex flex-col gap-5 lg:col-span-5 lg:row-start-2",
              flip ? "lg:col-start-8" : "lg:col-start-1",
            )}
          >
            <p className="eyebrow inline-flex items-center gap-3 text-terracotta-ink">
              <span className="tabular-nums">{p.index}</span>
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              {p.category}
            </p>
            <h2 id={titleId} className="font-display text-display-lg font-bold text-balance text-forest">
              {p.name}
            </h2>
            <p className="max-w-md text-lead text-pretty text-ink-muted">{p.purpose}</p>
          </Reveal>

          <Reveal
            delay={0.1}
            className={cn(
              "lg:col-span-7 lg:row-span-4 lg:row-start-1 lg:self-center",
              flip ? "lg:col-start-1" : "lg:col-start-6",
            )}
          >
            <figure className="flex flex-col gap-3">
              <div
                className={cn(
                  "relative isolate aspect-square overflow-hidden rounded-[var(--radius-card)] sm:aspect-[5/4] sm:rounded-[var(--radius-panel)]",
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
                    "absolute top-5 font-display text-[clamp(3.5rem,9vw,8.5rem)] leading-none font-extrabold tracking-[-0.05em] text-transparent tabular-nums [-webkit-text-stroke:1.25px_rgb(23_61_50/0.16)] sm:top-7",
                    flip ? "right-6 sm:right-8" : "left-6 sm:left-8",
                  )}
                >
                  {p.index}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-5 rounded-full bg-ivory/80 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-ink-muted uppercase ring-1 ring-line-strong/60 ring-inset backdrop-blur-sm sm:bottom-7",
                    flip ? "left-5 sm:left-7" : "right-5 sm:right-7",
                  )}
                >
                  Concept render
                </span>
                <div className="absolute inset-0 flex items-center justify-center p-[8%] sm:p-[6%]">
                  <div className="w-[84%] max-w-[30rem] sm:w-[68%]">{visuals.render}</div>
                </div>
              </div>
              <figcaption className="px-2 text-xs text-ink-muted">{CAPTION}</figcaption>
            </figure>
          </Reveal>

          <div
            className={cn(
              "flex flex-col gap-4 lg:col-span-5 lg:row-start-3",
              flip ? "lg:col-start-8" : "lg:col-start-1",
            )}
          >
            <Reveal delay={0.08}>
              <div className={cn("flex flex-col gap-4 rounded-[1.25rem] p-5 ring-1 ring-inset ring-line-strong/60", t.card)}>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge stage={p.stage} />
                  <Tag kind="concept">Not for sale</Tag>
                </div>
                <StageMeter stage={p.stage} />
                <p className="text-sm leading-relaxed text-pretty text-ink-muted">{p.status}</p>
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
                    <p className="text-[0.9375rem] leading-relaxed font-medium text-pretty text-ink">{p.importantNote}</p>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>

        {/* B — product-specific diagram */}
        <Reveal>
          {diagram.interactive ? (
            // Interactive explorer: caption as a header row, explorer at full width.
            <figure
              className={cn(
                "flex flex-col gap-8 rounded-[var(--radius-card)] p-5 sm:rounded-[var(--radius-panel)] sm:p-8 lg:gap-10 lg:p-12",
                t.panel,
              )}
            >
              <figcaption className="grid gap-4 border-b border-line-strong/70 pb-8 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-10">
                <span className="flex flex-col gap-3 lg:col-span-6">
                  <Tag kind="concept">{diagram.label}</Tag>
                  <span className="block font-display text-display-md font-bold text-balance text-forest">{diagram.title}</span>
                </span>
                <span className="flex flex-col gap-2 lg:col-span-6">
                  <span className="block max-w-xl text-[0.9375rem] leading-relaxed text-pretty text-ink-muted">{diagram.text}</span>
                  <span className="block text-xs text-ink-muted">{DIAGRAM_CAPTION}</span>
                </span>
              </figcaption>
              {diagram.node}
            </figure>
          ) : (
            <figure
              className={cn(
                "grid gap-6 overflow-hidden rounded-[var(--radius-card)] p-4 sm:gap-8 sm:rounded-[var(--radius-panel)] sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12",
                t.panel,
              )}
            >
              <figcaption className={cn("order-2 flex flex-col gap-3 px-1 sm:px-0 lg:col-span-4", !flip && "lg:order-1")}>
                <Tag kind="concept">{diagram.label}</Tag>
                <span className="block font-display text-display-md font-bold text-balance text-forest">{diagram.title}</span>
                <span className="block text-[0.9375rem] leading-relaxed text-pretty text-ink-muted">{diagram.text}</span>
                <span className="mt-2 block border-t border-line-strong/70 pt-3 text-xs text-ink-muted">{DIAGRAM_CAPTION}</span>
              </figcaption>
              <div className={cn("order-1 min-w-0 lg:col-span-8", !flip && "lg:order-2")}>
                {diagram.mobileMinWidth ? (
                  <DiagramScroller label={diagram.title} minWidthClass={diagram.mobileMinWidth}>
                    {diagram.node}
                  </DiagramScroller>
                ) : (
                  diagram.node
                )}
              </div>
            </figure>
          )}
        </Reveal>

        {/* C — specification */}
        <Reveal>
          <div className="flex flex-col gap-5 md:gap-6">
            <h3 className="eyebrow flex items-center gap-3 text-forest">
              Concept specification
              <span aria-hidden="true" className="font-medium tracking-[0.12em] text-ink-muted tabular-nums">
                / {p.index}
              </span>
            </h3>
            <dl className={cn("border-b", t.rule)}>
              <SpecRow label="Intended problem" rule={t.rule}>
                <p className="max-w-3xl text-base leading-relaxed text-pretty text-ink md:text-[1.0625rem]">{p.problem}</p>
              </SpecRow>

              <SpecRow label="How the concept works" rule={t.rule}>
                <p className="max-w-3xl text-base leading-relaxed text-pretty text-ink md:text-[1.0625rem]">{p.concept}</p>
                <ol className="mt-6 grid sm:grid-cols-3 sm:gap-3">
                  {p.howItWorks.map((step, i) => (
                    <li
                      key={step.title}
                      className={cn(
                        // Phones: a quiet numbered list. From sm: three equal cards.
                        "relative flex gap-4 py-3 first:pt-0 last:pb-0 sm:flex-col sm:gap-2 sm:rounded-[1.25rem] sm:p-5 sm:ring-1 sm:ring-inset sm:ring-line-strong/60 sm:first:pt-5 sm:last:pb-5",
                        stepCard[tint],
                      )}
                    >
                      <span className="flex shrink-0 items-center gap-3 self-start sm:self-auto">
                        <span className="grid size-8 place-items-center rounded-full bg-forest font-display text-xs font-bold text-ivory tabular-nums">
                          {i + 1}
                        </span>
                        <span className="hidden font-display text-base font-bold text-forest sm:inline">{step.title}</span>
                      </span>
                      <span className="flex flex-col gap-1 pt-1 sm:pt-0">
                        <span className="font-display text-base font-bold text-forest sm:hidden">{step.title}</span>
                        <span className="text-sm leading-relaxed text-pretty text-ink-muted">{step.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                {p.priorArt && (
                  <div
                    role="note"
                    aria-label="Existing work"
                    className="mt-6 flex max-w-3xl flex-col gap-2.5 border-l-2 border-sage-deep pl-4 sm:flex-row sm:items-start sm:gap-4"
                  >
                    <Tag kind="research" className="shrink-0">
                      Existing work
                    </Tag>
                    <p className="text-sm leading-relaxed text-pretty text-ink-muted">
                      {p.priorArt}{" "}
                      <Link
                        href="/research#existing-work"
                        className="font-semibold whitespace-nowrap text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
                      >
                        See existing work
                      </Link>
                    </p>
                  </div>
                )}
              </SpecRow>

              <SpecRow label="Relevant household object" rule={t.rule}>
                <p className="font-display text-lg font-semibold text-forest">{p.householdObject}</p>
              </SpecRow>

              <SpecRow label="Personalisation possibilities" rule={t.rule}>
                <ul className="grid gap-x-8 gap-y-3 md:grid-cols-3">
                  {p.personalisation.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-pretty text-ink">
                      <span aria-hidden="true" className="mt-[0.7rem] h-px w-3 shrink-0 bg-terracotta" />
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
                  <p className="text-[0.9375rem] leading-relaxed text-pretty text-ink">{developmentStages[p.stage].description}</p>
                </div>
              </SpecRow>

              <SpecRow label="Safety considerations" rule={t.rule}>
                <div className={cn("flex max-w-3xl flex-col gap-5 rounded-[1.25rem] p-5 ring-1 ring-inset ring-line-strong/60 sm:p-6", t.card)}>
                  <p className="flex items-center gap-2.5 font-display text-[0.9375rem] font-bold text-forest">
                    <ShieldAlert aria-hidden="true" className="size-5 shrink-0 text-terracotta-ink" />
                    To be resolved before any real-world use
                  </p>
                  <ul className="flex flex-col gap-3">
                    {p.safety.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed text-pretty text-ink">
                        <span aria-hidden="true" className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-terracotta-ink/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/safety"
                    className="group -my-2 inline-flex min-h-11 w-fit items-center gap-2 font-display text-[0.9375rem] font-semibold text-forest underline decoration-terracotta/60 decoration-2 underline-offset-4 hover:decoration-terracotta"
                  >
                    Our safety &amp; transparency principles
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </SpecRow>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Step-card fill from `sm` up (literal classes so Tailwind can see them). */
const stepCard: Record<Tint, string> = {
  ivory: "sm:bg-cream/60",
  sage: "sm:bg-ivory/70",
  cream: "sm:bg-ivory/70",
};

function SpecRow({ label, rule, children }: { label: string; rule: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid gap-3 border-t py-6 md:grid-cols-12 md:gap-8 md:py-8", rule)}>
      <dt className="eyebrow pt-1 text-ink-muted md:col-span-3">{label}</dt>
      <dd className="md:col-span-9">{children}</dd>
    </div>
  );
}
