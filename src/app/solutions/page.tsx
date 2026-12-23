import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import SolutionsShowcaseContent from "@/components/solutions/SolutionsShowcaseContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Solutions Showcase | Workforce Deal Lab Africa",
  description:
    "Discover the solutions shaping Africa's education-to-employment landscape across five curated exhibition areas.",
};

export default function SolutionsShowcasePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="solutions">
        {/* 1. Hero with solutionshowcas.png, transparent header + hover submenu, title & breadcrumb */}
        <SolutionsHero
          backgroundImage="/images/solutions/solutionshowcas.png"
          titleLines={["Solutions Showcase"]}
        />

        {/* 2–10. Intro, What It Is, Five Areas, For Visitors, Take Part, How to Apply, Directory, Before You Apply, CTA */}
        <SolutionsShowcaseContent />
        </SiteSections>
      </main>

      {/* 11. Shared Global Footer */}
      <Footer />
    </div>
  );
}
