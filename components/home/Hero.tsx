import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { House, Ruler } from "lucide-react";
import { site } from "@/lib/site";
import { getProduct, type ProductSlug } from "@/lib/products";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { HeroScene } from "@/components/illustrations/scenes/HeroScene";
import { ProductIllustration } from "@/components/illustrations/products";

/*
 * The hero's entrance is pure CSS so the headline is painted with the first
 * byte of HTML (no waiting for hydration) and works without JavaScript.
 * Reduced-motion users get the final state immediately.
 */
const heroCss = `
@keyframes sk-rise { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }
@keyframes sk-pop { from { opacity: 0; transform: translateY(18px) scale(.94); } to { opacity: 1; transform: none; } }
@keyframes sk-unveil { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes sk-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes sk-fade { from { opacity: 0; } to { opacity: 1; } }
.sk-rise { animation: sk-rise .9s cubic-bezier(.22,1,.36,1) both; animation-delay: var(--d, 0s); }
.sk-pop { animation: sk-pop .9s cubic-bezier(.22,1,.36,1) both; animation-delay: var(--d, 0s); }
.sk-unveil { animation: sk-unveil 1.3s cubic-bezier(.65,0,.25,1) both; animation-delay: var(--d, 0s); }
.sk-fade { animation: sk-fade 1.6s ease-out both; animation-delay: var(--d, 0s); }
.sk-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: sk-draw .9s cubic-bezier(.65,0,.25,1) forwards; animation-delay: var(--d, 0s); }
@media (prefers-reduced-motion: reduce) {
  .sk-rise, .sk-pop, .sk-unveil, .sk-fade, .sk-draw { animation: none; stroke-dashoffset: 0; }
}
`;

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function FloatingProduct({
  slug,
  className,
  delay,
  floatDelay,
}: {
  slug: ProductSlug;
  className?: string;
  delay: number;
  floatDelay: number;
}) {
  const product = getProduct(slug);
  return (
    <li className={cn("sk-pop absolute z-10", className)} style={d(delay)}>
      <div
        className="animate-float flex items-center gap-3 rounded-[1.25rem] bg-white/90 p-2 pr-4 shadow-float ring-1 ring-black/[0.04] backdrop-blur-md"
        style={{ animationDelay: `${floatDelay}s` }}
      >
        <div className="relative size-14 shrink-0 overflow-hidden rounded-[0.9rem] bg-gradient-to-b from-cream to-[#e6dfcc]">
          <ProductIllustration
            slug={slug}
            className="absolute inset-0 size-full scale-[1.15]"
          />
        </div>
        <div className="flex min-w-0 flex-col items-start gap-1.5">
          <p className="font-display text-[0.9375rem] leading-tight font-bold whitespace-nowrap text-forest">
            {product.name}
          </p>
          <StatusBadge
            stage={product.stage}
            className="px-2.5 py-0.5 text-[0.6875rem]"
          />
        </div>
      </div>
    </li>
  );
}

function MeasurementChip({ className }: { className?: string }) {
  return (
    <li className={cn("sk-pop absolute z-10", className)} style={d(1.05)}>
      <div
        className="animate-float-slow flex items-center gap-3 rounded-2xl bg-forest py-3 pr-4 pl-3 text-ivory shadow-float"
        style={{ animationDelay: "-3s" }}
      >
        {/* Two-measurement glyph: knuckle width + finger length */}
        <svg
          viewBox="0 0 40 40"
          className="size-10 shrink-0"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="0.5" y="0.5" width="39" height="39" rx="11" fill="#24513F" />
          <path
            d="M11 13h18"
            stroke="#E9BD63"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M11 10.5v5M29 10.5v5"
            stroke="#E9BD63"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M20 19v12"
            stroke="#F8F6EF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="2 2.6"
          />
          <path
            d="M17.5 19h5M17.5 31h5"
            stroke="#F8F6EF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <p className="flex flex-col gap-0.5 text-[0.8125rem] leading-snug">
          <span className="font-display font-bold">
            Proposed fitting: two measurements
          </span>
          <span className="text-ivory/70">Knuckle width · finger length</span>
        </p>
      </div>
    </li>
  );
}

export function Hero() {
  const photo = site.heroPhoto;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip pt-28 pb-6 sm:pt-32 lg:pt-36 lg:pb-10"
    >
      <style href="sk-home-hero" precedence="default">
        {heroCss}
      </style>

      {/* Atmosphere: a measured grid that fades out, a soft sage field, hairline rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="blueprint sk-fade absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_30%,black,transparent_75%)] opacity-80" />
        <div className="absolute -bottom-48 -left-40 size-[34rem] rounded-full bg-sage/45 blur-3xl" />
        <div className="absolute top-[-14rem] right-[-10rem] size-[46rem] rounded-full bg-cream/80 blur-2xl" />
      </div>

      <div className="container-page grid grid-cols-1 items-center lg:grid-cols-12 lg:gap-x-10 xl:gap-x-12">
        {/* ---------------- Copy ----------------
            Below `sm` the copy wrapper dissolves (display: contents) so the arch
            can sit between the headline and the lead — the first phone screen
            is headline + illustration, not a wall of text. */}
        <div className="contents lg:col-span-7 lg:row-start-1 lg:flex lg:flex-col">
          <div className="order-1 flex flex-col">
            <p
              className="sk-rise eyebrow inline-flex items-center gap-2.5 text-[0.6875rem] tracking-[0.14em] text-terracotta-ink sm:text-xs sm:tracking-[0.16em]"
              style={d(0.05)}
            >
              <span aria-hidden="true" className="h-px w-6 bg-terracotta/70" />
              Rethinking everyday independence
            </p>

            <h1
              id="hero-title"
              className="sk-rise mt-5 font-display text-[clamp(2.5rem,1.2rem+5.4vw,3.5rem)] leading-[1.03] font-extrabold tracking-[-0.035em] text-forest sm:mt-6 sm:text-display-2xl lg:text-[clamp(3.25rem,0.9rem+3.4vw,4.25rem)]"
              style={d(0.12)}
            >
              Making everyday life{" "}
              <span className="relative inline-block whitespace-nowrap">
                easier
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 200 18"
                  preserveAspectRatio="none"
                  className="absolute -bottom-[0.1em] left-[-2%] h-[0.22em] w-[104%] overflow-visible text-terracotta"
                >
                  <path
                    d="M4 12.5C46 6.5 104 4 196 8.5"
                    pathLength={1}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    className="sk-draw"
                    style={d(0.85)}
                  />
                </svg>
              </span>
              , one thoughtful innovation at a time.
            </h1>
          </div>

          <div className="order-3 mt-9 flex flex-col sm:mt-7">
            <p
              className="sk-rise max-w-[34rem] text-lead text-ink-muted"
              style={d(0.22)}
            >
              Introducing thoughtfully designed, affordable assistive tools that
              help elderly people and individuals with limited hand strength
              regain confidence in everyday activities.
            </p>

            <div
              className="sk-rise mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap"
              style={d(0.3)}
            >
              <ButtonLink href="/products" size="lg" arrow>
                Explore Our Solutions
              </ButtonLink>
              <ButtonLink href="/about" variant="secondary" size="lg">
                Discover Our Mission
              </ButtonLink>
            </div>

            <ul
              aria-label="Where Sahaj Kit stands today"
              className="sk-rise mt-10 grid gap-x-8 gap-y-4 border-t border-line pt-7 text-[0.9375rem] text-ink-muted sm:mt-12 sm:grid-cols-3 sm:gap-y-0"
              style={d(0.4)}
            >
              <li className="flex items-start gap-3 sm:flex-col sm:gap-2.5">
                <House
                  aria-hidden="true"
                  className="mt-0.5 size-[1.1rem] shrink-0 text-forest"
                  strokeWidth={1.75}
                />
                <span className="leading-snug">
                  Designed around Indian household objects
                </span>
              </li>
              <li className="flex items-start gap-3 sm:flex-col sm:gap-2.5">
                <Ruler
                  aria-hidden="true"
                  className="mt-0.5 size-[1.1rem] shrink-0 text-forest"
                  strokeWidth={1.75}
                />
                <span className="leading-snug">Designed to be sized to each hand</span>
              </li>
              <li className="flex items-start gap-3 sm:flex-col sm:gap-2.5">
                <span
                  aria-hidden="true"
                  className="relative mt-[0.4rem] inline-flex size-2.5 shrink-0 sm:mt-1.5"
                >
                  <span className="absolute inset-0 rounded-full bg-marigold/40 ring-4 ring-marigold/25" />
                  <span className="relative m-auto size-2 rounded-full bg-marigold" />
                </span>
                <Link
                  href="/safety"
                  className="-my-2.5 py-2.5 leading-snug font-medium text-forest underline decoration-forest/25 decoration-1 underline-offset-[5px] transition-colors hover:decoration-terracotta"
                >
                  Currently in concept &amp; prototype stage
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ---------------- Arch visual ---------------- */}
        <div className="relative order-2 mx-auto mt-10 w-full max-w-[24rem] sm:order-4 sm:mt-16 sm:max-w-[30rem] lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-0 lg:max-w-none">
          <div className="relative mx-auto w-[80%] sm:w-[80%] lg:w-[88%] xl:w-[86%]">
            {/* Hairline orbits and the marigold sun */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
            >
              <div
                className="sk-fade absolute top-[-6%] left-1/2 aspect-square w-[128%] -translate-x-1/2 rounded-full border border-forest/[0.09]"
                style={d(0.4)}
              />
              <div
                className="sk-fade absolute top-[-17%] left-1/2 aspect-square w-[156%] -translate-x-1/2 rounded-full border border-dashed border-forest/[0.08]"
                style={d(0.6)}
              />
              <div
                className="sk-pop absolute top-[3%] right-[-7%] aspect-square w-[15%] min-w-12 rounded-full bg-marigold shadow-[0_0_0_10px_rgb(233_189_99/0.18),0_20px_60px_-10px_rgb(233_189_99/0.7)]"
                style={d(0.9)}
              />
            </div>

            {/* The arch: a doorway/jharokha silhouette */}
            <div className="sk-rise relative" style={d(0.1)}>
              <div className="rounded-t-[999px] rounded-b-[2.25rem] bg-gradient-to-b from-sage to-sage-deep p-[3.5%] shadow-lift ring-1 ring-forest/[0.06]">
                <div className="relative aspect-[10/11] overflow-hidden sm:aspect-[4/5] rounded-t-[999px] rounded-b-[1.6rem] bg-cream ring-1 ring-forest/10">
                  <div className="sk-unveil absolute inset-0" style={d(0.2)}>
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        priority
                        sizes="(min-width: 1280px) 34vw, (min-width: 1024px) 36vw, 90vw"
                        className="object-cover"
                      />
                    ) : (
                      <HeroScene
                        className="absolute inset-0 size-full"
                        title="Concept illustration: an elderly woman holding a steel tumbler by a clip-on handle"
                      />
                    )}
                  </div>
                </div>
              </div>
              <p className="-mx-6 mt-3 text-center text-xs text-ink-subtle sm:mx-0">
                {photo ? "Photograph" : "Illustration"} · products shown are
                design concepts
              </p>
            </div>

            {/* Two quiet annotations: the concept she is using, and how it is fitted */}
            <ul aria-label="About this illustration" className="absolute inset-0">
              <FloatingProduct
                slug="tumbler-handle"
                delay={0.75}
                floatDelay={0}
                className="bottom-[16%] left-[-12%] sm:bottom-[18%] sm:left-[-18%] lg:top-[15%] lg:bottom-auto lg:left-[-16%] xl:left-[-20%]"
              />
              <MeasurementChip className="right-[-10%] bottom-[6%] hidden sm:block lg:right-[-12%] lg:bottom-[3%] xl:right-[-16%] xl:bottom-[5%]" />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
