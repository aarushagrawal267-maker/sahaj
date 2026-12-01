import type { ReactNode } from "react";
import type { ProductSlug } from "@/lib/products";
import {
  GasKnobLever,
  GasKnobBeforeAfter,
  TumblerHandle,
  TumblerAttachDiagram,
  TabletPopper,
  TabletPopperSteps,
  TowerBoltLever,
  TowerBoltComparison,
  PadlockKeyTurner,
  PadlockKeyExploded,
  ThickGrips,
  GripThicknessExplorer,
} from "@/components/illustrations/products";

type Visuals = {
  /** Square "hero render" shown on the plinth. */
  render: ReactNode;
  /** The product-specific explanatory diagram. */
  diagram: {
    label: string;
    title: string;
    text: string;
    node: ReactNode;
    /** Interactive diagrams provide their own accessible labelling and get a full-width layout. */
    interactive?: boolean;
    /** Phone-width minimum (a literal Tailwind class) so labels stay legible; the strip then scrolls sideways. */
    mobileMinWidth?: string;
  };
};

const full = "h-auto w-full";

export const productVisuals: Record<ProductSlug, Visuals> = {
  "gas-knob-lever": {
    render: <GasKnobLever className={full} title="Concept render of the Gas-Knob Lever fitted over a stove knob" />,
    diagram: {
      label: "Conceptual before-and-after",
      title: "From a fingertip pinch to a palm push",
      text: "Left, the small knob as it is today. Right, the lever concept over a compatible knob — still pushed in and turned, but with the palm.",
      mobileMinWidth: "min-w-[28rem]",
      node: (
        <GasKnobBeforeAfter
          className={full}
          title="Conceptual before-and-after: a standard gas-stove knob, and the same knob with the lever concept fitted"
        />
      ),
    },
  },
  "tumbler-handle": {
    render: <TumblerHandle className={full} title="Concept render of a clip-on handle on a steel tumbler" />,
    diagram: {
      label: "How it attaches",
      title: "A band below the rim, a handle set away from the wall",
      text: "The clip band is sized to the family’s own tumblers, leaving a gap between the fingers and the steel wall.",
      mobileMinWidth: "min-w-[34rem]",
      node: (
        <TumblerAttachDiagram
          className={full}
          title="Diagram showing the handle band clipping around a steel tumbler below the rim"
        />
      ),
    },
  },
  "tablet-popper": {
    render: <TabletPopper className={full} title="Concept render of the palm-operated Tablet Popper" />,
    diagram: {
      label: "Three-step sequence",
      title: "Place, press, collect",
      text: "A broad press of the palm replaces the precise fingertip push that blister foil normally demands.",
      mobileMinWidth: "min-w-[36rem]",
      node: (
        <TabletPopperSteps
          className={full}
          title="Three-step sequence: place the blister pocket in the guide, press the cap with the palm, collect the tablet from the tray"
        />
      ),
    },
  },
  "tower-bolt-lever": {
    render: <TowerBoltLever className={full} title="Concept render of a lever attachment on a tower bolt" />,
    diagram: {
      label: "Original vs. with accessory",
      title: "The same bolt, a bigger thing to hold",
      text: "A small, stiff bolt knob on the left; the lever attachment on the right gives the whole hand somewhere to grip.",
      mobileMinWidth: "min-w-[28rem]",
      node: (
        <TowerBoltComparison
          className={full}
          title="Comparison of an ordinary tower bolt knob and the same bolt with the lever attachment"
        />
      ),
    },
  },
  "padlock-key-turner": {
    render: <PadlockKeyTurner className={full} title="Concept render of a key held in a wide turning handle" />,
    diagram: {
      label: "Exploded view",
      title: "Two halves, one key",
      text: "The key’s head seats in a slot shaped to it, then the two halves of a broad, textured handle close around it — so the whole hand can do the turning.",
      mobileMinWidth: "min-w-[30rem]",
      node: (
        <PadlockKeyExploded
          className={full}
          title="Exploded view of the key turner: the key, the shaped holder and the wide handle"
        />
      ),
    },
  },
  "thick-adaptive-grips": {
    render: <ThickGrips className={full} title="Concept render of thick grip sleeves on a spoon, pen and toothbrush" />,
    diagram: {
      label: "Interactive sizing",
      title: "Find a thickness that feels right",
      text: "Compare the illustrative sleeve thicknesses. In practice, printed circle references help a person choose what they can hold comfortably.",
      node: <GripThicknessExplorer className="w-full" />,
      interactive: true,
    },
  },
};
