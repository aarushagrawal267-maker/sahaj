import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Opening section for inner pages. Holds the page's single <h1>.
 * Pass `visual` to render an illustration beside the text on large screens.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  actions,
  visual,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-sage/70 blur-[2px]" />
        <div className="absolute top-24 right-[18%] size-40 rounded-full border border-forest/10" />
        <div className="blueprint absolute inset-x-0 top-0 h-[70%] [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-60" />
      </div>
      <div className={cn("container-page grid items-center gap-12", visual && "lg:grid-cols-12 lg:gap-16")}>
        <div className={cn("flex flex-col gap-6", visual ? "lg:col-span-7" : "max-w-4xl")}>
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-display-2xl font-extrabold text-forest">{title}</h1>
          </Reveal>
          {intro && (
            <Reveal delay={0.12}>
              <div className="max-w-2xl text-lead text-ink-muted">{intro}</div>
            </Reveal>
          )}
          {actions && (
            <Reveal delay={0.18}>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
            </Reveal>
          )}
        </div>
        {visual && (
          <Reveal delay={0.15} className="lg:col-span-5">
            {visual}
          </Reveal>
        )}
      </div>
    </section>
  );
}
