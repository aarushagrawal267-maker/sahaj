import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeImpactAreas, pilotResults } from "@/lib/impact";
import { developmentStages, products } from "@/lib/products";
import { processSteps } from "@/lib/process";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";

/* One small drawn mark per impact area. */
const marks = [
  // Greater independence — a figure stepping forward
  <g key="a">
    <circle cx="24" cy="13" r="4.5" fill="#173D32" />
    <path
      d="M24 19v11l-6 9M24 30l6 9M17 25l7-3 7 3"
      fill="none"
      stroke="#173D32"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>,
  // More accessible homes — an arched doorway
  <g key="b">
    <path
      d="M12 40V24a12 12 0 0 1 24 0v16"
      fill="#DCE8DC"
      stroke="#173D32"
      strokeWidth="2"
    />
    <path d="M7 40h34" stroke="#173D32" strokeWidth="2" strokeLinecap="round" />
    <circle cx="29" cy="30" r="1.8" fill="#C77B5B" />
  </g>,
  // Less reliance for routine tasks — a loop that opens
  <g key="c">
    <path
      d="M34 16a13 13 0 1 0 4 10"
      fill="none"
      stroke="#173D32"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M30 10l5 6-7 2"
      fill="none"
      stroke="#173D32"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="26" r="4" fill="#E9BD63" />
  </g>,
  // Inclusion by design — overlapping circles
  <g key="d">
    <circle cx="18" cy="24" r="10" fill="#DCE8DC" />
    <circle
      cx="30"
      cy="24"
      r="10"
      fill="none"
      stroke="#173D32"
      strokeWidth="2"
    />
    <circle cx="24" cy="24" r="3" fill="#C77B5B" />
  </g>,
];

type Evidence = {
  kind: "research" | "approach" | "concept" | "neutral";
  label: string;
  text: string;
  status: string;
  /** 0–3: how much evidence exists today. Drives the small level meter. */
  level: 0 | 1 | 2 | 3;
};

export function ImpactSection() {
  const hasResults = pilotResults.length > 0;
  const designConcepts = products.filter((p) => p.stage === 0).length;
  const prototypeConcepts = products.filter((p) => p.stage === 1).length;

  const ledger: Evidence[] = [
    {
      kind: "research",
      label: "Existing research",
      text: "Published national figures on ageing and difficulty with daily activities (LASI Wave 1, survey 2017–18; Census of India 2011).",
      status: "Published · cited",
      level: 3,
    },
    {
      kind: "approach",
      label: "Our approach",
      text: `A ${processSteps.length}-step method — ${processSteps
        .map((s) => s.title)
        .join(" → ")} — fitted to one person and one object at a time.`,
      status: "Proposed",
      level: 2,
    },
    {
      kind: "concept",
      label: "Our concepts",
      text: `${products.length} concepts: ${prototypeConcepts} ${developmentStages[1].label.toLowerCase()}s and ${designConcepts} ${developmentStages[0].label.toLowerCase()}s. None has been user-tested.`,
      status: "In development",
      level: 1,
    },
  ];

  return (
    <section aria-labelledby="impact-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Impact"
          size="xl"
          title={
            <span id="impact-title">
              Independence is the impact that matters.
            </span>
          }
          intro={
            <p>
              We will judge Sahaj Kit by one thing: whether people can do more
              of their own day, on their own terms. Here is what we are aiming
              for — and, honestly, what we can show so far.
            </p>
          }
        />

        <Reveal className="mt-14 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line-strong pt-6 lg:mt-20">
          <Tag kind="intended">Intended impact</Tag>
          <p className="text-sm text-ink-muted">
            What we are designing towards. None of it has been measured yet.
          </p>
        </Reveal>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {homeImpactAreas.map((a, i) => (
            <Reveal
              as="li"
              key={a.title}
              delay={i * 0.07}
              className="flex gap-5 rounded-[var(--radius-card)] bg-white/60 p-6 ring-1 ring-line sm:flex-col sm:p-7"
            >
              <svg
                viewBox="0 0 48 48"
                className="size-11 shrink-0 sm:size-12"
                aria-hidden="true"
                focusable="false"
              >
                {marks[i]}
              </svg>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg leading-tight font-bold tracking-[-0.015em] text-forest sm:text-xl">
                  {a.title}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                  {a.text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Honesty ledger: what exists today, layer by layer */}
        <Reveal className="mt-6 lg:mt-8">
          <div
            role="group"
            aria-labelledby="ledger-title"
            className="overflow-hidden rounded-[var(--radius-panel)] bg-cream ring-1 ring-line-strong/70"
          >
            <div className="flex flex-col gap-1.5 border-b border-line-strong/70 px-6 py-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:px-10 sm:py-7">
              <h3
                id="ledger-title"
                className="font-display text-xl font-bold tracking-[-0.015em] text-forest sm:text-2xl"
              >
                Where the evidence stands
              </h3>
              <p className="text-sm text-ink-muted">
                Updated when pilot results exist — not before.
              </p>
            </div>

            <ol className="divide-y divide-line-strong/60">
              {ledger.map((row) => (
                <li
                  key={row.label}
                  className="grid gap-3 px-6 py-6 sm:px-10 md:grid-cols-[13rem_1fr_11rem] md:items-center md:gap-8"
                >
                  <Tag kind={row.kind}>{row.label}</Tag>
                  <p className="text-[0.9375rem] leading-relaxed text-ink">
                    {row.text}
                  </p>
                  <LevelMeter level={row.level} label={row.status} />
                </li>
              ))}

              <li className="grid gap-3 bg-ivory/70 px-6 py-7 sm:px-10 md:grid-cols-[13rem_1fr_11rem] md:items-start md:gap-8">
                <Tag kind="neutral" className="md:mt-1">
                  User-testing results
                </Tag>
                {hasResults ? (
                  <ul className="flex flex-col gap-3">
                    {pilotResults.map((r) => (
                      <li key={r.metric} className="text-[0.9375rem] text-ink">
                        <span className="font-semibold">{r.metric}:</span>{" "}
                        {r.result}{" "}
                        <span className="text-ink-muted">
                          ({r.sample}; {r.method})
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex flex-col gap-1.5 rounded-2xl border border-dashed border-line-strong px-5 py-4">
                    <p className="font-display text-lg font-bold text-forest">
                      None yet.
                    </p>
                    <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                      Our pilot hasn’t begun measuring outcomes. When it does,
                      we’ll publish what we find here — including what didn’t
                      work.
                    </p>
                  </div>
                )}
                <LevelMeter
                  level={hasResults ? 1 : 0}
                  label={`${pilotResults.length} ${pilotResults.length === 1 ? "result" : "results"}`}
                  className="md:mt-1.5"
                />
              </li>
            </ol>
          </div>
        </Reveal>

        <Reveal className="mt-10">
          <Link
            href="/impact"
            className="group inline-flex min-h-11 items-center gap-2 font-display font-semibold text-forest underline decoration-terracotta/50 decoration-2 underline-offset-[6px] hover:decoration-terracotta"
          >
            How we plan to measure impact
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Three short bars + a status word. Purely visual; the word carries the meaning. */
function LevelMeter({
  level,
  label,
  className,
}: {
  level: 0 | 1 | 2 | 3;
  label: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-display text-sm font-semibold text-forest md:justify-end",
        className,
      )}
    >
      <span aria-hidden="true" className="flex gap-1">
        {[1, 2, 3].map((n) => (
          <span
            key={n}
            className={cn(
              "h-3.5 w-1.5 rounded-full",
              n <= level ? "bg-forest" : "bg-line-strong",
            )}
          />
        ))}
      </span>
      {label}
    </p>
  );
}
