import { TumblerHandle } from "@/components/illustrations/products";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { products } from "@/lib/products";

/**
 * Hero companion for the About page: one everyday object, quietly improved.
 * The steel tumbler is the most recognisable object in the collection.
 */
export function AboutHeroVisual() {
  const tumbler = products.find((p) => p.slug === "tumbler-handle");
  return (
    <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-cream shadow-soft" />
      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-forest/10" />
      <div
        aria-hidden="true"
        className="absolute top-[8%] right-[10%] size-10 rounded-full bg-marigold shadow-[0_0_48px_12px_rgb(233_189_99/0.35)] md:size-12"
      />
      <div className="animate-float-slow relative aspect-square p-[14%]">
        <TumblerHandle
          className="h-auto w-full drop-shadow-[0_30px_30px_rgb(15_42_34/0.18)]"
          title="Concept illustration: a steel tumbler fitted with a clip-on handle"
        />
      </div>
      <figcaption className="absolute bottom-[4%] left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#fffdf8] py-2 pr-2 pl-4 whitespace-nowrap shadow-soft ring-1 ring-line">
        <span className="font-display text-sm font-semibold text-forest">{tumbler?.name ?? "Tumbler Handle"}</span>
        {tumbler && <StatusBadge stage={tumbler.stage} />}
      </figcaption>
    </figure>
  );
}
