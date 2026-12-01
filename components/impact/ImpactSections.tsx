import {
  ClipboardCheck,
  FileWarning,
  Lock,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { ImpactMotif } from "@/components/impact/ImpactMotifs";
import { impactThemes, pilotMetrics, pilotResults } from "@/lib/impact";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* Hero: where the evidence stands today                               */
/* ------------------------------------------------------------------ */

const evidence = [
  {
    label: "Existing research",
    status: "Summarised, with sources",
    kind: "research",
    state: "done",
  },
  {
    label: "Our fitting method",
    status: "Proposed",
    kind: "approach",
    state: "done",
  },
  {
    label: "Product ideas",
    status: "Design & prototype concepts",
    kind: "concept",
    state: "done",
  },
  {
    label: "Pilot with families",
    status: "Planned — not started",
    kind: "future",
    state: "next",
  },
  {
    label: "Measured impact",
    status: "None yet",
    kind: "neutral",
    state: "none",
  },
] as const;

/** A plain status ledger: what exists today, and what does not exist yet. */
export function EvidenceStatus() {
  return (
    <figure className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(220_232_220/0.9),transparent)]"
      />
      <div className="rounded-[var(--radius-panel)] bg-white/90 p-6 shadow-lift ring-1 ring-line sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div className="flex flex-col gap-1">
            <p className="eyebrow text-terracotta-ink">Status</p>
            <p className="font-display text-xl font-bold text-forest">
              Where the evidence stands
            </p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-forest text-marigold"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none">
              <circle
                cx="12"
                cy="12"
                r="8.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="1.8"
                opacity="0.6"
              />
              <circle cx="12" cy="12" r="1.4" fill="currentColor" />
            </svg>
          </span>
        </div>
        <ol className="relative mt-5 flex flex-col gap-4">
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[0.4375rem] w-px bg-line-strong"
          />
          {evidence.map((e) => (
            <li
              key={e.label}
              className="relative flex flex-col items-start gap-1.5 pl-8 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-[0.1875rem] left-0 size-3.5 rounded-full sm:top-1/2 sm:-translate-y-1/2",
                  e.state === "done" && "bg-forest ring-4 ring-white",
                  e.state === "next" &&
                    "bg-white ring-2 ring-forest ring-offset-2 ring-offset-white",
                  e.state === "none" &&
                    "border-2 border-dashed border-ink-subtle bg-white",
                )}
              />
              <span
                className={cn(
                  "text-[0.9375rem] font-semibold",
                  e.state === "none" ? "text-ink-muted" : "text-forest",
                )}
              >
                {e.label}
                <span className="sr-only">:</span>
              </span>
              <Tag
                kind={e.kind}
                className="shrink-0 text-xs! tracking-normal! normal-case!"
              >
                {e.status}
              </Tag>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-4 px-2 text-sm leading-relaxed text-ink-muted">
        We will update this as work moves forward — including when something
        does not work.
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Five intended-impact themes                                         */
/* ------------------------------------------------------------------ */

export function ImpactThemes() {
  return (
    <section
      aria-labelledby="themes-title"
      className="section-y pt-8! md:pt-12!"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="Five themes"
          title={<span id="themes-title">What we hope will change.</span>}
          intro={
            <p>
              These are the outcomes we are designing towards. They are
              intentions, not results — we will only claim them once a pilot
              shows them.
            </p>
          }
        />
        <ol className="mt-14 border-b border-line md:mt-20">
          {impactThemes.map((t, i) => (
            <Reveal as="li" key={t.key} delay={i * 0.04}>
              <article
                aria-labelledby={`theme-${t.key}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-4 border-t border-line py-9 md:grid-cols-12 md:items-center md:gap-8 md:py-12"
              >
                <span className="font-display text-sm font-bold text-ink-subtle tabular-nums md:col-span-1 md:text-base">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3
                  id={`theme-${t.key}`}
                  className="font-display text-display-md font-bold text-forest md:col-span-4 lg:text-[2.5rem] lg:leading-[1.05]"
                >
                  {t.title}
                </h3>
                <div className="col-span-3 row-start-2 flex flex-col gap-4 md:col-span-5 md:row-start-auto">
                  <p className="max-w-lg text-lead text-ink-muted">{t.text}</p>
                  <Tag kind="intended">Intended impact</Tag>
                </div>
                <div className="col-start-3 row-start-1 ml-auto w-20 md:col-span-2 md:col-start-auto md:row-start-auto md:w-full md:max-w-[8.5rem]">
                  <div className="aspect-square rounded-[1.5rem] bg-cream p-3 ring-1 ring-line transition-[transform,background-color] duration-500 ease-[var(--ease-out-soft)] group-hover:-rotate-3 group-hover:bg-sage md:p-5">
                    <ImpactMotif name={t.key} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Impact framework: person → household → family → community          */
/* ------------------------------------------------------------------ */

const layers = [
  {
    title: "Person",
    text: "More independence and dignity in the specific daily tasks they choose to work on.",
    fill: "#173D32",
  },
  {
    title: "Household",
    text: "Familiar everyday objects — the stove, the tumbler, the bolt — that become more accessible.",
    fill: "#24513F",
  },
  {
    title: "Family & caregivers",
    text: "Less routine reliance on others for selected simple tasks, and fewer moments of waiting for help.",
    fill: "#B9CFBB",
  },
  {
    title: "Community & design practice",
    text: "Inclusive, locally made design that takes overlooked physical needs seriously — and is openly shared.",
    fill: "#F8F6EF",
  },
];

export function ImpactFramework() {
  const C = 260;
  const radii = [74, 136, 194, 250];
  return (
    <section
      aria-labelledby="framework-title"
      className="grain section-y relative overflow-hidden bg-sage"
    >
      <div
        aria-hidden="true"
        className="blueprint pointer-events-none absolute inset-0 -z-10 opacity-60"
      />
      <div className="container-page">
        <SectionHeading
          eyebrow="How impact flows"
          title={
            <span id="framework-title">From one pair of hands outwards.</span>
          }
          intro={
            <p>
              A good adaptation starts with one person and one task. If it
              works, its effects should reach further — to the home, the people
              who help, and the way products are designed.
            </p>
          }
        />

        <div className="mt-14 grid items-center gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure className="flex flex-col items-center gap-5">
              <svg
                viewBox="0 0 520 520"
                className="h-auto w-full max-w-[34rem]"
                role="img"
              >
                <title>
                  Our impact framework (intended): four concentric rings —
                  person at the centre, then household, family and caregivers,
                  and community and design practice on the outside.
                </title>
                {[...radii].reverse().map((r, ri) => {
                  const i = radii.length - 1 - ri;
                  return (
                    <circle
                      key={r}
                      cx={C}
                      cy={C}
                      r={r}
                      fill={layers[i].fill}
                      stroke="#173D32"
                      strokeOpacity={i === 3 ? 0.18 : 0.1}
                    />
                  );
                })}
                {/* Ripple arrows */}
                {[0, 1, 2].map((i) => {
                  const y0 = C + radii[i] + 6;
                  const y1 = C + radii[i + 1] - 10;
                  const stroke = i === 0 ? "#E9BD63" : "#173D32";
                  return (
                    <g key={i} opacity={i === 0 ? 1 : 0.55}>
                      <line
                        x1={C}
                        x2={C}
                        y1={y0}
                        y2={y1}
                        stroke={stroke}
                        strokeWidth="2"
                        strokeDasharray="3 4"
                      />
                      <path
                        d={`M${C - 5} ${y1 - 6} L${C} ${y1} L${C + 5} ${y1 - 6}`}
                        stroke={stroke}
                        strokeWidth="2"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}
                <circle cx={C} cy={C - 22} r="9" fill="#E9BD63" />
                <text
                  x={C}
                  y={C + 14}
                  textAnchor="middle"
                  className="font-display"
                  fontSize="23"
                  fontWeight="800"
                  fill="#F8F6EF"
                >
                  Person
                </text>
                {/* Ring labels set along each band's upper arc */}
                <defs>
                  {[1, 2, 3].map((i) => {
                    const r = (radii[i - 1] + radii[i]) / 2;
                    return (
                      <path
                        key={i}
                        id={`impact-arc-${i}`}
                        d={`M${C - r} ${C} A${r} ${r} 0 0 1 ${C + r} ${C}`}
                      />
                    );
                  })}
                </defs>
                {[1, 2, 3].map((i) => (
                  <text
                    key={i}
                    className="font-display"
                    fontSize="20"
                    fontWeight="700"
                    fill={i === 1 ? "#F8F6EF" : "#173D32"}
                    dominantBaseline="central"
                    letterSpacing="0.01em"
                  >
                    <textPath
                      href={`#impact-arc-${i}`}
                      startOffset="50%"
                      textAnchor="middle"
                    >
                      {layers[i].title}
                    </textPath>
                  </text>
                ))}
              </svg>
              <figcaption className="flex flex-wrap items-center justify-center gap-3 text-sm text-ink-muted">
                <span className="font-display font-semibold text-forest">
                  Our impact framework (intended)
                </span>
                <Tag kind="intended">Intended impact</Tag>
              </figcaption>
            </figure>
          </Reveal>

          <ol className="flex flex-col gap-3 lg:col-span-6">
            {layers.map((l, i) => (
              <Reveal as="li" key={l.title} delay={i * 0.06}>
                <div className="flex gap-5 rounded-[var(--radius-card)] bg-ivory/80 p-5 ring-1 ring-forest/10 md:p-6">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex size-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold tabular-nums",
                      i === 0
                        ? "bg-forest text-marigold"
                        : i === 1
                          ? "bg-forest-soft text-ivory"
                          : i === 2
                            ? "bg-sage-deep text-forest"
                            : "bg-white text-forest ring-1 ring-forest/20",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-xl font-bold text-forest">
                      {l.title}
                    </h3>
                    <p className="text-[0.9875rem] leading-relaxed text-ink-muted">
                      {l.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pilot measurement framework                                         */
/* ------------------------------------------------------------------ */

export function PilotFramework() {
  const collected = pilotResults.length;
  return (
    <section aria-labelledby="measure-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pilot measurement framework"
          title={<span id="measure-title">How we’ll measure it.</span>}
          intro={
            <p>
              These are the measures we propose for our pilot. No results have
              been collected yet; we will publish findings — including negative
              or inconclusive ones — with sample sizes and methods.
            </p>
          }
          aside={
            <div className="flex items-center gap-4 rounded-[var(--radius-card)] bg-cream px-6 py-5 ring-1 ring-line-strong/70">
              <span className="font-display text-4xl font-extrabold text-forest tabular-nums">
                {collected}
                <span className="text-ink-muted">/{pilotMetrics.length}</span>
              </span>
              <span className="max-w-[11rem] text-sm leading-snug text-ink-muted">
                measures with published results so far
              </span>
            </div>
          }
        />

        <Reveal className="mt-14 md:mt-16">
          <div className="overflow-hidden rounded-[var(--radius-panel)] bg-white ring-1 ring-line">
            <div
              aria-hidden="true"
              className="hidden grid-cols-12 gap-6 border-b border-line bg-cream/60 px-8 py-4 text-xs font-semibold tracking-[0.08em] text-ink-muted uppercase lg:grid"
            >
              <span className="col-span-3">Measure</span>
              <span className="col-span-4">How it’s measured</span>
              <span className="col-span-2">Recorded as</span>
              <span className="col-span-2">Status</span>
              <span className="col-span-1 text-right">Result</span>
            </div>
            <ol className="divide-y divide-line">
              {pilotMetrics.map((m, i) => (
                <li
                  key={m.title}
                  className="grid gap-3 px-6 py-6 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-6 lg:py-6"
                >
                  <h3 className="flex items-baseline gap-3 font-display text-lg font-bold text-forest lg:col-span-3">
                    <span
                      aria-hidden="true"
                      className="text-sm text-ink-subtle tabular-nums"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {m.title}
                  </h3>
                  <dl className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:contents">
                    <div className="basis-full lg:col-span-4">
                      <dt className="sr-only">How it’s measured</dt>
                      <dd className="text-[0.9375rem] leading-relaxed text-ink-muted">
                        {m.method}
                      </dd>
                    </div>
                    <div className="lg:col-span-2">
                      <dt className="sr-only">Recorded as</dt>
                      <dd>
                        <span className="inline-flex rounded-md bg-ivory px-2 py-1 font-mono text-xs text-ink ring-1 ring-line">
                          {m.unit}
                        </span>
                      </dd>
                    </div>
                    <div className="lg:col-span-2">
                      <dt className="sr-only">Status</dt>
                      <dd>
                        <span className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-ink-muted ring-1 ring-inset ring-line-strong">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full border border-ink-subtle"
                          />
                          Not yet measured
                        </span>
                      </dd>
                    </div>
                    <div className="hidden lg:col-span-1 lg:block lg:text-right">
                      <dt className="sr-only">Result</dt>
                      <dd className="font-display text-2xl font-bold text-line-strong">
                        <span aria-hidden="true">—</span>
                        <span className="sr-only">No result yet</span>
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {pilotResults.length > 0 && <PilotResults />}
      </div>
    </section>
  );
}

/** Rendered only once real, published pilot results exist in lib/impact.ts. */
function PilotResults() {
  return (
    <div className="mt-16 flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Tag kind="research">Pilot results</Tag>
        <h3 className="font-display text-display-md font-bold text-forest">
          What we found
        </h3>
        <p className="max-w-2xl text-ink-muted">
          Each result is reported with its sample size and method. Small samples
          mean these are early signals, not proof.
        </p>
      </div>
      <ul className="grid gap-5 md:grid-cols-2">
        {pilotResults.map((r) => (
          <li
            key={r.metric}
            className="flex flex-col gap-3 rounded-[var(--radius-card)] bg-white p-7 ring-1 ring-line"
          >
            <p className="eyebrow text-terracotta-ink">{r.metric}</p>
            <p className="font-display text-2xl font-bold text-forest">
              {r.result}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm text-ink-muted">
              <dt className="font-semibold text-ink">Sample</dt>
              <dd>{r.sample}</dd>
              <dt className="font-semibold text-ink">Method</dt>
              <dd>{r.method}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Measurement principles                                              */
/* ------------------------------------------------------------------ */

const principles = [
  {
    icon: ClipboardCheck,
    title: "Consent first",
    text: "Participants agree in plain language, can stop at any time, and decide what is recorded about them.",
  },
  {
    icon: UsersRound,
    title: "Small, honest samples",
    text: "A pilot will be small. We will say exactly how small, and never present early signals as proof.",
  },
  {
    icon: FileWarning,
    title: "Report what didn’t work",
    text: "Designs that failed, measures that were inconclusive, and things we got wrong will be published too.",
  },
  {
    icon: Stethoscope,
    title: "Clinical review",
    text: "We will ask occupational therapists and physiotherapists to review our methods and our findings.",
  },
  {
    icon: Lock,
    title: "Protect privacy",
    text: "We do not collect medical diagnoses or health records. Feedback is about the tool, not the person’s condition.",
  },
];

export function MeasurementPrinciples() {
  return (
    <section aria-labelledby="principles-title" className="section-y pt-0!">
      <div className="container-page">
        <div className="rounded-[var(--radius-panel)] bg-cream p-5 sm:p-10 lg:p-14">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            <Reveal className="flex flex-col gap-5 px-1 pb-4 sm:col-span-2 sm:pb-6 lg:col-span-1 lg:justify-center lg:pr-6 lg:pb-0">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-terracotta/70"
                />
                How we will work
              </p>
              <h2
                id="principles-title"
                className="font-display text-display-lg font-bold text-balance text-forest lg:text-display-md"
              >
                Our measurement principles
              </h2>
              <p className="max-w-xl text-lead text-ink-muted lg:text-base lg:leading-relaxed">
                Measuring impact with older people means measuring carefully.
                These are the rules we are setting for ourselves before the
                first participant joins.
              </p>
            </Reveal>
            {/* role="list" keeps list semantics despite display: contents */}
            <ul role="list" className="contents">
              {principles.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal
                    as="li"
                    key={p.title}
                    delay={i * 0.05}
                    className={cn(
                      "flex flex-col gap-5 rounded-[var(--radius-card)] bg-ivory p-6 ring-1 ring-line md:p-7",
                      i === principles.length - 1 &&
                        "sm:col-span-2 lg:col-span-1",
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-forest text-marigold"
                      >
                        <Icon className="size-5" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-display text-sm font-bold text-ink-subtle tabular-nums"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-display text-lg font-bold text-forest">
                        {p.title}
                      </h3>
                      <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                        {p.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
