import {
  GasKnobLever,
  GasKnobBeforeAfter,
} from "@/components/illustrations/products/GasKnobLever";
import { TumblerHandle, TumblerAttachDiagram } from "@/components/illustrations/products/TumblerHandle";
import { TabletPopper, TabletPopperSteps } from "@/components/illustrations/products/TabletPopper";

const renders = [GasKnobLever, TumblerHandle, TabletPopper];
const diagrams = [GasKnobBeforeAfter, TumblerAttachDiagram, TabletPopperSteps];
const bgs = ["bg-ivory", "bg-sage", "bg-cream", "bg-forest"];

export default function Page() {
  return (
    <main className="p-6 space-y-8">
      <section id="large" className="flex flex-wrap gap-4">
        {renders.map((C, i) => (
          <div key={i} className={`${bgs[i]} w-[440px] rounded-3xl p-4`}>
            <C className="w-full h-auto" title="test" />
          </div>
        ))}
      </section>
      <section id="small" className="flex flex-wrap gap-4">
        {bgs.map((bg) =>
          renders.map((C, i) => (
            <div key={bg + i} className={`${bg} w-[160px] rounded-2xl p-2`}>
              <C className="w-full h-auto" />
            </div>
          )),
        )}
      </section>
      <section id="diagrams" className="space-y-4">
        {diagrams.map((C, i) => (
          <div key={i} className="flex flex-wrap gap-4 items-start">
            <div className="bg-ivory w-[900px] rounded-3xl p-4"><C className="w-full h-auto" /></div>
            <div className="bg-sage w-[340px] rounded-3xl p-2"><C className="w-full h-auto" /></div>
          </div>
        ))}
      </section>
    </main>
  );
}
