import Link from "next/link";
import { ArrowDown } from "lucide-react";
import type { ContactReason } from "@/lib/contact";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type Pathway = {
  reason: ContactReason;
  audience: string;
  title: string;
  text: string;
  cta: string;
  Motif: () => React.ReactNode;
  tone: "ivory" | "sage" | "cream" | "forest";
};

const pathways: Pathway[] = [
  {
    reason: "pilot",
    audience: "For families",
    title: "Take part in a pilot",
    text: "If someone in your home struggles with a stove knob, a tumbler or a blister pack, we would like to learn from your everyday routines.",
    cta: "Register interest",
    Motif: FamilyMotif,
    tone: "sage",
  },
  {
    reason: "clinical",
    audience: "For healthcare professionals",
    title: "Review our concepts",
    text: "Occupational therapists, physiotherapists and clinicians: your critique of our designs is the input we value most.",
    cta: "Offer a review",
    Motif: ReviewMotif,
    tone: "ivory",
  },
  {
    reason: "partnership",
    audience: "For organisations",
    title: "Partner with us",
    text: "Clinics, senior communities, old-age homes, NGOs and CSR teams exploring accessibility and ageing initiatives.",
    cta: "Discuss a partnership",
    Motif: NetworkMotif,
    tone: "cream",
  },
  {
    reason: "design",
    audience: "For designers and makers",
    title: "Build with us",
    text: "Product designers, engineers and 3D-printing makers who want to contribute to practical assistive design.",
    cta: "Contribute",
    Motif: MakerMotif,
    tone: "forest",
  },
];

const toneClass = {
  ivory: "bg-white/70 ring-1 ring-line text-ink",
  sage: "bg-sage ring-1 ring-sage-deep/60 text-ink",
  cream: "bg-cream ring-1 ring-line-strong/70 text-ink",
  forest: "bg-forest text-ivory ring-1 ring-forest",
};

/** Four ways in — each card pre-selects the matching reason in the form. */
export function PathwayCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {pathways.map((p, i) => {
        const dark = p.tone === "forest";
        return (
          <Reveal as="li" key={p.reason} delay={i * 0.06} className="flex">
            <Link
              href={`/contact?reason=${p.reason}#contact-form`}
              data-tone={dark ? "dark" : undefined}
              className={cn(
                "group relative flex w-full flex-col overflow-hidden rounded-[var(--radius-card)] p-6 transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:shadow-lift md:p-7",
                toneClass[p.tone],
              )}
            >
              <div className="flex items-start justify-between gap-4">
                <p className={cn("eyebrow min-h-[2.6em]", dark ? "text-marigold" : "text-terracotta-ink")}>{p.audience}</p>
                <span
                  aria-hidden="true"
                  className={cn("font-display text-sm font-semibold tabular-nums", dark ? "text-ivory/50" : "text-ink-subtle")}
                >
                  0{i + 1}
                </span>
              </div>
              <div
                aria-hidden="true"
                className={cn(
                  "my-6 h-16 w-full origin-left transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04] sm:my-8 sm:h-24 md:my-10",
                  dark ? "text-marigold" : "text-forest",
                )}
              >
                <p.Motif />
              </div>
              <h3 className={cn("font-display text-2xl font-bold tracking-[-0.02em]", dark ? "text-ivory" : "text-forest")}>
                {p.title}
              </h3>
              <p className={cn("mt-3 text-[0.9375rem] leading-relaxed", dark ? "text-ivory/75" : "text-ink-muted")}>
                {p.text}
              </p>
              <span
                className={cn(
                  "mt-auto inline-flex min-h-11 items-center gap-2 pt-6 font-display text-[0.9375rem] font-semibold",
                  dark ? "text-marigold" : "text-forest",
                )}
              >
                {p.cta}
                <ArrowDown
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

/* Small line motifs — drawn, not generic icons. */

function FamilyMotif() {
  return (
    <svg viewBox="0 0 200 96" className="h-full w-auto" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M20 88V46L64 14l44 32v42" />
      <path d="M8 88h184" opacity=".35" />
      <circle cx="132" cy="38" r="11" fill="currentColor" fillOpacity=".12" />
      <path d="M114 88c0-17 8-30 18-30s18 13 18 30" />
      <circle cx="170" cy="50" r="8" fill="#C77B5B" stroke="none" />
      <path d="M157 88c0-13 6-22 13-22s13 9 13 22" />
      <path d="M48 88V64h32v24" opacity=".5" />
    </svg>
  );
}

function ReviewMotif() {
  return (
    <svg viewBox="0 0 200 96" className="h-full w-auto" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="56" cy="48" r="38" opacity=".35" />
      <circle cx="56" cy="48" r="24" />
      <circle cx="56" cy="48" r="4" fill="#C77B5B" stroke="none" />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <line
            key={i}
            x1={56 + Math.cos(a) * 30}
            y1={48 + Math.sin(a) * 30}
            x2={56 + Math.cos(a) * 34}
            y2={48 + Math.sin(a) * 34}
            opacity=".6"
          />
        );
      })}
      <path d="M112 30h72M112 48h56M112 66h64" />
      <path d="M112 30h20" stroke="#C77B5B" strokeWidth="3" />
    </svg>
  );
}

function NetworkMotif() {
  return (
    <svg viewBox="0 0 200 96" className="h-full w-auto" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M40 66 100 26l60 40M40 66h120" opacity=".45" />
      <path d="M100 26v58" opacity=".45" strokeDasharray="3 6" />
      <circle cx="100" cy="26" r="13" fill="#E9BD63" stroke="none" />
      <circle cx="40" cy="66" r="12" fill="currentColor" fillOpacity=".12" />
      <circle cx="160" cy="66" r="12" fill="currentColor" fillOpacity=".12" />
      <circle cx="100" cy="84" r="6" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MakerMotif() {
  return (
    <svg viewBox="0 0 200 96" className="h-full w-auto" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M84 8h32l-8 18h-16z" fill="currentColor" fillOpacity=".15" />
      <path d="M100 26v10" />
      {[48, 58, 68, 78].map((y, i) => (
        <path key={y} d={`M${56 - i * 4} ${y}h${88 + i * 8}`} opacity={0.4 + i * 0.2} />
      ))}
      <path d="M56 40h58" stroke="currentColor" strokeWidth="3" />
      <circle cx="116" cy="40" r="3" fill="#E9BD63" stroke="none" />
      <path d="M8 88h184" opacity=".35" />
    </svg>
  );
}
