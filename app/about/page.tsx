import { pageMetadata } from "@/lib/metadata";
import { team } from "@/lib/team";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Story } from "@/components/about/Story";
import { NameMeaning } from "@/components/about/NameMeaning";
import { MissionVision } from "@/components/about/MissionVision";
import { Values } from "@/components/about/Values";
import { DesignPhilosophy } from "@/components/about/DesignPhilosophy";
import { Ambition } from "@/components/about/Ambition";
import { TeamSection } from "@/components/about/TeamSection";
import { AboutHeroVisual } from "@/components/about/AboutHeroVisual";

export const metadata = pageMetadata({
  title: "Our Mission",
  description:
    "Why Sahaj Kit exists: our story, the meaning of the name, our mission, vision and values, and the long-term ambition behind our personalised, 3D-printed everyday adaptations.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Sahaj Kit"
        title="We believe independence deserves better design."
        intro={
          <p>
            Sahaj Kit is an early-stage Indian assistive-technology venture. We design small, personalised tools
            intended to help people with reduced grip or hand mobility keep using the everyday objects in their homes, on their own
            terms.
          </p>
        }
        visual={<AboutHeroVisual />}
      />
      <Story />
      <NameMeaning />
      <MissionVision />
      <Values />
      <DesignPhilosophy />
      <Ambition />
      {/*
        Team: renders only when lib/team.ts lists real people. To populate it,
        add entries to `team` there ({ name, role, bio?, photo?, link? }) and
        put any photos in /public/images/team. While the list is empty this
        section renders nothing — never add placeholder or invented people.
      */}
      <TeamSection members={team} />
      <CTASection
        eyebrow="Get involved"
        title="Build this with us."
        text={
          <p>
            We are looking for elderly people and caregivers willing to show us their routines, and for organisations
            that work with older people and want to help shape, make and test these designs carefully.
          </p>
        }
        primary={{ label: "Join Our Pilot", href: "/contact?reason=pilot#contact-form" }}
        secondary={{ label: "Partner with Sahaj Kit", href: "/partnerships" }}
      />
    </>
  );
}
