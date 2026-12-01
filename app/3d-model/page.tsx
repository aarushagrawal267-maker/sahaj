import { Box, Maximize2, MousePointer2, Move3d } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { pageMetadata } from "@/lib/metadata";
import { basePath } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Interactive 3D Model of the Kit",
  description:
    "Explore the Sahaj Kit adaptive-tool concepts in an interactive 3D model: rotate, zoom and compare everyday objects with and without each aid.",
  path: "/3d-model",
});

/** The standalone 3D experience lives in /public/3d-viewer/index.html. */
const viewerSrc = `${basePath}/3d-viewer/index.html`;

const tips = [
  { icon: MousePointer2, title: "Drag to rotate", text: "Turn each model to see how the aid sits on the object." },
  { icon: Move3d, title: "Zoom and reset", text: "Use the zoom controls, or reset the view at any time." },
  { icon: Box, title: "Compare", text: "Switch between the everyday object with and without the aid." },
];

export default function ThreeDModelPage() {
  return (
    <>
      <PageHero
        eyebrow="Interactive 3D"
        title="Explore the kit in three dimensions."
        intro={
          <p>
            Turn, zoom and compare our adaptive-tool concepts on the everyday objects they are designed for. The
            models are concept visualisations — not photographs or records of tested products.
          </p>
        }
        actions={
          <ButtonLink href={viewerSrc} external variant="secondary" arrow>
            Open full screen
          </ButtonLink>
        }
      />

      <section aria-labelledby="viewer-title" className="pb-20 md:pb-28">
        <div className="container-page">
          <h2 id="viewer-title" className="sr-only">
            Interactive 3D model
          </h2>
          <Reveal>
            <div className="overflow-hidden rounded-[var(--radius-panel)] bg-forest p-2 shadow-lift ring-1 ring-forest/10 sm:p-3">
              <div className="flex items-center justify-between gap-4 px-3 pt-1 pb-3 text-ivory sm:px-4">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex gap-1.5">
                    <span className="size-2.5 rounded-full bg-terracotta" />
                    <span className="size-2.5 rounded-full bg-marigold" />
                    <span className="size-2.5 rounded-full bg-sage" />
                  </span>
                  <span className="font-display text-sm font-semibold tracking-tight">Sahaj Kit · 3D concept model</span>
                </div>
                <a
                  href={viewerSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-ivory/85 transition-colors hover:text-marigold"
                >
                  <Maximize2 aria-hidden="true" className="size-4" />
                  <span className="hidden sm:inline">Full screen</span>
                  <span className="sr-only"> (opens the 3D model in a new tab)</span>
                </a>
              </div>
              <iframe
                src={viewerSrc}
                title="Sahaj Kit interactive 3D model of the adaptive-tool concepts"
                loading="lazy"
                className="block h-[78svh] min-h-[560px] w-full rounded-[calc(var(--radius-panel)-0.5rem)] bg-ivory md:min-h-[680px]"
                allow="fullscreen"
              />
            </div>
          </Reveal>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Tag kind="concept">Concept visualisation</Tag>
            <p className="max-w-2xl text-sm text-ink-muted">
              Every Sahaj Kit design is a concept or prototype concept. None is clinically validated, certified or
              available to buy.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {tips.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-[var(--radius-card)] bg-cream p-6 ring-1 ring-line-strong/60">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-forest text-marigold"
                >
                  <Icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-forest">{title}</h3>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-ink-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="See it in your own hands."
        text="Register for the pilot to help us turn these concepts into tools that fit real hands and real homes."
        primary={{ label: "Register for the pilot", href: "/contact?reason=pilot#contact-form" }}
        secondary={{ label: "See the product concepts", href: "/products" }}
      />
    </>
  );
}
