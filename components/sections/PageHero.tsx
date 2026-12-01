import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Brand motif used when a hero has no illustration of its own: the Sahaj Kit
 * symbol (a thin everyday handle wrapped by a thick, soft grip) drawn large on
 * a measured, blueprint-style dial. Purely decorative.
 */
function HeroMotif() {
  const ticks = Array.from({ length: 48 }, (_, i) => i * 7.5);
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true" focusable="false">
      <circle cx="200" cy="200" r="196" fill="#DCE8DC" />
      <circle cx="200" cy="200" r="160" fill="none" stroke="#173D32" strokeOpacity="0.12" />
      <circle
        cx="200"
        cy="200"
        r="128"
        fill="none"
        stroke="#173D32"
        strokeOpacity="0.18"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <g stroke="#173D32" strokeOpacity="0.22" strokeLinecap="round">
        {ticks.map((deg) => (
          <line
            key={deg}
            x1="200"
            y1={deg % 45 === 0 ? 30 : 36}
            x2="200"
            y2="44"
            transform={`rotate(${deg} 200 200)`}
            strokeWidth={deg % 45 === 0 ? 1.6 : 1}
          />
        ))}
      </g>
      {/* Handle */}
      <line x1="112" y1="300" x2="290" y2="92" stroke="#173D32" strokeWidth="9" strokeLinecap="round" />
      {/* Grip */}
      <g transform="rotate(40 200 200)">
        <rect x="160" y="128" width="80" height="144" rx="40" fill="#C77B5B" />
        <rect x="160" y="128" width="80" height="144" rx="40" fill="url(#hero-grip-shade)" />
        <g stroke="#F8F6EF" strokeWidth="6" strokeLinecap="round" strokeOpacity="0.9">
          <line x1="181" y1="172" x2="219" y2="172" />
          <line x1="181" y1="200" x2="219" y2="200" />
          <line x1="181" y1="228" x2="219" y2="228" />
        </g>
      </g>
      {/* Measurement arc around the grip */}
      <path d="M 262 300 A 112 112 0 0 0 312 214" fill="none" stroke="#9B5235" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="262" cy="300" r="3" fill="#9B5235" />
      <circle cx="312" cy="214" r="3" fill="#9B5235" />
      {/* Marigold sun */}
      <circle cx="318" cy="312" r="20" fill="#E9BD63" />
      <defs>
        <linearGradient id="hero-grip-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#0F2A22" stopOpacity="0.16" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Opening section for inner pages. Holds the page's single <h1>.
 * Pass `visual` to render an illustration beside the text on large screens;
 * without one, a quiet brand motif balances the composition on wide screens.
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
    <section className={cn("relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 md:pt-40 md:pb-24", className)}>
      {/* Atmosphere: dotted measurement grid fading downwards, and a soft sage field. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="blueprint absolute inset-x-0 top-0 h-[75%] [mask-image:linear-gradient(to_bottom,black_30%,transparent)] opacity-60" />
        {visual ? (
          <div className="absolute -top-24 -right-36 size-[20rem] rounded-full bg-sage/60 sm:size-[26rem] lg:top-[12%] lg:-right-40 lg:size-[36rem] lg:bg-sage/70" />
        ) : (
          <div className="absolute -top-24 -right-36 size-[20rem] rounded-full bg-sage/60 sm:size-[26rem] xl:hidden" />
        )}
      </div>

      {!visual && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -right-10 -z-10 hidden w-[26rem] -translate-y-[44%] xl:block 2xl:right-[calc(50vw-43rem)] 2xl:w-[28rem]"
        >
          <Reveal delay={0.2} y={16}>
            <HeroMotif />
          </Reveal>
        </div>
      )}

      <div className={cn("container-page grid items-center gap-12", visual && "lg:grid-cols-12 lg:gap-14 xl:gap-16")}>
        <div className={cn("flex flex-col gap-6", visual ? "lg:col-span-7" : "max-w-4xl xl:max-w-[52rem]")}>
          <Reveal>
            <p className="eyebrow inline-flex items-center gap-2.5 text-terracotta-ink">
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              {eyebrow}
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1
              className={cn(
                "font-display font-extrabold text-forest",
                visual ? "text-display-2xl lg:text-display-hero" : "text-display-2xl",
              )}
            >
              {title}
            </h1>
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
          <Reveal delay={0.15} className="mx-auto w-full max-w-xl lg:col-span-5 lg:max-w-none">
            {visual}
          </Reveal>
        )}
      </div>
    </section>
  );
}
