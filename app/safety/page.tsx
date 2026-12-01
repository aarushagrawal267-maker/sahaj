import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ButtonLink } from "@/components/ui/Button";
import { StageBoard } from "@/components/safety/StageBoard";
import { ProductSafetyList } from "@/components/safety/ProductSafetyList";
import { pageMetadata } from "@/lib/metadata";
import { ClipboardCheck, Coffee, Flame, Pill, Stethoscope, UserRound, type LucideIcon } from "lucide-react";

export const metadata = pageMetadata({
  title: "Safety & Transparency",
  description:
    "How Sahaj Kit approaches safety: where each assistive-product concept stands, the principles every design must meet, why a material rating is not proof of safety, and how to raise a concern.",
  path: "/safety",
});

const principles: { title: string; text: string; Icon: LucideIcon; appliesTo?: { name: string; slug: string } }[] = [
  {
    title: "Suitability is individual",
    text: "Product suitability depends on the individual and on the specific household object. A tool that helps one person, on one stove or one tumbler, may not suit another.",
    Icon: UserRound,
  },
  {
    title: "Validation before use",
    text: "Products require appropriate design validation and user testing before anyone relies on them in daily life.",
    Icon: ClipboardCheck,
  },
  {
    title: "Gas-stove accessories",
    text: "Gas-stove accessories require qualified appliance-safety assessment before any real-world use. We will not describe any stove accessory as suitable for real-world use without it.",
    Icon: Flame,
    appliesTo: { name: "Gas-Knob Lever", slug: "gas-knob-lever" },
  },
  {
    title: "Hot-liquid accessories",
    text: "Anything used with tea, milk or hot water requires appropriate thermal and mechanical testing, including how it behaves when full, warm and handled repeatedly.",
    Icon: Coffee,
    appliesTo: { name: "Tumbler Handle", slug: "tumbler-handle" },
  },
  {
    title: "Medication accessories",
    text: "Medication accessories require compatibility and medication-handling evaluation, so tablets are released intact, identifiable and without confusion.",
    Icon: Pill,
    appliesTo: { name: "Tablet Popper", slug: "tablet-popper" },
  },
  {
    title: "Professional input",
    text: "Occupational-therapy or other relevant clinical input should be sought where appropriate. Our tools are not a substitute for professional advice.",
    Icon: Stethoscope,
  },
];

const materialFactors = [
  { name: "Design", note: "Geometry, fit and how forces travel through the part." },
  { name: "Wall thickness", note: "Thin walls soften, flex or crack sooner." },
  { name: "Print quality", note: "Layer bonding, voids and orientation change strength." },
  { name: "Load", note: "How hard, how often and in which direction it is pushed." },
  { name: "Cleaning", note: "Hot water, detergents and drying all age a part." },
  { name: "Temperature", note: "Actual heat at the point of use, over time — not a datasheet figure." },
  { name: "Real-world testing", note: "The only way to know how it behaves in a real home." },
];

export default function SafetyPage() {
  return (
    <>
      <PageHero
        eyebrow="Safety & transparency"
        title="Responsible by design."
        intro={
          <p>
            Sahaj Kit is developing assistive-product concepts. We will never present a prototype as a clinically
            validated, certified or commercially approved product.
          </p>
        }
      />

      {/* Development stages */}
      <section aria-labelledby="stages-title" className="pb-20 md:pb-28">
        <div className="container-page flex flex-col gap-12">
          <SectionHeading
            eyebrow="Where every concept stands"
            title={<span id="stages-title">Four stages. Nothing has passed the second.</span>}
            intro="Every product on this site sits on this board. When something moves, this page will change first — and user-testing results will be published here, with their method and sample size, once they exist."
            aside={
              <div className="flex flex-wrap gap-2 lg:justify-end">
                <Tag kind="concept">Concepts only</Tag>
                <Tag kind="neutral">No user-testing results yet</Tag>
              </div>
            }
          />
          <StageBoard />
        </div>
      </section>

      {/* Principles */}
      <section aria-labelledby="principles-title" className="section-y border-t border-line bg-cream/40">
        <div className="container-page flex flex-col gap-12 md:gap-16">
          <SectionHeading
            eyebrow="Our safety principles"
            title={<span id="principles-title">Six commitments we design within.</span>}
            intro="These apply to every concept, whatever stage it has reached. They are the reason our concepts are described so carefully."
          />
          <ol className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-16">
            {principles.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={(i % 3) * 0.06}
                className="flex flex-col gap-5 border-t border-line-strong pt-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-12 items-center justify-center rounded-2xl bg-ivory text-forest ring-1 ring-line-strong"
                  >
                    <p.Icon className="size-[1.375rem]" strokeWidth={1.75} />
                  </span>
                  <span aria-hidden="true" className="font-display text-sm font-semibold tabular-nums text-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-forest">{p.title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{p.text}</p>
                  {p.appliesTo && (
                    <p className="text-sm text-ink-muted">
                      Applies to the{" "}
                      <Link
                        href={`/products#${p.appliesTo.slug}`}
                        className="font-semibold text-forest underline decoration-terracotta/60 decoration-2 underline-offset-4 hover:decoration-terracotta"
                      >
                        {p.appliesTo.name}
                      </Link>{" "}
                      concept
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Materials */}
      <section aria-labelledby="materials-title" className="section-y">
        <div className="container-page">
          <Reveal>
            <div
              data-tone="dark"
              className="grain relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-forest px-6 py-14 text-ivory sm:px-10 md:px-14 md:py-20"
            >
              <div aria-hidden="true" className="blueprint-dark pointer-events-none absolute inset-0 -z-10 opacity-70" />
              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="flex flex-col gap-6 lg:col-span-5">
                  <p className="eyebrow inline-flex items-center gap-2.5 text-marigold">
                    <span aria-hidden="true" className="h-px w-6 bg-marigold/60" />
                    A note on materials
                  </p>
                  <h2 id="materials-title" className="font-display text-display-lg font-bold text-ivory">
                    A heat rating is not a safety rating.
                  </h2>
                  <p className="text-lead text-ivory/75">
                    It is tempting to call a part safe near a stove because it is printed in PETG, which softens at a
                    higher temperature than PLA. That difference is real, but it is only one input.
                  </p>
                  <p className="text-[0.9375rem] leading-relaxed text-ivory/70">
                    A material’s heat-resistance rating does not, by itself, make a part safe for a given use. We will
                    not claim any part is safe because of the material it is printed in.
                  </p>
                  {/* Rating ≠ safe, as a small equation */}
                  <div
                    role="img"
                    aria-label="Material rating does not equal a safe part."
                    className="mt-2 flex items-center gap-3 font-display text-sm font-semibold"
                  >
                    <span className="rounded-full bg-ivory/10 px-4 py-2 ring-1 ring-ivory/15">Material rating</span>
                    <span className="text-2xl leading-none text-marigold">≠</span>
                    <span className="rounded-full bg-marigold px-4 py-2 text-forest-deep">Safe part</span>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <h3 className="mb-2 font-display text-lg font-bold text-ivory">What actually determines safety</h3>
                  <p className="mb-6 text-sm text-ivory/65">All of these together — none of them alone.</p>
                  <ul className="grid gap-px overflow-hidden rounded-2xl bg-ivory/10 ring-1 ring-ivory/10 sm:grid-cols-2">
                    {materialFactors.map((f, i) => (
                      <li
                        key={f.name}
                        className={
                          i === materialFactors.length - 1
                            ? "flex flex-col gap-1.5 bg-forest-soft p-4 sm:col-span-2 sm:p-5"
                            : "flex flex-col gap-1.5 bg-forest p-4 sm:p-5"
                        }
                      >
                        <span className="flex items-center gap-3">
                          <span aria-hidden="true" className="font-display text-xs font-bold tabular-nums text-marigold">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display font-semibold text-ivory">{f.name}</span>
                        </span>
                        <span className="pl-7 text-sm leading-relaxed text-ivory/70">{f.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product-by-product */}
      <section aria-labelledby="product-safety-title" className="section-y pt-0!">
        <div className="container-page grid gap-12 xl:grid-cols-12 xl:gap-16">
          <div className="xl:col-span-4">
            <div className="xl:sticky xl:top-32">
              <SectionHeading
                eyebrow="Product by product"
                title={<span id="product-safety-title">What each concept must prove first.</span>}
                intro="Open a concept to see its current status and the specific safety questions it has to answer before anyone uses it in a real home."
              />
            </div>
          </div>
          <Reveal className="xl:col-span-8">
            <ProductSafetyList />
          </Reveal>
        </div>
      </section>

      {/* Raise a concern */}
      <section aria-labelledby="concern-title" className="section-y pt-0!">
        <div className="container-page">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-sage px-6 py-12 ring-1 ring-sage-deep/60 sm:px-10 md:px-14 md:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full border border-forest/10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 size-48 rounded-full bg-sage-deep/40"
              />
              <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                <div className="flex max-w-2xl flex-col gap-4">
                  <p className="eyebrow text-forest">Raise a concern</p>
                  <h2 id="concern-title" className="font-display text-display-md font-bold text-forest">
                    Spotted a risk we haven’t? Please tell us.
                  </h2>
                  <p className="text-[1.0625rem] leading-relaxed text-ink-muted">
                    Clinicians, engineers, families and anyone with lived experience: if something on this site looks
                    unsafe, overstated or unclear, we want to hear it. We will look into it, and correct the page or the
                    design where it needs correcting.
                  </p>
                </div>
                <ButtonLink href="/contact?reason=safety#contact-form" size="lg" arrow className="w-full shrink-0 sm:w-auto">
                  Raise a concern
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
