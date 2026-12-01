import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { CollectionGrid } from "@/components/products/CollectionGrid";
import { StageLegend } from "@/components/products/StageLegend";
import { ProductIndexNav } from "@/components/products/ProductIndexNav";
import { ProductSection } from "@/components/products/ProductSection";
import { FutureTeaser } from "@/components/products/FutureTeaser";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "Six adaptive design concepts for Indian household objects — gas-stove knobs, steel tumblers, blister packs, tower bolts, padlock keys and everyday handles. Early-stage concepts, not products for sale.",
  path: "/products",
});

const tints = ["ivory", "sage", "cream"] as const;

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="The collection"
        title="Small tools. Meaningful possibilities."
        intro={
          <p>
            Everyday objects are not always designed for every hand. Sahaj Kit explores a different approach: adaptive
            accessories designed around Indian household objects and individual needs.
          </p>
        }
        visual={<CollectionGrid />}
      />

      <StageLegend />

      <div className="relative">
        <ProductIndexNav items={products.map(({ slug, index, name }) => ({ slug, index, name }))} />
        {products.map((product, i) => (
          <ProductSection key={product.slug} product={product} position={i} tint={tints[i % tints.length]} />
        ))}
      </div>

      <FutureTeaser />

      <CTASection
        title="Help shape these designs."
        text="We’re looking for families, elderly participants and rehabilitation professionals to help evaluate these concepts."
        primary={{ label: "Register for the pilot", href: "/contact?reason=pilot#contact-form" }}
        secondary={{ label: "Review as a professional", href: "/contact?reason=clinical#contact-form" }}
      />
    </>
  );
}
