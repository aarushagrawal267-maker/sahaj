import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";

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
          <div className="relative grid gap-12 px-6 py-14 sm:px-10 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-24">
            <Reveal className="flex flex-col gap-6 lg:col-span-7">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                The name
              </p>
              <h2 id="name-title" className="flex flex-col gap-2">
                <span
                  lang="hi"
                  className="block text-[clamp(5.5rem,3rem+11vw,12rem)] leading-[1.05] font-bold tracking-[-0.01em] text-forest"
                >
                  सहज
                </span>
                <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1 font-display">
                  <span className="text-display-lg font-extrabold text-forest">Sahaj</span>
                  <span aria-hidden="true" className="text-display-md text-terracotta">
                    ·
                  </span>
                  <span className="text-display-md font-medium text-ink-muted">easy, effortless</span>
                </span>
              </h2>
              <p className="max-w-[52ch] text-lead text-ink-muted">
                {site.meaning} It describes something that comes naturally, without strain. That is the feeling we want
                an everyday task to have again.
              </p>
            </Reveal>

            <div className="flex flex-col justify-end lg:col-span-5">
              <Reveal delay={0.08}>
                <p className="eyebrow text-ink-muted">What it asks of our design</p>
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
