import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SolutionsDirectory from "@/components/solutions/SolutionsDirectory";

const WHAT_IT_IS_CARDS = [
  {
    icon: "/images/solutions/fit1.png",
    title: "One Exhibition",
    description:
      "A curated exhibition within the summit where participating organisations present their solutions in one shared space.",
  },
  {
    icon: "/images/solutions/fit2.png",
    title: "Five Areas",
    description:
      "Solutions are organised around five areas of focus, helping visitors discover approaches relevant to their institutions, businesses and work.",
  },
  {
    icon: "/images/solutions/fit3.png",
    title: "Practical Demonstrations",
    description:
      "Organisations have the opportunity to demonstrate their technologies, programmes, research and approaches, and discuss how they can be applied.",
  },
];

const FIVE_AREAS_GRID = [
  {
    num: "01",
    icon: "/images/solutions/sit1.png",
    title: "Education and Skills",
    description:
      "Solutions that improve the relevance, accessibility and quality of education, training and skills development, including STEM, digital and technical learning.",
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
    description:
      "Platforms, programmes and services that strengthen pathways into employment, including career guidance, recruitment, internships, apprenticeships and work-based learning.",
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
      "AI, digital tools and emerging technologies that support learning, skills assessment, career development, workforce planning and productivity.",
    href: "/solutions/ai-and-tech",
    bgClass: "bg-[#EFE1F5]",
    borderClass: "border-[#7E228B]",
    numColor: "text-[#B693C4]",
    linkColor: "text-[#7E228B]",
  },
  {
    num: "04",
    icon: "/images/solutions/sit5.png",
    title: "Enterprise and Innovation",
    description:
      "Solutions that support entrepreneurship, business development, innovation and access to finance, markets, technology and enterprise networks.",
    href: "/solutions/enterprise-and-innovation",
    bgClass: "bg-[#FCE0F5]",
    borderClass: "border-[#EB2FBD]",
    numColor: "text-[#F099D9]",
    linkColor: "text-[#EB2FBD]",
  },
];

const FIFTH_AREA = {
  num: "05",
  icon: "/images/solutions/sit4.png",
  title: "University–Industry Collaboration",
  description:
    "Approaches and partnerships that strengthen collaboration between universities and employers through research, curriculum development, faculty engagement, internships and graduate recruitment.",
  href: "/solutions/university-industry-collab",
  bgClass: "bg-[#D8F3DA]",
  borderClass: "border-[#14A800]",
  numColor: "text-[#7ACF7C]",
  linkColor: "text-[#14A800]",
};

const WOMEN_INNOVATORS_LEFT = [
  {
    title: "Women-led Startups",
    subtitle:
      "Presenting solutions that address education, skills, employment and enterprise challenges.",
    image: "/images/solutions/pat.png",
  },
  {
    title: "Girls in STEM",
    subtitle:
      "Expanding access to science, technology, engineering and mathematics learning and careers.",
    image: "/images/solutions/pat1.png",
  },
];

const WOMEN_INNOVATORS_RIGHT = [
  {
    title: "Female Technology Founders",
    subtitle:
      "Showcasing women building and leading technology-driven solutions.",
    image: "/images/solutions/pat2.png",
  },
  {
    title: "Skills, Jobs and Entrepreneurship",
    subtitle:
      "Advancing women's participation in employment, business and economic life.",
    image: "/images/solutions/pat3.png",
  },
];

const VISITOR_STEPS = [
  {
    num: "1",
    title: "Browse by Area",
    description:
      "Explore solutions based on the challenges and opportunities most relevant to your work.",
  },
  {
    num: "2",
    title: "Watch Demonstrations",
    description: "See technologies, programmes and approaches in action.",
  },
  {
    num: "3",
    title: "Meet the Teams",
    description:
      "Speak directly with the people developing and delivering the solutions.",
  },
  {
    num: "4",
    title: "Start a Conversation",
    description:
      "Explore potential partnerships, institutional applications, pilots and other opportunities for collaboration.",
  },
];

const TAKE_PART_ROLES = [
  {
    icon: "/images/solutions/mit1.png",
    title: "Showcase Exhibitor",
    description:
      "Present and demonstrate your organisation’s solution, programme, research or technology to the summit audience.",
    badge: "Best suited to organisations with a relevant solution to showcase.",
    ctaLabel: "Apply to Exhibit",
    ctaHref: "/solutions/apply-to-exhibit",
    primary: true,
  },
  {
    icon: "/images/solutions/mit2.png",
    title: "Showcase Mobilisation Partner",
    description:
      "Help identify and engage relevant startups, innovators, institutions and organisations to participate in the Showcase.",
    badge:
      "Best suited to networks, associations, accelerators and innovation hubs.",
    ctaLabel: "Make an Enquiry",
    ctaHref: "/partnerships/enquiry?category=solutions",
    primary: false,
  },
  {
    icon: "/images/solutions/mit3.png",
    title: "Showcase Infrastructure Partner",
    description:
      "Support the facilities, equipment, connectivity and technical requirements needed to deliver the exhibition.",
    badge:
      "Best suited to technology, audiovisual, connectivity and exhibition service providers.",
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
      "Tell us about your organisation, the challenge your solution addresses and what you would like to present or demonstrate.",
  },
  {
    num: "2",
    title: "Review",
    description:
      "The WDLA team reviews applications against the five areas of the Showcase.",
  },
  {
    num: "3",
    title: "Selection",
    description:
      "Selected organisations receive confirmation and further information about participation arrangements.",
  },
  {
    num: "4",
    title: "Showcase",
    description:
      "Present your solution, engage with summit participants and explore opportunities for collaboration.",
  },
];

const STRONG_APPLICATION_POINTS = [
  "Identify which of the five Showcase areas your solution addresses.",
  "Explain the problem or need your solution is designed to address.",
  "Describe how your solution works and who it serves.",
  "Include evidence, results or examples of its application, where available.",
  "Be prepared to demonstrate the solution and discuss potential collaboration.",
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
              Discover the <span className="text-[#F5A623]">solutions</span>{" "}
              shaping Africa’s education-to-employment landscape.
            </h2>

            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-700 leading-relaxed font-normal mt-6 max-w-2xl">
              The WDLA Solutions Showcase is a curated exhibition within the
              summit, bringing together organisations to present technologies,
              programmes, research and practical approaches addressing
              education, skills, employment and enterprise challenges.
            </p>
            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-700 leading-relaxed font-normal mt-4 mb-8 max-w-2xl">
              Solutions are organised into five areas, making it easier for
              visitors to explore relevant innovations, meet the teams behind
              them and identify opportunities for collaboration.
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
          <div className="mb-12 sm:mb-14 max-w-3xl">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-3">
              BROWSE THE SHOWCASE
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-900 leading-[1.08] tracking-tight mb-4">
              <span className="text-[#F5A623]">Five</span> areas, one floor.
            </h2>
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
              The Showcase welcomes organisations with relevant solutions across
              five areas. We particularly encourage applications from women-led
              startups, female technology founders and organisations advancing
              girls’ participation in STEM and women’s access to skills,
              employment and enterprise opportunities.
            </p>
          </div>

          {/* 2x2 Grid: 01, 02, 03, 04 matching Solutions Showcase.png */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            {FIVE_AREAS_GRID.map((area) => (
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
                  <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mb-6 max-w-xl">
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

          {/* Full-Width 5th Card: 05 University–industry Collaboration */}
          <div
            className={`${FIFTH_AREA.bgClass} ${FIFTH_AREA.borderClass} border rounded-[20px] p-7 sm:p-8 flex flex-col justify-between min-h-[220px] transition-transform hover:-translate-y-0.5`}
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="w-12 h-12 relative shrink-0">
                  <Image
                    src={FIFTH_AREA.icon}
                    alt={FIFTH_AREA.title}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span
                  className={`${FIFTH_AREA.numColor} text-4xl sm:text-5xl font-bold tracking-wider leading-none select-none font-heading`}
                >
                  {FIFTH_AREA.num}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2 leading-snug">
                {FIFTH_AREA.title}
              </h3>
              <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mb-6 max-w-3xl">
                {FIFTH_AREA.description}
              </p>
            </div>

            <Link
              href={FIFTH_AREA.href}
              className={`${FIFTH_AREA.linkColor} text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start`}
            >
              <span>Area Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4b. Where women innovators shape Africa's workforce matching Solutions Showcase.png */}
      <section className="bg-white py-20 sm:py-24 lg:py-28 border-t border-neutral-200">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Column: Heading, Copy & Apply to Exhibit CTA */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-5xl lg:text-[50px] font-bold text-neutral-950 leading-[1.1] tracking-tight mb-6 max-w-xl">
                <span className="text-[#F599D3]">Women Innovators</span> and
                Inclusive Workforce Opportunities
              </h2>
              <div className="space-y-5 text-base sm:text-lg text-neutral-700 leading-[1.65] font-normal max-w-xl mb-8">
                <p>
                  WDLA welcomes women-led startups, female technology founders
                  and organisations expanding girls’ participation in STEM and
                  women&apos;s access to skills, employment and
                  entrepreneurship.
                </p>
                <p>
                  The Showcase will provide an opportunity for these
                  organisations to present their work, reach potential partners
                  and engage with universities, employers, investors and other
                  ecosystem stakeholders.
                </p>
                <p>
                  Gender equality and women&apos;s economic participation are
                  important considerations across all five areas of the
                  Showcase, not a separate theme.
                </p>
              </div>
              <Link
                href="/solutions/apply-to-exhibit"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center transition-colors shadow-md"
              >
                APPLY TO EXHIBIT
              </Link>
            </div>

            {/* Right Column: Staggered 2-Col Arch-Topped Cards (pat.png & pat1.png aligned top; pat2.png & pat3.png lower) */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5 max-w-[490px] mx-auto lg:ml-auto lg:mr-0">
                {/* Left Sub-Column: starts aligned on the same line as heading */}
                <div className="space-y-4 sm:space-y-5">
                  {WOMEN_INNOVATORS_LEFT.map((card) => (
                    <article
                      key={card.title}
                      className="relative rounded-t-full rounded-b-2xl overflow-hidden aspect-[4/5.2] border border-[#F599D3]/60 shadow-lg bg-neutral-100"
                    >
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 48vw, 240px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-left">
                        <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug tracking-tight">
                          {card.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-white/90 mt-1 font-normal">
                          {card.subtitle}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Right Sub-Column: shifted downward below pat.png */}
                <div className="space-y-4 sm:space-y-5 mt-12 sm:mt-20">
                  {WOMEN_INNOVATORS_RIGHT.map((card) => (
                    <article
                      key={card.title}
                      className="relative rounded-t-full rounded-b-2xl overflow-hidden aspect-[4/5.2] border border-[#F599D3]/60 shadow-lg bg-neutral-100"
                    >
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 48vw, 240px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-left">
                        <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug tracking-tight">
                          {card.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-white/90 mt-1 font-normal">
                          {card.subtitle}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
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
              the Showcase?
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
              Three <span className="text-[#F5A623]">ways</span> to be involved
              in <br />
              the Showcase
            </h2>
            <p className="text-neutral-700 text-base sm:text-lg leading-relaxed font-normal max-w-2xl">
              These are different ways to contribute to one exhibition.
              Exhibitors present solutions, while partner organisations help
              mobilise participation or provide the infrastructure needed to
              deliver the Showcase.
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
            Application deadlines and participation details will be communicated
            when applications open. Submitting an application does not guarantee
            selection.
          </p>
        </div>
      </section>

      {/* 8. DIRECTORY: Browse the Solutions (Empty State borrowed from Jobs and Talent) */}
      <SolutionsDirectory forceEmpty />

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
                What makes a <span className="text-[#F5A623]">strong</span>{" "}
                application?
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
            Show What <span className="text-[#F5A623]">Works</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-9 font-normal">
            Present your solution to universities, employers, policymakers,
            technology leaders and other stakeholders shaping Africa’s
            education-to-employment landscape.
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
          <p className="mt-10 mx-auto max-w-3xl text-sm leading-relaxed text-neutral-300">
            WDLA is committed to advancing inclusive education-to-employment
            pathways and expanding equitable opportunities for women and men,
            girls and boys across Africa’s changing workforce.
          </p>
        </div>
      </section>
    </>
  );
}
