import { Fragment } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { AudienceBento } from "@/components/partnerships/AudienceBento";
import { RoadmapTimeline, type RoadmapPhase } from "@/components/partnerships/RoadmapTimeline";
import { futureCategories } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Partnerships",
  description:
    "Sahaj Kit’s proposed business model: who we aim to serve, what we plan to offer, and a phased roadmap for building an accessible ecosystem of adaptive tools for Indian homes.",
  path: "/partnerships",
});

const offerings = [
  {
    title: "Individual adaptive accessories",
    text: "Single tools — a Gas-Knob Lever or a Tumbler Handle — made for one person and one household object.",
  },
  {
    title: "Starter kits",
    text: "A small, considered set for the kitchen, medication or front door, chosen around a household’s daily routine.",
  },
  {
    title: "Personalised fitting services",
    text: "Measuring hands and household objects at home, so a tool is sized to the person rather than to an average.",
  },
  {
    title: "Custom design services",
    text: "New adaptations for objects we haven’t designed for yet, developed with the person who needs them.",
  },
  {
    title: "Design-library licensing",
    text: "Once designs have been tested and professionally reviewed, sharing them with clinics and organisations that want to produce them responsibly.",
  },
  {
    title: "Local 3D-printing partnerships",
    text: "Working with nearby print providers so tools are produced close to the people who use them.",
  },
];

const phases: RoadmapPhase[] = [
  {
    title: "A pilot programme in one locality",
    text: "Working closely with a small group of selected elderly participants and their families, with consent, to learn how the concepts behave in real homes.",
    label: "Starting point",
  },
  {
    title: "Build and improve the initial collection",
    text: "Refining the first six concepts using pilot observations, measurements and professional review — and dropping what doesn’t work.",
  },
  {
    title: "An expanded library of Indian household adaptations",
    text: "Designing for more of the objects found in Indian homes: taps, pressure cookers, buckets, latches and more.",
  },
  {
    title: "Partnerships with clinics and local manufacturers",
    text: "Rehabilitation professionals for fitting and review; local manufacturers for dependable, nearby production.",
  },
  {
    title: "Exploring additional Indian cities",
    text: "Only once the model works in one place: carefully exploring whether it can be repeated elsewhere.",
  },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business & partnerships"
        title="Building an accessible ecosystem for everyday independence."
        intro={
          <p>
            Good assistive design only matters if it reaches the people who need it. This page sets out our{" "}
            <strong className="font-semibold text-forest">proposed</strong> business model — who we hope to work with,
            what we plan to offer and how we intend to grow. None of it is operating yet, and all of it will be shaped by
            what we learn in a pilot.
          </p>
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Tag kind="approach">Proposed business model</Tag>
            <Tag kind="neutral">No services available yet</Tag>
          </div>
        }
      />

      {/* Who we aim to serve */}
      <section aria-labelledby="audiences-title" className="pb-20 md:pb-28">
        <div className="container-page flex flex-col gap-12 md:gap-16">
          <SectionHeading
            eyebrow="Who we aim to serve"
            title={<span id="audiences-title">Five groups, one shared aim: everyday tasks done with less struggle.</span>}
            intro="Independence at home is rarely a one-person project. These are the people and organisations we expect to design with, and for."
          />
          <AudienceBento />
        </div>
      </section>

      {/* What we aim to offer */}
      <section aria-labelledby="offer-title" className="section-y border-t border-line bg-cream/40">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="flex flex-col gap-8 lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="What we aim to offer"
                title={<span id="offer-title">From a single tool to a shared design library.</span>}
                intro="Six ways we intend to make adaptive tools accessible. Each is a plan, not a product you can order today."
              />
              <Reveal delay={0.1} className="flex flex-wrap gap-2">
                <Tag kind="approach">Proposed</Tag>
                <Tag kind="neutral">Not yet available</Tag>
              </Reveal>
            </div>
          </div>
          <ol className="grid border-t border-line-strong/70 sm:grid-cols-2 lg:col-span-7 xl:col-span-8">
            {offerings.map((o, i) => (
              <Reveal
                as="li"
                key={o.title}
                delay={(i % 2) * 0.06}
                className="group flex flex-col gap-3 border-b border-line-strong/70 py-8 sm:odd:pr-8 sm:even:border-l sm:even:pl-8 md:py-10"
              >
                <span className="font-display text-sm font-semibold tabular-nums text-terracotta-ink" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-forest">
                  <KeepHyphenated text={o.title} />
                </h3>
                <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-muted">{o.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Roadmap */}
      <section aria-labelledby="roadmap-title" className="section-y overflow-hidden">
        <div className="container-page flex flex-col gap-14 md:gap-20">
          <SectionHeading
            eyebrow="Our growth roadmap"
            title={<span id="roadmap-title">Small, careful steps, taken in order.</span>}
            intro="Five planned phases. Each depends on the one before it going well, so the timing is deliberately open."
            aside={
              <div className="flex flex-wrap gap-2 lg:justify-end">
                <Tag kind="approach">Planned</Tag>
                <Tag kind="neutral">Nothing here is underway yet</Tag>
              </div>
            }
          />
          <RoadmapTimeline phases={phases} />
        </div>
      </section>

      {/* Future categories */}
      <section id="future" aria-labelledby="future-title" className="section-y pt-0!">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-sage/60 px-6 py-14 ring-1 ring-sage-deep/50 sm:px-10 md:px-14 md:py-20">
            <div
              aria-hidden="true"
              className="blueprint pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
            />
            <div className="relative flex flex-col gap-12">
              <SectionHeading
                eyebrow="Looking further ahead"
                title={<span id="future-title">Potential future product categories</span>}
                intro="Ideas we come back to often, kept on a list for later. None is in development, and the list may change completely once a pilot shows us what matters most."
                aside={
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    <Tag kind="future">Future possibility</Tag>
                    <Tag kind="neutral">Not in development</Tag>
                  </div>
                }
              />
              <ul className="grid grid-cols-2 gap-3 lg:grid-cols-5">
                {futureCategories.map((c, i) => (
                  <Reveal
                    as="li"
                    key={c.name}
                    delay={i * 0.05}
                    className="flex flex-col gap-6 rounded-[1.25rem] border border-dashed border-forest/25 bg-ivory/70 p-4 last:col-span-2 sm:p-5 lg:last:col-span-1"
                  >
                    <span aria-hidden="true" className="flex items-center gap-2">
                      <span className="size-2 rounded-full border border-forest/40" />
                      <span className="h-px flex-1 border-t border-dashed border-forest/25" />
                    </span>
                    <div className="flex flex-col gap-1.5">
                      {/* Narrow cards: let long compounds wrap at the hyphen rather than overflow. */}
                      <h3 className="font-display text-base font-bold break-words text-forest">{c.name}</h3>
                      <p className="text-sm leading-relaxed text-ink-muted">{c.note}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Partner with us"
        title="Let’s build a more accessible everyday world together."
        text="Whether you run a clinic, a senior community, an old-age home, an NGO or a CSR programme, or you print, design or make things yourself, we’d value an early conversation about where we could work together."
        primary={{ label: "Become a Partner", href: "/contact?reason=partnership#contact-form" }}
        secondary={{ label: "Discuss a Collaboration", href: "/contact?reason=general#contact-form" }}
      />
    </>
  );
}

/** Keeps hyphenated words such as "3D-printing" from breaking across lines. */
function KeepHyphenated({ text }: { text: string }) {
  return text.split(" ").map((word, w) => (
    <Fragment key={w}>
      {w > 0 && " "}
      {word.includes("-") ? <span className="whitespace-nowrap">{word}</span> : word}
    </Fragment>
  ));
}
