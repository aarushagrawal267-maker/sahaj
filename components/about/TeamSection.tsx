import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/lib/team";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/**
 * Team grid. Renders nothing when `members` is empty, so no placeholder or
 * invented people ever appear. Populate `team` in lib/team.ts to show it.
 */
export function TeamSection({ members }: { members: TeamMember[] }) {
  if (members.length === 0) return null;

  return (
    <section id="team" aria-labelledby="team-title" className="section-y pt-0!">
      <div className="container-page">
        <SectionHeading eyebrow="The team" title={<span id="team-title">The people behind Sahaj Kit.</span>} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {members.map((m, i) => (
            <Reveal as="li" key={m.name} delay={(i % 3) * 0.05} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-[#fffdf8] ring-1 ring-line">
                <div className="relative aspect-[4/3] bg-sage">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={`Portrait of ${m.name}`}
                      fill
                      sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <div aria-hidden="true" className="blueprint flex h-full items-center justify-center">
                      <span className="flex size-28 items-center justify-center rounded-full bg-forest font-display text-4xl font-bold tracking-[-0.02em] text-ivory">
                        {initials(m.name)}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6 md:p-8">
                  <h3 className="font-display text-xl font-bold text-forest">{m.name}</h3>
                  <p className="text-sm font-semibold text-terracotta-ink">{m.role}</p>
                  {m.bio && <p className="mt-2 leading-relaxed text-ink-muted">{m.bio}</p>}
                  {m.link && (
                    <a
                      href={m.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-4 font-display text-[0.9375rem] font-semibold text-forest hover:text-terracotta-ink"
                    >
                      Profile
                      <span className="sr-only">: {m.name} (opens in a new tab)</span>
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
