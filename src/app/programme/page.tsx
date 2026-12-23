import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProgrammeContent from "@/components/programme/ProgrammeContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Programme | Workforce Deal Lab Africa",
  description:
    "Three days, one shared agenda. Understand the challenge, advance solutions and partnerships, and turn shared priorities into collective action.",
};

export default function ProgrammePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="programme">
        <PageHero
          backgroundImage="/images/program/pro.png"
          titleLines={["Programme"]}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Programme" }]}
          activeNav="programme"
        />

        <ProgrammeContent />
        </SiteSections>
      </main>

      <Footer />
    </div>
  );
}
