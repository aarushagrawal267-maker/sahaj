import { pageMetadata } from "@/lib/metadata";
import { CTASection } from "@/components/sections/CTASection";
import { Hero } from "@/components/home/Hero";
import { ProblemSection } from "@/components/home/ProblemSection";
import { ScaleSection } from "@/components/home/ScaleSection";
import { ShowcaseSection } from "@/components/home/ShowcaseSection";
import { PhilosophySection } from "@/components/home/PhilosophySection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { ImpactSection } from "@/components/home/ImpactSection";

export const metadata = pageMetadata({
  description:
    "Sahaj Kit designs affordable, personalised 3D-printed tools — now at concept and prototype stage — to help elderly people and people with limited hand strength use everyday Indian household objects more independently.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <ProblemSection />
      <ScaleSection />
      <ShowcaseSection />
      <PhilosophySection />
      <HowItWorksSection />
      <ImpactSection />
      <CTASection
        title="Let’s make everyday independence possible."
        text="Join us in rethinking how everyday objects can work for everyone."
        primary={{ label: "Become a Pilot Participant", href: "/contact?reason=pilot#contact-form" }}
        secondary={{ label: "Partner With Sahaj", href: "/partnerships" }}
      />
    </>
  );
}
