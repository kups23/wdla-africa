"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";

interface AgendaSession {
  id: string;
  format: string;
  time: string;
  category: string;
  title: string;
  description: string;
  speakers: string;
  venue: string;
  track: string;
}

interface AgendaSlot {
  id: string;
  /** Displayed above multi-session sliders, e.g. "11:15 → 12:15" */
  sliderTimeLabel?: string;
  /** 1 item = standalone card; 2+ items = horizontal slider with Prev/Next & dots */
  sessions: AgendaSession[];
}

interface AgendaBreakBar {
  time?: string;
  label: string;
}

interface AgendaAccordionGroup {
  number: number;
  title: string;
  timeRange: string;
  slots: AgendaSlot[];
  breakAfter?: AgendaBreakBar;
}

interface AgendaDay {
  day: number;
  label: string;
  date: string;
  fullDate: string;
  themeTitle: string;
  themeDesc: string;
  groups: AgendaAccordionGroup[];
}

interface FlatAgendaSession extends AgendaSession {
  day: number;
  dayLabel: string;
  fullDate: string;
  groupNumber: number;
  slotId: string;
  slideIndex: number;
}

const AGENDA_DAYS: AgendaDay[] = [
  {
    day: 1,
    label: "Day 1",
    date: "Wed 19 May",
    fullDate: "Wed 19 May 2027",
    themeTitle: "Understanding the Challenge",
    themeDesc: "Aligning education, skills and labour-market demand.",
    groups: [
      {
        number: 1,
        title: "Opening and Keynote",
        timeRange: "09:00 – 10:45",
        slots: [
          {
            id: "d1-g1-s1",
            sessions: [
              {
                id: "day1-g1-1",
                format: "Keynote",
                time: "09:00–09:30",
                category: "SUMMIT OPENING",
                title: "Official opening",
                description:
                  "Welcome, summit objectives and introduction to Workforce Deal Lab Africa.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d1-g1-s2",
            sessions: [
              {
                id: "day1-g1-2",
                format: "Plenary",
                time: "09:30–10:00",
                category: "INSTITUTIONAL PERSPECTIVES",
                title: "Africa’s workforce priorities",
                description:
                  "Opening views from government, higher education, industry and development partners.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d1-g1-s3",
            sessions: [
              {
                id: "day1-g1-3",
                format: "Keynote",
                time: "10:00–10:45",
                category: "OPENING KEYNOTE",
                title: "Opening keynote",
                description:
                  "Technology, economic transformation and Africa’s workforce future.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
        ],
        breakAfter: {
          time: "10:45–11:15",
          label: "Networking break & Solutions Showcase",
        },
      },
      {
        number: 2,
        title: "Dialogue and employer perspective",
        timeRange: "11:15 – 13:00",
        slots: [
          {
            id: "d1-g2-slider1",
            sliderTimeLabel: "11:15 → 12:15",
            sessions: [
              {
                id: "day1-g2-1",
                format: "Dialogue",
                time: "11:15–12:15",
                category: "HIGH-LEVEL DIALOGUE",
                title: "High-level dialogue",
                description:
                  "What must change across education systems, labour demand, productivity and employment?",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
              {
                id: "day1-g2-2",
                format: "Dialogue",
                time: "11:15–12:15",
                category: "PARTNER SESSION",
                title: "Partner session",
                description:
                  "Co-designing curricula, skills programmes, work-based learning and graduate pathways.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
          {
            id: "d1-g2-slider2",
            sliderTimeLabel: "12:15 → 13:00",
            sessions: [
              {
                id: "day1-g2-3",
                format: "Perspective",
                time: "12:15–13:00",
                category: "THE EMPLOYER PERSPECTIVE",
                title: "What are businesses looking for in today’s talent?",
                description:
                  "Recruitment experience, emerging skills needs and work readiness—with a young-talent voice.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
              {
                id: "day1-g2-4",
                format: "Perspective",
                time: "12:15–13:00",
                category: "PARTNER SESSION",
                title: "The future of cybersecurity—skills, careers & job creation",
                description:
                  "Demand, certifications, entry-level roles and Africa’s potential to build a competitive cybersecurity workforce.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
        ],
        breakAfter: {
          time: "13:00–14:00",
          label: "Lunch, networking & Solutions Showcase",
        },
      },
      {
        number: 3,
        title: "Education for jobs that exist",
        timeRange: "14:00 – 15:00",
        slots: [
          {
            id: "d1-g3-slider1",
            sliderTimeLabel: "14:00 → 15:00",
            sessions: [
              {
                id: "day1-g3-1",
                format: "Education",
                time: "14:00–15:00",
                category: "EDUCATION",
                title:
                  "Are we educating for the jobs that exist—and the jobs yet to come?",
                description:
                  "Curriculum relevance, emerging occupations, technical skills and a changing world of work.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
              {
                id: "day1-g3-2",
                format: "Education",
                time: "14:00–15:00",
                category: "PARTNER SESSION",
                title: "From learning to earning",
                description:
                  "Inclusive routes to internships, apprenticeships, entry-level recruitment, career guidance and opportunity for young people.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
        ],
        breakAfter: {
          time: "15:00–15:30",
          label: "Networking break & Solutions Showcase",
        },
      },
      {
        number: 4,
        title: "Talent spotlight, reflections & networking",
        timeRange: "15:30 – 18:00",
        slots: [
          {
            id: "d1-g4-slider1",
            sliderTimeLabel: "15:30 → 16:30",
            sessions: [
              {
                id: "day1-g4-1",
                format: "Spotlight",
                time: "15:30–16:30",
                category: "THE TALENT PERSPECTIVE",
                title: "What young Africans need to succeed at work",
                description:
                  "A genuine conversation with students, graduates, job seekers, young entrepreneurs and employers: barriers, gaps and solutions.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
              {
                id: "day1-g4-2",
                format: "Spotlight",
                time: "15:30–16:30",
                category: "PARTNER SPOTLIGHT",
                title: "Rethinking skills development for the future of work",
                description:
                  "A curated partner session sharing a practical approach, programme or solution.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
          {
            id: "d1-g4-s2",
            sessions: [
              {
                id: "day1-g4-3",
                format: "Reflection",
                time: "16:30–17:00",
                category: "DAY 1 REFLECTIONS",
                title: "From challenges to priorities",
                description:
                  "Consolidate the insights and questions to carry into Day 2.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d1-g4-s3",
            sessions: [
              {
                id: "day1-g4-4",
                format: "Networking",
                time: "17:00–18:00",
                category: "NETWORKING",
                title: "Networking reception",
                description:
                  "Informal engagement among delegates, speakers, partners, employers and exhibitors.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    day: 2,
    label: "Day 2",
    date: "Thu 20 May",
    fullDate: "Thu 20 May 2027",
    themeTitle: "Advancing Solutions & Partnerships",
    themeDesc:
      "Scaling practical programmes, technology and institutional collaboration.",
    groups: [
      {
        number: 1,
        title: "Day 1 recap and future of work",
        timeRange: "09:00 – 10:45",
        slots: [
          {
            id: "d2-g1-s1",
            sessions: [
              {
                id: "day2-g1-1",
                format: "Keynote",
                time: "09:00–09:15",
                category: "DAY 1 RECAP",
                title: "What we heard and what comes next",
                description:
                  "Key insights and priority challenges from the first day.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d2-g1-s2",
            sessions: [
              {
                id: "day2-g1-2",
                format: "Keynote",
                time: "09:15–10:00",
                category: "KEYNOTE",
                title: "Building Africa’s workforce for the next economy",
                description:
                  "Institutional, policy and industry shifts needed to prepare for emerging opportunities.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d2-g1-s3",
            sessions: [
              {
                id: "day2-g1-3",
                format: "Future of work",
                time: "10:00–10:45",
                category: "THE FUTURE OF WORK",
                title: "AI, technology and changing employment",
                description:
                  "How emerging technologies are reshaping occupations, skills, recruitment and opportunity for African talent.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
        ],
        breakAfter: {
          time: "10:45–11:15",
          label: "Networking break & Solutions Showcase",
        },
      },
      {
        number: 2,
        title: "Solutions showcase, classroom to workplace",
        timeRange: "11:15 – 13:00",
        slots: [
          {
            id: "d2-g2-slider1",
            sliderTimeLabel: "11:15 → 12:15",
            sessions: [
              {
                id: "day2-g2-1",
                format: "Showcase",
                time: "11:15–12:15",
                category: "SOLUTIONS SHOWCASE",
                title: "What is working—and what can scale?",
                description:
                  "Selected organisations demonstrate practical technologies, programmes and innovations.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Solutions Showcase",
              },
              {
                id: "day2-g2-2",
                format: "Session",
                time: "11:15–12:15",
                category: "PARTNER SESSION",
                title: "Building digital and technology talent pipelines",
                description:
                  "Collaboration among universities, technology firms and training providers to connect relevant skills with jobs.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
          {
            id: "d2-g2-slider2",
            sliderTimeLabel: "12:15 → 13:00",
            sessions: [
              {
                id: "day2-g2-3",
                format: "Workplace",
                time: "12:15–13:00",
                category: "FROM CLASSROOM TO WORKPLACE",
                title: "Making work-based learning count",
                description:
                  "Practical approaches to internships, apprenticeships, graduate placements, industry projects and employer engagement.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
              {
                id: "day2-g2-4",
                format: "Session",
                time: "12:15–13:00",
                category: "PARTNER SESSION",
                title: "From skills to enterprise",
                description:
                  "Entrepreneurship education, enterprise support, markets, finance and technology as routes to livelihoods and job creation.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
        ],
        breakAfter: {
          time: "13:00–14:00",
          label: "Lunch, networking & Solutions Showcase",
        },
      },
      {
        number: 3,
        title: "Industry dialogue and partner session",
        timeRange: "14:00 – 15:00",
        slots: [
          {
            id: "d2-g3-slider1",
            sliderTimeLabel: "14:00 → 15:00",
            sessions: [
              {
                id: "day2-g3-1",
                format: "Industry",
                time: "14:00–15:00",
                category: "INDUSTRY DIALOGUE",
                title:
                  "Making employers active partners in workforce development",
                description:
                  "How business can work with universities, TVETs and government on relevant curricula and employment pathways.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
              {
                id: "day2-g3-2",
                format: "Session",
                time: "14:00–15:00",
                category: "PARTNER SESSION",
                title: "From skills to enterprise",
                description:
                  "Entrepreneurship education, enterprise support, markets, finance and technology as routes to livelihoods and job creation.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
        ],
        breakAfter: {
          time: "15:00–15:30",
          label: "Networking break & Solutions Showcase",
        },
      },
      {
        number: 4,
        title: "Financing workforce and investment roundtable",
        timeRange: "15:30 – 17:15",
        slots: [
          {
            id: "d2-g4-slider1",
            sliderTimeLabel: "15:30 → 16:15",
            sessions: [
              {
                id: "day2-g4-1",
                format: "Financing",
                time: "15:30–16:15",
                category: "FINANCING AFRICA’S WORKFORCE",
                title: "From investment to impact",
                description:
                  "How governments, business, investors and development partners can finance and scale effective initiatives.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
              {
                id: "day2-g4-2",
                format: "Partner investment",
                time: "15:30–16:15",
                category: "PARTNER INVESTMENT ROUNDTABLE",
                title: "What will it take to scale workforce solutions?",
                description:
                  "A curated conversation among funders, implementers, employers and innovators.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
          {
            id: "d2-g4-s2",
            sessions: [
              {
                id: "day2-g4-3",
                format: "Networking",
                time: "16:15–17:00",
                category: "",
                title: "Partnership conversations & facilitated networking",
                description:
                  "Connect universities, employers, technology providers, investors and development partners ahead of the Partner Labs.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d2-g4-s3",
            sessions: [
              {
                id: "day2-g4-4",
                format: "Close",
                time: "17:00–17:15",
                category: "",
                title: "Day 2 reflections & close",
                description:
                  "Key messages, opportunities and introduction to the Day 3 Partner Labs.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    day: 3,
    label: "Day 3",
    date: "Fri 21 May",
    fullDate: "Fri 21 May 2027",
    themeTitle: "Commitments & Follow-Through",
    themeDesc:
      "Turning shared priorities into agreements, partnerships and post-summit action.",
    groups: [
      {
        number: 1,
        title: "Partner contribution, objective, challenge and outcome",
        timeRange: "09:00 – 10:45",
        slots: [
          {
            id: "d3-g1-s1",
            sessions: [
              {
                id: "day3-g1-1",
                format: "Keynote",
                time: "09:00–09:30",
                category: "",
                title: "Arrival, coffee & Partner Lab registration",
                description: "Confirm lab groups, participants and materials.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d3-g1-s2",
            sessions: [
              {
                id: "day3-g1-2",
                format: "Keynote",
                time: "09:30–10:00",
                category: "",
                title: "Welcome, objectives & cross-summit synthesis",
                description:
                  "Carry forward the priority challenges and opportunities surfaced on Days 1 and 2.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d3-g1-slider1",
            sliderTimeLabel: "10:00 → 10:45",
            sessions: [
              {
                id: "day3-g1-3",
                format: "Lab",
                time: "10:00–10:45",
                category: "LAB 1",
                title: "Define the challenge and intended outcome",
                description:
                  "Agree the problem to address, who is affected and what success should look like.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Partner Lab",
              },
              {
                id: "day3-g1-4",
                format: "Lab",
                time: "10:00–10:45",
                category: "",
                title: "Facilitated lab teams",
                description:
                  "Work in curated, cross-sector groups around selected priorities.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
        ],
        breakAfter: {
          time: "10:45–11:00",
          label: "Networking break",
        },
      },
      {
        number: 2,
        title: "Design and practical solution",
        timeRange: "11:00 – 12:30",
        slots: [
          {
            id: "d3-g2-slider1",
            sliderTimeLabel: "11:00 → 12:30",
            sessions: [
              {
                id: "day3-g2-1",
                format: "Lab 2",
                time: "11:00–12:30",
                category: "LAB 2",
                title: "Co-design a practical solution",
                description:
                  "Map the target group, delivery approach, partner roles and key assumptions.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Partner Lab",
              },
              {
                id: "day3-g2-2",
                format: "Lab 2",
                time: "11:00–12:30",
                category: "",
                title: "Specialist support",
                description:
                  "Invite relevant employers, educators, practitioners or technical experts into the design process.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
        ],
        breakAfter: {
          time: "12:30–13:30",
          label: "Lunch & informal partner conversations",
        },
      },
      {
        number: 3,
        title: "Build, implement pathway",
        timeRange: "13:30 – 14:45",
        slots: [
          {
            id: "d3-g3-slider1",
            sliderTimeLabel: "13:30 → 14:45",
            sessions: [
              {
                id: "day3-g3-1",
                format: "Lab 3",
                time: "13:30–14:45",
                category: "LAB 3",
                title: "Build the implementation pathway",
                description:
                  "Define milestones, resources, measures of progress, risks and ownership.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Partner Lab",
              },
              {
                id: "day3-g3-2",
                format: "Lab 3",
                time: "13:30–14:45",
                category: "",
                title: "Action planning",
                description:
                  "Capture a concise partnership concept and immediate next steps for each lab.",
                speakers: "to be announced",
                venue: "Breakout Room",
                track: "Partner & Specialist",
              },
            ],
          },
        ],
        breakAfter: {
          time: "14:45–15:00",
          label: "Networking break",
        },
      },
      {
        number: 4,
        title: "Reports, collaboration, commitment & follow-through",
        timeRange: "15:00 – 16:45",
        slots: [
          {
            id: "d3-g4-s1",
            sessions: [
              {
                id: "day3-g4-1",
                format: "Lab report",
                time: "15:00–16:15",
                category: "LAB REPORTS",
                title: "Proposals, peer review & collaboration",
                description:
                  "Teams share proposed initiatives and receive focused feedback from other participants.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
          {
            id: "d3-g4-s2",
            sessions: [
              {
                id: "day3-g4-2",
                format: "Commitment",
                time: "16:15–16:45",
                category: "",
                title: "Commitments, follow-through & close",
                description:
                  "Confirm owners, first actions and a process for continuing the work after the summit.",
                speakers: "to be announced",
                venue: "Main Conference Room",
                track: "Plenary",
              },
            ],
          },
        ],
      },
    ],
  },
];

function AgendaSessionCard({
  session,
  onViewDetails,
}: {
  session: AgendaSession;
  onViewDetails: (sessionId: string) => void;
}) {
  return (
    <article className="bg-white rounded-[24px] overflow-hidden shadow-xl flex flex-col sm:flex-row">
      {/* Left Image Panel with subtle dark blur overlay */}
      <div className="relative w-full sm:w-[220px] md:w-[235px] min-h-[190px] sm:min-h-[256px] shrink-0 overflow-hidden">
        <Image
          src="/images/leftima.png"
          alt={session.title}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, 235px"
        />
        {/* Small dark blur overlay */}
        <div className="absolute inset-0 bg-[#0B1F33]/55 backdrop-blur-[1.5px]" />

        {/* Centered Session Type, Time & Gold Divider */}
        <div className="relative z-10 h-full min-h-[190px] sm:min-h-[256px] flex flex-col items-center justify-center text-center px-5">
          <p className="text-white text-base sm:text-lg font-bold tracking-tight leading-snug">
            {session.format}
          </p>
          <p className="text-white/90 text-xs font-medium mt-1 tracking-wide">
            {session.time}
          </p>
          <span className="w-14 h-[2.5px] bg-[#F5A623] rounded-full mt-3" />
        </div>
      </div>

      {/* Middle Content Panel */}
      <div className="flex-1 flex flex-col justify-between p-6 sm:p-8 min-w-0">
        <div>
          {/* Small Category Heading (omitted cleanly when empty) */}
          {session.category && (
            <p className="text-[11px] font-bold text-[#F5A623] uppercase tracking-[0.08em] mb-3.5">
              {session.category}
            </p>
          )}

          {/* Main Session Heading */}
          <h3 className="text-xl sm:text-[25px] font-bold text-neutral-950 leading-[1.22] tracking-tight mb-3 max-w-xl">
            {session.title}
          </h3>

          {/* Description */}
          <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed font-normal max-w-xl">
            {session.description}
          </p>
        </div>

        {/* Bottom Speakers Row */}
        <div className="mt-7 flex flex-wrap items-center gap-3.5">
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
      </div>

      {/* Right Full-Height Vertical View Details Strip matching agenda.png */}
      <button
        type="button"
        onClick={() => onViewDetails(session.id)}
        className="w-full sm:w-[62px] md:w-[68px] shrink-0 bg-[#103252] hover:bg-[#0B1F33] text-white py-3.5 sm:py-0 px-6 sm:px-0 flex items-center justify-center transition-colors cursor-pointer"
        aria-label={`View details for ${session.title}`}
      >
        <span className="text-sm font-medium tracking-wide whitespace-nowrap sm:[writing-mode:vertical-rl] sm:rotate-180">
          View Details
        </span>
      </button>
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
  // First accordion is open by default
  const [openAccordion, setOpenAccordion] = useState<number | null>(1);
  // Per-slot active slide index
  const [slideIndices, setSlideIndices] = useState<Record<string, number>>({});
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  const allSessions: FlatAgendaSession[] = useMemo(
    () =>
      AGENDA_DAYS.flatMap((day) =>
        day.groups.flatMap((group) =>
          group.slots.flatMap((slot) =>
            slot.sessions.map((session, slideIndex) => ({
              ...session,
              day: day.day,
              dayLabel: day.label,
              fullDate: day.fullDate,
              groupNumber: group.number,
              slotId: slot.id,
              slideIndex,
            }))
          )
        )
      ),
    []
  );

  const selectedIndex = selectedSessionId
    ? allSessions.findIndex((s) => s.id === selectedSessionId)
    : -1;
  const selectedSession =
    selectedIndex >= 0 ? allSessions[selectedIndex] : null;

  const hasPrevious = selectedIndex > 0;
  const hasNext = selectedIndex >= 0 && selectedIndex < allSessions.length - 1;

  const handleDayChange = (dayNum: number) => {
    setActiveDay(dayNum);
    setOpenAccordion(1);
    setSlideIndices({});
  };

  const handleAccordionToggle = (groupNumber: number) => {
    setOpenAccordion((prev) => (prev === groupNumber ? null : groupNumber));
  };

  const handleSlideChange = (
    slotId: string,
    nextIndex: number,
    totalSlides: number
  ) => {
    const clamped = Math.max(0, Math.min(totalSlides - 1, nextIndex));
    setSlideIndices((prev) => ({ ...prev, [slotId]: clamped }));
  };

  const goToSessionByIndex = (nextIdx: number) => {
    const target = allSessions[nextIdx];
    if (!target) return;
    setSelectedSessionId(target.id);
    setActiveDay(target.day);
    setOpenAccordion(target.groupNumber);
    setSlideIndices((prev) => ({
      ...prev,
      [target.slotId]: target.slideIndex,
    }));
  };

  // Lock body scroll & handle Escape / Arrow navigation when modal is open
  useEffect(() => {
    if (!selectedSession) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSessionId(null);
      } else if (e.key === "ArrowLeft" && selectedIndex > 0) {
        const prev = allSessions[selectedIndex - 1];
        if (prev) {
          setSelectedSessionId(prev.id);
          setActiveDay(prev.day);
          setOpenAccordion(prev.groupNumber);
          setSlideIndices((s) => ({ ...s, [prev.slotId]: prev.slideIndex }));
        }
      } else if (
        e.key === "ArrowRight" &&
        selectedIndex < allSessions.length - 1
      ) {
        const next = allSessions[selectedIndex + 1];
        if (next) {
          setSelectedSessionId(next.id);
          setActiveDay(next.day);
          setOpenAccordion(next.groupNumber);
          setSlideIndices((s) => ({ ...s, [next.slotId]: next.slideIndex }));
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedSession, selectedIndex, allSessions]);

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
          alt="Workforce Deal Lab Africa Conference Hall"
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
                  onClick={() => handleDayChange(item.day)}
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

        {/* Centered Accordion Schedule Stack */}
        <div className="max-w-[1000px] mx-auto space-y-5">
          {/* Doors, Badges and Refreshments Bar */}
          <div className="bg-white/45 backdrop-blur-sm rounded-full px-6 py-3 flex items-center gap-4 text-white text-sm sm:text-[15px] font-normal tracking-wide">
            <Image
              src="/images/doors.png"
              alt="Doors"
              width={18}
              height={20}
              className="w-[18px] h-5 object-contain shrink-0"
            />
            <span>Doors, Badges and Refreshments</span>
          </div>

          {/* Room Legend Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-1 text-xs sm:text-[13px] font-mono text-white/85">
            <span className="inline-flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F5A623] shrink-0" />
              <span>Main Conference Room &middot; Plenary</span>
            </span>
            <span className="inline-flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] shrink-0" />
              <span>Breakout Room &middot; Partner &amp; Specialist</span>
            </span>
          </div>

          {/* Accordions & Interleaved Break Bars */}
          <div className="space-y-4">
            {currentDay.groups.map((group) => {
              const isOpen = openAccordion === group.number;
              const sessionCount = group.slots.reduce(
                (sum, slot) => sum + slot.sessions.length,
                0
              );

              return (
                <div key={`${currentDay.day}-group-${group.number}`} className="space-y-4">
                  {/* White Accordion Header Bar */}
                  <button
                    type="button"
                    onClick={() => handleAccordionToggle(group.number)}
                    aria-expanded={isOpen}
                    className="w-full bg-white hover:bg-neutral-50 rounded-[22px] px-5 sm:px-8 py-4 sm:py-5 shadow-lg flex flex-wrap sm:flex-nowrap items-center justify-between gap-4 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4 sm:gap-7 min-w-0">
                      <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B1F33] text-white text-xs sm:text-sm font-mono font-semibold flex items-center justify-center shrink-0">
                        {group.number}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-[#0B1F33] tracking-tight">
                        {group.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 sm:gap-7 ml-auto">
                      <span className="text-xs sm:text-[13px] font-mono text-[#0B1F33] font-medium whitespace-nowrap">
                        {group.timeRange}
                      </span>
                      <span className="text-xs sm:text-[13px] font-mono text-[#F5A623] font-semibold whitespace-nowrap">
                        {sessionCount} {sessionCount === 1 ? "session" : "sessions"}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#F5A623] shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#0B1F33] shrink-0" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Accordion Content: Single Cards & Multi-Card Sliders */}
                  {isOpen && (
                    <div className="pt-1 pb-2 space-y-5">
                      {group.slots.map((slot) => {
                        const isSlider = slot.sessions.length > 1;

                        if (!isSlider) {
                          const singleSession = slot.sessions[0];
                          return (
                            <AgendaSessionCard
                              key={singleSession.id}
                              session={singleSession}
                              onViewDetails={setSelectedSessionId}
                            />
                          );
                        }

                        const currentSlide = slideIndices[slot.id] ?? 0;
                        const totalSlides = slot.sessions.length;

                        return (
                          <div key={slot.id} className="space-y-3.5">
                            {/* Slider Header + Navigation Buttons */}
                            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                              <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] text-white/90">
                                {slot.sliderTimeLabel && (
                                  <>
                                    <span>{slot.sliderTimeLabel}</span>
                                    <span className="mx-2 text-white/50">&middot;</span>
                                  </>
                                )}
                                <span className="font-semibold text-white">
                                  CHOOSE A SESSION
                                </span>
                              </p>

                              <div className="flex items-center gap-2.5">
                                <span className="text-xs font-mono text-white/75 mr-1">
                                  {currentSlide + 1} / {totalSlides}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSlideChange(
                                      slot.id,
                                      currentSlide - 1,
                                      totalSlides
                                    )
                                  }
                                  disabled={currentSlide === 0}
                                  aria-label={`Previous session in ${group.title}`}
                                  className="w-9 h-9 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white/10"
                                >
                                  <ChevronLeft className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSlideChange(
                                      slot.id,
                                      currentSlide + 1,
                                      totalSlides
                                    )
                                  }
                                  disabled={currentSlide === totalSlides - 1}
                                  aria-label={`Next session in ${group.title}`}
                                  className="w-9 h-9 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-white/10"
                                >
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              </div>
                            </div>

                            {/* Horizontal Slider Track */}
                            <div className="overflow-hidden rounded-[24px]">
                              <div
                                className="flex transition-transform duration-300 ease-out"
                                style={{
                                  transform: `translateX(-${currentSlide * 100}%)`,
                                }}
                              >
                                {slot.sessions.map((session) => (
                                  <div key={session.id} className="w-full shrink-0">
                                    <AgendaSessionCard
                                      session={session}
                                      onViewDetails={setSelectedSessionId}
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Slider Pagination Dots */}
                            <div className="flex items-center justify-center gap-2 pt-0.5">
                              {slot.sessions.map((session, idx) => {
                                const isCurrent = idx === currentSlide;
                                return (
                                  <button
                                    key={session.id}
                                    type="button"
                                    onClick={() =>
                                      handleSlideChange(slot.id, idx, totalSlides)
                                    }
                                    aria-label={`Go to session ${idx + 1}: ${session.title}`}
                                    className={`h-2 rounded-full transition-all cursor-pointer ${
                                      isCurrent
                                        ? "w-8 bg-[#F5A623]"
                                        : "w-2.5 bg-white/40 hover:bg-white/70"
                                    }`}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Break / Networking Bar after this accordion */}
                  {group.breakAfter && (
                    <div className="bg-white/45 backdrop-blur-sm rounded-full px-6 py-3 flex flex-wrap items-center gap-3 sm:gap-4 text-white text-sm sm:text-[15px] font-normal tracking-wide">
                      <Image
                        src="/images/doors.png"
                        alt=""
                        width={18}
                        height={20}
                        className="w-[18px] h-5 object-contain shrink-0"
                      />
                      {group.breakAfter.time && (
                        <span className="font-mono text-xs sm:text-[13px] font-semibold text-white">
                          {group.breakAfter.time}
                        </span>
                      )}
                      <span>{group.breakAfter.label}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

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

      {/* Agenda Details Modal Popup matching Agenda Details.png */}
      {selectedSession && (
        <div
          className="fixed inset-0 z-50 bg-[#0A1C2C]/96 backdrop-blur-sm overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={selectedSession.title}
          onClick={() => setSelectedSessionId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="min-h-screen max-w-[1060px] mx-auto px-4 sm:px-8 md:px-10 py-8 sm:py-12 flex flex-col justify-between"
          >
            <div>
              {/* Top Back to Programme Button */}
              <div className="mb-7 sm:mb-8">
                <button
                  type="button"
                  onClick={() => setSelectedSessionId(null)}
                  className="inline-flex items-center gap-4 px-5 sm:px-6 py-3 rounded-full border border-white/45 text-white text-xs sm:text-sm font-normal hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back to programme</span>
                </button>
              </div>

              {/* Hero Banner Card with edit.png background + transparent overlay + thin gold border */}
              <div className="relative rounded-[22px] overflow-hidden border border-[#F5A623]/80 min-h-[260px] sm:min-h-[300px] lg:min-h-[325px] flex flex-col justify-end p-6 sm:p-9">
                <Image
                  src="/images/agenda-detail-bg.png"
                  alt={selectedSession.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1060px) 100vw, 1060px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1C2C]/85 via-[#0A1C2C]/45 to-[#0A1C2C]/30" />

                <div className="relative z-10">
                  {selectedSession.category && (
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5A623] mb-2">
                      {selectedSession.category}
                    </p>
                  )}
                  <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-white leading-[1.12] tracking-tight mb-5 max-w-3xl">
                    {selectedSession.title}
                  </h2>

                  {/* 4 Frosted Metadata Pills */}
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                    <span className="px-4 sm:px-5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                      {selectedSession.dayLabel.toUpperCase()} &middot;{" "}
                      {selectedSession.fullDate.toUpperCase()}
                    </span>
                    <span className="px-4 sm:px-5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                      {selectedSession.time}
                    </span>
                    <span className="px-4 sm:px-5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                      {selectedSession.format.toUpperCase()}
                    </span>
                    <span className="px-4 sm:px-5 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white text-[11px] sm:text-xs font-mono tracking-wider uppercase">
                      {selectedSession.venue.toUpperCase()} &middot;{" "}
                      {selectedSession.track.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Two-Column Session Details Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 mt-6 sm:mt-7">
                {/* Left Column: About This Session + Speakers */}
                <div className="lg:col-span-6 flex flex-col gap-5">
                  <div className="bg-white rounded-[20px] p-6 sm:p-8 text-neutral-900">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5A623] mb-3">
                      ABOUT THIS SESSION
                    </p>
                    <p className="text-sm sm:text-[15px] text-neutral-900 leading-relaxed font-normal">
                      {selectedSession.description}
                    </p>
                  </div>

                  <div className="bg-[#223446] rounded-[20px] p-6 sm:p-8 border border-white/[0.06]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5A623] mb-3">
                      SPEAKERS
                    </p>
                    <p className="text-sm sm:text-[15px] text-white/75 leading-relaxed font-normal">
                      Speakers to be announced. Programme is a draft for discussion; partner-hosted
                      sessions are subject to curation and confirmation.
                    </p>
                  </div>
                </div>

                {/* Right Column: Session Info Card */}
                <div className="lg:col-span-6">
                  <div className="bg-[#223446] rounded-[20px] p-6 sm:p-8 border border-white/[0.06] h-full flex flex-col justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5A623] mb-6">
                      SESSION INFO
                    </p>

                    <dl className="divide-y divide-white/25">
                      <div className="py-4 first:pt-0 flex items-center justify-between gap-4">
                        <dt className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.1em] text-white/60">
                          DATE
                        </dt>
                        <dd className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white text-right">
                          {selectedSession.fullDate.toUpperCase()}
                        </dd>
                      </div>

                      <div className="py-4 flex items-center justify-between gap-4">
                        <dt className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.1em] text-white/60">
                          TIME
                        </dt>
                        <dd className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white text-right">
                          {selectedSession.time}
                        </dd>
                      </div>

                      <div className="py-4 flex items-center justify-between gap-4">
                        <dt className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.1em] text-white/60">
                          FORMAT
                        </dt>
                        <dd className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white text-right">
                          {selectedSession.format.toUpperCase()}
                        </dd>
                      </div>

                      <div className="py-4 last:pb-0 flex items-center justify-between gap-4">
                        <dt className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.1em] text-white/60">
                          VENUE
                        </dt>
                        <dd className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.06em] text-white text-right">
                          {selectedSession.venue.toUpperCase()}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Previous / Next Session Navigation */}
            <div className="mt-10 sm:mt-12 flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={!hasPrevious}
                onClick={() => goToSessionByIndex(selectedIndex - 1)}
                className="inline-flex items-center gap-4 px-5 sm:px-6 py-2.5 rounded-full border border-white/50 text-white text-xs sm:text-sm font-normal hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                disabled={!hasNext}
                onClick={() => goToSessionByIndex(selectedIndex + 1)}
                className="inline-flex items-center gap-4 px-5 sm:px-6 py-2.5 rounded-full border border-white/50 text-white text-xs sm:text-sm font-normal hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
