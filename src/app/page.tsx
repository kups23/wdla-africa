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
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <HomeSections
          sections={[
            <WhySection key="WhySection" />,
            <SignatureComponents key="SignatureComponents" />,
            <CrossCuttingCommitment key="CrossCuttingCommitment" />,
            <WhoShouldAttend key="WhoShouldAttend" />,
            <PartnershipSection key="PartnershipSection" />,
            <AgendaSection key="AgendaSection" />,
            <SpeakersSection key="SpeakersSection" />,
            <SolutionsSection key="SolutionsSection" />,
            <VenueSection key="VenueSection" />,
            <InsightsSection key="InsightsSection" />,
            <CtaSection key="CtaSection" />,
          ]}
        />
      </main>

      {/* 12. Footer with logoupdate.png */}
      <Footer />
    </div>
  );
}
