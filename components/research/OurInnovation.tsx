import type { ReactNode } from "react";
import { products, gripThicknesses, futureCategories, type ProductSlug } from "@/lib/products";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { ProductIllustration, ThickGrips } from "@/components/illustrations/products";
import { cn } from "@/lib/cn";

const objectStrip: ProductSlug[] = ["gas-knob-lever", "tumbler-handle", "tablet-popper", "tower-bolt-lever"];

function PillarCard({
  n,
  title,
  children,
  visual,
  className,
  delay = 0,
  wide = false,
}: {
  n: number;
  title: string;
  children: ReactNode;
  visual?: ReactNode;
  className?: string;
  delay?: number;
  /** Text and visual side by side on large screens. */
  wide?: boolean;
}) {
  return (
    <Reveal as="li" delay={delay} className={cn("h-full", className)}>
      <article
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-[#fffdf8] ring-1 ring-line",
          wide && "lg:grid lg:grid-cols-2",
        )}
      >
        <div className="flex flex-1 flex-col gap-5 p-6 sm:p-8 md:p-10">
          <div className="flex items-center justify-between gap-4">
            <span
              aria-hidden="true"
              className="font-display text-[3.5rem] leading-none font-extrabold tracking-[-0.05em] text-terracotta tabular-nums md:text-[4.25rem]"
            >
              0{n}
            </span>
            <Tag kind="approach">Our design direction</Tag>
          </div>
          <h3 className="max-w-[22ch] font-display text-[1.5rem] leading-[1.15] font-bold tracking-[-0.02em] text-forest md:text-[1.75rem]">
            <span className="sr-only">Pillar {n}: </span>
            {title}
          </h3>
          <div className="flex max-w-[58ch] flex-col gap-3 leading-relaxed text-ink-muted">{children}</div>
        </div>
        {visual}
      </article>
    </Reveal>
  );
}

const comparison = [
  {
    exists: "Open libraries of printable aids for widely shared objects: keys, bottles, pens, cutlery.",
    focus: "Adaptations for objects specific to Indian homes: gas-stove knobs, steel tumblers, tower bolts, blister strips.",
  },
  {
    exists: "Ready-made adaptive products, typically sold in a fixed range of sizes.",
    focus: "Dimensions set from a few simple measurements of the person’s hand and the object they use.",
  },
  {
    exists: "Programmes such as the ICRC Enable Makeathon, which designed low-cost devices with persons with disabilities in India.",
    focus: "A long-term, reusable design library that can be printed and fitted close to where people live.",
  },
  {
    exists: "Research showing printed aids can be functional and far cheaper than commercial equivalents.",
    focus: "Learning directly from elderly users and caregivers, and publishing what we learn, including what does not work.",
  },
];

export function OurInnovation() {
  const stripProducts = objectStrip
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <section id="our-innovation" aria-labelledby="innovation-title" className="section-y pt-0!">
      <div className="container-page">
        {/* Opening statement */}
        <div className="grid gap-10 border-t border-line pt-16 md:pt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-3">
            <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              Our innovation
            </p>
          </Reveal>
          <Reveal delay={0.05} className="flex flex-col gap-8 lg:col-span-9">
            <h2 id="innovation-title" className="font-display text-display-xl font-bold text-forest">
              3D-printed assistive devices already exist — and we&rsquo;re grateful for the people who built them.
            </h2>
            <p className="max-w-[60ch] text-lead text-ink-muted">
              We are not the first to print an assistive tool, and we will not be the last. What we can add is focus: on
              the particular objects found in Indian homes, on fitting each tool to a particular person, and on making
              that possible close to home. These five pillars are the direction we are working towards. They are
              objectives, not achievements.
            </p>
          </Reveal>
        </div>

        {/* Five pillars */}
        <ol className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-6">
          <PillarCard
            n={1}
            title="Designing around Indian household objects"
            className="lg:col-span-6"
            wide
            visual={
              <div className="flex flex-col border-t border-line bg-cream/50 lg:border-t-0 lg:border-l">
                <ul className="grid flex-1 grid-cols-2 md:grid-cols-4 lg:grid-cols-2">
                  {stripProducts.map((p, i) => (
                    <li
                      key={p.slug}
                      className={cn(
                        "flex flex-col items-center justify-center gap-3 px-4 pt-6 pb-5 text-center",
                        i % 2 === 1 && "border-l border-line",
                        i >= 2 && "border-t border-line md:border-t-0 lg:border-t",
                        i === 2 && "md:border-l lg:border-l-0",
                      )}
                    >
                      <ProductIllustration slug={p.slug} className="w-full max-w-[9.5rem]" />
                      <span className="text-sm font-medium text-ink-muted">{p.householdObject}</span>
                    </li>
                  ))}
                </ul>
                <p className="border-t border-line px-6 py-3.5 text-[0.8125rem] leading-snug text-ink-muted sm:px-8">
                  Concept illustrations of designs in development, not tested products. Any gas-stove adaptation would
                  need review by a qualified appliance-safety professional before use.
                </p>
              </div>
            }
          >
            <p>
              The gas-stove knob, the steel tumbler, the tower bolt and the blister strip of tablets are part of daily
              life in Indian homes, yet they are rarely the starting point for assistive design. We begin
              with the object exactly as it is found in the home, and design the adaptation around it.
            </p>
          </PillarCard>

          <PillarCard
            n={2}
            title="Personalised dimensions based on individual needs"
            className="lg:col-span-3"
            delay={0.04}
            visual={
              <div className="mt-auto grid grid-cols-[1fr_auto] items-end gap-4 border-t border-line bg-sage/40 px-6 pt-4 sm:px-8 md:px-10">
                <ul className="flex flex-wrap gap-2 pb-6" aria-label="Example grip thicknesses">
                  {gripThicknesses.map((g) => (
                    <li
                      key={g.mm}
                      className="rounded-full bg-[#fffdf8] px-3 py-1.5 text-sm font-semibold text-forest tabular-nums ring-1 ring-sage-deep"
                    >
                      {g.mm} mm
                    </li>
                  ))}
                </ul>
                <ThickGrips thickness={30} className="w-28 sm:w-36" />
              </div>
            }
          >
            <p>
              Hands differ. A grip that suits one person&rsquo;s arthritis may be wrong for another&rsquo;s reduced
              finger movement. We aim to set thickness, lever length and spacing from a few simple measurements, rather
              than asking a person to adapt to a standard size.
            </p>
          </PillarCard>

          <PillarCard
            n={3}
            title="Locally accessible and affordable manufacturing"
            className="lg:col-span-3"
            delay={0.08}
            visual={
              <ol className="mt-auto grid border-t border-line sm:grid-cols-3">
                {[
                  { k: "Measure", v: "the hand and the object" },
                  { k: "Print", v: "on a common desktop machine, nearby" },
                  { k: "Fit", v: "and adjust in person" },
                ].map((step, i) => (
                  <li
                    key={step.k}
                    className={cn(
                      "grid grid-cols-[2rem_5rem_1fr] items-baseline gap-x-2 px-6 py-4 sm:flex sm:flex-col sm:gap-1 sm:py-5",
                      i > 0 && "border-t border-line sm:border-t-0 sm:border-l",
                    )}
                  >
                    <span className="font-display text-xs font-bold text-terracotta-ink tabular-nums">0{i + 1}</span>
                    <span className="font-display text-lg font-bold text-forest">{step.k}</span>
                    <span className="text-[0.875rem] leading-snug text-ink-muted sm:text-[0.8125rem]">{step.v}</span>
                  </li>
                ))}
              </ol>
            }
          >
            <p>
              We want our designs to print on widely available desktop machines, the kind found in colleges,
              makerspaces and small print shops, close to where people live. A replacement or a small adjustment should
              not depend on a distant factory.
            </p>
            <p>Affordability is a design requirement from the first sketch, not an afterthought.</p>
          </PillarCard>

          <PillarCard
            n={4}
            title="A reusable design library for Indian everyday objects"
            className="lg:col-span-3"
            visual={
              <div className="mt-auto border-t border-line px-6 py-6 sm:px-8 md:px-10">
                <p className="eyebrow text-ink-subtle">In the library today, as concepts</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {products.map((p) => (
                    <li key={p.slug} className="rounded-full bg-forest/[0.06] px-3 py-1.5 text-sm font-medium text-forest">
                      {p.name}
                    </li>
                  ))}
                </ul>
                <p className="eyebrow mt-5 text-ink-subtle">Possible future additions</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {futureCategories.slice(0, 3).map((c) => (
                    <li
                      key={c.name}
                      className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-muted ring-1 ring-line-strong ring-inset [border-style:dashed]"
                    >
                      {c.name}
                    </li>
                  ))}
                </ul>
              </div>
            }
          >
            <p>
              Every adaptation we design should become a documented, parametric template that others can reuse and
              adjust, so that solving a problem once helps many households.
            </p>
          </PillarCard>

          <PillarCard
            n={5}
            title="Learning directly from elderly users and caregivers"
            className="lg:col-span-3"
            delay={0.04}
            visual={
              <div className="mt-auto border-t border-line bg-sage/40 px-6 pt-7 pb-6 sm:px-8 md:px-10">
                <ol className="relative grid grid-cols-5 gap-1">
                  <span aria-hidden="true" className="absolute top-[0.4375rem] right-[10%] left-[10%] h-px bg-forest/25" />
                  {["Observe", "Listen", "Prototype", "Try at home", "Revise"].map((step, i) => (
                    <li key={step} className="relative flex flex-col items-center gap-2.5 text-center">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-3.5 rounded-full ring-4 ring-[#eef3ec]",
                          i === 3 ? "bg-terracotta" : "bg-forest",
                        )}
                      />
                      <span className="text-[0.8125rem] leading-tight font-semibold text-forest sm:text-sm">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 text-center text-xs text-ink-muted">…and around again, as many times as it takes.</p>
              </div>
            }
          >
            <p>
              The people who live with these difficulties, and the family members and caregivers beside them, know
              things no designer can guess. We intend to design with them, through consented and supervised pilots, and
              to change our designs when they tell us something is not working.
            </p>
          </PillarCard>
        </ol>

        {/* Comparison */}
        <div className="mt-20 md:mt-28">
          <Reveal className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="flex flex-col gap-4">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                A conceptual comparison
              </p>
              <h3 id="comparison-title" className="font-display text-display-md font-bold text-forest">
                What exists, and what we hope to add.
              </h3>
            </div>
            <p className="max-w-[44ch] text-[0.9375rem] leading-relaxed text-ink-muted">
              A comparison of approaches, not a test of products. Many existing projects also personalise their
              designs; our aim is to add a particular focus, not to replace them.
            </p>
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-[var(--radius-card)] ring-1 ring-line md:rounded-[var(--radius-panel)]">
              <div aria-hidden="true" className="hidden md:grid md:grid-cols-2">
                <div className="flex flex-col gap-3 bg-cream/60 px-10 py-7">
                  <Tag kind="research">What already exists</Tag>
                  <p className="font-display text-xl font-bold text-forest">Valuable, and worth building on.</p>
                </div>
                <div data-tone="dark" className="flex flex-col gap-3 bg-forest px-10 py-7">
                  <span className="inline-flex w-fit items-center rounded-full bg-ivory/10 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-ivory uppercase ring-1 ring-ivory/20 ring-inset">
                    Where we are focusing
                  </span>
                  <p className="font-display text-xl font-bold text-ivory">What we hope to add.</p>
                </div>
              </div>
              <dl>
                {comparison.map((row, i) => (
                  <div
                    key={row.exists}
                    className={cn("grid md:grid-cols-2", i > 0 && "border-t-8 border-ivory md:border-t-0")}
                  >
                    <dt className="bg-[#fffdf8] px-5 py-5 leading-relaxed text-ink-muted sm:px-8 md:border-t md:border-line md:px-10 md:py-6">
                      <span className="eyebrow mb-2 block text-ink-muted md:sr-only">What exists</span>
                      {row.exists}
                    </dt>
                    <dd
                      data-tone="dark"
                      className="bg-forest px-5 py-5 leading-relaxed text-ivory/85 sm:px-8 md:border-t md:border-ivory/10 md:px-10 md:py-6"
                    >
                      <span className="eyebrow mb-2 block text-marigold md:sr-only">Our focus</span>
                      {row.focus}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
