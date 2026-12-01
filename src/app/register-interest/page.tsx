import type { Metadata } from "next";
import RegisterHero from "@/components/register/RegisterHero";
import RegisterIntro from "@/components/register/RegisterIntro";
import RegisterInteractiveSections from "@/components/register/RegisterInteractiveSections";
import RegisterAudience from "@/components/register/RegisterAudience";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Register Interest | Workforce DealLab Africa",
  description:
    "Register your interest to join the people shaping Africa's education-to-employment landscape, 19–21 May 2027 in Nairobi.",
};

export default function RegisterInterestPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        {/* 1. Hero with registerinterestimage.png, floating header, title & breadcrumb */}
        <RegisterHero />

        {/* 2. Attend Workforce DealLab Africa + How it works card + rings + hr divider */}
        <RegisterIntro />

        {/* 3 & 4. Suggested participation categories (8 pastel cards) + Tell Us About Yourself form & info cards */}
        <RegisterInteractiveSections />

        {/* 5. Who Can Attend: Built for the whole ecosystem (2 rows of 4 navy cards) */}
        <RegisterAudience />
      </main>

      {/* 6. Shared Global Footer */}
      <Footer />
    </div>
  );
}
