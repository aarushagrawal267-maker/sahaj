import { products } from "@/lib/products";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { SafetyDisclosure } from "@/components/sections/SafetyDisclosure";
import { ProductIllustration } from "@/components/illustrations/products";
import { ProductShowcase, type ShowcaseProduct } from "./ProductShowcase";

export function ShowcaseSection() {
  const items: ShowcaseProduct[] = products.map((p) => ({
    slug: p.slug,
    index: p.index,
    name: p.name,
    category: p.category,
    purpose: p.purpose,
    householdObject: p.householdObject,
    problem: p.problem,
    concept: p.concept,
    stage: p.stage,
    status: p.status,
    importantNote: p.importantNote,
  }));

  const renders = products.map((p) => (
    <ProductIllustration
      key={p.slug}
      slug={p.slug}
      className="block h-auto w-full"
      title={`Conceptual render of the ${p.name}, designed for the ${p.householdObject.toLowerCase()}`}
    />
  ));

  return (
    <section
      id="meet-sahaj-kit"
      aria-labelledby="showcase-title"
      className="relative isolate overflow-hidden bg-sage section-y"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="blueprint absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_55%)]" />
        <div className="absolute top-[-20rem] left-1/2 aspect-square w-[60rem] -translate-x-1/2 rounded-full bg-ivory/35 blur-3xl" />
      </div>

      <div className="container-page">
        <SectionHeading
          eyebrow="The concept collection"
          size="xl"
          title={
            <span id="showcase-title">
              Meet Sahaj Kit.{" "}
              <br className="hidden sm:block" />
              <span className="text-forest/70">
                Designed around people, not limitations.
              </span>
            </span>
          }
          aside={
            <div className="flex max-w-xl flex-col gap-5 lg:max-w-sm lg:pb-2">
              <p className="text-[1.0625rem] leading-relaxed text-forest/80">
                We rethink familiar household objects and create simple adaptive
                accessories that make them easier to use. Each design can be
                customised to suit the individual’s hand and the object they use
                every day.
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag kind="concept">Conceptual products</Tag>
                <Tag kind="approach">Personalised by design</Tag>
              </div>
            </div>
          }
        />

        <Reveal className="mt-12 lg:mt-16">
          <ProductShowcase products={items} renders={renders} />
        </Reveal>

        <Reveal className="mt-8 lg:mt-10">
          <SafetyDisclosure />
        </Reveal>
      </div>
    </section>
  );
}
