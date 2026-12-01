import { HeroScene } from "@/components/illustrations/scenes/HeroScene";
import { KitchenScene, MedicationScene, MobilityScene, RoutinesScene } from "@/components/illustrations/scenes/ProblemIllustrations";
import { HandMeasureDiagram } from "@/components/illustrations/scenes/HandMeasureDiagram";

const bgs = ["#F8F6EF", "#DCE8DC", "#EFE9DB"];

export default async function Page({ searchParams }: { searchParams: Promise<{ s?: string }> }) {
  const { s = "all" } = await searchParams;
  const problems = [KitchenScene, MedicationScene, MobilityScene, RoutinesScene];
  return (
    <main className="space-y-10 p-8">
      {(s === "all" || s === "hero") && (
        <div className="flex flex-wrap items-end gap-8">
          <div className="w-[560px] overflow-hidden rounded-t-full bg-sage"><HeroScene title="Hero" /></div>
          <div className="w-[300px] overflow-hidden rounded-t-full bg-sage"><HeroScene /></div>
          <div className="w-[560px]"><HeroScene /></div>
        </div>
      )}
      {(s === "all" || s === "problems") && (
        <div className="grid grid-cols-2 gap-6">
          {problems.map((C, i) => (
            <div key={i} className="rounded-3xl p-6" style={{ background: bgs[i % 3] }}><C /></div>
          ))}
          {problems.map((C, i) => (
            <div key={"s" + i} className="w-[300px] rounded-3xl p-4" style={{ background: bgs[(i + 1) % 3] }}><C /></div>
          ))}
        </div>
      )}
      {(s === "all" || s === "hand") && (
        <div className="flex flex-wrap items-start gap-6">
          {bgs.map((b) => (
            <div key={b} className="w-[700px] rounded-3xl p-6" style={{ background: b }}><HandMeasureDiagram /></div>
          ))}
          <div className="w-[300px] rounded-3xl bg-ivory p-3"><HandMeasureDiagram /></div>
        </div>
      )}
    </main>
  );
}
