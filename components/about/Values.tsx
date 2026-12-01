import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const values = [
  {
    title: "Dignity first",
    text: "Nobody should feel like a patient at their own kitchen counter. Our tools are made to be used without embarrassment.",
  },
  {
    title: "Designed with people, not just for them",
    text: "Elderly people and caregivers will shape what we make, from the first conversation to the last revision.",
  },
  {
    title: "Honest about evidence",
    text: "We say plainly what is known, what is a concept and what has not been tested yet.",
  },
  {
    title: "Affordable by intent",
    text: "Cost is a design constraint from the first sketch, not a price we work out at the end.",
  },
  {
    title: "Local by design",
    text: "Made for Indian homes and, wherever possible, made and fitted close to them.",
  },
];

export function Values() {
  return (
    <section id="values" aria-labelledby="values-title" className="section-y pt-0!">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our values"
          title={<span id="values-title">Five things we will not compromise on.</span>}
        />
        <ol className="mt-12 grid border-t border-line md:mt-16 md:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 0.05}
              className={cn(
                "group flex flex-col gap-4 border-b border-line py-8 md:py-10 lg:border-b-0 lg:px-6",
                i % 2 === 0 && i < values.length - 1 && "md:border-r md:pr-8",
                i % 2 === 1 && "md:pl-8",
                i < values.length - 1 && "lg:border-r",
                i === values.length - 1 && "md:col-span-2 lg:col-span-1",
                i === 0 && "lg:pl-0",
              )}
            >
              <span
                aria-hidden="true"
                className="font-display text-sm font-bold text-terracotta-ink tabular-nums transition-colors"
              >
                0{i + 1}
              </span>
              <h3 className="font-display text-[1.375rem] leading-[1.2] font-bold tracking-[-0.015em] text-forest">
                {v.title}
              </h3>
              <p className="max-w-[40ch] leading-relaxed text-ink-muted">{v.text}</p>
              <span
                aria-hidden="true"
                className="mt-auto h-1 w-8 rounded-full bg-sage-deep transition-[width,background-color] duration-500 ease-[var(--ease-out-soft)] group-hover:w-14 group-hover:bg-marigold"
              />
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
