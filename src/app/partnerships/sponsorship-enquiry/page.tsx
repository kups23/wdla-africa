import { Feature, Highlights } from "@/components/SummitFeatures";
import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SponsorshipFormSection from "@/components/partnerships/sponsorship/SponsorshipFormSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Sponsorship Enquiry | Workforce Deal Lab Africa",
  description: "Support Workforce Deal Lab Africa 2027.",
};
export default function Page() {
  return (
    <>
      <main>
        <SiteSections page="partnerships/sponsorship-enquiry">
          {/* 1. Hero with Hero.png, floating header, title and breadcrumb */}
          <PageHero
            backgroundImage="/images/partnerships/enquiry-hero.png"
            titleLines={["Sponsorship Enquiry"]}
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Partnerships", href: "/partnerships" },
              { label: "Sponsorship Enquiry" },
            ]}
            activeNav="partnerships"
            activeSubSlug="sponsorship-enquiry"
            overlayClassName="bg-[#0B1F33]/25"
          />
          <Feature
            label={"Sponsorship Enquiry"}
            title={"Support Workforce Deal Lab Africa 2027."}
          >
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              Workforce Deal Lab Africa brings together universities, employers,
              policymakers, technology companies, innovators and development
              partners to address challenges across education, skills and
              employment.
            </p>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              We welcome organisations interested in supporting the summit
              through financial contributions, technology, in-kind resources,
              programme support or other strategic contributions.
            </p>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              We are interested in sponsorship arrangements that align with the
              objectives of the summit and provide meaningful value to
              participating organisations and delegates.
            </p>
            <h3 className="mt-12 text-2xl font-bold">What Happens Next</h3>
            <Highlights
              items={[
                {
                  title: "Submit Your Enquiry",
                  description:
                    "Tell us about your organisation, your interests and the type of support you would like to explore.",
                },
                {
                  title: "Review and Discussion",
                  description:
                    "The WDLA team will review your proposal and discuss possible areas of alignment.",
                },
                {
                  title: "Agree on the Arrangement",
                  description:
                    "Where there is a mutual fit, the proposed contribution, responsibilities and recognition will be discussed and agreed.",
                },
              ]}
            />
          </Feature>
          <SponsorshipFormSection />
        </SiteSections>
      </main>
      <Footer />
    </>
  );
}
