import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import {
  EvidenceStatus,
  ImpactThemes,
  ImpactFramework,
  PilotFramework,
  MeasurementPrinciples,
} from "@/components/impact/ImpactSections";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Impact",
  description:
    "The impact Sahaj Kit is designing towards — independence, dignity, accessibility, family support and inclusive design — and the pilot measures we propose. No results have been collected yet.",
  path: "/impact",
});

export default function ImpactPage() {
  return (
    <>
      <PageHero
        eyebrow="Our impact"
        title="Technology has greater meaning when it improves everyday life."
        intro={
          <p>
            We have not measured our impact yet, and we will not pretend otherwise. This page sets out what we hope will
            change, how we plan to measure it in a small pilot, and the rules we will follow when we report what we
            find.
          </p>
        }
        visual={<EvidenceStatus />}
      />

      <ImpactThemes />
      <ImpactFramework />
      <PilotFramework />
      <MeasurementPrinciples />

      <CTASection
        eyebrow="Measure it with us"
        title="Help us measure what matters."
        text={
          <p>
            Register for the pilot as a family, or partner with us as an organisation, clinic or community group to help run and
            review it.
          </p>
        }
        primary={{
          label: "Register for the pilot",
          href: "/contact?reason=pilot#contact-form",
        }}
        secondary={{
          label: "Partner on the pilot",
          href: "/contact?reason=partnership#contact-form",
        }}
      />
    </>
  );
}
