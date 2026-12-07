import type { Metadata } from "next";
import Link from "next/link";
import { LegalBackButton, PrivacyActionButtons } from "@/components/legal/LegalActions";

export const metadata: Metadata = {
  title: "Privacy Policy | Workforce Deal Lab Africa",
  description:
    "How Workforce Deal Lab Africa (WDLA) collects, uses, stores, protects and shares personal information.",
};

const PERSONAL_CONTACT_ITEMS = [
  "Full name",
  "Email Address",
  "Telephone Number",
  "Country and city of residence",
  "Professional title, role or position",
  "Organisation, institution or company affiliation",
];

const PROFESSIONAL_ORG_ITEMS = [
  "Organisation or institution name and profile",
  "Professional background and areas of expertise",
  "Areas of interest and proposed contributions",
  "Information provided through partnership, sponsorship or exhibition enquiries",
  "Institutional or industry challenges submitted for consideration under the Partner Labs",
];

const EVENT_REGISTRATION_ITEMS = [
  "Registration category and participation preferences",
  "Dietary and accessibility requirements, where voluntarily provided",
  "Payment and transaction confirmation information",
  "Attendance and participation records",
  "Information required to manage speakers, delegates, exhibitors, sponsors, partners and volunteers",
];

const WEBSITE_TECHNICAL_ITEMS = [
  "IP address and approximate location",
  "Browser type and device information",
  "Pages visited and time spent on the website",
  "Website traffic and interaction data",
  "Cookies and similar technologies, where enabled",
];

const HOW_WE_USE_ITEMS = [
  {
    number: "1.",
    title: "Event registration and administration:",
    description:
      "Processing registrations, managing attendance, communicating event information and coordinating participation.",
  },
  {
    number: "2.",
    title: "Stakeholder engagement:",
    description:
      "Responding to enquiries and engaging with universities, employers, government institutions, speakers, sponsors, exhibitors, development partners and other stakeholders.",
  },
  {
    number: "3.",
    title: "Programme development:",
    description:
      "Reviewing submissions, identifying relevant contributions and coordinating conference sessions, Partner Labs and Solutions Showcase activities.",
  },
  {
    number: "4.",
    title: "Communication and updates:",
    description:
      "Sending relevant information about WDLA, programme announcements, participation opportunities and important event updates.",
  },
  {
    number: "5.",
    title: "Partnership development:",
    description:
      "Following up on potential collaborations, sponsorships, institutional partnerships and other opportunities arising from engagement with WDLA.",
  },
  {
    number: "6.",
    title: "Event evaluation and reporting:",
    description:
      "Assessing participation, engagement, institutional involvement and the outcomes of summit activities.",
  },
  {
    number: "7.",
    title: "Website improvement:",
    description:
      "Understanding website usage and improving its functionality, accessibility and user experience.",
  },
  {
    number: "8.",
    title: "Legal and administrative obligations:",
    description:
      "Meeting applicable legal, regulatory, accounting, security and reporting requirements.",
  },
];

const HOW_WE_SHARE_ITEMS = [
  {
    title: "Event partners and collaborators:",
    description:
      "Where necessary to coordinate agreed activities, sessions, partnerships or participation arrangements.",
  },
  {
    title: "Sponsors and exhibitors:",
    description:
      "Where relevant to a specific engagement or where you have agreed to be contacted by them. We will not automatically share the full delegate database with sponsors.",
  },
  {
    title: "Service providers:",
    description:
      "Including website hosting providers, registration and ticketing platforms, payment processors, email communication services, analytics providers and event management partners.",
  },
  {
    title: "Institutional and programme partners:",
    description:
      "Where information is required to coordinate a specific activity or partnership and appropriate arrangements are in place.",
  },
  {
    title: "Legal and regulatory authorities:",
    description:
      "Where disclosure is required by law, regulation, court order or other lawful process.",
  },
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-xl sm:text-[26px] font-semibold text-[#0B1F33] tracking-tight mb-5">
      <span
        className="inline-block w-[3px] h-6 sm:h-7 bg-[#0B1F33] rounded-full shrink-0"
        aria-hidden="true"
      />
      <span>{children}</span>
    </h2>
  );
}

function GoldBulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-4 text-[15px] sm:text-base text-neutral-800 leading-relaxed"
        >
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#F5A623] shrink-0 mt-[8px]"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F8F7F4] py-8 sm:py-12 px-4 sm:px-8 print:bg-white print:py-0 print:px-0">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-8 sm:mb-12">
          <LegalBackButton />
        </div>

        <article className="max-w-[910px] mx-auto bg-white rounded-[24px] border border-neutral-200/80 shadow-[0_4px_24px_rgba(11,31,51,0.04)] overflow-hidden print:shadow-none print:border-0 print:rounded-none">
          {/* Dark Navy Header Banner */}
          <header className="bg-[#0B1F33] px-6 sm:px-12 py-10 sm:py-12 text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-[15px] text-white/85 mt-2.5 font-normal">
              Your privacy is our priority
            </p>
            <div className="mt-6">
              <span className="inline-block px-6 py-1.5 rounded-full bg-white/10 border border-[#F5A623] text-xs sm:text-[13px] font-mono tracking-wide text-white/95">
                Last updated: December 5, 2026
              </span>
            </div>
          </header>

          {/* Policy Content */}
          <div className="px-6 sm:px-10 md:px-14 py-10 sm:py-12 space-y-11">
            {/* Introduction */}
            <section>
              <SectionHeading>Introduction</SectionHeading>
              <div className="space-y-4 text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                <p>
                  Workforce Deal Lab Africa (WDLA) is committed to respecting and protecting the
                  privacy of individuals who visit our website, register for our events, express
                  interest in participating, or engage with our activities and initiatives. This
                  Privacy Policy explains how we collect, use, store, protect and share personal
                  information when you visit{" "}
                  <Link
                    href="/"
                    className="font-semibold underline text-[#0B1F33] hover:text-[#F5A623] transition-colors"
                  >
                    www.wdlafrica.org
                  </Link>
                  , submit an enquiry, register for an event, apply to participate, or otherwise
                  interact with Workforce Deal Lab Africa.
                </p>
                <p>
                  Workforce Deal Lab Africa is convened by Nanaade. In this policy, references to
                  &ldquo;WDLA&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo;
                  refer to the organisation responsible for operating the WDLA website and
                  coordinating its activities. By using this website or submitting information
                  through our forms, you acknowledge that you have read this Privacy Policy. Where
                  consent is required, we will request it through an appropriate consent mechanism.
                </p>
              </div>
            </section>

            {/* Information we collect */}
            <section>
              <SectionHeading>Information we collect</SectionHeading>

              <div className="space-y-8">
                <div>
                  <h3 className="text-base sm:text-[18px] font-medium text-[#F5A623] mb-4">
                    A. Personal and Contact Information
                  </h3>
                  <GoldBulletList items={PERSONAL_CONTACT_ITEMS} />
                </div>

                <div>
                  <h3 className="text-base sm:text-[18px] font-medium text-[#F5A623] mb-4">
                    B. Professional and Organisational Information
                  </h3>
                  <GoldBulletList items={PROFESSIONAL_ORG_ITEMS} />
                </div>

                <div>
                  <h3 className="text-base sm:text-[18px] font-medium text-[#F5A623] mb-4">
                    C. Event registration information
                  </h3>
                  <GoldBulletList items={EVENT_REGISTRATION_ITEMS} />
                  <p className="mt-5 text-[15px] sm:text-base font-medium text-[#0B1F33] leading-relaxed">
                    Payment card details should be processed by the relevant payment service
                    provider. WDLA does not intend to collect or store full payment card details
                    through its website.
                  </p>
                </div>

                <div>
                  <h3 className="text-base sm:text-[18px] font-medium text-[#F5A623] mb-4">
                    D. Website and Technical Information
                  </h3>
                  <GoldBulletList items={WEBSITE_TECHNICAL_ITEMS} />
                </div>
              </div>
            </section>

            {/* How we use your information */}
            <section>
              <SectionHeading>How we use your information</SectionHeading>

              <p className="text-[15px] sm:text-base font-medium text-[#0B1F33] leading-relaxed mb-4">
                We collect and use personal information for legitimate purposes connected to the
                planning, delivery and development of Workforce Deal Lab Africa.
              </p>
              <p className="text-[15px] sm:text-base text-neutral-700 mb-5">
                These purposes include:
              </p>

              <ol className="space-y-4">
                {HOW_WE_USE_ITEMS.map((item) => (
                  <li
                    key={item.number}
                    className="text-[15px] sm:text-base text-neutral-800 leading-[1.7]"
                  >
                    <span className="font-semibold text-[#0B1F33]">
                      {item.number} {item.title}
                    </span>{" "}
                    <span>{item.description}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* How we share your information */}
            <section>
              <SectionHeading>How we share your information</SectionHeading>

              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.7] mb-5">
                WDLA does not sell, rent or trade personal information to third parties. However,
                we may share relevant information in limited circumstances, including:
              </p>

              <ul className="space-y-4">
                {HOW_WE_SHARE_ITEMS.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-4 text-[15px] sm:text-base text-neutral-800 leading-[1.7]"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full bg-[#F5A623] shrink-0 mt-[9px]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-[#0B1F33]">{item.title}</strong>{" "}
                      {item.description}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Action Buttons */}
            <PrivacyActionButtons />
          </div>
        </article>
      </div>
    </main>
  );
}
