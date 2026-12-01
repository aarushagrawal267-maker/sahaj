"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Item = { slug: string; index: string; name: string };

/**
 * Sticky sub-navigation for the product sections. Sits directly below the
 * fixed site navbar, scrolls horizontally on small screens and highlights
 * the section currently in view.
 */
export function ProductIndexNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.slug))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        if (visible.size === 0) {
          // Above the first section or below the last: clear the highlight.
          const first = sections[0].getBoundingClientRect().top;
          setActive(first > window.innerHeight / 2 ? null : (prev) => prev);
          return;
        }
        // The section that crosses the reading line first in document order wins.
        const id = sections.find((s) => visible.has(s.id))?.id ?? null;
        setActive(id);
      },
      // A thin "reading line" just below the sticky bars.
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  // Keep the active link visible inside the horizontally scrolling list.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !active) return;
    const link = list.querySelector<HTMLElement>(`[data-slug="${active}"]`);
    if (!link) return;
    const target = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: Math.max(0, target), behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  return (
    <nav
      aria-label="Products on this page"
      className="sticky top-[4.5rem] z-40 border-y border-line/80 bg-ivory/85 backdrop-blur-xl backdrop-saturate-150 lg:top-20"
    >
      <div className="container-page relative px-0! sm:px-8! lg:px-12!">
        <ul
          ref={listRef}
          className="flex snap-x scroll-px-5 items-center gap-1 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:px-0 lg:justify-between [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => {
            const isActive = active === item.slug;
            return (
              <li key={item.slug} className="shrink-0 snap-start">
                <a
                  href={`#${item.slug}`}
                  data-slug={item.slug}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-full px-4 font-display text-sm font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-300 ease-[var(--ease-out-soft)]",
                    isActive
                      ? "bg-forest text-ivory shadow-[0_8px_20px_-10px_rgb(23_61_50/0.6)]"
                      : "text-ink-muted hover:bg-forest/[0.05] hover:text-forest",
                  )}
                >
                  <span
                    className={cn(
                      "text-[0.6875rem] font-bold tracking-[0.08em] tabular-nums",
                      isActive ? "text-marigold" : "text-ink-subtle",
                    )}
                  >
                    {item.index}
                  </span>
                  {item.name}
                </a>
              </li>
            );
          })}
        </ul>
        {/* Edge fades hint that the list scrolls on small screens */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-ivory to-transparent sm:hidden"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-ivory to-transparent sm:hidden"
        />
      </div>
    </nav>
  );
}
