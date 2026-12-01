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
    "Sahaj Kit is designing personalised, 3D-printed assistive tools to help older people with weak grip use everyday Indian household objects. Early concepts.",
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
