import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SolutionsDirectory from "@/components/solutions/SolutionsDirectory";

const WHAT_IT_IS_CARDS = [
  {
    icon: "/images/solutions/fit1.png",
    title: "One Exhibition",
    description:
      "A single curated space within the summit where solutions are presented side by side.",
  },
  {
    icon: "/images/solutions/fit2.png",
    title: "Five Areas",
    description:
      "Solutions are grouped by the challenge they address, so visitors can browse by what matters to them.",
  },
  {
    icon: "/images/solutions/fit3.png",
    title: "Working Solutions",
    description:
      "Technologies, programmes, research and approaches that organisations can demonstrate and discuss.",
  },
];

const FIVE_AREAS_ROW1 = [
  {
    num: "01",
    icon: "/images/solutions/sit1.png",
    title: "Education and Skills",
    description:
      "Programmes, platforms and approaches that build job-relevant skills.",
    href: "/solutions/education-and-skills",
    bgClass: "bg-[#FEF3DE]",
    borderClass: "border-[#F5A623]",
    numColor: "text-[#F4CA7E]",
    linkColor: "text-[#F5A623]",
  },
  {
    num: "02",
    icon: "/images/solutions/sit2.png",
    title: "Jobs and Talent",
    description: "Solutions that connect people and employers to talent.",
    href: "/solutions/jobs-and-talent",
    bgClass: "bg-[#DBE7FF]",
    borderClass: "border-[#3B82F6]",
    numColor: "text-[#8DB0F6]",
    linkColor: "text-[#2563EB]",
  },
  {
    num: "03",
    icon: "/images/solutions/sit3.png",
    title: "AI and Technology",
    description:
      "Technologies and tools applied to learning, skills and workforce challenges.",
    href: "/solutions/ai-and-tech",
    bgClass: "bg-[#EFE1F5]",
    borderClass: "border-[#7E228B]",
    numColor: "text-[#B693C4]",
    linkColor: "text-[#7E228B]",
  },
];

const FIVE_AREAS_ROW2 = [
  {
    num: "04",
    icon: "/images/solutions/sit4.png",
    title: "University–industry Collaboration",
    description:
      "Models that help universities and employers design, teach and hire together.",
    href: "/solutions/university-industry-collab",
    bgClass: "bg-[#D8F3DA]",
    borderClass: "border-[#14A800]",
    numColor: "text-[#7ACF7C]",
    linkColor: "text-[#14A800]",
  },
  {
    num: "05",
    icon: "/images/solutions/sit5.png",
    title: "Enterprise and Innovation",
    description:
      "Approaches that support entrepreneurship, enterprise growth and new markets.",
    href: "/solutions/enterprise-and-innovation",
    bgClass: "bg-[#FCE0F5]",
    borderClass: "border-[#EB2FBD]",
    numColor: "text-[#F099D9]",
    linkColor: "text-[#EB2FBD]",
  },
];

const VISITOR_STEPS = [
  {
    num: "1",
    title: "Browse by area",
    description:
      "Start with the challenge you care about and see who is working on it.",
  },
  {
    num: "2",
    title: "Watch Demonstrations",
    description: "See solutions in action, not only in slides.",
  },
  {
    num: "3",
    title: "Meet the Teams",
    description:
      "Talk directly with the people who build and run each solution.",
  },
  {
    num: "4",
    title: "Start a Conversation",
    description:
      "Find partners, pilots and follow-up with the institutions you meet.",
  },
];

const TAKE_PART_ROLES = [
  {
    icon: "/images/solutions/mit1.png",
    title: "Showcase Exhibitor",
    description:
      "Present your solution, programme or technology to the summit audience.",
    badge: "Best for organizations with a solution to demonstrate",
    ctaLabel: "Apply to Exhibit",
    ctaHref: "/solutions/apply-to-exhibit",
    primary: true,
  },
  {
    icon: "/images/solutions/mit2.png",
    title: "Showcase Mobilization Partner",
    description:
      "Help identify and mobilise relevant organisations and innovators.",
    badge: "Best for networks, associations and innovation hubs",
    ctaLabel: "Make an Enquiry",
    ctaHref: "/partnerships/enquiry?category=solutions",
    primary: false,
  },
  {
    icon: "/images/solutions/mit3.png",
    title: "Showcase Infrastructure Partner",
    description:
      "Support exhibition facilities, equipment and technical requirements.",
    badge: "Best for technical, AV and connectivity providers",
    ctaLabel: "Make an Enquiry",
    ctaHref: "/partnerships/enquiry?category=solutions",
    primary: false,
  },
];

const APPLY_STEPS = [
  {
    num: "1",
    title: "Apply",
    description:
      "Tell us about your organisation, your solution and what you would like to demonstrate.",
  },
  {
    num: "2",
    title: "Review",
    description:
      "The team reviews applications against the five areas.",
  },
  {
    num: "3",
    title: "Selection",
    description:
      "Selected organisations are notified and receive participation details.",
  },
  {
    num: "4",
    title: "Showcase",
    description:
      "Present and demonstrate your solution to the summit audience.",
  },
];

const STRONG_APPLICATION_POINTS = [
  "Say which of the five areas your solution belongs in.",
  "Describe the problem before the solution.",
  "Share evidence or results, where you have them.",
  "Be ready to demonstrate, not just describe.",
  "Tell us what collaboration you are looking for.",
];

export default function SolutionsShowcaseContent() {
  return (
    <>
      {/* 2. Intro Section with bottom-left & top-right decorative rings (borrowed from About page) */}
      <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
        {/* Bottom-Left Decorative Ring */}
        <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-24 sm:-bottom-28 lg:-bottom-32 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Accent Bottom Left"
            width={620}
            height={430}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Top-Right Decorative Ring */}
        <div className="absolute -right-28 sm:-right-36 lg:-right-40 -top-20 sm:-top-24 lg:-top-28 w-[460px] sm:w-[560px] lg:w-[660px] h-[340px] sm:h-[420px] lg:h-[480px] pointer-events-none select-none opacity-85 z-0 rotate-180">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Accent Top Right"
            width={660}
            height={480}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
          <div className="max-w-4xl">
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-900 leading-[1.12] tracking-tight">
              Discover the <span className="text-[#F5A623]">Solutions</span> Shaping{" "}
              <br className="hidden md:inline" />
              Africa’s Education-to-Employment{" "}
              <br className="hidden md:inline" />
              Landscape.
            </h2>

            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-2xl">
              The Solutions Showcase is one curated exhibition inside the summit.
              Organisations present practical solutions, grouped into five areas so visitors
              can quickly find what matters to them.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/solutions/apply-to-exhibit"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center transition-all shadow-md"
              >
                Apply to Exhibit
              </Link>
              <Link
                href="#five-areas"
                className="bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center transition-all"
              >
                Explore the Five Areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT IT IS: How the Showcase fits together */}
      <section className="bg-[#0B1F33] py-20 sm:py-24">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              WHAT IT IS
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
              How the <span className="text-[#F5A623]">Showcase</span> <br />
              fits together
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHAT_IT_IS_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-[#394A5A] border border-white/10 rounded-[20px] p-7 sm:p-8 flex flex-col justify-start"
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
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 leading-snug">
                  {card.title}
                </h3>
                <p className="text-neutral-300 text-sm sm:text-[15px] leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BROWSE THE SHOWCASE: Five areas, One floor. */}
      <section id="five-areas" className="bg-white py-20 sm:py-28 scroll-mt-20">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="mb-12 sm:mb-14">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-3">
              BROWSE THE SHOWCASE
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-900 leading-[1.08] tracking-tight">
              <span className="text-[#F5A623]">Five</span> areas, One floor.
            </h2>
          </div>

          {/* Row 1: 3 Equal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
            {FIVE_AREAS_ROW1.map((area) => (
              <div
                key={area.num}
                className={`${area.bgClass} ${area.borderClass} border rounded-[20px] p-7 sm:p-8 flex flex-col justify-between min-h-[250px] transition-transform hover:-translate-y-0.5`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 relative shrink-0">
                      <Image
                        src={area.icon}
                        alt={area.title}
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span
                      className={`${area.numColor} text-4xl sm:text-5xl font-bold tracking-wider leading-none select-none font-heading`}
                    >
                      {area.num}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2 leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mb-6">
                    {area.description}
                  </p>
                </div>

                <Link
                  href={area.href}
                  className={`${area.linkColor} text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start`}
                >
                  <span>Area Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Row 2: 2 Equal Wide Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FIVE_AREAS_ROW2.map((area) => (
              <div
                key={area.num}
                className={`${area.bgClass} ${area.borderClass} border rounded-[20px] p-7 sm:p-8 flex flex-col justify-between min-h-[240px] transition-transform hover:-translate-y-0.5`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 relative shrink-0">
                      <Image
                        src={area.icon}
                        alt={area.title}
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span
                      className={`${area.numColor} text-4xl sm:text-5xl font-bold tracking-wider leading-none select-none font-heading`}
                    >
                      {area.num}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2 leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mb-6 max-w-md">
                    {area.description}
                  </p>
                </div>

                <Link
                  href={area.href}
                  className={`${area.linkColor} text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start`}
                >
                  <span>Area Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FOR VISITORS: What can you do at the showcase */}
      <section className="bg-[#0B1F33] py-20 sm:py-24">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-3xl mb-14 sm:mb-16">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              FOR VISITORS
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
              <span className="text-[#F5A623]">What</span> can you do at <br />
              the showcase
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6">
            {/* Horizontal dotted connector on lg screens */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] border-t-2 border-dotted border-white/35 z-0"
            />

            {VISITOR_STEPS.map((step) => (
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
                <p className="text-neutral-300 text-sm leading-relaxed max-w-[230px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TAKE PART: Three ways to be in the Showcase */}
      <section className="bg-[#F4F1EA] py-20 sm:py-28">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-3">
              TAKE PART
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-900 leading-[1.08] tracking-tight mb-4">
              Three <span className="text-[#F5A623]">ways</span> to be in <br />
              the Showcase
            </h2>
            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-normal max-w-2xl">
              These are roles, not separate showcases. Exhibitors present solutions. The two
              partner roles help the Showcase happen.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TAKE_PART_ROLES.map((role) => (
              <div
                key={role.title}
                className="bg-white rounded-[20px] p-7 sm:p-8 shadow-[0_8px_28px_rgba(11,31,51,0.08)] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 mb-5 relative">
                    <Image
                      src={role.icon}
                      alt={role.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-neutral-950 mb-2.5 leading-snug">
                    {role.title}
                  </h3>
                  <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed mb-5">
                    {role.description}
                  </p>
                </div>

                <div>
                  <div className="bg-[#FCEFD7] text-[#C87D0E] text-xs font-medium rounded-full px-4 py-2 mb-6 inline-block">
                    {role.badge}
                  </div>
                  <div>
                    <Link
                      href={role.ctaHref}
                      className={
                        role.primary
                          ? "bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all shadow-sm"
                          : "bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all"
                      }
                    >
                      {role.ctaLabel}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW TO APPLY: From application to the Showcase floor */}
      <section className="bg-[#0B1F33] py-20 sm:py-24">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-3xl mb-14 sm:mb-16">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              HOW TO APPLY
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
              From <span className="text-[#F5A623]">application</span> to <br />
              the Showcase floor
            </h2>
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 mb-14">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] border-t-2 border-dotted border-white/35 z-0"
            />

            {APPLY_STEPS.map((step) => (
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
                <p className="text-neutral-300 text-sm leading-relaxed max-w-[230px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-neutral-400">
            Deadlines will be announced when applications open. Submitting an application does
            not automatically guarantee selection.
          </p>
        </div>
      </section>

      {/* 8. DIRECTORY: Browse the Solutions */}
      <SolutionsDirectory />

      {/* 9. BEFORE YOU APPLY + HR line + 10. Show what works CTA */}
      <section className="bg-[#0B1F33] text-white border-b border-white/15">
        {/* Top Part: Before You Apply */}
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                BEFORE YOU APPLY
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
                What a <span className="text-[#F5A623]">strong</span> <br />
                application looks like
              </h2>
            </div>

            <div className="lg:col-span-6">
              <div className="border-t border-white/15 divide-y divide-white/15">
                {STRONG_APPLICATION_POINTS.map((point, idx) => (
                  <div key={idx} className="py-4 flex items-start gap-5">
                    <span className="text-xs font-mono font-bold text-[#F5A623] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-width HR line separating Before You Apply and Show What Works */}
        <hr className="border-white/15" />

        {/* Bottom Part: Show what works CTA */}
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24 text-center">
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-4">
            Show what <span className="text-[#F5A623]">works</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-9 font-normal">
            Apply to present your solution to employers, institutions and funders.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/solutions/apply-to-exhibit"
              className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all shadow-md"
            >
              Apply to Exhibit
            </Link>
            <Link
              href="/partnerships"
              className="bg-transparent border border-white/80 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
