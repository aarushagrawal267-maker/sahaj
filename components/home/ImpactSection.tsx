import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeImpactAreas, pilotResults } from "@/lib/impact";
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

export function ImpactSection() {
  const hasResults = pilotResults.length > 0;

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

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5">
          {homeImpactAreas.map((a, i) => (
            <Reveal
              as="li"
              key={a.title}
              delay={i * 0.07}
              className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-white/60 p-7 ring-1 ring-line"
            >
              <svg
                viewBox="0 0 48 48"
                className="size-12"
                aria-hidden="true"
                focusable="false"
              >
                {marks[i]}
              </svg>
              <div className="flex flex-col gap-2.5">
                <h3 className="font-display text-xl leading-tight font-bold tracking-[-0.015em] text-forest">
                  {a.title}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                  {a.text}
                </p>
              </div>
              <Tag kind="intended" className="mt-auto">
                Intended impact
              </Tag>
            </Reveal>
          ))}
        </ul>

        {/* Honesty ledger */}
        <Reveal className="mt-6 lg:mt-8">
          <div
            role="group"
            aria-labelledby="ledger-title"
            className="overflow-hidden rounded-[var(--radius-panel)] bg-cream ring-1 ring-line-strong/70"
          >
            <div className="flex flex-col gap-2 border-b border-line-strong/70 px-7 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
              <h3
                id="ledger-title"
                className="font-display text-lg font-bold text-forest"
              >
                Where the evidence stands
              </h3>
              <p className="text-sm text-ink-muted">
                Updated when pilot results exist — not before.
              </p>
            </div>
            <div className="grid md:grid-cols-2">
              <div className="flex flex-col gap-5 px-7 py-8 sm:px-10 sm:py-10">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-display text-base font-bold text-forest">
                    Intended impact
                  </h4>
                  <span className="font-display text-sm font-bold text-ink-muted tabular-nums">
                    {homeImpactAreas.length} goals
                  </span>
                </div>
                <ul className="flex flex-col gap-3">
                  {homeImpactAreas.map((a) => (
                    <li
                      key={a.title}
                      className="flex items-center gap-3 text-[0.9375rem] text-ink"
                    >
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-full bg-marigold ring-4 ring-marigold/20"
                      />
                      {a.title}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-5 border-t border-line-strong/70 bg-ivory/60 px-7 py-8 sm:px-10 sm:py-10 md:border-t-0 md:border-l">
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-display text-base font-bold text-forest">
                    Demonstrated through user testing
                  </h4>
                  <span className="font-display text-sm font-bold text-ink-muted tabular-nums">
                    {pilotResults.length}{" "}
                    {pilotResults.length === 1 ? "result" : "results"}
                  </span>
                </div>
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
                  <div className="flex flex-1 flex-col justify-center gap-3 rounded-2xl border border-dashed border-line-strong p-6">
                    <p className="font-display text-lg font-bold text-forest">
                      No results yet.
                    </p>
                    <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                      Our pilot hasn’t begun measuring outcomes. When it does,
                      we’ll publish what we find here — including what didn’t
                      work.
                    </p>
                  </div>
                )}
              </div>
            </div>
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
