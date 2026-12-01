import { Tiro_Devanagari_Hindi } from "next/font/google";
import { Reveal } from "@/components/ui/Reveal";

/**
 * A dedicated Devanagari face so the name renders the same on every device
 * (system fallbacks vary widely between Android, iOS, macOS and Windows).
 * Loaded only by this component.
 */
const devanagari = Tiro_Devanagari_Hindi({
  weight: "400",
  subsets: ["devanagari"],
  display: "swap",
  preload: false,
});

const implications = [
  {
    title: "Effortless to use",
    text: "Less force, less twisting, less fine finger movement for the same everyday task.",
  },
  {
    title: "Natural in the home",
    text: "A tool that sits comfortably beside the steel tumblers and the gas stove, not in a medicine cabinet.",
  },
  {
    title: "Easy to get right",
    text: "Sized from simple measurements, so it fits the person instead of the other way round.",
  },
];

/** A typographic moment for the name: सहज · Sahaj — easy, effortless. */
export function NameMeaning() {
  return (
    <section id="the-name" aria-labelledby="name-title" className="section-y pt-0!">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[var(--radius-panel)] bg-cream ring-1 ring-line">
          <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 opacity-50" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 size-[22rem] rounded-full bg-marigold/25 blur-3xl"
          />
          <div className="relative grid gap-12 px-6 py-14 sm:px-10 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-24">
            <Reveal className="flex min-w-0 flex-col gap-6 lg:col-span-7">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                The name
              </p>
              <h2 id="name-title" className="flex flex-col">
                <span
                  lang="hi"
                  className={`${devanagari.className} block pt-[0.08em] text-[clamp(5.75rem,2.6rem+13vw,13rem)] leading-[1.12] font-normal text-forest`}
                >
                  सहज
                </span>
                <span className="sr-only">: Sahaj, Hindi for easy or effortless</span>
              </h2>

              {/* Dictionary-style entry */}
              <div aria-hidden="true" className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-line-strong pt-5">
                <span className="font-display text-display-md font-extrabold text-forest">Sahaj</span>
                <span className="font-display text-lg text-ink-muted">sa&middot;haj</span>
                <span className="text-sm text-ink-muted italic">Hindi, adjective</span>
              </div>
              <ol className="flex flex-col gap-2 text-lead text-ink">
                <li className="grid grid-cols-[1.75rem_1fr]">
                  <span className="font-display font-bold text-terracotta-ink tabular-nums">1</span>
                  <span>
                    <strong className="font-semibold text-forest">easy; effortless</strong>
                  </span>
                </li>
                <li className="grid grid-cols-[1.75rem_1fr]">
                  <span className="font-display font-bold text-terracotta-ink tabular-nums">2</span>
                  <span>
                    <strong className="font-semibold text-forest">natural;</strong> coming without strain
                  </span>
                </li>
              </ol>
              <p className="max-w-[50ch] text-lead text-ink-muted">
                That is the feeling we want an everyday task to have again: turning a stove knob, holding a cup of tea,
                sliding a door bolt, without having to think about it.
              </p>
            </Reveal>

            <div className="flex flex-col justify-end lg:col-span-5">
              <Reveal delay={0.08}>
                <p className="eyebrow text-ink-muted">What the name asks of our design</p>
                <ol className="mt-5 flex flex-col divide-y divide-line-strong/70 border-y border-line-strong/70">
                  {implications.map((item, i) => (
                    <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-2 py-5">
                      <span aria-hidden="true" className="font-display text-sm font-bold text-terracotta-ink tabular-nums">
                        0{i + 1}
                      </span>
                      <span className="flex flex-col gap-1">
                        <span className="font-display text-lg font-bold text-forest">{item.title}</span>
                        <span className="text-[0.9375rem] leading-relaxed text-ink-muted">{item.text}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
