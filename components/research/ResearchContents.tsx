const chapters = [
  { href: "#evidence", label: "The evidence" },
  { href: "#existing-work", label: "Existing work" },
  { href: "#function-and-fit", label: "Function & fit" },
  { href: "#our-innovation", label: "Our direction" },
];

/** Report-style contents for the research page, shown under the hero intro. */
export function ResearchContents() {
  return (
    <nav aria-label="On this page" className="w-full max-w-2xl">
      <p className="eyebrow text-ink-muted">On this page</p>
      <ol className="mt-3 grid grid-cols-2 border-t border-line-strong sm:grid-cols-4">
        {chapters.map((c, i) => (
          <li key={c.href} className="border-b border-line-strong sm:border-b-0">
            <a
              href={c.href}
              className="group flex min-h-14 flex-col justify-center gap-0.5 py-2.5 pr-3 text-forest transition-colors hover:text-terracotta-ink"
            >
              <span className="font-display text-xs font-bold text-terracotta-ink tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-[0.9375rem] leading-tight font-semibold underline decoration-transparent decoration-2 underline-offset-4 transition-[text-decoration-color] group-hover:decoration-terracotta/60">
                {c.label}
              </span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
