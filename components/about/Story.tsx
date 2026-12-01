import { Reveal } from "@/components/ui/Reveal";
import { KitchenScene, MedicationScene, MobilityScene } from "@/components/illustrations/scenes/ProblemIllustrations";

const moments = [
  { Scene: KitchenScene, caption: "Turning a gas-stove knob", title: "Concept illustration of a kitchen with a gas stove" },
  { Scene: MedicationScene, caption: "Pressing a tablet from its strip", title: "Concept illustration of a tablet blister strip" },
  { Scene: MobilityScene, caption: "Sliding a stiff door bolt", title: "Concept illustration of a door with a tower bolt" },
];

/** The founding narrative, set as a long-form editorial column. */
export function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="section-y pt-8! md:pt-12!">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <Reveal className="flex flex-col gap-3 lg:sticky lg:top-32">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                Our story
              </p>
              <h2 id="story-title" className="font-display text-2xl font-bold text-forest">
                It started with a knob, a tumbler and a bolt.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-9 xl:col-span-8">
            <div className="max-w-[65ch]">
              <Reveal>
                <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-[1.3] font-medium tracking-[-0.02em] text-forest">
                  Sahaj Kit began with a simple observation: everyday household objects can become unexpectedly
                  difficult to use when someone&rsquo;s grip strength, finger movement or hand mobility changes.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-8 text-lead text-ink-muted">
                  For many elderly people and individuals living with physical limitations, something as ordinary as
                  turning a knob, holding a tumbler or operating a door bolt can become a challenge.
                </p>
              </Reveal>
            </div>

            <Reveal className="my-14 md:my-20">
              <figure className="relative pt-14 md:pt-20">
                <span
                  aria-hidden="true"
                  className="absolute top-0 -left-1 h-16 overflow-hidden font-display text-[7rem] leading-[0.95] font-extrabold text-terracotta select-none md:-left-2 md:h-24 md:text-[10rem]"
                >
                  &ldquo;
                </span>
                <blockquote className="relative">
                  <p className="font-display text-display-lg font-bold text-forest">
                    We believe thoughtful design can help address these overlooked problems.
                  </p>
                </blockquote>
                <div aria-hidden="true" className="mt-8 h-1 w-16 rounded-full bg-marigold" />
              </figure>
            </Reveal>

            <div className="max-w-[65ch]">
              <Reveal>
                <p className="text-lead text-ink-muted">
                  By combining 3D printing, user-centred design and an understanding of Indian household environments,
                  we are exploring accessible tools that adapt everyday objects to people&rsquo;s needs.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p className="mt-8 border-l-2 border-terracotta pl-5 font-display text-xl leading-snug font-semibold text-forest md:text-2xl">
                  Our ambition is simple: make everyday independence more achievable.
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* The three everyday moments named in the story */}
        <ul className="mt-16 grid gap-4 sm:grid-cols-3 md:mt-24 md:gap-5">
          {moments.map(({ Scene, caption, title }, i) => (
            <Reveal as="li" key={caption} delay={i * 0.06}>
              <figure className="overflow-hidden rounded-[var(--radius-card)] bg-cream/70 ring-1 ring-line">
                <div className="px-6 pt-6">
                  <Scene className="h-auto w-full" title={title} />
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-line/80 px-6 py-4">
                  <span className="font-display text-[0.9375rem] font-semibold text-forest">{caption}</span>
                  <span className="text-xs text-ink-subtle">Illustration</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
