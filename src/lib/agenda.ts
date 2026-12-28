export interface AgendaSession {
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

const AGENDA_DAYS: AgendaDay[] = [
  {
    day: 1,
    label: "Day 1",
    date: "Wed 19 May",
    fullDate: "Wed 19 May 2027",
    themeTitle: "Understand",
    themeDesc: "Examine the challenges shaping education, skills and employment across Africa.",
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
                title:
                  "The future of cybersecurity—skills, careers & job creation",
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
    themeTitle: "Explore Solutions",
    themeDesc: "Showcase innovations, exchange experiences and identify opportunities for collaboration.",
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
    themeTitle: "Advance Partnerships",
    themeDesc: "Bring institutions and potential partners together through Partner Labs to develop practical next steps and commitments.",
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

export const defaultAgenda = {
  heading: "THREE DAYS.",
  accent: "ONE",
  ending: "SHARED AGENDA.",
  intro:
    "Understand the challenges. Advance solutions and partnerships. Turn shared priorities into collective action.",
  arrival: "Doors, Badges and Refreshments",
  mainRoom: "Main Conference Room \u00b7 Plenary",
  breakout: "Breakout Room \u00b7 Partner & Specialist",
  days: AGENDA_DAYS,
};
export type Agenda = typeof defaultAgenda;

// Keep existing IDs, slot counts and day numbers stable for the public sliders.
function matchesTemplate(template: unknown, value: unknown, key = ""): boolean {
  if (typeof template === "string")
    return (
      typeof value === "string" &&
      (key === "id"
        ? value === template
        : value.length <= 5000 && (!template || !!value.trim()))
    );
  if (Array.isArray(template))
    return (
      Array.isArray(value) &&
      value.length === template.length &&
      template.every((entry, index) => matchesTemplate(entry, value[index]))
    );
  if (template && typeof template === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value))
      return false;
    return (
      Object.keys(value).length === Object.keys(template).length &&
      Object.entries(template).every(
        ([field, entry]) =>
          Object.hasOwn(value, field) &&
          matchesTemplate(
            entry,
            (value as Record<string, unknown>)[field],
            field,
          ),
      )
    );
  }
  return template === value;
}
export function isAgenda(value: unknown): value is Agenda {
  return matchesTemplate(defaultAgenda, value);
}

// Preserve CMS customisations while upgrading previously saved default copy.
export function agendaWithUpdatedCopy(value: Agenda = defaultAgenda): Agenda {
  if (value.intro !== "Understand the challenge, advance solutions and partnerships, then turn shared priorities into collective action. Every session takes place in the conference hall.") return value;
  const previous = [
    ["Understanding the Challenge", "Aligning education, skills and labour-market demand."],
    ["Advancing Solutions & Partnerships", "Scaling practical programmes, technology and institutional collaboration."],
    ["Commitments & Follow-Through", "Turning shared priorities into agreements, partnerships and post-summit action."],
  ];
  return {
    ...value,
    heading: value.heading === "Three days." ? defaultAgenda.heading : value.heading,
    accent: value.accent === "One" ? defaultAgenda.accent : value.accent,
    ending: value.ending === "shared agenda." ? defaultAgenda.ending : value.ending,
    intro: defaultAgenda.intro,
    days: value.days.map((day, i) => ({
      ...day,
      themeTitle: day.themeTitle === previous[i]?.[0] ? defaultAgenda.days[i].themeTitle : day.themeTitle,
      themeDesc: day.themeDesc === previous[i]?.[1] ? defaultAgenda.days[i].themeDesc : day.themeDesc,
    })),
  };
}
