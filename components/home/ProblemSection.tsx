import type { ComponentType } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import {
  KitchenScene,
  MedicationScene,
  MobilityScene,
  RoutinesScene,
} from "@/components/illustrations/scenes/ProblemIllustrations";

type Tone = "cream" | "sage" | "outline" | "forest";

const challenges: {
  title: string;
  text: string;
  objects: string[];
  Scene: ComponentType<{ className?: string; title?: string }>;
  sceneTitle: string;
  tone: Tone;
  span: string;
}[] = [
  {
    title: "Kitchen independence",
    text: "Turning gas-stove knobs and holding steel tumblers.",
    objects: ["Gas-stove knob", "Steel tumbler"],
    Scene: KitchenScene,
    sceneTitle:
      "Illustration: hands struggling to turn a small gas-stove knob and hold a smooth steel tumbler",
    tone: "cream",
    span: "lg:col-span-7",
  },
  {
    title: "Medication accessibility",
    text: "Opening blister packs and handling tablets.",
    objects: ["Blister pack", "Tablets"],
    Scene: MedicationScene,
    sceneTitle:
      "Illustration: a fingertip pressing a tablet through a foil blister pack",
    tone: "sage",
    span: "lg:col-span-5",
  },
  {
    title: "Everyday mobility",
    text: "Operating door bolts and turning small keys.",
    objects: ["Tower bolt", "Padlock key"],
    Scene: MobilityScene,
    sceneTitle:
      "Illustration: a hand pinching the small knob of a tower bolt beside a padlock and key",
    tone: "outline",
    span: "lg:col-span-5",
  },
  {
    title: "Personal routines",
    text: "Holding spoons, pens and toothbrushes.",
    objects: ["Spoon", "Pen", "Toothbrush"],
    Scene: RoutinesScene,
    sceneTitle:
      "Illustration: thin handles of a spoon, pen and toothbrush that need a tight grip",
    tone: "forest",
    span: "lg:col-span-7",
  },
];

const toneStyles: Record<
  Tone,
  {
    card: string;
    stage: string;
    index: string;
    title: string;
    text: string;
    chip: string;
  }
> = {
  cream: {
    card: "bg-cream",
    stage:
      "bg-[radial-gradient(ellipse_at_50%_70%,rgb(248_246_239/0.9),transparent_70%)]",
    index: "text-terracotta-ink",
    title: "text-forest",
    text: "text-ink-muted",
    chip: "bg-ivory/80 text-forest ring-line-strong/70",
  },
  sage: {
    card: "bg-sage",
    stage:
      "bg-[radial-gradient(ellipse_at_50%_70%,rgb(248_246_239/0.75),transparent_70%)]",
    index: "text-forest",
    title: "text-forest",
    text: "text-forest/80",
    chip: "bg-ivory/70 text-forest ring-sage-deep",
  },
  outline: {
    card: "bg-ivory ring-1 ring-inset ring-line-strong",
    stage:
      "blueprint [mask-image:radial-gradient(ellipse_at_50%_55%,black,transparent_72%)]",
    index: "text-terracotta-ink",
    title: "text-forest",
    text: "text-ink-muted",
    chip: "bg-cream text-forest ring-line-strong/70",
  },
  forest: {
    card: "bg-forest grain",
    stage: "bg-sage",
    index: "text-marigold",
    title: "text-ivory",
    text: "text-ivory/75",
    chip: "bg-ivory/10 text-ivory ring-ivory/15",
  },
};

export function ProblemSection() {
  return (
    <section aria-labelledby="problem-title" className="section-y">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="flex flex-col gap-5 lg:col-span-7">
            <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              The everyday problem
            </p>
            <h2
              id="problem-title"
              className="font-display text-display-xl font-bold text-forest"
            >
              Ordinary objects.{" "}
              <br className="hidden sm:block" />
              <span className="text-terracotta-ink">Extraordinary</span>{" "}
              challenges.
            </h2>
          </Reveal>
          <Reveal
            delay={0.1}
            className="flex max-w-xl flex-col gap-4 lg:col-span-5 lg:pb-2"
          >
            <p className="font-display text-xl leading-snug font-semibold tracking-[-0.01em] text-forest sm:text-[1.375rem]">
              Lighting the stove for morning chai. Pressing out the day’s
              tablet. Sliding the bolt at night.
            </p>
            <p className="text-[1.0625rem] leading-relaxed text-ink-muted">
              Moments most of us never think about can become slow, painful or
              impossible with arthritis, stroke-related limitations, reduced
              grip strength or age-related changes — and asking for help with
              them, every day, quietly chips away at independence.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 md:gap-5 lg:mt-20 lg:grid-cols-12">
          {challenges.map((c, i) => {
            const t = toneStyles[c.tone];
            const dark = c.tone === "forest";
            const wide = c.span === "lg:col-span-7";
            return (
              <Reveal
                as="li"
                key={c.title}
                delay={(i % 2) * 0.08}
                className={cn("flex", c.span)}
              >
                <article
                  data-tone={dark ? "dark" : undefined}
                  className={cn(
                    "relative flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] p-6 sm:p-8",
                    t.card,
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={cn(
                        "font-display text-sm font-bold tabular-nums tracking-wide",
                        t.index,
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ul
                      className="flex flex-wrap justify-end gap-1.5"
                      aria-label="Household objects"
                    >
                      {c.objects.map((o) => (
                        <li
                          key={o}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset",
                            t.chip,
                          )}
                        >
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={cn(
                      "relative my-6 flex h-56 items-center justify-center sm:h-64 lg:h-72",
                      dark &&
                        "overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] mx-auto w-full max-w-[26rem]",
                      dark && wide && "lg:max-w-[30rem]",
                    )}
                  >
                    <div
                      aria-hidden="true"
                      className={cn("absolute inset-0", t.stage)}
                    />
                    <c.Scene
                      className="relative h-full w-auto max-w-full"
                      title={c.sceneTitle}
                    />
                  </div>

                  <div className="mt-auto flex flex-col gap-2">
                    <h3
                      className={cn(
                        "font-display text-2xl font-bold tracking-[-0.02em] sm:text-[1.75rem]",
                        t.title,
                      )}
                    >
                      {c.title}
                    </h3>
                    <p
                      className={cn(
                        "text-base leading-relaxed sm:text-[1.0625rem]",
                        t.text,
                      )}
                    >
                      {c.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
