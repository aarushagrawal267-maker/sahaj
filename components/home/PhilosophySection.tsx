import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

/* Small drawn motifs — one idea each, in the brand's line language. */
const stroke = {
  fill: "none",
  stroke: "#173D32",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
};

function PersonMotif() {
  // A person at the centre of attention: concentric rings drawn in towards a figure.
  return (
    <svg
      viewBox="0 0 96 96"
      className="size-full"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="48" cy="48" r="44" {...stroke} strokeOpacity="0.18" />
      <circle
        cx="48"
        cy="48"
        r="32"
        {...stroke}
        strokeOpacity="0.3"
        strokeDasharray="2 4"
      />
      <circle cx="48" cy="48" r="20" fill="#DCE8DC" />
      <circle cx="48" cy="42" r="5" fill="#173D32" />
      <path
        d="M38 58c1.8-6 5.6-9 10-9s8.2 3 10 9"
        {...stroke}
        strokeWidth="2.2"
      />
      <circle cx="80" cy="22" r="4" fill="#C77B5B" />
    </svg>
  );
}

function SizesMotif() {
  // Grip-thickness reference circles: different hands, different sizes.
  return (
    <svg
      viewBox="0 0 96 96"
      className="size-full"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M8 78h80" {...stroke} strokeOpacity="0.25" />
      <circle cx="20" cy="70" r="8" {...stroke} strokeOpacity="0.45" />
      <circle cx="42" cy="66" r="12" {...stroke} strokeOpacity="0.6" />
      <circle cx="70" cy="60" r="18" fill="#C77B5B" />
      <circle cx="70" cy="60" r="6" fill="#F8F6EF" />
      <path d="M52 30h36M52 26v8M88 26v8" {...stroke} />
    </svg>
  );
}

function HomeMotif() {
  // An arched doorway with the sun rising: reaching Indian homes.
  return (
    <svg
      viewBox="0 0 96 96"
      className="size-full"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="68" cy="26" r="10" fill="#E9BD63" />
      <path d="M22 84V48a20 20 0 0 1 40 0v36" {...stroke} />
      <path d="M30 84V50a12 12 0 0 1 24 0v34" fill="#DCE8DC" />
      <path d="M10 84h76" {...stroke} strokeOpacity="0.35" />
      <path d="M42 62v10" {...stroke} strokeWidth="2.2" />
    </svg>
  );
}

const principles: { title: string; text: string; motif: ReactNode }[] = [
  {
    title: "Human-centred design",
    text: "We begin by understanding the people who will use our products — their homes, their routines and the exact moments that have become difficult.",
    motif: <PersonMotif />,
  },
  {
    title: "Personalised accessibility",
    text: "Different hands have different needs. Our approach explores adjustable and customised dimensions, so a design can be fitted to a hand rather than the other way round.",
    motif: <SizesMotif />,
  },
  {
    title: "Affordable innovation",
    text: "We aim to make practical assistive solutions more accessible to Indian households, using low-cost 3D printing and designs built for the objects already in the kitchen.",
    motif: <HomeMotif />,
  },
];

export function PhilosophySection() {
  return (
    <section aria-labelledby="philosophy-title" className="section-y">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-10 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            eyebrow="Our philosophy"
            size="lg"
            title={
              <span id="philosophy-title">
                Designed for independence. Built around real people.
              </span>
            }
          />
          <Reveal delay={0.1}>
            <figure className="relative max-w-md border-l-2 border-terracotta pl-6">
              <blockquote className="font-display text-[1.375rem] leading-snug font-semibold tracking-[-0.015em] text-forest sm:text-2xl">
                “{site.philosophy}”
              </blockquote>
              <figcaption className="mt-3 text-sm text-ink-muted">
                The belief behind every Sahaj Kit design
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <ol className="flex flex-col lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          {principles.map((p, i) => (
            <Reveal
              as="li"
              key={p.title}
              delay={i * 0.06}
              className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-4 border-t border-line-strong py-9 last:border-b sm:grid-cols-[4.5rem_1fr_auto] sm:gap-x-8 lg:py-11"
            >
              <span
                aria-hidden="true"
                className="font-display text-sm font-bold text-terracotta-ink tabular-nums sm:pt-1.5"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="col-span-2 flex flex-col gap-3 sm:col-span-1">
                <h3 className="font-display text-[1.625rem] leading-tight font-bold tracking-[-0.02em] text-forest sm:text-3xl">
                  {p.title}
                </h3>
                <p className="max-w-md text-[1.0625rem] leading-relaxed text-ink-muted">
                  {p.text}
                </p>
              </div>
              <div className="col-start-2 row-start-1 size-16 sm:col-start-3 sm:size-20">
                {p.motif}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
