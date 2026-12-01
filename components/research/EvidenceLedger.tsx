import { sources } from "@/lib/sources";
import { Tag } from "@/components/ui/Tag";

/**
 * Hero companion for the research page: a "how to read this page" key that
 * makes the difference between existing evidence, existing work, our own
 * direction and (as yet non-existent) user-testing results explicit.
 */
export function EvidenceLedger() {
  const research = sources.filter((s) => s.kind === "Existing research").length;
  const other = sources.length - research;

  const rows = [
    {
      tag: <Tag kind="research">Existing research</Tag>,
      text: "Published surveys and studies, cited with publisher and year.",
      value: String(research).padStart(2, "0"),
      unit: "studies",
    },
    {
      tag: <Tag kind="neutral">Existing work</Tag>,
      text: "Open-source, community and market work we learn from.",
      value: String(other).padStart(2, "0"),
      unit: "references",
    },
    {
      tag: <Tag kind="approach">Our design direction</Tag>,
      text: "What we propose to do. Objectives, not achievements.",
      value: "05",
      unit: "pillars",
    },
    {
      tag: <Tag kind="future">User-testing results</Tag>,
      text: "None yet. A supervised pilot comes first; findings will be published here.",
      value: "00",
      unit: "results",
    },
  ];

  return (
    <aside
      aria-label="How to read this page"
      className="relative rounded-[var(--radius-panel)] bg-[#fffdf8]/90 p-6 shadow-lift ring-1 ring-line backdrop-blur-sm sm:p-8"
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-line pb-5">
        <p className="font-display text-lg font-bold text-forest">How to read this page</p>
        <p className="eyebrow text-ink-subtle">Key</p>
      </div>
      <dl className="divide-y divide-line">
        {rows.map((row) => (
          <div key={row.unit} className="grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2.5 py-5">
            <dt>{row.tag}</dt>
            <dd className="row-span-2 text-right">
              <span className="block font-display text-[2rem] leading-none font-extrabold tracking-[-0.03em] text-forest tabular-nums">
                {row.value}
              </span>
              <span className="mt-1 block text-xs font-medium text-ink-subtle">{row.unit}</span>
            </dd>
            <dd className="max-w-[34ch] text-[0.9375rem] leading-snug text-ink-muted">{row.text}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
