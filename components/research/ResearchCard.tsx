import { ArrowUpRight } from "lucide-react";
import type { Source, SourceKind } from "@/lib/sources";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

// Matches the key in the hero ("How to read this page"): published studies
// are sage, other existing work (open-source, programmes, market) is neutral.
const tagKind: Record<SourceKind, "research" | "neutral"> = {
  "Existing research": "research",
  "Existing open-source work": "neutral",
  "Existing work in India": "neutral",
  "Existing market": "neutral",
};

/**
 * A single cited source, laid out like an entry in a well-made reference list:
 * reference number, kind, year, title, publisher, what it is, why it matters,
 * key points and a clearly marked external link.
 */
export function ResearchCard({
  source,
  number,
  headingLevel = "h3",
  className,
}: {
  source: Source;
  /** Reference number shown as [01], [02] … */
  number: number;
  headingLevel?: "h3" | "h4";
  className?: string;
}) {
  const Heading = headingLevel;
  const ref = String(number).padStart(2, "0");
  const titleId = `source-${source.id}`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] bg-[#fffdf8] ring-1 ring-line transition-shadow duration-500 ease-[var(--ease-out-soft)] hover:shadow-lift",
        className,
      )}
    >
      <div className="flex flex-col gap-6 p-5 sm:p-8 md:p-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="font-display text-sm font-bold tracking-[0.04em] text-forest tabular-nums">
            <span aria-hidden="true" className="text-terracotta-ink">
              [
            </span>
            <span className="sr-only">Reference </span>
            {ref}
            <span aria-hidden="true" className="text-terracotta-ink">
              ]
            </span>
          </span>
          <Tag kind={tagKind[source.kind]}>{source.kind}</Tag>
          <span className="ml-auto text-sm font-medium text-ink-muted tabular-nums">{source.year}</span>
        </div>

        <div className="flex flex-col gap-3">
          <Heading
            id={titleId}
            className="font-display text-[1.3125rem] leading-[1.2] font-bold tracking-[-0.015em] text-forest sm:text-[1.375rem] md:text-2xl"
          >
            {source.title}
          </Heading>
          <p className="text-[0.9375rem] leading-relaxed text-ink-muted">{source.publisher}</p>
        </div>

        <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink">{source.summary}</p>

        <dl className="flex flex-col border-t border-line">
          <div className="grid gap-2 py-5 md:grid-cols-[9.5rem_1fr] md:gap-6">
            <dt className="eyebrow pt-1 text-forest">Why it matters</dt>
            <dd className="max-w-[60ch] border-l-2 border-sage-deep pl-4 leading-relaxed text-ink md:border-l-0 md:pl-0">
              {source.relevance}
            </dd>
          </div>

          {source.keyPoints && source.keyPoints.length > 0 && (
            <div className="grid gap-2 border-t border-line pt-5 md:grid-cols-[9.5rem_1fr] md:gap-6">
              <dt className="eyebrow pt-1 text-ink-muted">Key points from the source</dt>
              <dd>
                <ul className="flex flex-col divide-y divide-line">
                  {source.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3.5 py-3 text-[0.9375rem] leading-relaxed text-ink-muted first:pt-0 last:pb-0"
                    >
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-terracotta" />
                      <span className="max-w-[60ch]">{point}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="mt-auto border-t border-line px-5 sm:px-8 md:px-10">
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link -mx-2 inline-flex min-h-14 items-center gap-2 px-2 font-display text-[0.9375rem] font-semibold text-forest transition-colors hover:text-terracotta-ink"
        >
          Read the source
          <span className="sr-only">: {source.title} (opens in a new tab)</span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
          />
        </a>
      </div>
    </article>
  );
}
