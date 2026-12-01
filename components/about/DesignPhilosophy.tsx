import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { TumblerAttachDiagram } from "@/components/illustrations/products";

const principles = [
  {
    title: "Start with the person.",
    text: "Their hand, their routine, their home. Only then the object, and only then the tool.",
  },
  {
    title: "Adapt the object, not the person.",
    text: "The steel tumbler stays exactly as it is; we add a handle. Nobody should have to relearn how to drink their tea.",
  },
  {
    title: "Make it look like a well-made household tool, not medical equipment.",
    text: "Warm colours, careful proportions and honest materials. Something you would leave on the counter.",
  },
  {
    title: "Test, listen, improve.",
    text: "No design is finished until the people using it say it works, and even then we keep listening.",
  },
];

export function DesignPhilosophy() {
  return (
    <section id="design-philosophy" aria-labelledby="philosophy-title" className="section-y pt-0!">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal className="flex flex-col gap-6 lg:sticky lg:top-32">
              <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
                <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
                Our design philosophy
              </p>
              <h2 id="philosophy-title" className="font-display text-display-lg font-bold text-forest">
                The object should change. The person shouldn&rsquo;t have to.
              </h2>
              <figure className="mt-4 overflow-hidden rounded-[var(--radius-card)] bg-[#fffdf8] ring-1 ring-line">
                <div className="blueprint px-4 pt-6 pb-2 sm:px-8">
                  <TumblerAttachDiagram
                    className="h-auto w-full"
                    title="Concept illustration: a clip-on handle fitted to an ordinary steel tumbler"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center gap-3 border-t border-line px-6 py-4 text-sm text-ink-muted">
                  <Tag kind="concept">Concept illustration</Tag>
                  The Tumbler Handle concept: the household tumbler stays the same.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <ol className="flex flex-col lg:col-span-6 lg:pt-28">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.04} className="border-t border-line py-8 last:border-b md:py-10">
                <div className="grid grid-cols-[3rem_1fr] gap-x-4 md:grid-cols-[4.5rem_1fr]">
                  <span
                    aria-hidden="true"
                    className="font-display text-[2rem] leading-none font-extrabold tracking-[-0.04em] text-terracotta tabular-nums md:text-[2.75rem]"
                  >
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="font-display text-[1.375rem] leading-[1.2] font-bold tracking-[-0.015em] text-forest md:text-2xl">
                      {p.title}
                    </h3>
                    <p className="max-w-[48ch] leading-relaxed text-ink-muted">{p.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
