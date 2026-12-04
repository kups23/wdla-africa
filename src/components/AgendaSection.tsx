"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AgendaSession {
  format: string;
  time: string;
  category: string;
  title: string;
  description: string;
  speakers: string;
}

interface AgendaDay {
  day: number;
  label: string;
  date: string;
  themeTitle: string;
  themeDesc: string;
  morningSessions: AgendaSession[];
  afternoonSessions: AgendaSession[];
}

const AGENDA_DAYS: AgendaDay[] = [
  {
    day: 1,
    label: "Day 1",
    date: "Wed 19 May",
    themeTitle: "Understanding the Challenge",
    themeDesc: "Aligning education, skills and labour-market demand.",
    morningSessions: [
      {
        format: "Keynote",
        time: "10:00 AM - 11:30PM",
        category: "EDUCATION-TO-EMPLOYMENT TRANSITIONS",
        title: "Opening address: why the move from education to work matters",
        description:
          "Sets the scene for the three days and frames the shared agenda for governments, employers, institutions and innovators.",
        speakers: "to be announced",
      },
      {
        format: "Keynote",
        time: "11:30 AM - 12:30PM",
        category: "SKILLS DEVELOPMENT AND EMPLOYER DEMAND",
        title: "What employers need now, and what comes next",
        description:
          "An employer-led view of the skills, attitudes and experience that make people ready for work, and how those needs are changing.",
        speakers: "to be announced",
      },
    ],
    afternoonSessions: [
      {
        format: "Keynote",
        time: "02:00 PM - 03:30PM",
        category: "UNIVERSITY–INDUSTRY COLLABORATION",
        title: "Universities and industry: who moves first?",
        description:
          "Practical models for universities, TVET institutions and employers to co-design curricula, placements and pathways into meaningful work.",
        speakers: "to be announced",
      },
      {
        format: "Keynote",
        time: "04:00 PM - 05:00PM",
        category: "EDUCATION-TO-EMPLOYMENT TRANSITIONS",
        title: "Day 1 synthesis and priorities for collective action",
        description:
          "Pulling together the key findings from Day 1 to sharpen shared priorities ahead of the solutions showcase and partner labs.",
        speakers: "to be announced",
      },
    ],
  },
  {
    day: 2,
    label: "Day 2",
    date: "Thu 20 May",
    themeTitle: "Advancing Solutions & Partnerships",
    themeDesc: "Scaling practical programmes, technology and institutional collaboration.",
    morningSessions: [
      {
        format: "Keynote",
        time: "10:00 AM - 11:30PM",
        category: "AI, TECHNOLOGY AND THE FUTURE OF WORK",
        title: "AI is changing work. How skills systems can adapt at pace",
        description:
          "Exploring how digital tools, AI and labour-market data can strengthen training relevance and workforce readiness across Africa.",
        speakers: "to be announced",
      },
      {
        format: "Panel",
        time: "11:30 AM - 12:30PM",
        category: "SKILLS DEVELOPMENT AND EMPLOYER DEMAND",
        title: "Financing and scaling work-based learning models",
        description:
          "What it takes for employers, development partners and institutions to fund apprenticeships and career transitions that last.",
        speakers: "to be announced",
      },
    ],
    afternoonSessions: [
      {
        format: "Showcase",
        time: "02:00 PM - 03:30PM",
        category: "SOLUTIONS SHOWCASE HIGHLIGHTS",
        title: "Proven pathways: spotlight on continental workforce solutions",
        description:
          "Selected innovators and institutions share measurable models connecting learners and jobseekers with real economic opportunity.",
        speakers: "to be announced",
      },
      {
        format: "Partner Lab",
        time: "04:00 PM - 05:00PM",
        category: "YOUTH EMPLOYMENT AND ENTERPRISE",
        title: "Building pipelines for youth enterprise and emerging talent",
        description:
          "Working session aligning training providers, venture builders and industry bodies around youth employment outcomes.",
        speakers: "to be announced",
      },
    ],
  },
  {
    day: 3,
    label: "Day 3",
    date: "Fri 21 May",
    themeTitle: "Commitments & Follow-Through",
    themeDesc: "Turning shared priorities into agreements, partnerships and post-summit action.",
    morningSessions: [
      {
        format: "Keynote",
        time: "10:00 AM - 11:30PM",
        category: "WORKFORCE POLICY, RESEARCH AND INVESTMENT",
        title: "Policy alignment for regional talent mobility and recognition",
        description:
          "Policy leaders and researchers examine credential recognition, regional standards and public-private investment frameworks.",
        speakers: "to be announced",
      },
      {
        format: "Roundtable",
        time: "11:30 AM - 12:30PM",
        category: "PARTNER LAB OUTCOMES",
        title: "From dialogue to deals: reporting back from the Partner Labs",
        description:
          "Institutional partners present joint commitments, pilot collaborations and shared milestones developed during the summit.",
        speakers: "to be announced",
      },
    ],
    afternoonSessions: [
      {
        format: "Plenary",
        time: "02:00 PM - 03:30PM",
        category: "CONTINENTAL ROADMAP",
        title: "Measuring impact beyond the three days in Nairobi",
        description:
          "Establishing shared accountability, open knowledge sharing and post-summit follow-through mechanisms across the ecosystem.",
        speakers: "to be announced",
      },
      {
        format: "Closing",
        time: "04:00 PM - 05:00PM",
        category: "CLOSING ADDRESS",
        title: "Closing plenary: the shared agenda for Africa’s workforce",
        description:
          "Final reflections and next steps from summit convenors, partners and delegates as the continental platform moves forward.",
        speakers: "to be announced",
      },
    ],
  },
];

function AgendaSessionCard({ session }: { session: AgendaSession }) {
  return (
    <article className="bg-white rounded-[24px] overflow-hidden shadow-xl flex flex-col sm:flex-row relative">
      {/* Left Image Panel with subtle dark blur overlay */}
      <div className="relative w-full sm:w-[225px] md:w-[240px] min-h-[200px] sm:min-h-[268px] shrink-0 overflow-hidden">
        <Image
          src="/images/leftima.png"
          alt={session.title}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, 240px"
        />
        {/* Small dark blur overlay */}
        <div className="absolute inset-0 bg-[#0B1F33]/55 backdrop-blur-[1.5px]" />

        {/* Centered Session Type & Time */}
        <div className="relative z-10 h-full min-h-[200px] sm:min-h-[268px] flex flex-col items-center justify-center text-center px-5">
          <p className="text-white text-base sm:text-lg font-bold tracking-tight leading-snug">
            {session.format}
          </p>
          <p className="text-white/90 text-xs font-medium mt-1 tracking-wide">
            {session.time}
          </p>
          <span className="w-14 h-[2.5px] bg-[#F5A623] rounded-full mt-3" />
        </div>
      </div>

      {/* Right Content Panel */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 sm:pr-10">
        <div>
          {/* Small Category Heading */}
          <p className="text-[11px] font-bold text-[#F5A623] uppercase tracking-[0.08em] mb-3.5">
            {session.category}
          </p>

          {/* Main Session Heading */}
          <h3 className="text-xl sm:text-[25px] font-bold text-neutral-950 leading-[1.22] tracking-tight mb-3 max-w-xl">
            {session.title}
          </h3>

          {/* Description */}
          <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed font-normal max-w-xl">
            {session.description}
          </p>
        </div>

        {/* Bottom Row: Speakers + Docked View Details Button */}
        <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3.5 sm:pr-44">
            <span className="text-xs font-bold text-neutral-950">Speakers:</span>
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/icontask.png"
                alt="Speaker placeholder"
                width={42}
                height={42}
                className="w-10 h-10 object-contain"
              />
              <Image
                src="/images/icontask.png"
                alt="Speaker placeholder"
                width={42}
                height={42}
                className="w-10 h-10 object-contain"
              />
            </div>
            <span className="text-xs text-neutral-500 font-normal">
              {session.speakers}
            </span>
          </div>

          <Link
            href="#full-programme"
            className="sm:absolute sm:bottom-0 sm:right-0 bg-[#103252] hover:bg-[#0B1F33] text-white text-sm font-medium px-7 py-4 sm:rounded-tl-[20px] rounded-xl sm:rounded-tr-none sm:rounded-bl-none sm:rounded-br-none inline-flex items-center justify-center gap-3.5 transition-colors"
          >
            <span>View Details</span>
            <Image
              src="/images/arraowi.png"
              alt=""
              width={16}
              height={16}
              className="w-3.5 h-3.5 object-contain"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

interface AgendaSectionProps {
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function AgendaSection({
  primaryLabel = "Explore the Programme",
  primaryHref = "/programme",
  secondaryLabel = "Download the Programme",
  secondaryHref = "/programme",
}: AgendaSectionProps = {}) {
  const [activeDay, setActiveDay] = useState<number>(1);
  const currentDay =
    AGENDA_DAYS.find((item) => item.day === activeDay) ?? AGENDA_DAYS[0];

  return (
    <section
      id="programme"
      className="relative w-full py-24 sm:py-28 lg:py-32 text-white overflow-hidden"
    >
      {/* Background Image: threedays.png */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/threedays.png"
          alt="Workforce DealLab Africa Conference Hall"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0B1F33]/15" />
      </div>

      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Top Centered Heading & Lead Text */}
        <div className="text-center max-w-3xl mx-auto mb-9">
          <h2 className="text-3xl sm:text-4xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight mb-6">
            Three days. <br />
            <span className="text-[#F5A623]">One</span> shared agenda.
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg leading-relaxed font-normal max-w-2xl mx-auto">
            Understand the challenge, advance solutions and partnerships, then turn shared
            priorities into collective action. Every session takes place in the conference hall.
          </p>
        </div>

        {/* Almost-Transparent Day Switcher Pill */}
        <div className="flex justify-center mb-7">
          <div className="bg-white/[0.06] backdrop-blur-md border border-white/40 rounded-full p-1 inline-flex flex-wrap items-center justify-center gap-1">
            {AGENDA_DAYS.map((item) => {
              const isActive = activeDay === item.day;
              return (
                <button
                  key={item.day}
                  type="button"
                  onClick={() => setActiveDay(item.day)}
                  className={`px-5 sm:px-6 py-2.5 rounded-full text-sm transition-all cursor-pointer inline-flex items-baseline gap-1.5 ${
                    isActive
                      ? "bg-white text-neutral-950 font-semibold shadow-sm"
                      : "text-white/80 hover:text-white font-medium"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-[11px] font-normal ${
                      isActive ? "text-neutral-600" : "text-white/60"
                    }`}
                  >
                    {item.date}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Day Theme Line */}
        <p className="text-center text-base sm:text-lg text-neutral-200 mb-9 font-normal">
          <span className="font-bold text-white">{currentDay.themeTitle}</span>
          {" · "}
          <span>{currentDay.themeDesc}</span>
        </p>

        {/* Centered Schedule Stack */}
        <div className="max-w-[1000px] mx-auto space-y-5">
          {/* Doors, Badges and Refreshments Bar */}
          <div className="bg-white/45 backdrop-blur-sm rounded-2xl px-6 py-3.5 flex items-center gap-4 text-white text-sm sm:text-[15px] font-normal tracking-wide">
            <Image
              src="/images/doors.png"
              alt="Doors"
              width={18}
              height={20}
              className="w-[18px] h-5 object-contain shrink-0"
            />
            <span>Doors, Badges and Refreshments</span>
          </div>

          {/* Morning Sessions */}
          {currentDay.morningSessions.map((session, idx) => (
            <AgendaSessionCard key={`morning-${currentDay.day}-${idx}`} session={session} />
          ))}

          {/* Lunch and Networking Bar */}
          <div className="bg-white/45 backdrop-blur-sm rounded-2xl px-6 py-3.5 text-white text-sm sm:text-[15px] font-normal tracking-wide">
            Lunch and Networking
          </div>

          {/* Afternoon Sessions */}
          {currentDay.afternoonSessions.map((session, idx) => (
            <AgendaSessionCard key={`afternoon-${currentDay.day}-${idx}`} session={session} />
          ))}

          {/* Bottom Two Action Buttons */}
          <div className="pt-8 flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-5">
            <Link
              href={primaryHref}
              className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-xl inline-flex items-center gap-2.5 transition-all shadow-md"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href={secondaryHref}
              className="bg-[#0B1F33]/50 hover:bg-white/10 border border-white/75 text-white font-semibold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-xl inline-flex items-center transition-all"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
