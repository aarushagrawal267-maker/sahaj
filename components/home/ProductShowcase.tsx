"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type {
  DevelopmentStageIndex,
  ProductCategory,
  ProductSlug,
} from "@/lib/products";
import { cn } from "@/lib/cn";
import { StatusBadge, StageMeter } from "@/components/ui/StatusBadge";

export type ShowcaseProduct = {
  slug: ProductSlug;
  index: string;
  name: string;
  category: ProductCategory;
  purpose: string;
  householdObject: string;
  problem: string;
  concept: string;
  stage: DevelopmentStageIndex;
  status: string;
  importantNote?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Interactive "launch" explorer for the six concepts. Implements the WAI-ARIA
 * tabs pattern (roving tabindex, arrow keys, Home/End). Every panel is in the
 * server HTML; inactive panels are simply hidden.
 *
 * Illustrations are rendered on the server and passed in as `renders`, so the
 * SVG artwork does not add to this component's client bundle.
 */
export function ProductShowcase({
  products,
  renders,
}: {
  products: ShowcaseProduct[];
  renders: ReactNode[];
}) {
  const [selected, setSelected] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const reduce = useReducedMotion();
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const total = products.length;

  const select = (i: number, focus = false) => {
    setInteracted(true);
    setSelected(i);
    const tab = tabsRef.current[i];
    if (!tab) return;
    if (focus) tab.focus({ preventScroll: true });
    // Keep the active chip visible in the horizontal (mobile) list without scrolling the page.
    const list = listRef.current;
    if (list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: tab.offsetLeft - list.clientWidth / 2 + tab.clientWidth / 2,
        behavior: reduce ? "auto" : "smooth",
      });
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % total;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (i - 1 + total) % total;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 xl:gap-8">
      {/* ---------- Tab list ---------- */}
      <div className="xl:col-span-4">
        <div
          ref={listRef}
          role="tablist"
          aria-label="Sahaj Kit concepts"
          className="-mx-5 flex snap-x scroll-px-5 gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0 xl:flex-col xl:flex-nowrap xl:gap-1 [&::-webkit-scrollbar]:hidden"
        >
          {products.map((p, i) => {
            const active = i === selected;
            return (
              <button
                key={p.slug}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                id={`showcase-tab-${p.slug}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`showcase-panel-${p.slug}`}
                tabIndex={active ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "group relative flex min-h-11 shrink-0 snap-start items-center gap-3 rounded-full px-4 py-2.5 text-left transition-colors duration-300",
                  "xl:min-h-0 xl:w-full xl:gap-5 xl:rounded-2xl xl:px-5 xl:py-4",
                  active
                    ? "bg-forest text-ivory shadow-soft xl:bg-ivory xl:text-forest xl:shadow-soft xl:ring-1 xl:ring-line"
                    : "bg-ivory/60 text-forest ring-1 ring-sage-deep hover:bg-ivory xl:bg-transparent xl:ring-0 xl:hover:bg-ivory/50",
                )}
              >
                <span
                  className={cn(
                    "font-display text-xs font-bold tabular-nums xl:text-sm",
                    active
                      ? "text-marigold xl:text-terracotta-ink"
                      : "text-forest/80",
                  )}
                >
                  {p.index}
                </span>
                <span className="flex flex-col">
                  <span className="font-display text-[0.9375rem] font-bold whitespace-nowrap xl:text-lg xl:tracking-[-0.01em]">
                    {p.name}
                  </span>
                  <span
                    className={cn(
                      "hidden text-[0.8125rem] xl:block",
                      active ? "text-ink-muted" : "text-forest/80",
                    )}
                  >
                    {p.category} · {p.householdObject}
                  </span>
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className={cn(
                    "ml-auto hidden size-4 shrink-0 transition-all duration-300 xl:block",
                    active
                      ? "translate-x-0 text-forest opacity-100"
                      : "-translate-x-2 opacity-0",
                  )}
                />
              </button>
            );
          })}
        </div>
        <p className="mt-6 hidden max-w-xs text-sm leading-relaxed text-forest/75 xl:block">
          Six concepts, each built around one familiar object. Select one to see
          the thinking behind it.
        </p>
      </div>

      {/* ---------- Stage ----------
          From md up, every panel shares one grid cell and inactive ones are
          only visibility-hidden, so the stage is always as tall as the tallest
          concept and nothing below it jumps when switching tabs. */}
      <div className="md:grid xl:col-span-8">
        {products.map((p, i) => {
          const active = i === selected;
          const animateIn = active && interacted && !reduce;
          return (
            <div
              key={p.slug}
              role="tabpanel"
              id={`showcase-panel-${p.slug}`}
              aria-labelledby={`showcase-tab-${p.slug}`}
              tabIndex={active ? 0 : -1}
              className={cn(
                "flex flex-col rounded-[var(--radius-panel)] focus-visible:outline-offset-4 md:[grid-area:1/1]",
                !active && "hidden md:invisible md:flex",
              )}
            >
              <div className="flex flex-1 flex-col overflow-hidden rounded-[var(--radius-panel)] bg-ivory shadow-lift ring-1 ring-black/[0.03]">
                <div className="grid flex-1 md:grid-cols-[1.05fr_1fr]">
                  {/* Render on its plinth */}
                  <div className="relative isolate flex min-h-[18rem] items-center justify-center overflow-hidden bg-gradient-to-b from-[#f1eee4] to-cream px-8 pt-12 pb-14 sm:min-h-[22rem] md:min-h-[27rem]">
                    <div aria-hidden="true" className="absolute inset-0 -z-10">
                      <div className="blueprint absolute inset-0 [mask-image:radial-gradient(circle_at_50%_45%,black,transparent_70%)]" />
                      <div className="absolute top-1/2 left-1/2 aspect-square w-[82%] -translate-x-1/2 -translate-y-[54%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.95),rgb(255_255_255/0)_68%)]" />
                      <div className="absolute bottom-[12%] left-1/2 h-[8%] w-[60%] -translate-x-1/2 rounded-[50%] bg-forest/[0.07] blur-md" />
                    </div>

                    <motion.div
                      key={active ? `on-${p.slug}` : `off-${p.slug}`}
                      className="relative w-full max-w-[19rem] lg:max-w-[21rem]"
                      initial={
                        animateIn
                          ? { opacity: 0, scale: 0.92, y: 18, rotate: -3 }
                          : false
                      }
                      animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                      transition={{ duration: 0.75, ease }}
                    >
                      {renders[i]}
                    </motion.div>

                    <p className="absolute top-5 left-6 font-display text-xs font-bold tracking-[0.14em] text-forest/75 tabular-nums">
                      {p.index}{" "}
                      <span className="text-ink-muted">
                        / {String(total).padStart(2, "0")}
                      </span>
                    </p>
                    <p className="absolute bottom-5 left-6 inline-flex items-center gap-2 text-xs font-medium text-ink-muted">
                      <span
                        aria-hidden="true"
                        className="h-px w-5 bg-ink-subtle/60"
                      />
                      Conceptual render
                    </p>
                  </div>

                  {/* Identity + status */}
                  <motion.div
                    key={active ? `copy-on-${p.slug}` : `copy-off-${p.slug}`}
                    className="flex flex-col gap-6 p-7 sm:p-9 lg:p-10"
                    initial={animateIn ? { opacity: 0, x: 16 } : false}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.6,
                      ease,
                      delay: animateIn ? 0.08 : 0,
                    }}
                  >
                    <div className="flex flex-col gap-3">
                      <p className="eyebrow text-terracotta-ink">
                        {p.category}
                      </p>
                      <h3 className="font-display text-[clamp(1.9rem,1.4rem+1.4vw,2.6rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-forest">
                        {p.name}
                      </h3>
                      <p className="text-[1.0625rem] leading-relaxed text-ink">
                        {p.purpose}
                      </p>
                    </div>

                    <p className="flex flex-col gap-1 border-y border-line py-3.5 text-[0.9375rem]">
                      <span className="text-xs font-semibold tracking-[0.08em] text-ink-subtle uppercase">
                        Designed around
                      </span>
                      <span className="font-medium text-forest">
                        {p.householdObject}
                      </span>
                    </p>

                    <div className="mt-auto flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <StatusBadge stage={p.stage} className="w-fit" />
                        <p className="text-[0.8125rem] leading-snug text-ink-muted">
                          {p.status}
                        </p>
                      </div>
                      <StageMeter stage={p.stage} />
                    </div>

                    <Link
                      href={`/products#${p.slug}`}
                      className="group -mt-1 inline-flex min-h-11 w-fit items-center gap-2 font-display font-semibold text-forest underline decoration-terracotta/50 decoration-2 underline-offset-[6px] hover:decoration-terracotta"
                    >
                      Full details
                      <span className="sr-only"> on the {p.name}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </motion.div>
                </div>

                {/* Problem → concept */}
                <div className="grid border-t border-line md:grid-cols-2">
                  <div className="flex flex-col gap-2 p-7 sm:px-9 sm:py-8 lg:px-10">
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-ink-subtle uppercase">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-steel-400"
                      />
                      The problem today
                    </p>
                    <p className="text-[0.9375rem] leading-relaxed text-ink-muted">
                      {p.problem}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 border-t border-line bg-sage/35 p-7 sm:px-9 sm:py-8 md:border-t-0 md:border-l lg:px-10">
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-forest uppercase">
                      <span
                        aria-hidden="true"
                        className="size-1.5 rounded-full bg-terracotta"
                      />
                      The design concept
                    </p>
                    <p className="text-[0.9375rem] leading-relaxed text-ink">
                      {p.concept}
                    </p>
                    {p.importantNote && (
                      <p className="mt-3 rounded-xl bg-[#f6e3d9] px-4 py-3 text-[0.8125rem] leading-snug font-medium text-[#7a3f27]">
                        {p.importantNote}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
