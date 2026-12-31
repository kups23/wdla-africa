import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCheck } from "lucide-react";
import AgendaSection from "@/components/AgendaSection";

const PROGRAMME_DAYS_OVERVIEW = [
  {
    dayTag: "DAY 1 · WEDNESDAY 19 MAY",
    title: "Understanding the Challenge",
    subtitle: "Aligning Education, Skills and Labour-Market Demand",
    description:
      "The opening day will examine the challenges affecting the transition from education and training into employment and enterprise. Discussions will bring together evidence, employer perspectives and institutional experience to identify shared priorities.",
    bullets: [
      "Opening address and leadership dialogue",
      "Discussions on skills development and employer demand",
      "Perspectives on education, training and labour-market trends",
      "University and employer perspectives on graduate transitions",
      "Day 1 synthesis and priorities",
    ],
    accentBorder: "border-t-[#8EB7AA]",
  },
  {
    dayTag: "DAY 2 · THURSDAY 20 MAY",
    title: "Advancing Solutions and Partnerships",
    subtitle: "Innovation, Technology and Industry Collaboration",
    description:
      "Day 2 moves from understanding the challenges to exploring practical responses. Participants will examine how institutions, businesses and innovators can work together to improve education, skills development and access to employment.",
    bullets: [
      "Leadership conversations on AI, technology and the future of work",
      "Solutions Showcase demonstrations and presentations",
      "Discussions on enterprise, innovation and workforce development",
      "University–industry partnership opportunities",
      "Conversations on investment and scaling effective solutions",
    ],
    accentBorder: "border-t-[#F5A623]",
  },
  {
    dayTag: "DAY 3 · FRIDAY 21 MAY",
    title: "Partner Labs",
    subtitle: "Turning Shared Priorities into Practical Collaboration",
    description:
      "The final day focuses on facilitated working sessions that bring institutions together with potential solution partners. The objective is to identify opportunities, develop practical next steps and advance collaborations that can continue beyond the summit.",
    bullets: [
      "Facilitated Partner Labs",
      "Institutional and industry collaboration discussions",
      "Identification of shared priorities and potential commitments",
      "Agreed next steps and follow-through",
      "Closing reflections",
    ],
    accentBorder: "border-t-[#1E4D7B]",
  },
];

const PROGRAMME_THEMES = [
  {
    icon: "/images/program/ic.png",
    title: "Education and Skills",
    description:
      "How education and training can respond to changing workforce needs and prepare people for meaningful participation in the economy.",
    bgClass: "bg-[#FEF3DE]",
    borderClass: "border-[#F5A623]",
  },
  {
    icon: "/images/program/ic1.png",
    title: "Jobs and Talent",
    description:
      "Strengthening pathways into employment through career guidance, work readiness, internships, apprenticeships and employer engagement.",
    bgClass: "bg-[#DBE7FF]",
    borderClass: "border-[#3B82F6]",
  },
  {
    icon: "/images/program/ic2.png",
    title: "AI and Technology",
    description:
      "Understanding how AI and digital technologies are changing learning, skills development, recruitment and the future of work.",
    bgClass: "bg-[#EFE1F5]",
    borderClass: "border-[#7E228B]",
  },
  {
    icon: "/images/program/ic3.png",
    title: "Enterprise and Innovation",
    description:
      "Exploring entrepreneurship, innovation and enterprise development as drivers of economic participation and job creation.",
    bgClass: "bg-[#E7F6EA]",
    borderClass: "border-[#14A800]",
  },
  {
    icon: "/images/program/ic4.png",
    title: "University–Industry Collaboration",
    description:
      "Building stronger relationships between education institutions and employers through research, curriculum development, work-based learning and recruitment.",
    bgClass: "bg-[#FDF0FA]",
    borderClass: "border-[#EB2FBD]",
  },
];

export default function ProgrammeContent() {
  return (
    <>
      {/* 2. Intro Section: Three days. One shared agenda. + pr.png + rings */}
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
                shared{" "}
                <Link
                  href="/#programme"
                  className="text-[#F5A623] hover:underline"
                >
                  agenda.
                </Link>
              </h2>

              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal mt-6 mb-4 max-w-xl">
                Understand the challenges shaping Africa’s
                education-to-employment landscape, explore practical solutions
                and partnerships, and turn shared priorities into collective
                action.
              </p>
              <p className="mb-8 text-base font-bold text-[#0B1F33] sm:text-lg">
                19–21 May 2027 | Nairobi, Kenya
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/register-interest"
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md"
                >
                  <span>Register Your Interest</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="#programme-overview"
                  className="bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg inline-flex items-center transition-all"
                >
                  Explore the Three-Day Programme
                </Link>
              </div>
            </div>

            {/* Right Column: pr.png */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[560px]">
                <div className="relative w-[300px] sm:w-[355px] lg:w-[375px] aspect-[395/593] mx-auto sm:mr-0 sm:ml-auto rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/program/pr.png"
                    alt="Workforce Deal Lab Africa Programme"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 300px, 375px"
                  />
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
              Each day builds on the conversations and outcomes of the previous
              one. The detailed agenda, including session times and speakers,
              will be updated as programme arrangements are confirmed.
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

      {/* 4. Programme themes */}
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
              PROGRAMME THEMES
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-900 leading-[1.08] tracking-tight">
              <span className="text-[#F5A623]">Five areas</span> shape the
              conversation
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-neutral-700">
              The programme will explore five connected areas that influence the
              relationship between education, skills and employment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMME_THEMES.map((theme) => (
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
            <p className="rounded-[20px] bg-[#0B1F33] p-8 text-lg leading-relaxed text-white flex items-center border-t-4 border-[#F5A623]">
              Cross-cutting discussions will also consider workforce policy,
              research, investment, inclusion and the broader economic context.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F1EA] px-6 py-20 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-neutral-600">
            The Programme
          </p>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Explore the <span className="text-[#F5A623]">sessions</span>
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-neutral-700">
            The detailed programme will be published as sessions, contributors
            and timings are confirmed. It will include leadership dialogues,
            keynotes, panel discussions, practical sessions, Solutions Showcase
            demonstrations and Partner Labs.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-bold">
            <Link
              href="/#programme"
              className="rounded-lg bg-[#0B1F33] px-6 py-4 text-white hover:bg-[#1E4D7B]"
            >
              View the Detailed Programme
            </Link>
            <a
              href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Workforce%20Deal%20Lab%20Africa&dates=20270519/20270522&location=Nairobi%2C%20Kenya&details=https%3A%2F%2Fwdlafrica.org%2Fprogramme"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[#0B1F33] px-6 py-4 hover:bg-white"
            >
              Add to Google Calendar
            </a>
          </div>
          <a href="/wdla-2027.ics" download className="mt-5 inline-block text-sm underline underline-offset-4">
            Download calendar file for Outlook or Apple Calendar (.ics)
          </a>
        </div>
      </section>

      <AgendaSection />

      {/* 6. Hold Your Place CTA */}
      <section
        id="hold-your-place"
        className="bg-[#0B1F33] text-white py-20 sm:py-24 text-center border-b border-white/15"
      >
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-4">
            <span className="text-[#F5A623]">Hold</span> Your Place
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-9 font-normal">
            Register your interest to receive programme announcements, speaker
            updates and information about attending Workforce Deal Lab Africa.
          </p>
          <Link
            href="/register-interest"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center transition-all shadow-md"
          >
            Register Your Interest
          </Link>
        </div>
      </section>
    </>
  );
}
