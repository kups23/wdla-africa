import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCheck } from "lucide-react";
import AgendaSection from "@/components/AgendaSection";

const PROGRAMME_DAYS_OVERVIEW = [
  {
    dayTag: "DAY 1 · WED 19 MAY",
    title: "Understanding the Challenge",
    subtitle: "Aligning Education, Skills and Labour-Market Demand",
    description:
      "Set out the education-to-employment gap, the evidence behind it and what employers and institutions say they need.",
    accentBorder: "border-t-[#8EB7AA]",
    bullets: [
      "Opening dialogue and keynotes",
      "Panels on skills and employer demand",
      "Expert discussions on labour-market trends",
    ],
  },
  {
    dayTag: "DAY 2 · THU 20 MAY",
    title: "Advancing Solutions and Partnerships",
    subtitle: "Innovation, Industry Collaboration and Investment",
    description:
      "Move from diagnosis to response: practical solutions, technology and the partnerships and investment that sustain them.",
    accentBorder: "border-t-[#F5A623]",
    bullets: [
      "Conversations on AI, technology and innovation",
      "Solutions Showcase presentations and demonstrations",
      "Industry collaboration and investment discussions",
    ],
  },
  {
    dayTag: "DAY 3 · FRI 21 MAY",
    title: "Partner Labs",
    subtitle: "Turning Shared Priorities into Collective Action",
    description:
      "Bring selected institutions together in facilitated working sessions to agree practical next steps.",
    accentBorder: "border-t-[#1E4D7B]",
    bullets: [
      "Facilitated Partner Labs working sessions",
      "Shared priorities and collaboration opportunities",
      "Commitments, follow-through and closing",
    ],
  },
];

const SIX_THEMES = [
  {
    icon: "/images/program/ic.png",
    title: "Education-to-Employment Transitions",
    description:
      "How learners move from education and training into work, entrepreneurship and economic participation.",
    bgClass: "bg-[#FEF3DE]",
    borderClass: "border-[#F5A623]",
  },
  {
    icon: "/images/program/ic1.png",
    title: "Skills Development and Employer Demand",
    description:
      "Aligning what is taught and trained with what employers need now and next.",
    bgClass: "bg-[#DBE7FF]",
    borderClass: "border-[#3B82F6]",
  },
  {
    icon: "/images/program/ic2.png",
    title: "AI, Technology and the Future of Work",
    description:
      "What AI, automation and digital transformation mean for jobs, skills and the responsible use of technology.",
    bgClass: "bg-[#EFE1F5]",
    borderClass: "border-[#7E228B]",
  },
  {
    icon: "/images/program/ic3.png",
    title: "University–Industry Collaboration",
    description:
      "Practical models for institutions and employers to design, teach and hire together.",
    bgClass: "bg-[#E7F6EA]",
    borderClass: "border-[#14A800]",
  },
  {
    icon: "/images/program/ic4.png",
    title: "Youth Employment and Enterprise",
    description:
      "Routes into work and enterprise for young people and emerging professionals.",
    bgClass: "bg-[#FDF0FA]",
    borderClass: "border-[#EB2FBD]",
  },
  {
    icon: "/images/program/ic5.png",
    title: "Workforce Policy, Research and Investment",
    description:
      "The policy settings, evidence and investment that sustain workforce progress.",
    bgClass: "bg-[#EFE1F5]",
    borderClass: "border-[#7E228B]",
  },
];

export default function ProgrammeContent() {
  return (
    <>
      {/* 2. Intro Section: Three days. One shared agenda. + pr.png + overlapping card + rings */}
      <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
        {/* Bottom-Left Decorative Ring */}
        <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-20 sm:-bottom-24 lg:-bottom-28 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Accent Bottom Left"
            width={620}
            height={430}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Top-Right Decorative Ring */}
        <div className="absolute -right-24 sm:-right-32 lg:-right-36 -top-20 sm:-top-24 lg:-top-28 w-[460px] sm:w-[560px] lg:w-[640px] h-[340px] sm:h-[420px] lg:h-[460px] pointer-events-none select-none opacity-85 z-0 rotate-180">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Accent Top Right"
            width={640}
            height={460}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
                Three days. One <br />
                shared <Link href="/#programme" className="text-[#F5A623] hover:underline">agenda.</Link>
              </h2>

              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-xl">
                Understand the challenge, advance solutions and partnerships, then turn
                shared priorities into collective action.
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
                  href="/#programme"
                  className="bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg inline-flex items-center transition-all"
                >
                  View the Agenda
                </Link>
              </div>
            </div>

            {/* Right Column: pr.png + Floating White Card Overlapping Bottom-Left */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[560px] pb-4 sm:pb-8">
                <div className="relative w-[300px] sm:w-[355px] lg:w-[375px] aspect-[395/593] mx-auto sm:mr-0 sm:ml-auto rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/program/pr.png"
                    alt="Workforce Deal Lab Africa Programme"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 300px, 375px"
                  />
                </div>

                {/* Floating Card */}
                <div className="relative sm:absolute sm:left-0 sm:bottom-0 -mt-12 sm:mt-0 mx-auto sm:mx-0 w-full max-w-[380px] bg-white rounded-[20px] p-6 sm:p-7 shadow-[0_14px_38px_rgba(11,31,51,0.14)] border border-neutral-200/90 z-20">
                  <p className="text-xs font-semibold text-[#F5A623] mb-5">
                    Proposed · 19–21 May 2027 · Nairobi
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        1
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-950 leading-snug">
                          Understanding the Challenge
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">Day 1</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        2
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-950 leading-snug">
                          Advancing Solutions and Partnerships
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">Day 2</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        3
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-950 leading-snug">
                          Partner Labs
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">Day 3</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROGRAMME OVERVIEW: Three days, three purposes */}
      <section
        id="programme-overview"
        className="bg-[#0B1F33] py-20 sm:py-28 scroll-mt-20"
      >
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              PROGRAMME OVERVIEW
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight mb-5">
              <span className="text-[#F5A623]">Three</span> days, three <br />
              purposes
            </h2>
            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-normal">
              Each day has its own theme. The detailed agenda is published as sessions are
              confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PROGRAMME_DAYS_OVERVIEW.map((day) => (
              <div
                key={day.dayTag}
                className={`bg-[#223446] border border-white/10 border-t-[4px] ${day.accentBorder} rounded-[20px] p-7 sm:p-8 flex flex-col justify-between`}
              >
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-300 mb-5">
                    {day.dayTag}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-2">
                    {day.title}
                  </h3>
                  <p className="text-xs font-semibold text-white/90 mb-4">
                    {day.subtitle}
                  </p>
                  <p className="text-neutral-300 text-sm leading-relaxed mb-6">
                    {day.description}
                  </p>
                </div>

                <ul className="space-y-3 pt-2">
                  {day.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-neutral-200"
                    >
                      <CheckCheck className="w-4 h-4 text-[#F5A623] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THEMES: Six themes run through every day (2 rows x 3 cards + bottom-left & bottom-right rings) */}
      <section className="relative bg-white py-20 sm:py-28 overflow-hidden">
        {/* Bottom-Left Ring */}
        <div className="absolute -left-24 sm:-left-32 -bottom-24 sm:-bottom-28 w-[420px] sm:w-[540px] h-[300px] sm:h-[380px] pointer-events-none select-none opacity-85 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Bottom Left"
            width={540}
            height={380}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Bottom-Right Ring */}
        <div className="absolute -right-24 sm:-right-32 -bottom-24 sm:-bottom-28 w-[420px] sm:w-[540px] h-[300px] sm:h-[380px] pointer-events-none select-none opacity-85 z-0 -scale-x-100">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Bottom Right"
            width={540}
            height={380}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
          <div className="max-w-3xl mb-12 sm:mb-14">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-3">
              THEMES
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-900 leading-[1.08] tracking-tight">
              <span className="text-[#F5A623]">Six themes</span> run through every <br />
              day
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SIX_THEMES.map((theme) => (
              <div
                key={theme.title}
                className={`${theme.bgClass} ${theme.borderClass} border rounded-[20px] p-7 sm:p-8 min-h-[245px] flex flex-col justify-start`}
              >
                <div className="w-12 h-12 mb-6 relative shrink-0">
                  <Image
                    src={theme.icon}
                    alt={theme.title}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-3 leading-snug">
                  {theme.title}
                </h3>
                <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal">
                  {theme.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Shared Three Days. One Shared Agenda Section (same as homepage with Programme buttons) */}
      <AgendaSection
        primaryLabel="Download the Programme"
        primaryHref="#hold-your-place"
        secondaryLabel="Add to Calendar"
        secondaryHref="/register-interest"
      />

      {/* 6. Hold your Place CTA */}
      <section
        id="hold-your-place"
        className="bg-[#0B1F33] text-white py-20 sm:py-24 text-center border-b border-white/15"
      >
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-4">
            <span className="text-[#F5A623]">Hold</span> your Place
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-9 font-normal">
            Register your interest to receive the full agenda as it is confirmed.
          </p>
          <Link
            href="/register-interest"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center transition-all shadow-md"
          >
            Register Interest
          </Link>
        </div>
      </section>
    </>
  );
}
