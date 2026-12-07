import type { Metadata } from "next";
import Link from "next/link";
import { LegalBackButton } from "@/components/legal/LegalActions";

export const metadata: Metadata = {
  title: "Terms of Use | Workforce Deal Lab Africa",
  description:
    "Terms of Use governing access to and use of the Workforce Deal Lab Africa (WDLA) website.",
};

const PERMITTED_USE_ITEMS = [
  "Access information about WDLA and its activities.",
  "Register or express interest in participating.",
  "Submit partnership, sponsorship and exhibition enquiries.",
  "Submit institutional challenges for consideration under the Partner Labs.",
  "Access publicly available resources and announcements.",
];

const PROHIBITED_USE_ITEMS = [
  "Submit false, misleading or fraudulent information.",
  "Use the website for unlawful or unauthorised purposes.",
  "Attempt to compromise website security or disrupt its functionality.",
  "Upload malicious software or harmful content.",
  "Use the website to distribute unsolicited advertising or spam.",
  "Copy, reproduce or commercially exploit website content without permission.",
];

function GoldBulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 mt-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3.5 text-[15px] sm:text-base text-neutral-700 leading-relaxed"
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

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-[#F8F7F4] py-8 sm:py-12 px-4 sm:px-8 print:bg-white print:py-0 print:px-0">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-8 sm:mb-12">
          <LegalBackButton />
        </div>

        <article className="max-w-[910px] mx-auto bg-white rounded-[24px] border border-neutral-200/80 shadow-[0_4px_24px_rgba(11,31,51,0.04)] overflow-hidden print:shadow-none print:border-0 print:rounded-none">
          {/* Dark Navy Header Banner with Diagonal Gold Stripes */}
          <header className="relative bg-[#0B1F33] px-6 sm:px-12 py-11 sm:py-14 text-center overflow-hidden">
            {/* Left diagonal stripes */}
            <div
              className="pointer-events-none absolute inset-y-0 -left-10 sm:-left-4 flex gap-3 sm:gap-4 -skew-x-[30deg] opacity-40 sm:opacity-100"
              aria-hidden="true"
            >
              <div className="w-12 sm:w-16 h-full bg-[#F5A623]/45" />
              <div className="w-4 sm:w-6 h-full bg-[#F5A623]/45" />
            </div>

            {/* Right diagonal stripes */}
            <div
              className="pointer-events-none absolute inset-y-0 -right-10 sm:-right-4 flex gap-3 sm:gap-4 -skew-x-[30deg] opacity-40 sm:opacity-100"
              aria-hidden="true"
            >
              <div className="w-4 sm:w-6 h-full bg-[#F5A623]/45" />
              <div className="w-12 sm:w-16 h-full bg-[#F5A623]/45" />
            </div>

            <div className="relative z-10">
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
                Terms of Use
              </h1>
              <p className="text-sm sm:text-[15px] text-white/85 mt-2.5 font-normal">
                Please read our Terms of Use
              </p>
            </div>
          </header>

          {/* Terms Content */}
          <div className="px-6 sm:px-10 md:px-14 py-10 sm:py-12 space-y-9">
            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                1. Acceptance of Terms
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                By accessing or using the Workforce Deal Lab Africa (WDLA) website, you agree to
                comply with these Terms of Use and all applicable laws and regulations. If you do
                not agree with these terms, you should discontinue use of the website.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                2. About Workforce Deal Lab Africa
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                Workforce Deal Lab Africa is an education-to-employment solutions summit convened
                by Nanaade. The website provides information about the summit, its programme,
                speakers, partners, registration opportunities and related activities.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                3. Permitted Website Use
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                Visitors may use the website to:
              </p>
              <GoldBulletList items={PERMITTED_USE_ITEMS} />

              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75] mt-6">
                Users agree not to:
              </p>
              <GoldBulletList items={PROHIBITED_USE_ITEMS} />
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                4. Registration and Participation
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                Submitting an expression of interest, application or registration does not
                automatically guarantee acceptance, selection or participation. WDLA reserves the
                right to review applications, confirm participation categories, manage event
                capacity and communicate registration decisions. Where participation requires
                payment, applicable fees, payment deadlines and cancellation arrangements will be
                communicated through the relevant registration process.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                5. Intellectual Property
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                Unless otherwise stated, all website content, branding, logos, written materials,
                graphics, photographs, programme materials and other intellectual property
                associated with WDLA are owned by or used with permission from the relevant rights
                holders. No material may be reproduced, modified, distributed or commercially used
                without prior written permission, except where permitted by applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                6. User Submissions
              </h2>
              <div className="space-y-4 text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                <p>
                  Information submitted through the website, including institutional challenges,
                  partnership proposals, exhibition applications and other contributions, must be
                  accurate and must not infringe the rights of third parties.
                </p>
                <p>
                  Submitting information does not automatically transfer ownership of your
                  intellectual property to WDLA. By submitting materials, you grant WDLA permission
                  to review and use them for the specific purpose for which they were submitted,
                  including assessing participation, coordinating discussions and considering
                  potential collaborations. Any broader publication or promotional use of submitted
                  materials will be subject to appropriate permission and arrangements.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                7. Event Information and Changes
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                WDLA will make reasonable efforts to ensure that information published on the
                website is accurate and up to date. However, programme details, speakers, partners,
                venues, dates, sessions and other arrangements may change where necessary. WDLA
                reserves the right to make reasonable changes to event arrangements and will
                communicate significant updates through appropriate channels.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                8. External Links
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                WDLA will make reasonable efforts to ensure that information published on the
                website is accurate and up to date. However, programme details, speakers, partners,
                venues, dates, sessions and other arrangements may change where necessary. WDLA
                reserves the right to make reasonable changes to event arrangements and will
                communicate significant updates through appropriate channels.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                9. Limitation of Liability
              </h2>
              <div className="space-y-4 text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                <p>
                  To the extent permitted by applicable law, WDLA shall not be responsible for
                  losses arising from the use of, or inability to use, the website, reliance on
                  information published on it, or interruptions caused by technical issues or
                  third-party services.
                </p>
                <p>
                  Nothing in these terms excludes liability that cannot legally be excluded under
                  applicable law.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                10. Privacy
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                To the extent permitted by applicable law, WDLA shall not be responsible for losses
                arising from the use of, or inability to use, the website, reliance on information
                published on it, or interruptions caused by technical issues or third-party
                services. Nothing in these terms excludes liability that cannot legally be excluded
                under applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                11. Changes to These Terms
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                WDLA may update these Terms of Use periodically. Updated terms will be published on
                the website with a revised effective date. Continued use of the website after
                changes are published constitutes acceptance of the revised terms, to the extent
                permitted by applicable law.
              </p>
            </section>

            <section>
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                12. Governing Law
              </h2>
              <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                These Terms of Use shall be interpreted in accordance with applicable laws and
                regulations. The applicable legal jurisdiction will depend on the legal entity
                operating WDLA and its relevant activities.
              </p>
            </section>

            <section className="pb-4">
              <h2 className="text-xl sm:text-[24px] font-bold text-[#0B1F33] tracking-tight mb-3">
                13. Contact
              </h2>
              <div className="space-y-1.5 text-[15px] sm:text-base text-neutral-700 leading-[1.75]">
                <p>For questions about these Terms of Use, please contact:</p>
                <p className="font-semibold text-[#0B1F33]">Workforce Deal Lab Africa</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:wdlafrica@gmail.com"
                    className="hover:text-[#F5A623] transition-colors"
                  >
                    wdlafrica@gmail.com
                  </a>
                </p>
                <p>
                  Website:{" "}
                  <Link
                    href="/"
                    className="text-blue-600 underline hover:text-blue-700 transition-colors"
                  >
                    www.wdlafrica.org
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
