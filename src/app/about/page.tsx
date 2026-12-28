import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutMoreThanConference from "@/components/about/AboutMoreThanConference";
import AboutChallengeCards from "@/components/about/AboutChallengeCards";
import AboutGoalAndObjectives from "@/components/about/AboutGoalAndObjectives";
import AboutGenderEquality from "@/components/about/AboutGenderEquality";
import AboutThemes from "@/components/about/AboutThemes";
import AboutFormat from "@/components/about/AboutFormat";
import AboutConvenor from "@/components/about/AboutConvenor";
import AboutAmbition from "@/components/about/AboutAmbition";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Workforce Deal Lab Africa",
  description:
    "A continental platform bringing together the institutions, businesses, people and solutions shaping Africa’s education-to-employment landscape.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="about">
        {/* 1. Hero with bridge photo, floating header and breadcrumb */}
        <AboutHero />

        {/* 2. About Workforce Deal Lab Africa (with dual rings and first workforce photo) */}
        <AboutIntro />

        {/* 3. A · More than a conference (with second student photo) */}
        <AboutMoreThanConference />

        {/* 4. B · The challenge (4 connected gap pastel cards with dual icons) */}
        <AboutChallengeCards />

        {/* 5. C · Our Goal & D · What the summit sets out to do (7-point numbered list) */}
        <AboutGoalAndObjectives />

        {/* 5b. Cross-Cutting Summit Objective: Gender Equality and Inclusive Participation */}
        <AboutGenderEquality />

        {/* 6. E · Key areas of focus (Five areas, one shared agenda: 5 pastel themed cards) */}
        <AboutThemes />

        {/* 7. F · The summit format (Three signature components on cream background) */}
        <AboutFormat />

        {/* 8. G · The convenor (Convened by Nanaade with link and divider) */}
        <>
          <AboutAmbition />
          <AboutConvenor />
        </>

        {/* 9. Be part of the conversation (Call to Action banner) */}
        <CtaSection />
        </SiteSections>
      </main>

      {/* 10. Global Footer */}
      <Footer />
    </div>
  );
}
