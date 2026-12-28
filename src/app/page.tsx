import { Fragment } from "react";
import HomeSections from "@/components/HomeSections";
import WhySection from "@/components/WhySection";
import SignatureComponents from "@/components/SignatureComponents";
import CrossCuttingCommitment from "@/components/CrossCuttingCommitment";
import WhoShouldAttend from "@/components/WhoShouldAttend";
import PartnershipSection from "@/components/PartnershipSection";
import AgendaSection from "@/components/AgendaSection";
import SpeakersSection from "@/components/SpeakersSection";
import SolutionsSection from "@/components/SolutionsSection";
import VenueSection from "@/components/VenueSection";
import InsightsSection from "@/components/InsightsSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <HomeSections
          sections={[
            <Fragment key="WhySection">
              <section
                aria-labelledby="what-is-wdla"
                className="bg-[#F7F6F1] text-[#0B1F33] px-6 sm:px-8 md:px-10 lg:px-12 py-16 sm:py-24 lg:py-32"
              >
                <div className="mx-auto max-w-[1440px] grid gap-8 lg:grid-cols-2 lg:gap-20">
                  <h2
                    id="what-is-wdla"
                    className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.08] tracking-tight"
                  >
                    <span className="block w-16 h-1 bg-[#F5A623] mb-6" />
                    <span className="text-[#F5A623]">WHAT</span> IS WORKFORCE DEAL LAB AFRICA?
                  </h2>
                  <div className="space-y-6 text-base sm:text-lg leading-relaxed">
                    <p>
                      Workforce Deal Lab Africa (WDLA) is a continental Education-to-Employment Solutions Summit bringing together universities, employers, policymakers, technology companies and innovators to strengthen the relationship between education, skills and work.
                    </p>
                    <p>
                      Through leadership dialogue, solution demonstrations and structured partnership sessions, WDLA creates space to move beyond discussion and advance practical collaborations that improve education-to-employment pathways across Africa.
                    </p>
                  </div>
                </div>
              </section>
              <WhySection />
            </Fragment>,
            <SignatureComponents key="SignatureComponents" />,
            <CrossCuttingCommitment key="CrossCuttingCommitment" />,
            <WhoShouldAttend key="WhoShouldAttend" />,
            <PartnershipSection key="PartnershipSection" />,
            <AgendaSection key="AgendaSection" />,
            <SpeakersSection key="SpeakersSection" />,
            <SolutionsSection key="SolutionsSection" />,
            <VenueSection key="VenueSection" />,
            <InsightsSection key="InsightsSection" />,
          ]}
        />
      </main>

      {/* 12. Footer with logoupdate.png */}
      <Footer />
    </div>
  );
}
