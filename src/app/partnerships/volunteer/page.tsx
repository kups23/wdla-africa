import { Feature, Highlights } from "@/components/SummitFeatures";
import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import VolunteerFormSection from "@/components/partnerships/volunteer/VolunteerFormSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Volunteer with Us | Workforce Deal Lab Africa",
  description: "Be part of the team bringing WDLA 2027 to life.",
};
export default function Page() {
  return (
    <>
      <main>
        <SiteSections page="partnerships/volunteer">
          {/* 1. Hero with Hero.png, floating header, title and breadcrumb */}
          <PageHero
            backgroundImage="/images/partnerships/enquiry-hero.png"
            titleLines={["Volunteer with us"]}
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Partnerships", href: "/partnerships" },
              { label: "Volunteer with us" },
            ]}
            activeNav="partnerships"
            activeSubSlug="volunteer"
            overlayClassName="bg-[#0B1F33]/25"
          />
          <Feature
            label={"Volunteer with Us"}
            title={"Be part of the team bringing WDLA 2027 to life."}
          >
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              Workforce Deal Lab Africa welcomes committed individuals
              interested in supporting the planning and delivery of the summit
              in Nairobi, 19–21 May 2027.
            </p>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              Volunteers will have an opportunity to gain practical event
              experience, work with a diverse team and engage with
              professionals, institutions and organisations from across
              different sectors.
            </p>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              We are looking for people who are organised, reliable, willing to
              learn and ready to contribute to a collaborative team.
            </p>
            <h3 className="mt-12 text-2xl font-bold">
              Where You Can Contribute
            </h3>
            <Highlights
              items={[
                {
                  title: "Delegate and Registration Support",
                  description:
                    "Assist with delegate check-in, registration, information desks and participant enquiries.",
                },
                {
                  title: "Programme and Session Support",
                  description:
                    "Support session coordination, speaker liaison, room management and programme logistics.",
                },
                {
                  title: "Solutions Showcase Support",
                  description:
                    "Assist exhibitors, guide visitors and support demonstrations and exhibition activities.",
                },
                {
                  title: "Communications and Media Support",
                  description:
                    "Support content gathering, photography coordination, social media and event communications.",
                },
                {
                  title: "Logistics and Event Operations",
                  description:
                    "Assist with venue coordination, signage, materials, movement of participants and general event operations.",
                },
                {
                  title: "Partner and Guest Support",
                  description:
                    "Help welcome speakers, partners, institutional representatives and invited guests.",
                },
              ]}
            />
            <div className="mt-12 grid md:grid-cols-2 gap-8">
              <div className="rounded-2xl bg-slate-50 p-7">
                <h3 className="font-bold text-2xl">What We Look For</h3>
                <ul className="mt-6 space-y-3 list-disc pl-5 marker:text-[#F5A623]">
                  <li>Good communication and interpersonal skills.</li>
                  <li>
                    Reliability and a willingness to work as part of a team.
                  </li>
                  <li>
                    An interest in education, skills, employment, technology or
                    entrepreneurship.
                  </li>
                  <li>
                    Ability to follow instructions and respond constructively in
                    a busy event environment.
                  </li>
                </ul>
                <p className="mt-5 text-lg leading-relaxed opacity-90">
                  Previous event or volunteering experience is helpful but not
                  essential.
                </p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-7">
                <h3 className="font-bold text-2xl">
                  What Volunteers Can Expect
                </h3>
                <ul className="mt-6 space-y-3 list-disc pl-5 marker:text-[#F5A623]">
                  <li>
                    Practical experience supporting an international summit.
                  </li>
                  <li>
                    Opportunities to develop communication, coordination and
                    teamwork skills.
                  </li>
                  <li>
                    Exposure to discussions and organisations working across
                    education, business and employment.
                  </li>
                  <li>
                    A certificate of participation for volunteers who meet the
                    agreed attendance and contribution requirements.
                  </li>
                </ul>
                <p className="mt-5 text-lg leading-relaxed opacity-90">
                  Volunteer roles are subject to selection, availability and
                  operational requirements. Details of responsibilities,
                  schedules and expectations will be shared with selected
                  applicants.
                </p>
              </div>
            </div>
          </Feature>
          <VolunteerFormSection />
        </SiteSections>
      </main>
      <Footer />
    </>
  );
}
