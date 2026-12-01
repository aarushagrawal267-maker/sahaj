import { ArrowUpRight } from "lucide-react";
import type { Source, SourceKind } from "@/lib/sources";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

const tagKind: Record<SourceKind, "research" | "neutral"> = {
  "Existing research": "research",
  "Existing open-source work": "research",
  "Existing work in India": "research",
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
      <div className="flex flex-col gap-6 p-6 sm:p-8 md:p-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span className="font-display text-sm font-bold tracking-[0.04em] text-forest tabular-nums">
            <span aria-hidden="true" className="text-terracotta-ink">
              [
            </span>
            {ref}
            <span aria-hidden="true" className="text-terracotta-ink">
              ]
            </span>
          </span>
          <Tag kind={tagKind[source.kind]}>{source.kind}</Tag>
          <span className="ml-auto text-sm font-medium text-ink-subtle tabular-nums">{source.year}</span>
        </div>

        <div className="flex flex-col gap-3">
          <Heading id={titleId} className="font-display text-[1.375rem] leading-[1.2] font-bold tracking-[-0.015em] text-forest md:text-2xl">
            {source.title}
          </Heading>
          <p className="text-[0.9375rem] leading-relaxed text-ink-subtle">{source.publisher}</p>
        </div>

        <p className="max-w-[62ch] text-[1.0625rem] leading-relaxed text-ink">{source.summary}</p>

        <div className="rounded-2xl bg-sage/45 p-5 md:p-6">
          <p className="eyebrow text-forest">Why it matters</p>
          <p className="mt-2.5 max-w-[62ch] leading-relaxed text-ink">{source.relevance}</p>
        </div>

        {source.keyPoints && source.keyPoints.length > 0 && (
          <div>
            <p className="eyebrow text-ink-muted">Key points from the source</p>
            <ul className="mt-4 flex flex-col divide-y divide-line border-y border-line">
              {source.keyPoints.map((point) => (
                <li key={point} className="flex gap-4 py-3.5 text-[0.9375rem] leading-relaxed text-ink-muted">
                  <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-terracotta" />
                  <span className="max-w-[62ch]">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-auto border-t border-line px-6 sm:px-8 md:px-10">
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
