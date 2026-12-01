import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { EvidenceLedger } from "@/components/research/EvidenceLedger";
import { ProblemEvidence } from "@/components/research/ProblemEvidence";
import { ExistingWork } from "@/components/research/ExistingWork";
import { FunctionFit } from "@/components/research/FunctionFit";
import { OurInnovation } from "@/components/research/OurInnovation";
import { ResearchContents } from "@/components/research/ResearchContents";

export const metadata = pageMetadata({
  title: "Research & Innovation",
  description:
    "The evidence behind Sahaj Kit: LASI data on everyday functional limitations among older Indians, the open-source and Indian work we learn from, and the design direction we are pursuing.",
  path: "/research",
});

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & innovation"
        title="Grounded in research. Driven by thoughtful innovation."
        intro={
          <p>
            Before we design anything, we want to understand the problem and learn from the people who worked on it
            before us. This page keeps a clear line between what is already known and what we propose.
          </p>
        }
        actions={<ResearchContents />}
        visual={<EvidenceLedger />}
      />
      <ProblemEvidence />
      <ExistingWork />
      <FunctionFit />
      <OurInnovation />
      <CTASection
        eyebrow="Open invitation"
        title="Research with us."
        text={
          <p>
            We would value the eyes of researchers, occupational therapists, clinicians, designers and makers. Challenge
            our assumptions, review our concepts, or help us print and refine them.
          </p>
        }
        primary={{ label: "Contribute as a designer or maker", href: "/contact?reason=design#contact-form" }}
        secondary={{ label: "Review as a professional", href: "/contact?reason=clinical#contact-form" }}
      />
    </>
  );
}
