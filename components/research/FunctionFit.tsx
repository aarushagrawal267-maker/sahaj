import { ArrowUpRight } from "lucide-react";
import { getSource } from "@/lib/sources";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { referenceNumber } from "@/components/research/ExistingWork";

const lessons = [
  {
    title: "User requirements",
    text: "What the person actually needs to do, in their own kitchen, with their own objects, at their own pace.",
  },
  {
    title: "Comfort",
    text: "Pressure points, edges, weight and warmth in the hand, over weeks of use rather than a single demonstration.",
  },
  {
    title: "Appropriate fitting",
    text: "The right size for this hand and this object, and the right tool for this person in the first place.",
  },
];

/**
 * Editorial section built on Gallup, Bow & Pearce (2018). It separates what
 * the paper reports from the lesson we take from it.
 */
export function FunctionFit() {
  const paper = getSource("gallup-pearce-2018");
  // "Authors — Journal, vol(issue), page" → a conventional reference order.
  const [authors, journal] = (paper?.publisher ?? "").split(" — ");

  return (
    <section id="function-and-fit" aria-labelledby="function-fit-title" className="section-y pt-0!">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-sage/70 ring-1 ring-sage-deep/60">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-60" />

          <div className="relative px-6 pt-14 pb-10 sm:px-10 md:px-14 md:pt-20 lg:px-20">
            <Reveal className="flex flex-col gap-6">
              <p className="eyebrow inline-flex items-center gap-2.5 text-forest">
                <span aria-hidden="true" className="h-px w-6 bg-forest/40" />
                A lesson from the literature
              </p>
              <h2 id="function-fit-title" className="font-display text-display-2xl font-extrabold text-forest">
                Function is not
                <br className="hidden sm:block" /> the same as{" "}
                <span className="relative whitespace-nowrap">
                  fit.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 12"
                    preserveAspectRatio="none"
                    className="absolute -bottom-1 left-0 h-3 w-full text-terracotta"
                  >
                    <path d="M2 8 C 30 2, 60 2, 118 7" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h2>
            </Reveal>
          </div>

          <div className="relative grid gap-4 px-4 pb-4 sm:px-6 sm:pb-6 lg:grid-cols-2">
            {/* What the paper reports */}
            <Reveal className="h-full">
              <div className="flex h-full flex-col gap-8 rounded-[calc(var(--radius-panel)-0.75rem)] bg-[#fffdf8] p-6 sm:p-8 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <Tag kind="research">What the study reports</Tag>
                  <span className="text-sm text-ink-subtle">Gallup, Bow &amp; Pearce · Geriatrics · 2018</span>
                </div>

                <dl className="grid grid-cols-2 gap-6 border-y border-line py-8">
                  <div className="flex flex-col gap-2">
                    <dt className="order-2 text-[0.9375rem] leading-snug text-ink-muted">
                      freely available designs printed on low-cost desktop printers performed their mechanical functions
                    </dt>
                    <dd className="order-1 font-display text-[clamp(3rem,2.4rem+2.4vw,4.5rem)] leading-none font-extrabold tracking-[-0.045em] text-forest tabular-nums">
                      20<span className="text-terracotta">/</span>20
                    </dd>
                  </div>
                  <div className="flex flex-col gap-2">
                    <dt className="order-2 text-[0.9375rem] leading-snug text-ink-muted">
                      average saving compared with commercial equivalents (U.S. market)
                    </dt>
                    <dd className="order-1 font-display text-[clamp(3rem,2.4rem+2.4vw,4.5rem)] leading-none font-extrabold tracking-[-0.045em] text-forest tabular-nums">
                      &gt;94<span className="text-terracotta">%</span>
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-4">
                  <p className="max-w-[52ch] text-[1.0625rem] leading-relaxed text-ink">
                    And yet the authors do not stop at &ldquo;it works&rdquo;. They note that further study is needed to
                    have the devices evaluated by patients, and that designs should be redesigned and tested again
                    wherever problems are found.
                  </p>
                </div>

                {paper && (
                  <p className="mt-auto border-l-2 border-sage-deep pl-4 text-[0.875rem] leading-relaxed text-ink-muted">
                    <a
                      href={`#source-${paper.id}`}
                      className="font-semibold text-forest underline decoration-sage-deep decoration-2 underline-offset-2 hover:decoration-forest"
                    >
                      <span className="sr-only">Reference </span>[{referenceNumber(paper.id)}]
                    </a>{" "}
                    {authors} ({paper.year}). <cite className="not-italic">{paper.title}</cite>.
                    {journal && <> {journal}.</>}
                  </p>
                )}

                {paper && (
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-11 w-fit items-center gap-2 font-display text-[0.9375rem] font-semibold text-forest underline decoration-terracotta/50 decoration-2 underline-offset-4 hover:decoration-terracotta"
                  >
                    Read the paper
                    <span className="sr-only">: {paper.title} (opens in a new tab)</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                )}
              </div>
            </Reveal>

            {/* What we take from it */}
            <Reveal delay={0.08} className="h-full">
              <div
                data-tone="dark"
                className="flex h-full flex-col gap-8 rounded-[calc(var(--radius-panel)-0.75rem)] bg-forest p-6 text-ivory sm:p-8 md:p-10"
              >
                <span className="inline-flex w-fit items-center rounded-full bg-ivory/10 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-[0.08em] text-ivory uppercase ring-1 ring-ivory/20 ring-inset">
                  Our interpretation
                </span>
                <p className="font-display text-display-md font-semibold text-ivory">
                  An assistive device is not successful just because it is technically functional.
                </p>
                <p className="max-w-[52ch] leading-relaxed text-ivory/75">
                  A tool can pass every mechanical check and still sit unused in a drawer. For us, three things matter as
                  much as the mechanism:
                </p>
                <ol className="mt-auto flex flex-col divide-y divide-ivory/10 border-y border-ivory/10">
                  {lessons.map((l, i) => (
                    <li key={l.title} className="grid grid-cols-[2.25rem_1fr] gap-x-3 py-5">
                      <span aria-hidden="true" className="font-display text-sm font-bold text-marigold tabular-nums">
                        0{i + 1}
                      </span>
                      <span className="flex flex-col gap-1.5">
                        <span className="font-display text-lg font-bold text-ivory">{l.title}</span>
                        <span className="text-[0.9375rem] leading-relaxed text-ivory/75">{l.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
