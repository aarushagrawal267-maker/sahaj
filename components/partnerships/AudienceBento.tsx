import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type Audience = {
  key: string;
  title: string;
  text: string;
  span: string;
  tone: "forest" | "sage" | "cream" | "white";
  Motif: (p: { className?: string }) => React.ReactNode;
};

const audiences: Audience[] = [
  {
    key: "families",
    title: "Families",
    text: "Adult children and family members looking for practical assistive solutions for elderly relatives — sometimes from another city, and not always sure where to start.",
    span: "lg:col-span-4",
    tone: "forest",
    Motif: FamiliesMotif,
  },
  {
    key: "clinics",
    title: "Rehabilitation and physiotherapy clinics",
    text: "Potential partners who understand the needs of people with limited hand function, and who could guide fitting and review.",
    span: "lg:col-span-2",
    tone: "sage",
    Motif: ClinicMotif,
  },
  {
    key: "communities",
    title: "Senior citizen communities",
    text: "Organisations and groups supporting elderly people, where small changes can reach many households.",
    span: "lg:col-span-2",
    tone: "white",
    Motif: CommunityMotif,
  },
  {
    key: "homes",
    title: "Old-age homes",
    text: "Institutions exploring accessible everyday living solutions for the residents in their care.",
    span: "lg:col-span-2",
    tone: "cream",
    Motif: HomeMotif,
  },
  {
    key: "ngos",
    title: "NGOs and CSR programmes",
    text: "Organisations interested in accessibility, inclusion and ageing-related initiatives.",
    span: "lg:col-span-2",
    tone: "white",
    Motif: NgoMotif,
  },
];

const tones = {
  forest: "bg-forest text-ivory",
  sage: "bg-sage ring-1 ring-sage-deep/60",
  cream: "bg-cream ring-1 ring-line-strong/60",
  white: "bg-white/70 ring-1 ring-line",
};

/** "Who we aim to serve" — editorial bento of five audiences with small drawn motifs. */
export function AudienceBento() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {audiences.map((a, i) => {
        const dark = a.tone === "forest";
        const hero = i === 0;
        return (
          <Reveal
            as="li"
            key={a.key}
            delay={i * 0.06}
            className={cn(
              "relative flex overflow-hidden rounded-[var(--radius-card)]",
              tones[a.tone],
              a.span,
              hero && "sm:col-span-2",
            )}
          >
            <div
              data-tone={dark ? "dark" : undefined}
              className={cn(
                "relative flex w-full flex-col gap-6 p-6 md:p-8",
                hero && "min-h-[22rem] md:min-h-[17rem] md:flex-row md:items-end md:justify-between md:gap-10 lg:min-h-[24rem]",
              )}
            >
              {dark && <div aria-hidden="true" className="blueprint-dark pointer-events-none absolute inset-0 opacity-70" />}
              <div
                className={cn(
                  "relative order-first",
                  hero ? "h-36 md:order-last md:h-full md:max-h-60 md:w-[46%]" : "h-20",
                  dark ? "text-marigold" : "text-forest",
                )}
                aria-hidden="true"
              >
                <a.Motif className={cn("h-full", hero ? "w-full md:ml-auto" : "w-auto")} />
              </div>
              <div className={cn("relative flex flex-col gap-3", hero && "mt-auto md:max-w-sm", i === 1 && "lg:mt-auto")}>
                <span
                  aria-hidden="true"
                  className={cn("font-display text-sm font-semibold tabular-nums", dark ? "text-ivory/60" : "text-ink-muted")}
                >
                  0{i + 1}
                </span>
                <h3
                  className={cn(
                    "font-display font-bold tracking-[-0.02em]",
                    hero ? "text-display-md text-ivory" : "text-xl leading-snug text-forest",
                  )}
                >
                  {a.title}
                </h3>
                <p className={cn("text-[0.9375rem] leading-relaxed", dark ? "text-ivory/75" : "text-ink-muted")}>{a.text}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}

/* ---------- Motifs ---------- */

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function FamiliesMotif({ className }: { className?: string }) {
  // Two generations at a doorway: a tall figure and an older figure, linked by a hand-hold arc.
  return (
    <svg viewBox="0 0 320 220" className={className} preserveAspectRatio="xMaxYMax meet" {...stroke}>
      <path d="M40 210V70a50 50 0 0 1 100 0v140" opacity=".35" />
      <path d="M8 210h304" opacity=".3" />
      <circle cx="198" cy="64" r="20" fill="currentColor" fillOpacity=".15" />
      <path d="M168 210v-70c0-24 13-44 30-44s30 20 30 44v70" />
      <circle cx="268" cy="98" r="16" fill="#C77B5B" stroke="none" />
      <path d="M246 210v-52c0-19 10-34 22-34s22 15 22 34v52" />
      <path d="M296 150v60" opacity=".7" />
      <path d="M222 150c10 14 22 14 30 2" stroke="#E9BD63" strokeWidth="3" />
      <circle cx="90" cy="120" r="3" fill="currentColor" stroke="none" opacity=".5" />
    </svg>
  );
}

function ClinicMotif({ className }: { className?: string }) {
  // An open hand outline with joint markers — the hand as something measured and understood.
  return (
    <svg viewBox="0 0 160 80" className={className} {...stroke}>
      {[
        [28, 18],
        [39, 10],
        [50, 12],
        [61, 22],
      ].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="9" height={50 - y} rx="4.5" fill="currentColor" fillOpacity=".08" />
      ))}
      <path d="M26 46h46v14c0 10-8 18-18 18h-10c-10 0-18-8-18-18z" fill="currentColor" fillOpacity=".12" />
      <path d="M72 52l10-12c3-4 9 0 6 5l-12 19" />
      {[
        [32.5, 30],
        [43.5, 24],
        [54.5, 26],
        [65.5, 34],
      ].map(([x, y]) => (
        <circle key={`j${x}`} cx={x} cy={y} r="2.5" fill="#C77B5B" stroke="none" />
      ))}
      <path d="M104 18h44M104 34h32M104 50h40" opacity=".55" />
    </svg>
  );
}

function CommunityMotif({ className }: { className?: string }) {
  // A circle of chairs/people around a shared centre.
  return (
    <svg viewBox="0 0 160 80" className={className} {...stroke}>
      <circle cx="56" cy="40" r="28" opacity=".3" strokeDasharray="2 6" />
      <circle cx="56" cy="40" r="7" fill="#E9BD63" stroke="none" />
      {Array.from({ length: 6 }).map((_, i) => {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={56 + Math.cos(a) * 28} cy={40 + Math.sin(a) * 28} r="6" fill="currentColor" fillOpacity=".14" />;
      })}
      <path d="M108 26h40M108 42h28M108 58h36" opacity=".55" />
    </svg>
  );
}

function HomeMotif({ className }: { className?: string }) {
  // A long, low residence with rows of windows — one window lit.
  return (
    <svg viewBox="0 0 160 80" className={className} {...stroke}>
      <path d="M8 76h144" opacity=".35" />
      <path d="M18 76V34l50-22 50 22v42" />
      {[38, 62, 86].map((x) => (
        <rect key={x} x={x - 6} y="40" width="12" height="12" rx="2" opacity=".5" />
      ))}
      <rect x="56" y="40" width="12" height="12" rx="2" fill="#E9BD63" stroke="none" />
      <path d="M60 76V60h16v16" />
      <circle cx="138" cy="58" r="14" fill="currentColor" fillOpacity=".12" />
      <path d="M138 72v4" />
    </svg>
  );
}

function NgoMotif({ className }: { className?: string }) {
  // Many small contributions converging into one stronger line.
  return (
    <svg viewBox="0 0 160 80" className={className} {...stroke}>
      {[14, 30, 46, 62].map((y) => (
        <path key={y} d={`M10 ${y}C50 ${y} 60 40 92 40`} opacity=".45" />
      ))}
      <path d="M92 40h48" strokeWidth="3" />
      <circle cx="146" cy="40" r="7" fill="#C77B5B" stroke="none" />
      {[14, 30, 46, 62].map((y) => (
        <circle key={`d${y}`} cx="10" cy={y} r="3" fill="currentColor" stroke="none" />
      ))}
    </svg>
  );
}
