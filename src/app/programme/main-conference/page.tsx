import { Feature, Highlights } from "@/components/SummitFeatures";
import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Main Conference | Programme | Workforce Deal Lab Africa",
  description:
    "Leadership dialogues, keynotes, expert discussions and practical conversations bringing together the people shaping education, skills, business and employment across Africa.",
};
export default function Page() {
  return (
    <>
      <main>
        <SiteSections page="programme/main-conference">
          {/* 1. Hero */}
          <PageHero
            backgroundImage="/images/program/main.png"
            titleLines={["Main Conference"]}
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Main Conference" },
            ]}
            activeNav="programme"
            activeSubSlug="main-conference"
          />
          <Feature
            label={"Component 01 of 03"}
            title={
              "The conversations shaping Africa’s education-to-employment agenda."
            }
          >
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              Leadership dialogues, keynotes, expert discussions and practical
              conversations bringing together the people shaping education,
              skills, business and employment across Africa.
            </p>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              19–21 May 2027 | Nairobi, Kenya
            </p>
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/register-interest"
            >
              Register Your Interest
            </Link>
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/programme"
            >
              View the Programme
            </Link>
            <div className="mt-10 border-l-4 border-[#F5A623] pl-6">
              <p className="mt-5 text-lg leading-relaxed opacity-90">
                The Main Conference is the central discussion platform of
                Workforce Deal Lab Africa. It brings together university
                leaders, employers, policymakers, technology companies,
                researchers and development partners to examine the challenges
                affecting the transition from education into employment and
                enterprise.
              </p>
              <p className="mt-5 text-lg leading-relaxed opacity-90">
                The focus is on informed discussion, different perspectives and
                practical ideas that can help institutions and businesses
                respond to changing workforce needs.
              </p>
            </div>
          </Feature>
          <>
            <Feature
              label={"What the Main Conference Is"}
              title={"Conversations grounded in experience and evidence."}
              dark
            >
              <Highlights
                items={[
                  {
                    title: "Multi-Stakeholder",
                    description:
                      "Bring employers, universities, policymakers and innovators into the same conversation to examine shared challenges and opportunities.",
                  },
                  {
                    title: "Evidence-Led",
                    description:
                      "Draw on research, labour-market information and practical experience to inform discussions and decisions.",
                  },
                  {
                    title: "Action-Oriented",
                    description:
                      "Move beyond identifying challenges to exploring approaches, partnerships and next steps that participants can take forward.",
                  },
                ]}
              />
            </Feature>
            <Feature
              label={"What to Expect"}
              title={"Leadership, expertise and practical perspectives."}
            >
              <Highlights
                items={[
                  {
                    title: "CEO Leadership Dialogue",
                    description:
                      "Business leaders examine how employers can contribute to workforce development, skills alignment, graduate recruitment and the changing world of work.",
                  },
                  {
                    title: "Vice-Chancellors’ Leadership Dialogue",
                    description:
                      "University leaders explore institutional transformation, research and innovation, university–industry partnerships and graduate outcomes.",
                  },
                  {
                    title: "Keynotes and Expert Conversations",
                    description:
                      "Perspectives from leaders, researchers and practitioners on education, skills, technology, employment and enterprise.",
                  },
                  {
                    title: "Thematic Discussions",
                    description:
                      "Cross-sector conversations across the five WDLA areas: Education and Skills, Jobs and Talent, AI and Technology, Enterprise and Innovation, and University–Industry Collaboration.",
                  },
                ]}
              />
            </Feature>
            <Feature
              label={"From Conversation to Collaboration"}
              title={"Three days, one connected programme."}
              dark
            >
              <Highlights
                items={[
                  {
                    title: "Understand",
                    description:
                      "Day 1 examines the challenges shaping education, skills and employer demand.",
                  },
                  {
                    title: "Explore",
                    description:
                      "Day 2 considers practical solutions, technology, innovation and opportunities for collaboration.",
                  },
                  {
                    title: "Advance",
                    description:
                      "The discussions and priorities emerging from the Main Conference inform the Partner Labs on Day 3.",
                  },
                ]}
              />
            </Feature>
          </>
          <Feature
            label={"Take Part"}
            title={
              "Join the conversations bringing education institutions, employers and innovators together to address Africa's education-to-employment challenges."
            }
          >
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/register-interest"
            >
              Register Your Interest
            </Link>
            <Link
              className="inline-block mt-6 mr-3 rounded-lg bg-[#F5A623] px-5 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
              href="/programme/partner-labs"
            >
              Explore Partner Labs
            </Link>
            <p className="mt-5 text-lg leading-relaxed opacity-90">
              The detailed programme and confirmed speakers will be announced as
              arrangements are finalised.
            </p>
          </Feature>
        </SiteSections>
      </main>
      <Footer />
    </>
  );
}
