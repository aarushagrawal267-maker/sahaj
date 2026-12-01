import type { ProductSlug } from "@/lib/products";
import { GasKnobLever } from "./GasKnobLever";
import { TumblerHandle } from "./TumblerHandle";
import { TabletPopper } from "./TabletPopper";
import { TowerBoltLever } from "./TowerBoltLever";
import { PadlockKeyTurner } from "./PadlockKeyTurner";
import { ThickGrips } from "./ThickGrips";

export { GasKnobLever, GasKnobBeforeAfter } from "./GasKnobLever";
export { TumblerHandle, TumblerAttachDiagram } from "./TumblerHandle";
export { TabletPopper, TabletPopperSteps } from "./TabletPopper";
export { TowerBoltLever, TowerBoltComparison } from "./TowerBoltLever";
export { PadlockKeyTurner, PadlockKeyExploded } from "./PadlockKeyTurner";
export { ThickGrips } from "./ThickGrips";
export { GripThicknessExplorer } from "./GripThicknessExplorer";

const map = {
  "gas-knob-lever": GasKnobLever,
  "tumbler-handle": TumblerHandle,
  "tablet-popper": TabletPopper,
  "tower-bolt-lever": TowerBoltLever,
  "padlock-key-turner": PadlockKeyTurner,
  "thick-adaptive-grips": ThickGrips,
} satisfies Record<ProductSlug, (p: { className?: string; title?: string }) => React.ReactNode>;

/**
 * The 3D-style "hero render" for a product. Pass `title` to expose it to
 * assistive technology; omit it when the illustration is decorative.
 */
export function ProductIllustration({ slug, className, title }: { slug: ProductSlug; className?: string; title?: string }) {
  const Component = map[slug];
  return <Component className={className} title={title} />;
}
