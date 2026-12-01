import { sources, type Source } from "@/lib/sources";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ResearchCard } from "@/components/research/ResearchCard";

type Group = {
  id: string;
  label: string;
  title: string;
  text: string;
  ids: Source["id"][];
};

const groups: Group[] = [
  {
    id: "group-research",
    label: "Research",
    title: "Surveys and studies",
    text: "The national evidence on everyday functioning in later life, how it was gathered, and what a careful study of printed aids found.",
    ids: ["lasi-executive-summary", "lasi-cohort-profile", "gallup-pearce-2018"],
  },
  {
    id: "group-community",
    label: "Open & community work",
    title: "The people who came before us",
    text: "Makers, engineers and persons with disabilities have been designing and openly sharing assistive tools for years. Their generosity is the reason a project like ours can start at all.",
    ids: ["makers-making-change", "icrc-enable-makeathon"],
  },
  {
    id: "group-market",
    label: "The market in India",
    title: "What families can already buy",
    text: "Ready-made adaptive products are already sold in India. We see personalised, object-specific adaptations as complementary to them.",
    ids: ["ableys-adaptive-utensils"],
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

// Numbering follows reading order so [01]…[06] read as one reference list.
const numbered = groups.map((group, gi) => {
  const offset = groups.slice(0, gi).reduce((sum, g) => sum + g.ids.length, 0);
  return {
    ...group,
    items: group.ids
      .map((id) => sources.find((s) => s.id === id))
      .filter((s): s is Source => Boolean(s))
      .map((source, i) => ({ source, number: offset + i + 1 })),
  };
});

/** The [NN] reference number a source carries on this page, for in-text citations elsewhere on it. */
export const referenceNumber = (id: Source["id"]) => {
  const hit = numbered.flatMap((g) => g.items).find((item) => item.source.id === id);
  return hit ? pad(hit.number) : "";
};

export function ExistingWork() {
  return (
    <section id="existing-work" aria-labelledby="existing-work-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          eyebrow="Learning from existing work"
          title={<span id="existing-work-title">We stand on a lot of good work.</span>}
          intro="Six sources shape how we think. Each is summarised in our own words, with a note on why it matters to us and a link to the original. Please read them, not just our summaries."
        />

        <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28">
          {numbered.map((group) => (
            <div key={group.id} className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <Reveal className="flex flex-col gap-4 lg:sticky lg:top-32">
                  <p className="eyebrow text-terracotta-ink">{group.label}</p>
                  <h3 id={group.id} className="font-display text-display-md font-bold text-forest">
                    {group.title}
                  </h3>
                  <p className="max-w-[44ch] leading-relaxed text-ink-muted">{group.text}</p>
                  {group.items.length > 0 && (
                  <p className="mt-1 font-display text-sm font-semibold text-forest tabular-nums">
                    {group.items.length === 1
                      ? `Reference [${pad(group.items[0].number)}]`
                      : `References [${pad(group.items[0].number)}]–[${pad(group.items[group.items.length - 1].number)}]`}
                  </p>
                  )}
                </Reveal>
              </div>
              <ul aria-labelledby={group.id} className="flex flex-col gap-5 lg:col-span-8">
                {group.items.map(({ source, number }) => (
                  <Reveal as="li" key={source.id}>
                    <ResearchCard source={source} number={number} headingLevel="h4" />
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
