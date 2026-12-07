export interface SolutionsMenuItem {
  label: string;
  href: string;
  slug: string;
}

export type SolutionsCategorySlug =
  | "ai-and-tech"
  | "education-and-skills"
  | "enterprise-and-innovation"
  | "jobs-and-talent"
  | "university-industry-collab";

export type DirectoryCategoryKey =
  | "education-and-skills"
  | "university-industry-collab"
  | "ai-and-tech"
  | "jobs-and-talent"
  | "enterprise-and-innovation";

export interface DirectorySolution {
  id: string;
  initials: string;
  name: string;
  locationStage: string;
  description: string;
  categoryKey: DirectoryCategoryKey;
  categoryBadge: string;
  areaPillLabel: string;
  stagePillLabel: string;
  accentColor: string;
  lightBgColor: string;
  avatarBgColor: string;
  problem: string;
  solution: string;
  whoItServes: string;
  evidence: string;
  collaboration: string;
  href: string;
}

export interface FitCard {
  icon: string;
  title: string;
  description: string;
}

export interface CategoryPageConfig {
  slug: SolutionsCategorySlug;
  metaTitle: string;
  metaDescription: string;
  heroTitleLines: string[];
  breadcrumbLabel: string;
  heroImage: string;
  introHeadingBefore?: string;
  introHeadingGold: string;
  introHeadingAfter?: string;
  introHeadingLines?: Array<{
    segments: Array<{ text: string; gold?: boolean }>;
  }>;
  introCopy: string;
  problemCopy: string;
  fitCards: [FitCard, FitCard, FitCard];
  questions: [string, string, string];
  directoryKey: DirectoryCategoryKey;
  /** Jobs and Talent places Directory before Before You Apply, followed by HR + Present your Solution */
  directoryBeforeQuestions?: boolean;
}

export const SOLUTIONS_MENU_ITEMS: SolutionsMenuItem[] = [
  {
    label: "AI and Tech",
    href: "/solutions/ai-and-tech",
    slug: "ai-and-tech",
  },
  {
    label: "Education and Skills",
    href: "/solutions/education-and-skills",
    slug: "education-and-skills",
  },
  {
    label: "Enterprise and Innovation",
    href: "/solutions/enterprise-and-innovation",
    slug: "enterprise-and-innovation",
  },
  {
    label: "Jobs and Talent",
    href: "/solutions/jobs-and-talent",
    slug: "jobs-and-talent",
  },
  {
    label: "University-Industry Collab",
    href: "/solutions/university-industry-collab",
    slug: "university-industry-collab",
  },
  {
    label: "Apply to Exhibit",
    href: "/solutions/apply-to-exhibit",
    slug: "apply-to-exhibit",
  },
];

export const DIRECTORY_FILTER_TABS: Array<{
  key: "all" | DirectoryCategoryKey;
  label: string;
}> = [
  { key: "all", label: "All Areas" },
  { key: "education-and-skills", label: "Education" },
  { key: "university-industry-collab", label: "University-industry" },
  { key: "ai-and-tech", label: "AI and Technology" },
  { key: "jobs-and-talent", label: "Jobs and Talent" },
  { key: "enterprise-and-innovation", label: "Enterprise" },
];

export const DIRECTORY_SOLUTIONS: DirectorySolution[] = [
  {
    id: "kijani-skills-lab",
    initials: "KS",
    name: "Kijani Skills Lab",
    locationStage: "Kenya · Early implementation",
    description:
      "Short, job-ready courses co-designed with local employers.",
    categoryKey: "education-and-skills",
    categoryBadge: "EDUCATION",
    areaPillLabel: "Education and Skills",
    stagePillLabel: "Early Implementation",
    accentColor: "#F5A623",
    lightBgColor: "#FEF3DE",
    avatarBgColor: "#F9CE82",
    problem:
      "Graduates leave training without the practical skills local employers are hiring for.",
    solution:
      "Eight-week courses built with employer panels and assessed on real workplace tasks.",
    whoItServes: "Young jobseekers and TVET graduates.",
    evidence: "Results appear here when the organisation provides them.",
    collaboration:
      "Looking for employers to co-design courses and training providers to adopt the model.",
    href: "/solutions/education-and-skills",
  },
  {
    id: "divine-festus-hub",
    initials: "DF",
    name: "Divine Festus Hub",
    locationStage: "Nigeria · Established and Scaling",
    description: "A blended learning platform built for TVET colleges.",
    categoryKey: "education-and-skills",
    categoryBadge: "EDUCATION",
    areaPillLabel: "Education and Skills",
    stagePillLabel: "Established and Scaling",
    accentColor: "#F5A623",
    lightBgColor: "#FEF3DE",
    avatarBgColor: "#F9CE82",
    problem:
      "TVET colleges struggle to scale hands-on digital learning and track practical mastery across campuses.",
    solution:
      "A blended learning platform combining offline-ready modules, instructor toolkits and employer-aligned assessments.",
    whoItServes: "TVET colleges, technical instructors and vocational students.",
    evidence: "Results appear here when the organisation provides them.",
    collaboration:
      "Seeking TVET networks, curriculum bodies and industry sponsors to expand regional deployment.",
    href: "/solutions/education-and-skills",
  },
  {
    id: "kayadams-studio",
    initials: "KS",
    name: "KayAdams Studio",
    locationStage: "South Africa · Prototype or Pilot",
    description:
      "Short, job-ready courses co-designed with local employers.",
    categoryKey: "university-industry-collab",
    categoryBadge: "UNIVERSITY-INDUSTRY",
    areaPillLabel: "University–industry Collaboration",
    stagePillLabel: "Prototype or Pilot",
    accentColor: "#14A800",
    lightBgColor: "#E5F7E6",
    avatarBgColor: "#B7E9BA",
    problem:
      "Universities and local employers rarely have a shared studio model to co-create applied learning projects.",
    solution:
      "Joint university–employer studio sprints where students solve real industry briefs with practitioner mentorship.",
    whoItServes: "University faculties, final-year students and regional employers.",
    evidence: "Results appear here when the organisation provides them.",
    collaboration:
      "Looking for partner universities and host employers to pilot joint studio cohorts.",
    href: "/solutions/university-industry-collab",
  },
  {
    id: "joannes-career-coach",
    initials: "JC",
    name: "Joannes Career Coach",
    locationStage: "Rwanda · Early implementation",
    description:
      "An AI coach that gives first-time jobseekers CV and interview feedback.",
    categoryKey: "ai-and-tech",
    categoryBadge: "AI AND TECHNOLOGY",
    areaPillLabel: "AI and Technology",
    stagePillLabel: "Early Implementation",
    accentColor: "#7E228B",
    lightBgColor: "#F3E5F7",
    avatarBgColor: "#D9B3E3",
    problem:
      "First-time jobseekers often lack access to personalised career coaching, CV guidance and interview preparation.",
    solution:
      "A responsible AI career coach providing structured CV reviews, mock interviews and tailored job-readiness feedback.",
    whoItServes: "University graduates, first-time jobseekers and career centres.",
    evidence: "Results appear here when the organisation provides them.",
    collaboration:
      "Looking for university career centres and youth employment programmes to integrate the tool.",
    href: "/solutions/ai-and-tech",
  },
  {
    id: "vianney-placement-network",
    initials: "VN",
    name: "Vianney Placement Network",
    locationStage: "Ghana · Prototype or pilot",
    description:
      "Paid placements linking universities and growing employers.",
    categoryKey: "university-industry-collab",
    categoryBadge: "UNIVERSITY-INDUSTRY",
    areaPillLabel: "University–industry Collaboration",
    stagePillLabel: "Prototype or Pilot",
    accentColor: "#14A800",
    lightBgColor: "#E5F7E6",
    avatarBgColor: "#B7E9BA",
    problem:
      "Students struggle to secure structured, paid workplace experience while growing businesses lack reliable placement pipelines.",
    solution:
      "A coordinated university–employer placement network managing matching, supervision and workplace assessments.",
    whoItServes: "Universities, undergraduate students and growing SMEs.",
    evidence: "Results appear here when the organisation provides them.",
    collaboration:
      "Seeking employer associations and higher education institutions to expand placement slots.",
    href: "/solutions/university-industry-collab",
  },
  {
    id: "dan-ventures",
    initials: "DV",
    name: "Dan Ventures",
    locationStage: "Zambia · Early Implementation",
    description:
      "Short, job-ready courses co-designed with local employers.",
    categoryKey: "enterprise-and-innovation",
    categoryBadge: "ENTERPRISE",
    areaPillLabel: "Enterprise and Innovation",
    stagePillLabel: "Early Implementation",
    accentColor: "#EB2FBD",
    lightBgColor: "#FDE6F7",
    avatarBgColor: "#F7B5E7",
    problem:
      "Early-stage young entrepreneurs lack practical venture-building training, mentorship and market linkages.",
    solution:
      "Practical enterprise bootcamps paired with peer mentorship, micro-enterprise toolkits and local market access.",
    whoItServes: "Young founders, micro-entrepreneurs and innovation hubs.",
    evidence: "Results appear here when the organisation provides them.",
    collaboration:
      "Looking for enterprise funders, incubators and ecosystem partners across Southern Africa.",
    href: "/solutions/enterprise-and-innovation",
  },
];

export const SOLUTIONS_CATEGORIES: Record<
  SolutionsCategorySlug,
  CategoryPageConfig
> = {
  "ai-and-tech": {
    slug: "ai-and-tech",
    metaTitle: "AI and Technology | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Technologies and tools applied to learning, skills and workforce challenges across Africa.",
    heroTitleLines: ["AI and Technology"],
    breadcrumbLabel: "AI and Technology",
    heroImage: "/images/solutions/aiandtech.png",
    introHeadingGold: "Technologies",
    introHeadingLines: [
      {
        segments: [
          { text: "Technologies", gold: true },
          { text: " and tools applied to" },
        ],
      },
      {
        segments: [{ text: "learning, skills and workforce" }],
      },
      {
        segments: [{ text: "challenges." }],
      },
    ],
    introCopy:
      "AI and digital tools are changing which skills matter and how people find work, but responsible, practical applications are still emerging.",
    problemCopy:
      "AI and digital tools are changing which skills matter and how people find work, but responsible, practical applications are still emerging.",
    fitCards: [
      {
        icon: "/images/solutions/fit1.png",
        title: "Responsible AI",
        description:
          "Tools that connect people’s skills to real opportunities.",
      },
      {
        icon: "/images/solutions/fit2.png",
        title: "Workforce Analytics",
        description:
          "Data tools that show where labour-market demand is moving.",
      },
      {
        icon: "/images/solutions/fit3.png",
        title: "Skills Matching",
        description:
          "Tools that connect people’s skills to real opportunities.",
      },
    ],
    questions: [
      "Where does AI genuinely help learners and employers?",
      "How are risks such as bias and privacy managed?",
      "What infrastructure does a solution need to work at scale?",
    ],
    directoryKey: "ai-and-tech",
  },

  "education-and-skills": {
    slug: "education-and-skills",
    metaTitle:
      "Education and Skills | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Programmes, platforms and approaches that build job-relevant skills across Africa.",
    heroTitleLines: ["Education and Skills"],
    breadcrumbLabel: "Education and Skills",
    heroImage: "/images/solutions/educationandskills.png",
    introHeadingGold: "Programmes",
    introHeadingLines: [
      {
        segments: [
          { text: "Programmes", gold: true },
          { text: ", platforms and" },
        ],
      },
      {
        segments: [{ text: "approaches that build job-relevant skills." }],
      },
    ],
    introCopy:
      "Many learners finish education or training without the skills employers are hiring for, and many institutions lack structured, day-to-day links with employers.",
    problemCopy:
      "Many learners finish education or training without the skills employers are hiring for, and many institutions lack structured, day-to-day links with employers.",
    fitCards: [
      {
        icon: "/images/solutions/fit1.png",
        title: "Skills Programme",
        description:
          "Training linked to roles employers are hiring for, including TVET and short-course models.",
      },
      {
        icon: "/images/solutions/fit2.png",
        title: "Learning Platforms",
        description:
          "Digital and blended tools that widen access and track progress.",
      },
      {
        icon: "/images/solutions/fit3.png",
        title: "Work-based Learning",
        description:
          "Apprenticeships, internships and placements that build experience.",
      },
    ],
    questions: [
      "Which approaches measurably improve job readiness?",
      "How do institutions work with employers in practice?",
      "What has worked across more than one country?",
    ],
    directoryKey: "education-and-skills",
  },

  "enterprise-and-innovation": {
    slug: "enterprise-and-innovation",
    metaTitle:
      "Enterprise and Innovation | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Approaches that support entrepreneurship, enterprise growth and new markets across Africa.",
    heroTitleLines: ["Enterprise and Innovation"],
    breadcrumbLabel: "Enterprise and Innovation",
    heroImage: "/images/solutions/en.png",
    introHeadingGold: "entrepreneurship",
    introHeadingLines: [
      {
        segments: [
          { text: "Approaches that support " },
          { text: "entrepreneurship", gold: true },
          { text: "," },
        ],
      },
      {
        segments: [{ text: "enterprise growth and new markets." }],
      },
    ],
    introCopy:
      "For many young people, work means building something. Enterprise needs training, finance, networks and access to markets.",
    problemCopy:
      "For many young people, work means building something. Enterprise needs training, finance, networks and access to markets.",
    fitCards: [
      {
        icon: "/images/solutions/fit1.png",
        title: "Entrepreneurship Support",
        description: "Training, mentoring and access to networks.",
      },
      {
        icon: "/images/solutions/fit2.png",
        title: "Enterprise Finance",
        description: "Funding models for young and small businesses.",
      },
      {
        icon: "/images/solutions/fit3.png",
        title: "Incubators and accelerators",
        description: "Programmes that help ventures grow.",
      },
    ],
    questions: [
      "What helps young entrepreneurs survive the first years?",
      "How can finance reach people who need it?",
      "How do enterprises create jobs for others?",
    ],
    directoryKey: "enterprise-and-innovation",
  },

  "jobs-and-talent": {
    slug: "jobs-and-talent",
    metaTitle:
      "Jobs and Talent | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Solutions that connect people and employers to talent across Africa.",
    heroTitleLines: ["Jobs and Talent"],
    breadcrumbLabel: "Jobs and Talent",
    heroImage: "/images/solutions/jobandtalent.png",
    introHeadingGold: "talent.",
    introHeadingLines: [
      {
        segments: [{ text: "Solutions that connect people" }],
      },
      {
        segments: [
          { text: "and employers to " },
          { text: "talent.", gold: true },
        ],
      },
    ],
    introCopy:
      "Employers struggle to find and assess the right people while jobseekers struggle to find credible opportunities and show what they can do.",
    problemCopy:
      "Employers struggle to find and assess the right people while jobseekers struggle to find credible opportunities and show what they can do.",
    fitCards: [
      {
        icon: "/images/solutions/fit1.png",
        title: "Employer tools",
        description:
          "Sourcing, assessment and onboarding that work for real hiring teams.",
      },
      {
        icon: "/images/solutions/fit2.png",
        title: "Placement models",
        description:
          "Graduate pathways, internships and apprenticeships.",
      },
      {
        icon: "/images/solutions/fit3.png",
        title: "Credentials",
        description:
          "Ways to recognise and verify skills and experience.",
      },
    ],
    questions: [
      "How do employers find talent they can trust?",
      "How can young people evidence their skills?",
      "How can young people evidence their skills?",
    ],
    directoryKey: "jobs-and-talent",
    directoryBeforeQuestions: true,
  },

  "university-industry-collab": {
    slug: "university-industry-collab",
    metaTitle:
      "University-Industry Collaboration | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Models that help universities and employers design, teach and hire together.",
    heroTitleLines: ["University-industry", "collaboration"],
    breadcrumbLabel: "University–industry collaboration",
    heroImage: "/images/solutions/university-industry.png",
    introHeadingGold: "together.",
    introHeadingLines: [
      {
        segments: [{ text: "Models that help universities and" }],
      },
      {
        segments: [
          { text: "employers design, teach and hire " },
          { text: "together.", gold: true },
        ],
      },
    ],
    introCopy:
      "Graduates often leave university without the practical experience employers expect, while employers struggle to shape what is taught. Closing that loop takes structured, sustained collaboration.",
    problemCopy:
      "Graduates often leave university without the practical experience employers expect, while employers struggle to shape what is taught. Closing that loop takes structured, sustained collaboration.",
    fitCards: [
      {
        icon: "/images/solutions/fit1.png",
        title: "Joint Curricula",
        description:
          "Programmes designed with employers and reviewed together on a regular basis.",
      },
      {
        icon: "/images/solutions/fit2.png",
        title: "Industry Placements",
        description:
          "Internships, apprenticeships and work-integrated learning at scale.",
      },
      {
        icon: "/images/solutions/fit3.png",
        title: "Innovation and incubation links",
        description:
          "Campus-industry labs, challenge programmes and routes for student ventures.",
      },
    ],
    questions: [
      "What makes a university–industry partnership last?",
      "How can employers shape what is taught without narrowing education?",
      "Which models have worked in more than one country?",
    ],
    directoryKey: "university-industry-collab",
  },
};
