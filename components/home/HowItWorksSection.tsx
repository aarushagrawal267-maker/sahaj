import { processSteps } from "@/lib/process";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HandMeasureDiagram } from "@/components/illustrations/scenes/HandMeasureDiagram";
import { ProductIllustration } from "@/components/illustrations/products";
import { ProcessTimeline, type TimelineStep } from "./ProcessTimeline";

const F = "#173D32";
const T = "#C77B5B";

/** Step 01 — field notes: a steel tumbler observed, annotated in a notebook. */
function ObserveSketch() {
  return (
    <svg
      viewBox="0 0 320 260"
      className="block h-auto w-full"
      role="img"
      aria-labelledby="observe-sketch-title"
      focusable="false"
    >
      <title id="observe-sketch-title">
        Sketch: field notes observing how a steel tumbler is held
      </title>
      <rect x="36" y="22" width="248" height="216" rx="18" fill="#F8F6EF" />
      <rect
        x="36"
        y="22"
        width="248"
        height="216"
        rx="18"
        fill="none"
        stroke={F}
        strokeOpacity="0.12"
      />
      {/* tumbler */}
      <path
        d="M86 78h64l-7 120a8 8 0 0 1-8 7h-34a8 8 0 0 1-8-7z"
        fill="#DDE1DF"
      />
      <path
        d="M86 78h64l-7 120a8 8 0 0 1-8 7h-34a8 8 0 0 1-8-7z"
        fill="none"
        stroke="#59625E"
        strokeWidth="1.5"
      />
      <path
        d="M100 86l-4 108"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.75"
      />
      <ellipse
        cx="118"
        cy="78"
        rx="32"
        ry="5"
        fill="#EEF0EF"
        stroke="#59625E"
        strokeWidth="1.5"
      />
      {/* observation ring */}
      <circle
        cx="140"
        cy="140"
        r="30"
        fill="none"
        stroke={T}
        strokeWidth="2"
        strokeDasharray="4 5"
      />
      <path
        d="M170 128l34-22"
        stroke={T}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* notes */}
      <g stroke={F} strokeLinecap="round">
        <path d="M206 100h52" strokeWidth="2.5" strokeOpacity="0.8" />
        <path d="M206 114h40" strokeWidth="2" strokeOpacity="0.35" />
        <path d="M206 150h52" strokeWidth="2.5" strokeOpacity="0.8" />
        <path d="M206 164h30" strokeWidth="2" strokeOpacity="0.35" />
        <path d="M206 200h44" strokeWidth="2.5" strokeOpacity="0.8" />
        <path d="M206 214h34" strokeWidth="2" strokeOpacity="0.35" />
      </g>
      <circle cx="196" cy="100" r="3" fill={T} />
      <circle cx="196" cy="150" r="3" fill={F} fillOpacity="0.5" />
      <circle cx="196" cy="200" r="3" fill={F} fillOpacity="0.5" />
      <path d="M58 46h60" stroke={F} strokeWidth="3" strokeLinecap="round" />
      <circle cx="262" cy="46" r="8" fill="#E9BD63" />
    </svg>
  );
}

/** Step 03 — a parametric grip: three dimensions that change with the person. */
function ParametricSketch() {
  return (
    <svg
      viewBox="0 0 320 260"
      className="block h-auto w-full"
      role="img"
      aria-labelledby="parametric-sketch-title"
      focusable="false"
    >
      <title id="parametric-sketch-title">
        Sketch: a grip sleeve with adjustable length, thickness and channel
        dimensions
      </title>
      <rect x="20" y="22" width="280" height="216" rx="18" fill="#F8F6EF" />
      {/* spoon handle through sleeve */}
      <path
        d="M44 104h236"
        stroke="#A7AFAB"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="92" y="82" width="148" height="44" rx="22" fill={T} />
      <g stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2">
        {Array.from({ length: 10 }, (_, k) => (
          <path key={k} d={`M${110 + k * 12} 86v36`} />
        ))}
      </g>
      {/* dimension: length */}
      <g stroke={F} strokeWidth="1.4" strokeLinecap="round">
        <path d="M92 62h148M92 56v12M240 56v12" />
        <path d="M258 82v44M252 82h12M252 126h12" />
      </g>
      <text
        x="166"
        y="52"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill={F}
        fontFamily="inherit"
      >
        L
      </text>
      <text
        x="274"
        y="108"
        fontSize="11"
        fontWeight="700"
        fill={F}
        fontFamily="inherit"
      >
        Ø
      </text>
      {/* parameter sliders */}
      <g>
        {[
          { y: 162, w: 0.62, label: "Thickness" },
          { y: 190, w: 0.4, label: "Length" },
          { y: 218, w: 0.78, label: "Channel" },
        ].map((r) => (
          <g key={r.label}>
            <text
              x="44"
              y={r.y + 4}
              fontSize="11"
              fill="#545D59"
              fontFamily="inherit"
            >
              {r.label}
            </text>
            <path
              d={`M126 ${r.y}h150`}
              stroke={F}
              strokeOpacity="0.15"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d={`M126 ${r.y}h${150 * r.w}`}
              stroke={F}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle
              cx={126 + 150 * r.w}
              cy={r.y}
              r="7"
              fill="#F8F6EF"
              stroke={F}
              strokeWidth="2"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function HowItWorksSection() {
  const steps: TimelineStep[] = processSteps.map((s) => ({
    number: s.number,
    key: s.key,
    title: s.title,
    summary: s.summary,
    listTitle: s.listTitle,
    list: s.list,
    note: s.note,
  }));

  const visuals = [
    <ObserveSketch key="understand" />,
    <HandMeasureDiagram
      key="measure"
      className="block h-auto w-full"
      title="Diagram: measuring hand width across the knuckles and index-finger length"
    />,
    <ParametricSketch key="customise" />,
    <div key="create" className="mx-auto w-[85%]">
      <ProductIllustration
        slug="tumbler-handle"
        className="block h-auto w-full"
        title="Conceptual render of a tumbler handle concept, to be printed, tried and improved"
      />
    </div>,
  ];

  return (
    <section
      aria-labelledby="process-title"
      className="relative bg-cream section-y"
    >
      <div className="container-page">
        <SectionHeading
          eyebrow="How it works"
          size="lg"
          align="center"
          title={
            <span id="process-title">
              From understanding a hand to redesigning an everyday experience.
            </span>
          }
          intro={
            <p>
              Our proposed method starts with a person and one object they find
              hard to use — then fits a design to both.
            </p>
          }
        />

        <Reveal className="mt-14 lg:mt-20">
          <ProcessTimeline steps={steps} visuals={visuals} />
        </Reveal>

        <Reveal className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm text-ink-muted">
            This is our proposed approach. It has not yet been evaluated in a
            pilot.
          </p>
          <ButtonLink href="/how-it-works" variant="secondary" arrow>
            See the full method
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
