import { ArrowUpRight } from "lucide-react";
import { stats, type Stat } from "@/lib/stats";
import { getSource } from "@/lib/sources";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { referenceNumber } from "@/components/research/ExistingWork";

const byId = (id: string) => stats.find((s) => s.id === id) as Stat;

/** 10 × 10 grid: each dot is one person in a hundred. Purely a visual restatement of a published percentage. */
function DotGrid({ filled }: { filled: number }) {
  return (
    <svg viewBox="0 0 200 200" className="h-auto w-full max-w-[11rem]" aria-hidden="true" focusable="false">
      {Array.from({ length: 100 }, (_, i) => {
        const col = i % 10;
        const row = Math.floor(i / 10);
        const on = i < filled;
        return (
          <circle
            key={i}
            cx={10 + col * 20}
            cy={10 + row * 20}
            r={on ? 6.2 : 4.2}
            fill={on ? "#E9BD63" : "rgb(248 246 239 / 0.16)"}
          />
        );
      })}
    </svg>
  );
}

/** Source line with a cross-reference to the numbered entry in "Learning from existing work". */
function SourceNote({ stat }: { stat: Stat }) {
  return (
    <p className="text-[0.8125rem] leading-relaxed text-ivory/75">
      <span className="font-semibold text-ivory/90">Source: </span>
      {stat.source}
      <span aria-hidden="true"> · </span>
      <span className="sr-only">. </span>
      <span className="whitespace-nowrap">{stat.year}</span>
      <span aria-hidden="true"> · </span>
      <span className="sr-only">. </span>
      <a
        href={`#source-${stat.sourceId}`}
        className="whitespace-nowrap text-ivory/90 underline decoration-marigold/50 underline-offset-2 hover:text-marigold hover:decoration-marigold"
      >
        <span className="sr-only">See reference </span>
        <span aria-hidden="true">Ref. </span>[{referenceNumber(stat.sourceId)}]
      </a>
    </p>
  );
}

function ActivityStat({
  stat,
  abbr,
  name,
  gist,
  examples,
}: {
  stat: Stat;
  abbr: string;
  name: string;
  /** Two or three words, kept to one line so the two cards align. */
  gist: string;
  examples: string;
}) {
  return (
    <div className="flex h-full flex-col gap-8 rounded-[var(--radius-card)] bg-ivory/[0.045] p-6 ring-1 ring-ivory/10 sm:p-8 md:p-10">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="eyebrow whitespace-nowrap text-marigold">
            <abbr title={name} className="no-underline">
              {abbr}
            </abbr>
            <span className="text-ivory/75"> · {gist}</span>
          </p>
          <p className="mt-5 font-display text-[clamp(4.5rem,3rem+5vw,7.5rem)] leading-[0.9] font-extrabold tracking-[-0.05em] text-ivory tabular-nums">
            {stat.value}
            <span className="text-marigold">{stat.suffix.trim()}</span>
          </p>
        </div>
        <div className="hidden w-32 shrink-0 sm:block md:w-40">
          <DotGrid filled={stat.value} />
        </div>
      </div>
      <p className="max-w-[34ch] font-display text-xl leading-snug font-semibold text-ivory">
        of people aged 60+ {stat.label}.
      </p>
      <p className="max-w-[52ch] leading-relaxed text-ivory/75">
        <span className="font-semibold text-ivory/90">{name}</span> {examples}
      </p>
      <div className="mt-auto border-t border-ivory/10 pt-5">
        <SourceNote stat={stat} />
      </div>
    </div>
  );
}

export function ProblemEvidence() {
  const adl = byId("adl");
  const iadl = byId("iadl");
  const pop2011 = byId("population-2011");
  const pop2050 = byId("population-2050");
  const lasi = getSource("lasi-executive-summary");
  const cohort = getSource("lasi-cohort-profile");
  const ratio = pop2011.value / pop2050.value;

  return (
    <section
      id="evidence"
      aria-labelledby="evidence-title"
      data-tone="dark"
      className="grain relative overflow-hidden bg-forest text-ivory section-y"
    >
      <div aria-hidden="true" className="blueprint-dark pointer-events-none absolute inset-0 -z-10 opacity-80" />
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="flex flex-col gap-6 lg:col-span-7">
            <p className="eyebrow inline-flex items-center gap-2.5 text-marigold">
              <span aria-hidden="true" className="h-px w-6 bg-marigold/60" />
              The problem, in evidence
            </p>
            <h2 id="evidence-title" className="font-display text-display-xl font-bold text-ivory">
              Everyday difficulty is common. And India is ageing.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col gap-5 lg:col-span-5">
            <Tag kind="research">Existing research</Tag>
            <p className="text-lead text-ivory/80">
              The Longitudinal Ageing Study in India is the country&rsquo;s first nationally representative survey of
              people aged 45 and above. Its first wave, carried out in 2017&ndash;18, asked how people manage everyday
              activities, from dressing and eating to cooking and taking medicines.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:mt-20 md:grid-cols-2">
          <Reveal className="h-full">
            <ActivityStat
              stat={adl}
              abbr="ADL"
              name="Activities of daily living"
              gist="Basic self-care"
              examples="cover eating, dressing, bathing, using the toilet and getting in and out of bed."
            />
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <ActivityStat
              stat={iadl}
              abbr="IADL"
              name="Instrumental activities of daily living"
              gist="Running a household"
              examples="include preparing meals, taking medicines, managing money, shopping for groceries and making a phone call."
            />
          </Reveal>
        </div>

        {/* Population: a static, proportional comparison of two published figures */}
        <Reveal className="mt-5">
          <figure className="rounded-[var(--radius-card)] bg-ivory/[0.045] p-6 ring-1 ring-ivory/10 sm:p-8 md:p-10">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <p className="eyebrow text-marigold">People aged 60 and above in India</p>
              <p className="text-[0.8125rem] text-ivory/70">Bars drawn to scale</p>
            </div>
            <dl className="mt-8 flex flex-col gap-8">
              {[
                { stat: pop2011, width: ratio, bar: "bg-ivory/80", year: "2011", tag: "Census of India" },
                { stat: pop2050, width: 1, bar: "bg-marigold", year: "2050", tag: "Projection" },
              ].map(({ stat, width, bar, year, tag }) => (
                <div key={stat.id} className="grid gap-3 md:grid-cols-[11rem_1fr] md:items-start md:gap-8">
                  <dt className="flex items-baseline gap-3 md:flex-col md:gap-1">
                    <span className="font-display text-2xl font-extrabold tracking-[-0.02em] text-ivory tabular-nums">
                      {year}
                    </span>
                    <span className="text-[0.8125rem] text-ivory/70">{tag}</span>
                  </dt>
                  <dd className="flex flex-col gap-3">
                    <div className="flex items-center gap-4">
                      <div className="h-3 flex-1 overflow-hidden rounded-full bg-ivory/[0.07]">
                        <div className={`h-full rounded-full ${bar}`} style={{ width: `${(width * 100).toFixed(1)}%` }} />
                      </div>
                    </div>
                    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-[clamp(2.5rem,2rem+2vw,3.75rem)] leading-none font-extrabold tracking-[-0.04em] text-ivory tabular-nums">
                        {stat.value}
                        <span className="ml-1.5 text-[0.45em] font-bold tracking-[-0.01em] text-marigold">
                          {stat.suffix.trim()}
                        </span>
                      </span>
                      <span className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-ivory/75">{stat.detail}</span>
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
            <figcaption className="mt-8 border-t border-ivory/10 pt-5">
              <SourceNote stat={pop2011} />
              <SourceNote stat={pop2050} />
            </figcaption>
          </figure>
        </Reveal>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            {/* Same shape as <Tag kind="approach">, re-toned for the dark panel */}
            <span className="inline-flex w-fit items-center rounded-full bg-ivory/10 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-ivory uppercase ring-1 ring-ivory/20 ring-inset">
              Our interpretation
            </span>
            <p className="mt-5 max-w-[40ch] font-display text-display-md font-semibold text-ivory">
              Many of these activities happen at a household object: the gas knob, the medicine strip, the door bolt,
              the steel tumbler.
            </p>
            <p className="mt-5 max-w-[60ch] leading-relaxed text-ivory/75">
              LASI measures difficulty with activities, not with objects, so this link is our interpretation rather than
              a finding of the survey. It is why we start our design work at the point where a hand meets a familiar
              object.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="eyebrow text-ivory/70">Cited in this section</p>
            <ul className="mt-4 flex flex-col divide-y divide-ivory/10 border-y border-ivory/10">
              {[
                { s: lasi, ref: referenceNumber("lasi-executive-summary"), short: "LASI Wave 1 Executive Summary", by: "IIPS et al., 2020" },
                {
                  s: cohort,
                  ref: referenceNumber("lasi-cohort-profile"),
                  short: "Cohort Profile: LASI",
                  by: "Perianayagam et al., International Journal of Epidemiology, 2022",
                },
              ].map(
                ({ s, ref, short, by }) =>
                  s && (
                    <li key={s.id}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid min-h-16 grid-cols-[2.5rem_1fr_auto] items-center gap-x-3 py-4 transition-colors"
                      >
                        <span aria-hidden="true" className="font-display text-sm font-bold text-marigold tabular-nums">
                          [{ref}]
                        </span>
                        <span className="flex flex-col gap-1">
                          <span className="font-display font-semibold text-ivory group-hover:text-marigold">{short}</span>
                          <span className="text-[0.8125rem] text-ivory/70">{by}</span>
                        </span>
                        <span className="sr-only">(opens in a new tab)</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-5 shrink-0 text-marigold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>
                    </li>
                  ),
              )}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
