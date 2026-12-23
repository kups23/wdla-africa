import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryHero from "@/components/partnerships/enquiry/EnquiryHero";
import EnquiryIntro from "@/components/partnerships/enquiry/EnquiryIntro";
import EnquiryFormSection from "@/components/partnerships/enquiry/EnquiryFormSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Partnership Enquiry | Workforce Deal Lab Africa",
  description:
    "Tell us who you are and how your organisation would like to contribute to Africa's education-to-employment agenda. The partnerships team will follow up.",
};

export default function PartnershipEnquiryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="partnerships/enquiry">
        {/* 1. Hero with partenqiry01.png, floating header, title and 3-level breadcrumb */}
        <EnquiryHero />

        {/* 2. Tell us how you'd like to help + What happens next card + rings */}
        <EnquiryIntro />

        {/* 3. Enquiry form + Good to Know card on partnerenqiryimage.png
            (Suspense required because the form reads ?category= via useSearchParams) */}
        <Suspense fallback={<div className="w-full min-h-[1200px] bg-[#0B1F33]" />}>
          <EnquiryFormSection />
        </Suspense>
        </SiteSections>
      </main>

      {/* 4. Shared Global Footer */}
      <Footer />
    </div>
  );
}
