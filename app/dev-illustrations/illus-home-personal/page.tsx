import { TowerBoltLever, TowerBoltComparison } from "@/components/illustrations/products/TowerBoltLever";
import { PadlockKeyTurner, PadlockKeyExploded } from "@/components/illustrations/products/PadlockKeyTurner";
import { ThickGrips } from "@/components/illustrations/products/ThickGrips";
import { GripThicknessExplorer } from "@/components/illustrations/products/GripThicknessExplorer";

const bgs = ["bg-ivory", "bg-sage", "bg-cream", "bg-forest"];

export default function Page() {
  return (
    <main className="space-y-10 p-4 pt-28 sm:p-8 sm:pt-28">
      <section id="renders" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-3xl bg-sage p-6">
          <TowerBoltLever title="Tower bolt with lever" />
        </div>
        <div className="rounded-3xl bg-cream p-6">
          <PadlockKeyTurner title="Padlock key turner" />
        </div>
        <div className="rounded-3xl bg-ivory p-6 ring-1 ring-line">
          <ThickGrips title="Thick grips" />
        </div>
      </section>
      <section id="thick" className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {([20, 25, 30, 35] as const).map((t, i) => (
          <div key={t} className={`${bgs[i]} rounded-3xl p-3`}>
            <ThickGrips thickness={t} />
          </div>
        ))}
      </section>
      <section id="small" className="flex flex-wrap gap-3">
        {bgs.map((bg) => (
          <div key={bg} className="flex gap-3">
            <div className={`${bg} w-[160px] rounded-2xl p-2`}>
              <TowerBoltLever />
            </div>
            <div className={`${bg} w-[160px] rounded-2xl p-2`}>
              <PadlockKeyTurner />
            </div>
            <div className={`${bg} w-[160px] rounded-2xl p-2`}>
              <ThickGrips />
            </div>
          </div>
        ))}
      </section>
      <section id="diagrams" className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl bg-ivory p-4 ring-1 ring-line">
          <TowerBoltComparison title="Comparison" />
        </div>
        <div className="rounded-3xl bg-sage p-4">
          <PadlockKeyExploded title="Exploded" />
        </div>
        <div className="rounded-3xl bg-cream p-4">
          <TowerBoltComparison />
        </div>
        <div className="blueprint rounded-3xl bg-ivory p-4 ring-1 ring-line">
          <PadlockKeyExploded />
        </div>
      </section>
      <section id="explorer" className="rounded-[2.5rem] bg-sage p-5 sm:p-10">
        <GripThicknessExplorer />
      </section>
      <section id="explorer2" className="rounded-[2.5rem] bg-cream p-5 sm:p-10">
        <GripThicknessExplorer />
      </section>
    </main>
  );
}
