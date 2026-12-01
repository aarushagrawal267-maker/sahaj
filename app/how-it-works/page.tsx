import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { HandMeasureDiagram } from "@/components/illustrations/scenes/HandMeasureDiagram";
import { MethodExplorer } from "@/components/how/MethodExplorer";
import { UnderstandVisual, UnderstandSheet, MeasureVisual, FeedbackPrompts } from "@/components/how/StageVisuals";
import { ParametricPreview } from "@/components/how/ParametricPreview";
import { PrintVisual } from "@/components/how/PrintVisual";
import { FeedbackLoop } from "@/components/how/FeedbackLoop";
import { FittingScope } from "@/components/how/FittingScope";
import { processSteps, feedbackLoop } from "@/lib/process";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How It Works",
  description:
    "How Sahaj Kit proposes to personalise adaptive tools: understand the person, take two simple hand measurements, adapt a parametric design, then 3D-print and refine it with their feedback.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  const visuals = [
    {
      node: <UnderstandVisual />,
      mobileNode: <UnderstandSheet />,
      caption: "Example observation sheet — illustrative, not real participant data",
    },
    {
      node: <MeasureVisual />,
      // A separate element so its SVG gets its own ids (see HandMeasureDiagram).
      mobileNode: <MeasureVisual />,
      caption: "Preliminary design measurements — not a clinical assessment",
    },
    {
      node: <ParametricPreview />,
      caption: "Illustrative preview — not a fitting tool",
    },
    {
      node: (
        <div className="grid w-full items-center gap-6 sm:grid-cols-[1.3fr_1fr]">
          <PrintVisual className="mx-auto max-w-[22rem] sm:max-w-none" />
          <FeedbackPrompts />
        </div>
      ),
      caption: "Conceptual illustration of printing and feedback",
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Our method"
        title="Because every hand is different."
        intro={
          <p>
            Many ready-made aids come in a single standard size. Our proposed method starts with the person and the object they want to use,
            takes two simple measurements, and adapts a parametric design to fit — then improves it with them, one print
            at a time.
          </p>
        }
        visual={
          <figure className="relative">
            <div className="blueprint relative overflow-hidden rounded-[var(--radius-panel)] bg-white/80 p-4 shadow-lift ring-1 ring-line sm:p-8">
              <HandMeasureDiagram
                className="h-auto w-full"
                title="Diagram of a hand marked with its width across the knuckles and the length of the index finger."
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-3 text-sm text-ink-muted">
              <span aria-hidden="true" className="inline-flex gap-1">
                <span className="size-2 rounded-full bg-terracotta" />
                <span className="size-2 rounded-full bg-forest" />
              </span>
              Two starting measurements: knuckle width and index-finger length.
            </figcaption>
          </figure>
        }
      />

      <section aria-labelledby="method-title" className="pb-20 md:pb-28">
        <div className="container-page">
          <div className="flex flex-col gap-8 border-t border-line pt-14 md:pt-20 lg:flex-row lg:items-end lg:justify-between">
            <Reveal className="flex max-w-3xl flex-col gap-5">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                Four stages
              </p>
              <h2 id="method-title" className="font-display text-display-lg font-bold text-balance text-forest">
                From a conversation at home to a part that fits.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md">
              <p className="text-lead text-ink-muted">
                This is the method we are proposing and refining. It has not yet been evaluated in a pilot — the pilot
                is how we will find out what needs to change.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 md:mt-16 lg:mt-4">
            <MethodExplorer steps={processSteps} visuals={visuals} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="feedback-title"
        data-tone="dark"
        className="grain section-y relative overflow-hidden bg-forest text-ivory"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="blueprint-dark absolute inset-0 opacity-60" />
          <div className="absolute -top-48 -left-48 size-[34rem] rounded-full bg-forest-soft/60 blur-3xl" />
        </div>
        <div className="container-page flex flex-col gap-14 md:gap-20">
          <SectionHeading
            tone="dark"
            eyebrow="Design philosophy"
            title={<span id="feedback-title">Built through continuous feedback.</span>}
            intro={
              <p>
                No design will be finished on its first print. Each version will go back to the person it was made for, and
                what they tell us will change the next one — the shape, the size, sometimes the whole idea. We would rather make
                five honest versions than one confident guess.
              </p>
            }
            aside={
              <p className="max-w-xs border-l border-marigold/50 pl-5 text-[0.9375rem] leading-relaxed text-ivory/75">
                Every concept on this site sits somewhere in this loop — most of them still near the beginning.
              </p>
            }
          />
          <FeedbackLoop steps={feedbackLoop} />
        </div>
      </section>

      <FittingScope />

      <CTASection
        eyebrow="Shape the method"
        title="Help us get the fit right."
        text={
          <p>
            We are looking for families willing to take part in a future supervised pilot, and occupational therapists, physiotherapists
            and designers willing to challenge how we measure and adapt.
          </p>
        }
        primary={{
          label: "Register for the pilot",
          href: "/contact?reason=pilot#contact-form",
        }}
        secondary={{
          label: "Review our method",
          href: "/contact?reason=clinical#contact-form",
        }}
      />
    </>
  );
}
