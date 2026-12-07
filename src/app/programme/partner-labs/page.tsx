import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Partner Labs | Programme | Workforce Deal Lab Africa",
  description:
    "Where conversation becomes commitment. Facilitated working sessions bringing together selected institutions to explore shared challenges and advance follow-through.",
};

const PARTNER_LAB_CARDS = [
  {
    icon: "/images/solutions/fit1.png",
    title: "Shared Challenges",
    description:
      "Each session starts from a problem several institutions face.",
  },
  {
    icon: "/images/solutions/fit2.png",
    title: "Facilitated",
    description:
      "A facilitator keeps the group focused on workable outcomes.",
  },
  {
    icon: "/images/solutions/fit3.png",
    title: "Follow-through",
    description: "Sessions end with owners, commitments and next steps.",
  },
];

const LAB_STEPS = [
  {
    num: "1",
    title: "Express Interest",
    description:
      "Tell us about a challenge you would like to work on, or the kind of partners you want to meet.",
  },
  {
    num: "2",
    title: "Selection",
    description:
      "The team groups institutions around shared challenges. Selection criteria will be published.",
  },
  {
    num: "3",
    title: "Working Session",
    description: "Institutions meet on Day 3 for a facilitated session.",
  },
  {
    num: "4",
    title: "Follow-through",
    description: "Outcomes and next steps are recorded and shared with participants.",
  },
];

export default function PartnerLabsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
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

        {/* 2. Intro with rings + la.png + COMPONENT 03 OF 03 card */}
        <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
          <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-20 sm:-bottom-24 lg:-bottom-28 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
            <Image
              src="/images/about/aboutring.png"
              alt="Decorative Ring Bottom Left"
              width={620}
              height={430}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute -right-24 sm:-right-32 lg:-right-36 -top-20 sm:-top-24 lg:-top-28 w-[460px] sm:w-[560px] lg:w-[640px] h-[340px] sm:h-[420px] lg:h-[460px] pointer-events-none select-none opacity-85 z-0 rotate-180">
            <Image
              src="/images/about/aboutring.png"
              alt="Decorative Ring Top Right"
              width={640}
              height={460}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
                  Where conversation <br />
                  becomes <span className="text-[#F5A623]">commitment.</span>
                </h2>
                <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-xl">
                  Facilitated working sessions bringing together selected institutions to
                  explore shared challenges, develop collaboration opportunities and advance
                  practical follow-through.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/register-interest"
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md"
                  >
                    <span>Register Interest</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href="/programme"
                    className="bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg inline-flex items-center transition-all"
                  >
                    View the Programme
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[560px] pb-4 sm:pb-8">
                  <div className="relative w-[300px] sm:w-[355px] lg:w-[375px] aspect-[395/593] mx-auto sm:mr-0 sm:ml-auto rounded-2xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/program/la.png"
                      alt="Partner Labs"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 640px) 300px, 375px"
                    />
                  </div>
                  <div className="relative sm:absolute sm:left-0 sm:bottom-0 -mt-12 sm:mt-0 mx-auto sm:mx-0 w-full max-w-[380px] bg-white rounded-[20px] p-6 sm:p-7 shadow-[0_14px_38px_rgba(11,31,51,0.14)] border border-neutral-200/90 z-20">
                    <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.1em] mb-3">
                      COMPONENT 03 OF 03
                    </p>
                    <p className="text-sm text-neutral-800 leading-relaxed font-normal">
                      The shared stage of the summit. Leaders from government, industry,
                      education, technology and development examine the
                      education-to-employment gap together and in public.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHAT IT IS + HOW IT WORKS */}
        <section className="bg-[#0B1F33] text-white">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24">
            <div className="max-w-3xl mb-12 sm:mb-14">
              <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                WHAT IT IS
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight mb-4">
                What the <span className="text-[#F5A623]">Partner</span> <br />
                Labs is
              </h2>
              <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-normal">
                Day 3 is dedicated to the Partner Labs, building on what the Main Conference
                and Solutions Showcase surface.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PARTNER_LAB_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="bg-[#394A5A] border border-white/10 rounded-[20px] p-7 sm:p-8"
                >
                  <div className="w-11 h-11 mb-5 relative">
                    <Image
                      src={card.icon}
                      alt={card.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-neutral-300 text-sm sm:text-[15px] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-16 sm:py-24">
            <div className="max-w-3xl mb-14 sm:mb-16">
              <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                HOW IT WORKS
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
                From the first day to <span className="text-[#F5A623]">follow-</span> <br />
                <span className="text-[#F5A623]">through</span>
              </h2>
            </div>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 mb-14">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] border-t-2 border-dotted border-white/35 z-0"
              />
              {LAB_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="relative z-10 flex flex-col items-center text-center px-3"
                >
                  <div className="w-16 h-16 rounded-full bg-[#F5A623] text-white font-bold text-2xl flex items-center justify-center mb-6 shadow-md">
                    {step.num}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-neutral-300 text-sm leading-relaxed max-w-[235px]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-xs text-neutral-400">
              Deadlines will be announced when applications open. Submitting an application
              does not automatically guarantee selection.
            </p>
          </div>
        </section>

        {/* 4. Take the Next Step (Black band above Navy Footer) */}
        <section className="bg-black text-white py-20 sm:py-24 text-center">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-4">
              Take the <span className="text-[#F5A623]">Next</span> Step
            </h2>
            <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-9 font-normal">
              Register your interest to receive the full agenda as it is confirmed.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/partnerships/enquiry"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-xl inline-flex items-center transition-all shadow-md"
              >
                Express Interest as a Partner
              </Link>
              <Link
                href="/register-interest"
                className="bg-transparent border border-white/80 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-xl inline-flex items-center transition-all"
              >
                Register Interest
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
