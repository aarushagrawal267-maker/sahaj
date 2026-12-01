import { HandMeasureDiagram } from "@/components/illustrations/scenes/HandMeasureDiagram";
import { gripThicknesses } from "@/lib/products";
import { cn } from "@/lib/cn";

/**
 * Visuals for the four stages of the method explorer. Server-rendered and
 * passed into the client explorer as props, so they cost no client JS.
 */

const label = "font-sans fill-ink";

const sheetRows = [
  {
    n: "1",
    title: "The object",
    note: "Steel tumbler, gas knob, blister pack",
  },
  {
    n: "2",
    title: "How it is used now",
    note: "Two hands on the tumbler; wrist turns knob",
  },
  {
    n: "3",
    title: "What is difficult",
    note: "Grip slips when the steel is wet",
  },
  { n: "4", title: "Preferred way", note: "Would rather lift with a handle" },
];

/** Stage 1 — an example observation sheet beside the household objects it describes. */
export function UnderstandVisual({ className }: { className?: string }) {
  const rows = sheetRows;
  return (
    <svg viewBox="0 0 600 480" className={cn("h-auto w-full", className)} role="img">
      <title>
        Illustration: an example observation sheet with four prompts, beside a steel tumbler, a gas-stove knob and a
        tablet blister pack.
      </title>

      {/* Observation sheet */}
      <g transform="rotate(-3 180 250)">
        <rect x="40" y="60" width="300" height="396" rx="22" fill="#173D32" opacity="0.07" />
        <rect x="34" y="46" width="300" height="396" rx="20" fill="#FFFDF8" />
        <rect x="34" y="46" width="300" height="396" rx="20" fill="none" stroke="#E2DDD0" />
        <rect x="34" y="46" width="300" height="64" rx="20" fill="#EFE9DB" />
        <rect x="34" y="90" width="300" height="20" fill="#EFE9DB" />
        <text x="58" y="78" className="font-display fill-forest" fontSize="15" fontWeight="800">
          Observation sheet
        </text>
        <text x="58" y="98" className={label} fontSize="11.5" opacity="0.7">
          Example · Visit 1 · with consent
        </text>
        <circle cx="300" cy="78" r="12" fill="none" stroke="#C77B5B" strokeWidth="2" />
        <path
          d="M294 78 l4 4 l8 -8"
          fill="none"
          stroke="#C77B5B"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {rows.map((r, i) => {
          const y = 140 + i * 74;
          return (
            <g key={r.n}>
              <circle cx="66" cy={y} r="12" fill="#173D32" />
              <text
                x="66"
                y={y + 4}
                textAnchor="middle"
                className="font-display fill-ivory"
                fontSize="11"
                fontWeight="800"
              >
                {r.n}
              </text>
              <text x="88" y={y + 5} className="font-display fill-forest" fontSize="13.5" fontWeight="700">
                {r.title}
              </text>
              <text x="88" y={y + 28} className={label} fontSize="11.5" opacity="0.78">
                {r.note}
              </text>
              <line x1="88" x2="306" y1={y + 44} y2={y + 44} stroke="#E2DDD0" strokeDasharray="3 4" />
            </g>
          );
        })}
      </g>

      {/* Steel tumbler */}
      <g>
        <ellipse cx="452" cy="208" rx="52" ry="9" fill="#173D32" opacity="0.08" />
        <path d="M406 62 L498 62 L488 200 Q452 210 416 200 Z" fill="#C5CBC8" />
        <path d="M406 62 L424 62 L432 203 Q422 202 416 200 Z" fill="#A7AFAB" />
        <path d="M480 62 L498 62 L488 200 Q480 203 472 204 Z" fill="#858E8A" />
        <path d="M440 62 L456 62 L456 206 L444 206 Z" fill="#EEF0EF" opacity="0.8" />
        <ellipse cx="452" cy="62" rx="46" ry="9" fill="#DDE1DF" stroke="#A7AFAB" />
        <ellipse cx="452" cy="62" rx="40" ry="6.5" fill="#C5CBC8" />
        <path d="M480 96 q8 -6 14 2 M478 120 q8 -6 14 2" stroke="#6B7470" strokeWidth="1.6" fill="none" opacity="0.5" />
      </g>
      <g>
        <rect x="380" y="218" width="104" height="26" rx="13" fill="#FFFFFF" stroke="#E2DDD0" />
        <circle cx="395" cy="231" r="4" fill="#C77B5B" />
        <text x="405" y="235" className={label} fontSize="11.5" fontWeight="600">
          Steel tumbler
        </text>
      </g>

      {/* Gas-stove knob */}
      <g>
        <circle cx="520" cy="316" r="44" fill="#242A27" />
        <circle cx="520" cy="316" r="36" fill="#3A433F" />
        <rect x="512" y="282" width="16" height="68" rx="8" fill="#2B322F" stroke="#545D59" />
        <circle cx="520" cy="290" r="3" fill="#E9BD63" />
        <path
          d="M466 270 a62 62 0 0 1 32 -16"
          fill="none"
          stroke="#C77B5B"
          strokeWidth="2"
          strokeDasharray="2 5"
          strokeLinecap="round"
        />
        <path
          d="M494 250 l6 4 l-6 5"
          fill="none"
          stroke="#C77B5B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g>
        <rect x="472" y="372" width="96" height="26" rx="13" fill="#FFFFFF" stroke="#E2DDD0" />
        <circle cx="487" cy="385" r="4" fill="#C77B5B" />
        <text x="497" y="389" className={label} fontSize="11.5" fontWeight="600">
          Gas knob
        </text>
      </g>

      {/* Blister pack */}
      <g transform="rotate(8 410 380)">
        <rect x="352" y="318" width="104" height="132" rx="10" fill="#EEF0EF" stroke="#C5CBC8" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1].map((c) => (
            <g key={`${r}-${c}`}>
              <ellipse cx={380 + c * 48} cy={344 + r * 28} rx="15" ry="9.5" fill="#FFFFFF" stroke="#A7AFAB" />
              <ellipse cx={376 + c * 48} cy={341 + r * 28} rx="5" ry="2.5" fill="#FFFFFF" opacity="0.9" />
            </g>
          )),
        )}
      </g>
      <g>
        <rect x="336" y="452" width="104" height="26" rx="13" fill="#FFFFFF" stroke="#E2DDD0" />
        <circle cx="351" cy="465" r="4" fill="#C77B5B" />
        <text x="361" y="469" className={label} fontSize="11.5" fontWeight="600">
          Blister pack
        </text>
      </g>
    </svg>
  );
}

/**
 * Stage 1, small screens — the same example sheet as real text, so it stays
 * legible on a phone instead of shrinking an SVG to 6px labels.
 */
export function UnderstandSheet({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="overflow-hidden rounded-2xl bg-[#FFFDF8] shadow-soft ring-1 ring-line">
        <div className="flex items-center justify-between gap-3 bg-cream px-4 py-3">
          <div className="flex flex-col">
            <p className="font-display text-[0.9375rem] font-extrabold text-forest">Observation sheet</p>
            <p className="text-xs text-ink-muted">Example · Visit 1 · with consent</p>
          </div>
          <span
            aria-hidden="true"
            className="inline-flex size-7 items-center justify-center rounded-full ring-2 ring-terracotta text-terracotta-ink"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
              <path
                d="M3 8.5l3 3 7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        <ol className="divide-y divide-dashed divide-line px-4">
          {sheetRows.map((r) => (
            <li key={r.n} className="flex gap-3 py-3">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-forest font-display text-[0.6875rem] font-extrabold text-ivory"
              >
                {r.n}
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="font-display text-sm font-bold text-forest">{r.title}</span>
                <span className="text-sm leading-snug text-ink-muted">{r.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <ul aria-label="Objects observed in this example" className="flex flex-wrap gap-2">
        {["Steel tumbler", "Gas knob", "Blister pack"].map((o) => (
          <li
            key={o}
            className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink ring-1 ring-line"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-terracotta" />
            {o}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Stage 2 — the hand-measure diagram with the four grip reference circles. */
export function MeasureVisual({ className }: { className?: string }) {
  const scale = 1.55; // px per mm in the reference strip (illustrative, not to scale on screen)
  return (
    <div className={cn("flex h-full w-full flex-col gap-4", className)}>
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <HandMeasureDiagram
          className="h-full max-h-full w-full"
          title="Diagram of a hand showing two measurements: width across the knuckles and the length of the index finger."
        />
      </div>
      <div className="rounded-2xl bg-white/80 px-4 py-3.5 ring-1 ring-line">
        <p className="mb-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-xs">
          <span className="font-display text-[0.8125rem] font-bold text-forest">Grip reference circles</span>
          <span className="text-ink-muted">Printed on the template · diameter</span>
        </p>
        <ul className="flex items-end justify-between gap-2">
          {gripThicknesses.map((g) => (
            <li key={g.mm} className="flex flex-col items-center gap-1.5">
              <svg
                aria-hidden="true"
                width={g.mm * scale + 4}
                height={g.mm * scale + 4}
                viewBox={`0 0 ${g.mm * scale + 4} ${g.mm * scale + 4}`}
              >
                <circle
                  cx={(g.mm * scale + 4) / 2}
                  cy={(g.mm * scale + 4) / 2}
                  r={(g.mm * scale) / 2}
                  fill={g.mm === 30 ? "#F6E3D9" : "#FFFFFF"}
                  stroke={g.mm === 30 ? "#C77B5B" : "#A7AFAB"}
                  strokeWidth="1.5"
                  strokeDasharray={g.mm === 30 ? undefined : "3 3"}
                />
              </svg>
              <span className="text-xs leading-none font-semibold text-forest tabular-nums">{g.mm} mm</span>
              <span className="text-[0.6875rem] leading-none text-ink-muted">{g.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Stage 4 — the feedback prompts we bring to each fitting (questions, not results). */
export function FeedbackPrompts({ className }: { className?: string }) {
  const prompts = [
    { k: "Comfort", q: "Does it still feel comfortable after a few minutes?" },
    {
      k: "Ease",
      q: "Can you do the task without bracing with the other hand?",
    },
    { k: "Function", q: "Does it work with your own tumbler, knob or key?" },
    { k: "Next", q: "What would you change in the next version?" },
  ];
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <p className="eyebrow text-[0.6875rem] text-ink-muted">Questions we plan to ask at each fitting</p>
      <ul className="flex flex-col gap-2">
        {prompts.map((p, i) => (
          <li
            key={p.k}
            className={cn(
              "rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-line",
              i % 2 === 1 ? "xl:ml-4" : "xl:mr-4",
            )}
          >
            <span className="block font-display text-[0.6875rem] font-bold tracking-[0.12em] text-terracotta-ink uppercase">
              {p.k}
            </span>
            <span className="mt-0.5 block text-sm leading-snug text-ink">{p.q}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
