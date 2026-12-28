import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import PartnershipHero from "@/components/partnerships/PartnershipHero";
import PartnershipIntro from "@/components/partnerships/PartnershipIntro";
import PartnershipReasons from "@/components/partnerships/PartnershipReasons";
import PartnershipCategories from "@/components/partnerships/PartnershipCategories";
import PartnershipProcess from "@/components/partnerships/PartnershipProcess";
import PartnershipRecognition from "@/components/partnerships/PartnershipRecognition";
import PartnershipCta from "@/components/partnerships/PartnershipCta";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Partnerships | Workforce Deal Lab Africa",
  description:
    "Partner with us to advance Africa's education-to-employment agenda across research, education, technology, industry, impact, and public policy.",
};

export default function PartnershipsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="partnerships">
          {/* 1. Hero with partnership photo, floating header, and breadcrumb */}
          <PartnershipHero />

          {/* 2. Intro: Partner With Us (2-col layout + At A Glance card + Dual rings) */}
          <PartnershipIntro />

          {/* 3. Why Partner? Six reasons to be part of it (6 themed pastel cards) */}
          <PartnershipReasons />

          {/* 4. Find where you fit: 9 Interactive category selector + dynamic detail card */}
          <PartnershipCategories />

          {/* 5. Partner Recognition: Recognition that reflects contribution + Dual rings */}
          <>
            {" "}
            <PartnershipProcess /> <PartnershipRecognition />{" "}
          </>

          {/* 6. Call to Action: Tell us how you'd like to help */}
          <PartnershipCta />
        </SiteSections>
      </main>

      {/* 7. Shared Global Footer */}
      <Footer />
    </div>
  );
}
