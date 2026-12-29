import { Feature, Highlights } from "@/components/SummitFeatures";
import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Partner Labs | Programme | Workforce Deal Lab Africa",
  description:
    "Facilitated working sessions bringing universities and other institutions together with companies, startups, technology providers and potential partners to explore shared challenges and develop practical opportunities for collaboration.",
};
export default function Page() {
  return (
    <>
      <main>
        <SiteSections page="programme/partner-labs">
          {/* 1. Hero */}
          <PageHero
            backgroundImage="/images/program/main.png"
            titleLines={["Partner Labs"]}
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Partner Labs" },
            ]}
            activeNav="programme"
            activeSubSlug="partner-labs"
          />
          <Feature
            label={"Component 03 of 03"}
            title={"Where conversation becomes collaboration."}
          >
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              Facilitated working sessions bringing universities and other
              institutions together with companies, startups, technology
              providers and potential partners to explore shared challenges and
              develop practical opportunities for collaboration.
            </p>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              19–21 May 2027 | Nairobi, Kenya
            </p>
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/partnerships/enquiry?area=Partner%20Labs"
            >
              Express Interest in a Partner Lab
            </Link>
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/programme"
            >
              View the Programme
            </Link>
            <div className="mt-10 border-l-4 border-[#F5A623] pl-6">
              <p className="mt-5 text-lg leading-relaxed opacity-90">
                Partner Labs are the collaboration component of Workforce Deal
                Lab Africa. They bring together institutions with clearly
                identified needs or opportunities and organisations that may
                have relevant expertise, technology, programmes or resources to
                contribute.
              </p>
              <p className="mt-5 text-lg leading-relaxed opacity-90">
                Rather than following predetermined workshop themes, each Lab
                will be shaped by the needs identified by participating
                institutions and the capabilities of potential solution
                partners.
              </p>
            </div>
          </Feature>
          <Feature
            label={"What Are Partner Labs?"}
            title={"Focused sessions built around real institutional needs."}
            dark
          >
            <Highlights
              items={[
                {
                  title: "Institution-Led",
                  description:
                    "Each Lab begins with a university or institution identifying a specific challenge, priority or opportunity it wants to address.",
                },
                {
                  title: "Partner-Oriented",
                  description:
                    "Relevant companies, startups, technology providers and other organisations are brought into the discussion based on their expertise and potential contribution.",
                },
                {
                  title: "Facilitated",
                  description:
                    "A facilitator guides the discussion towards a clearer understanding of the opportunity, possible areas of collaboration and practical next steps.",
                },
                {
                  title: "Focused on Follow-Through",
                  description:
                    "Participants identify potential responsibilities, actions and next steps to take forward after the summit.",
                },
              ]}
            />
          </Feature>
          <>
            <Feature
              label={"What Could a Partner Lab Address?"}
              title={
                "The opportunities will be shaped by participating institutions."
              }
            >
              <p className="mt-5 text-lg leading-relaxed opacity-90">
                Potential areas of collaboration may include:
              </p>
              <ul className="grid sm:grid-cols-2 gap-4 mt-6 list-disc pl-6 marker:text-[#F5A623]">
                <li>Technology adoption and digital transformation.</li>
                <li>
                  AI integration in teaching, learning and institutional
                  operations.
                </li>
                <li>Curriculum development and employer engagement.</li>
                <li>Faculty development and professional learning.</li>
                <li>Applied research and innovation partnerships.</li>
                <li>Internships, apprenticeships and work-based learning.</li>
                <li>Graduate recruitment and career development.</li>
                <li>Entrepreneurship, incubation and enterprise support.</li>
              </ul>
              <p className="mt-5 text-lg leading-relaxed opacity-90">
                These are illustrative possibilities, not predetermined Partner
                Lab tracks.
              </p>
            </Feature>
            <Feature
              label={"How Partner Labs Work"}
              title={"From institutional needs to practical next steps."}
              dark
            >
              <Highlights
                items={[
                  {
                    title: "Express Interest",
                    description:
                      "Universities and other institutions describe the challenge, priority or opportunity they would like to explore. Potential solution providers can also indicate their areas of expertise and interest.",
                  },
                  {
                    title: "Review and Matching",
                    description:
                      "The WDLA team reviews submissions and identifies opportunities to bring institutions and relevant potential partners together.",
                  },
                  {
                    title: "Facilitated Working Session",
                    description:
                      "Selected participants meet during the summit to examine the opportunity, explore possible approaches and discuss what collaboration could involve.",
                  },
                  {
                    title: "Next Steps and Follow-Through",
                    description:
                      "Participants identify potential actions, responsibilities and follow-up arrangements. Outcomes are documented and shared with the relevant participants.",
                  },
                ]}
              />
              <p className="mt-5 text-lg leading-relaxed opacity-90">
                Participation is subject to review and selection. Expressing
                interest does not guarantee a place in a Partner Lab or a
                resulting partnership agreement.
              </p>
            </Feature>
            <Feature label={"Who Should Participate?"} title={""}>
              <Highlights
                items={[
                  {
                    title: "Universities and Education Institutions",
                    description:
                      "Institutions with clearly identified priorities in education, research, technology, skills development or industry collaboration.",
                  },
                  {
                    title: "Technology Companies and Startups",
                    description:
                      "Organisations with relevant solutions, expertise or programmes that could address institutional needs.",
                  },
                  {
                    title: "Employers and Industry Partners",
                    description:
                      "Businesses interested in working with education institutions on skills, curriculum, internships, recruitment and workforce development.",
                  },
                  {
                    title: "Development and Knowledge Partners",
                    description:
                      "Organisations able to contribute technical expertise, evidence, networks or relevant programme experience.",
                  },
                ]}
              />
            </Feature>
          </>
          <Feature
            label={"Take Part in a Partner Lab"}
            title={
              "If your institution has a challenge or opportunity worth exploring, or your organisation has a solution that could contribute, we invite you to express interest."
            }
            dark
          >
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/partnerships/enquiry?area=Partner%20Labs&as=institution"
            >
              Express Interest as an Institution
            </Link>
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/partnerships/enquiry?area=Partner%20Labs&as=partner"
            >
              Express Interest as a Potential Partner
            </Link>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              The WDLA team will follow up to understand your interest and
              assess potential opportunities for collaboration.
            </p>
          </Feature>
        </SiteSections>
      </main>
      <Footer />
    </>
  );
}
