import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ApplyToExhibitContent from "@/components/solutions/ApplyToExhibitContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Apply to Exhibit | Solutions Showcase | Workforce Deal Lab Africa",
  description:
    "Present your solution at the Workforce Deal Lab Africa Solutions Showcase. Applications are reviewed against the five Showcase areas.",
};

export default function ApplyToExhibitPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="solutions/apply-to-exhibit">
        <PageHero
          backgroundImage="/images/solutions/applytoexhibit.png"
          titleLines={["Apply to exhibit"]}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Solutions Showcase", href: "/solutions" },
            { label: "Apply to exhibit" },
          ]}
          activeNav="solutions"
          activeSubSlug="apply-to-exhibit"
        />

        <ApplyToExhibitContent />
        </SiteSections>
      </main>

      <Footer />
    </div>
  );
}
