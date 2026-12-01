import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { LogoMark } from "@/components/brand/Logo";

type Action = { label: string; href: string };

/**
 * Closing call-to-action panel used at the end of most pages.
 * A deep-green panel with a calm, architectural closing visual.
 */
export function CTASection({
  title,
  text,
  primary,
  secondary,
  eyebrow = "Get involved",
  children,
}: {
  title: ReactNode;
  text: ReactNode;
  primary: Action;
  secondary?: Action;
  eyebrow?: string;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="cta-title" className="section-y pt-0!">
      <div className="container-page">
        <Reveal>
          <div
            data-tone="dark"
            className="grain relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-forest px-6 pt-14 pb-28 text-ivory sm:px-12 sm:pt-16 md:py-24 lg:px-20"
          >
            {/* Closing visual: rising arches and a marigold sun */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="blueprint-dark absolute inset-0 opacity-70" />
              <div className="absolute right-[-35%] bottom-[-30%] aspect-square w-[90%] rounded-full border border-ivory/10 md:right-[-6%] md:bottom-[-70%] md:w-[60%]" />
              <div className="absolute right-[-20%] bottom-[-18%] aspect-square w-[60%] rounded-full border border-ivory/10 md:right-[2%] md:bottom-[-55%] md:w-[44%]" />
              <div className="absolute right-[-8%] bottom-[-10%] aspect-square w-[36%] rounded-full bg-forest-soft/70 md:right-[10%] md:bottom-[-38%] md:w-[28%]" />
              <div className="animate-float-slow absolute right-[2.25rem] bottom-[2rem] size-10 rounded-full bg-marigold/90 shadow-[0_0_60px_16px_rgb(233_189_99/0.22)] md:top-[14%] md:right-[12%] md:bottom-auto md:size-24 md:shadow-[0_0_80px_20px_rgb(233_189_99/0.25)]" />
              <LogoMark tone="dark" className="absolute right-[16%] bottom-[12%] hidden size-28 opacity-90 md:block lg:size-36" />
            </div>

            <div className="relative flex max-w-2xl flex-col gap-6">
              <p className="eyebrow inline-flex items-center gap-2.5 text-marigold">
                <span aria-hidden="true" className="h-px w-6 bg-marigold/60" />
                {eyebrow}
              </p>
              <h2 id="cta-title" className="font-display text-display-xl font-bold text-ivory">
                {title}
              </h2>
              <div className="max-w-xl text-lead text-ivory/75">{text}</div>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={primary.href} variant="light" size="lg" arrow>
                  {primary.label}
                </ButtonLink>
                {secondary && (
                  <ButtonLink href={secondary.href} variant="outline-light" size="lg">
                    {secondary.label}
                  </ButtonLink>
                )}
              </div>
              {children}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
