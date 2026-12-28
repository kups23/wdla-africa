import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import SpeakersOverview from "@/components/speakers/SpeakersOverview";
import SpeakersContent from "@/components/speakers/SpeakersContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Speakers | Workforce Deal Lab Africa",
  description:
    "Meet the voices shaping the conversation on Africa's education-to-employment transition, or express interest to speak.",
};

export default function SpeakersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="speakers">
          <PageHero
            backgroundImage="/images/program/sp.png"
            titleLines={["Speakers"]}
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Speakers" }]}
            activeNav="speakers"
          />

          <Suspense fallback={<div className="min-h-[480px] bg-white" />}>
            <SpeakersOverview />
            <SpeakersContent />
          </Suspense>
        </SiteSections>
      </main>

      <Footer speakerPage />
    </div>
  );
}
