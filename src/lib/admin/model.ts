export const roles = [
  "Super Admin",
  "Summit Operations",
  "CMS Editor",
  "Reports Viewer",
] as const;
export const areas = [
  "dashboard",
  "content",
  "submissions",
  "payments",
  "attendance",
  "reports",
  "users",
] as const;
export type Area = (typeof areas)[number];
export type Role = (typeof roles)[number];
export type Permissions = Record<Role, Record<Area, number>>;
export const defaults: Permissions = {
  "Super Admin": {
    dashboard: 2,
    content: 2,
    submissions: 2,
    payments: 2,
    attendance: 2,
    reports: 2,
    users: 2,
  },
  "Summit Operations": {
    dashboard: 1,
    content: 0,
    submissions: 2,
    payments: 1,
    attendance: 2,
    reports: 1,
    users: 0,
  },
  "CMS Editor": {
    dashboard: 0,
    content: 2,
    submissions: 0,
    payments: 0,
    attendance: 0,
    reports: 0,
    users: 0,
  },
  "Reports Viewer": {
    dashboard: 1,
    content: 0,
    submissions: 0,
    payments: 0,
    attendance: 0,
    reports: 1,
    users: 0,
  },
};
export type Member = {
  pending?: boolean;
  invitedAt?: string;
  email: string;
  role: Role;
  active: boolean;
};
export type Entry = {
  createdBy?: string;
  _id: string;
  formType: string;
  senderName?: string;
  senderEmail: string;
  stakeholderCategory?: string;
  fields: { label: string; value: string }[];
  createdAt: string;
  status: string;
  confirmedAt?: string;
  paidAt?: string;
  reference?: string;
  amount?: string;
  checkedAt?: string;
  ticket?: string;
  emails?: Record<string, { status: string }>;
  confirmation?: string;
  notes?: string;
};
export const partnerTypes = ["partnership-enquiry", "sponsorship-enquiry"];
export const reg = "register-interest";
export const sectionNames = [
  "Hero",
  "About the summit",
  "Signature components",
  "Cross-cutting commitment",
  "Who should attend",
  "Partners",
  "Programme",
  "Speakers",
  "Solutions",
  "Venue",
  "Insights",
  "Call to action",
];
export type Block = {
  id: number;
  hidden?: boolean;
  title?: string;
  description?: string;
  button?: string;
  href?: string;
  image?: string;
};
export const pages: Record<string, string[]> = {
  home: sectionNames,
  ...{
    about: [
      "Hero",
      "Introduction",
      "Conference",
      "Challenges",
      "Objectives",
      "Gender equality",
      "Themes",
      "Format",
      "Convenor",
      "Call to action",
    ],
    insights: ["Hero", "Introduction", "News", "Subscribe"],
    partnerships: [
      "Hero",
      "Introduction",
      "Reasons",
      "Categories",
      "Recognition",
      "Call to action",
    ],
    "partnerships/enquiry": ["Hero", "Introduction", "Enquiry form"],
    "partnerships/volunteer": ["Hero", "Introduction", "Volunteer form"],
    "partnerships/sponsorship-enquiry": [
      "Hero",
      "Introduction",
      "Sponsorship form",
    ],
    speakers: ["Hero", "Speakers"],
    contact: ["Hero", "Contact form"],
    programme: ["Hero", "Programme"],
    "programme/main-conference": [
      "Hero",
      "Introduction",
      "Details",
      "Call to action",
    ],
    "programme/partner-labs": [
      "Hero",
      "Introduction",
      "Labs",
      "Details",
      "Call to action",
    ],
    solutions: ["Hero", "Showcase"],
    "solutions/apply-to-exhibit": ["Hero", "Application"],
    "venue-and-travel": [
      "Hero",
      "Venue",
      "Details",
      "Travel",
      "Accommodation",
      "Planning",
      "Information",
      "Call to action",
    ],
    "solutions/ai-and-tech": [
      "Hero",
      "Introduction",
      "Details",
      "Highlights",
      "Directory",
      "Call to action",
    ],
    "solutions/education-and-skills": [
      "Hero",
      "Introduction",
      "Details",
      "Highlights",
      "Directory",
      "Call to action",
    ],
    "solutions/enterprise-and-innovation": [
      "Hero",
      "Introduction",
      "Details",
      "Highlights",
      "Directory",
      "Call to action",
    ],
    "solutions/jobs-and-talent": [
      "Hero",
      "Introduction",
      "Details",
      "Highlights",
      "Directory",
      "Call to action",
    ],
    "solutions/university-industry-collab": [
      "Hero",
      "Introduction",
      "Details",
      "Highlights",
      "Directory",
      "Call to action",
    ],
  },
};
export const customPage = (key: string) =>
  /^pages\/[a-z0-9][a-z0-9-]{0,63}$/.test(key);
export function initialFor(page: string): Block[] {
  return (pages[page] ?? ["Hero"]).map((_, id) => ({ id }));
}
export const initial = initialFor("home");
export const labels = [
  "Total registrations",
  "Confirmed participants",
  "Countries represented",
  "Total attendees",
];
export type Summary = {
  counts: number[];
  targets: number[];
  months: { month: string; total: number; confirmed: number }[];
  forms: Record<string, number>;
  review: number;
  partners: number;
  awaiting: number;
  paid: number;
};

export const formDirectories = [
  ["speakers", "Speakers", "speaker-interest"],
  ["speaker-nominations", "Speaker nominations", "speaker-nomination"],
  ["exhibitors", "Apply to exhibit", "apply-to-exhibit"],
  ["volunteers", "Volunteers", "volunteer"],
  ["sponsorships", "Sponsorship enquiries", "sponsorship-enquiry"],
  ["contact", "Contact messages", "contact"],
  ["newsletter", "Newsletter subscribers", "newsletter-subscribe"],
  ["insights", "Insights subscribers", "insights-subscribe"],
] as const;

export const addLabels = {
  registrations: "Add registration",
  partnerships: "Add partner",
  speakers: "Add speaker",
  "speaker-nominations": "Add nomination",
  exhibitors: "Add exhibitor",
  volunteers: "Add volunteer",
  sponsorships: "Add sponsorship enquiry",
  contact: "Add contact message",
  newsletter: "Add newsletter subscriber",
  insights: "Add insights subscriber",
};
export type EntryDirectory = keyof typeof addLabels;
export function isEntryDirectory(slug: string): slug is EntryDirectory {
  return Object.prototype.hasOwnProperty.call(addLabels, slug);
}
