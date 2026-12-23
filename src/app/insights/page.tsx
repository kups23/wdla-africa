import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import InsightsHero from "@/components/insights/InsightsHero";
import InsightsIntro from "@/components/insights/InsightsIntro";
import InsightsGrid from "@/components/insights/InsightsGrid";
import InsightsSubscribe from "@/components/insights/InsightsSubscribe";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Insights and News | Workforce Deal Lab Africa",
  description:
    "Thinking, evidence and updates on Africa's education-to-employment transition, from the summit and the wider community.",
};

export default function InsightsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="insights">
        {/* 1. Hero with insightimage.png, transparent header, title & breadcrumb */}
        <InsightsHero />

        {/* 2. Intro: Ideas for what comes next + dual decorative rings + bottom hr divider */}
        <InsightsIntro />

        {/* 3. Articles and Announcements: 9 article cards across 3 rows */}
        <InsightsGrid />

        {/* 4. Stay Informed: Get new insights in your inbox */}
        <InsightsSubscribe />
        </SiteSections>
      </main>

      {/* 5. Shared Global Footer */}
      <Footer />
    </div>
  );
}
