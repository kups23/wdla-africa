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
    description: "Short, job-ready courses co-designed with local employers.",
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
    whoItServes:
      "TVET colleges, technical instructors and vocational students.",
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
    description: "Short, job-ready courses co-designed with local employers.",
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
    whoItServes:
      "University faculties, final-year students and regional employers.",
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
    whoItServes:
      "University graduates, first-time jobseekers and career centres.",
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
    description: "Paid placements linking universities and growing employers.",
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
    description: "Short, job-ready courses co-designed with local employers.",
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

export const SOLUTIONS_CATEGORIES = {
  "ai-and-tech": {
    slug: "ai-and-tech",
    heroImage: "/images/solutions/ai-team.jpg",
    heroTitleLines: ["AI and Technology"],
    breadcrumbLabel: "AI and Technology",
    metaTitle:
      "AI and Technology | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Technology and tools transforming learning, skills and work.",
    introCopy:
      "Artificial intelligence and digital technologies are changing how people learn, develop skills, find work and perform their jobs. This category highlights practical technologies that can help individuals, education institutions and employers respond to these changes.",
    challenge: "Moving from technological potential to practical application.",
    problemCopy:
      "Many organisations are exploring AI and digital tools, but questions remain about their relevance, accessibility, responsible use and ability to address real education and workforce needs.",
    fitCards: [
      {
        title: "Artificial Intelligence Applications",
        description:
          "AI tools supporting learning, assessment, career guidance, skills development, recruitment and workforce management.",
      },
      {
        title: "Digital Infrastructure and Platforms",
        description:
          "Cloud services, digital learning environments, connectivity and platforms that support education institutions and workforce development.",
      },
      {
        title: "Workforce Data and Analytics",
        description:
          "Tools that generate insights into labour-market trends, skills gaps, workforce planning and changing employer demand.",
      },
    ],
    questions: [
      "Where can AI and digital technologies make a meaningful difference to education and employment?",
      "How are privacy, bias, accessibility and responsible AI use being addressed?",
      "What infrastructure, skills and institutional support are needed to adopt these technologies effectively?",
    ],
    browse:
      "Explore organisations presenting technologies and digital solutions relevant to education, skills and employment.",
    invitation:
      "We welcome technology companies, startups, research teams and innovators developing practical applications for education institutions, employers and the wider workforce.",
  },
  "education-and-skills": {
    slug: "education-and-skills",
    heroImage: "/images/solutions/education-group.jpg",
    heroTitleLines: ["Education and Skills"],
    breadcrumbLabel: "Education and Skills",
    metaTitle:
      "Education and Skills | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Programmes and platforms that prepare people for changing workforce needs.",
    introCopy:
      "Education and training must equip learners with knowledge, practical skills and experience that remain relevant as industries and occupations evolve. This category highlights approaches that improve the quality, relevance and accessibility of education and skills development.",
    challenge: "Making education and training relevant to the world of work.",
    problemCopy:
      "Many learners complete education or training without the practical skills and experience employers expect. Education institutions also need stronger relationships with employers to keep programmes responsive to changing workforce requirements.",
    fitCards: [
      {
        title: "Skills Development Programmes",
        description:
          "Technical, vocational, professional and digital skills programmes linked to occupational and industry requirements.",
      },
      {
        title: "Learning Platforms and Education Technology",
        description:
          "Digital and blended learning solutions that improve access, teaching, assessment and learner progression.",
      },
      {
        title: "Work-Based Learning",
        description:
          "Internships, apprenticeships, workplace learning and other approaches that give learners practical experience.",
      },
    ],
    questions: [
      "Which education and training approaches improve job readiness and employment outcomes?",
      "How can institutions work with employers to keep curricula and training relevant?",
      "How can quality learning and skills development reach more learners across different contexts?",
    ],
    browse:
      "Explore programmes, platforms and approaches supporting education and skills development.",
    invitation:
      "We welcome education institutions, training providers, EdTech companies, skills development organisations and innovators with approaches that strengthen learning and workforce readiness.",
  },
  "enterprise-and-innovation": {
    slug: "enterprise-and-innovation",
    heroImage: "/images/solutions/entrepreneurship.webp",
    heroTitleLines: ["Enterprise and Innovation"],
    breadcrumbLabel: "Enterprise and Innovation",
    metaTitle:
      "Enterprise and Innovation | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Solutions that support entrepreneurship, enterprise growth and job creation.",
    introCopy:
      "Entrepreneurship and enterprise development are important pathways to economic participation and employment. This category highlights programmes, services and innovations that help people start businesses, grow enterprises and access the resources needed to succeed.",
    challenge: "Helping enterprises move from ideas to sustainable businesses.",
    problemCopy:
      "Starting and growing a business requires more than an idea. Entrepreneurs need relevant skills, mentorship, finance, networks, technology and access to markets. Stronger support systems can help enterprises grow and create opportunities for others.",
    fitCards: [
      {
        title: "Entrepreneurship and Business Development",
        description:
          "Programmes offering business training, mentoring, technical assistance and support for entrepreneurs.",
      },
      {
        title: "Enterprise Finance and Market Access",
        description:
          "Approaches that improve access to finance, investment, customers, supply chains and business opportunities.",
      },
      {
        title: "Incubation and Innovation Support",
        description:
          "Incubators, accelerators, innovation hubs and programmes that help new ventures develop, test and grow their solutions.",
      },
    ],
    questions: [
      "What support helps entrepreneurs establish and grow sustainable businesses?",
      "How can early-stage and growing enterprises access finance, markets and relevant expertise?",
      "How can entrepreneurship and innovation contribute to job creation and local economic development?",
    ],
    browse:
      "Explore organisations supporting entrepreneurship, innovation and enterprise development.",
    invitation:
      "We welcome startups, incubators, accelerators, enterprise support organisations, financial institutions and innovators contributing to business development and job creation.",
  },
  "jobs-and-talent": {
    slug: "jobs-and-talent",
    heroImage: "/images/solutions/jobs-mechanic.jpg",
    heroTitleLines: ["Jobs and Talent"],
    breadcrumbLabel: "Jobs and Talent",
    metaTitle:
      "Jobs and Talent | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Solutions that strengthen pathways between people and employment.",
    introCopy:
      "Employers need effective ways to identify, assess and recruit people, while jobseekers need credible opportunities and ways to demonstrate their skills and experience. This category highlights solutions that improve recruitment, career development and access to employment.",
    challenge:
      "Improving how people find work and employers find the right skills.",
    problemCopy:
      "The transition from education into employment can be difficult. Employers face challenges identifying suitable candidates, while jobseekers often lack access to reliable opportunities, relevant career guidance and ways to demonstrate their capabilities.",
    fitCards: [
      {
        title: "Recruitment and Employer Tools",
        description:
          "Platforms and services supporting candidate sourcing, skills assessment, recruitment, onboarding and workforce planning.",
      },
      {
        title: "Career Development and Placement",
        description:
          "Career guidance, job-matching services, graduate placement, internships, apprenticeships and employment programmes.",
      },
      {
        title: "Skills Recognition and Credentials",
        description:
          "Digital credentials, skills verification, competency assessments and approaches that help employers recognise practical capabilities.",
      },
    ],
    questions: [
      "How can employers identify, assess and recruit people with the skills they need?",
      "How can jobseekers demonstrate their skills and access credible employment opportunities?",
      "How can employers and institutions improve the quality and accessibility of entry-level jobs, internships and apprenticeships?",
    ],
    browse:
      "Explore platforms, programmes and services supporting recruitment, career development and employment.",
    invitation:
      "We welcome recruitment platforms, employers, HR technology companies, career services, job placement organisations and innovators improving access to employment.",
  },
  "university-industry-collab": {
    slug: "university-industry-collab",
    heroImage: "/images/solutions/university-convening.jpg",
    heroTitleLines: ["University–Industry", "Collaboration"],
    breadcrumbLabel: "University–Industry Collaboration",
    metaTitle:
      "University–Industry Collaboration | Solutions Showcase | Workforce Deal Lab Africa",
    metaDescription:
      "Models that help universities and employers work together.",
    introCopy:
      "Stronger relationships between universities and employers can improve education, research, innovation and pathways into employment. This category highlights practical approaches that help institutions and businesses collaborate in ways that benefit learners, organisations and the wider economy.",
    challenge:
      "Building sustained relationships between education and industry.",
    problemCopy:
      "Universities and employers often work separately, limiting opportunities to align curricula, share expertise, develop applied research and prepare students for the workplace. Effective collaboration requires shared priorities, clear responsibilities and sustained engagement.",
    fitCards: [
      {
        title: "Curriculum and Academic Collaboration",
        description:
          "Programmes through which employers contribute to curriculum development, teaching, professional learning and industry-relevant academic content.",
      },
      {
        title: "Research and Innovation Partnerships",
        description:
          "Joint research, applied innovation, university–industry laboratories, challenge programmes and technology transfer initiatives.",
      },
      {
        title: "Work-Based Learning and Graduate Pathways",
        description:
          "Internships, apprenticeships, workplace projects and structured pathways connecting students and graduates with employers.",
      },
    ],
    questions: [
      "What makes university–industry partnerships relevant and sustainable?",
      "How can employers contribute to education and research while respecting the broader role of universities?",
      "Which collaboration models can be adapted and expanded across different institutions and industries?",
    ],
    browse:
      "Explore programmes, partnerships and approaches strengthening collaboration between universities and employers.",
    invitation:
      "We welcome universities, employers, industry associations, technology companies, research organisations and other partners with practical approaches to university–industry collaboration.",
  },
} satisfies Record<
  SolutionsCategorySlug,
  {
    slug: SolutionsCategorySlug;
    heroImage: string;
    heroTitleLines: string[];
    breadcrumbLabel: string;
    metaTitle: string;
    metaDescription: string;
    introCopy: string;
    challenge: string;
    problemCopy: string;
    fitCards: { title: string; description: string }[];
    questions: string[];
    browse: string;
    invitation: string;
  }
>;
export type CategoryPageConfig =
  (typeof SOLUTIONS_CATEGORIES)[SolutionsCategorySlug];
