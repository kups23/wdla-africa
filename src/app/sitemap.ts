import type { MetadataRoute } from "next";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://wdlafrica.org"
).replace(/\/+$/, "");

const LAST_MODIFIED = "2026-12-11";

interface RouteEntry {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

const PUBLIC_ROUTES: RouteEntry[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about", changeFrequency: "monthly", priority: 0.9 },
  { path: "/programme", changeFrequency: "weekly", priority: 0.9 },
  { path: "/programme/main-conference", changeFrequency: "weekly", priority: 0.8 },
  { path: "/programme/partner-labs", changeFrequency: "weekly", priority: 0.8 },
  { path: "/speakers", changeFrequency: "weekly", priority: 0.9 },
  { path: "/solutions", changeFrequency: "weekly", priority: 0.9 },
  { path: "/solutions/education-and-skills", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions/jobs-and-talent", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions/ai-and-tech", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions/university-industry-collab", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions/enterprise-and-innovation", changeFrequency: "monthly", priority: 0.8 },
  { path: "/solutions/apply-to-exhibit", changeFrequency: "monthly", priority: 0.8 },
  { path: "/partnerships", changeFrequency: "weekly", priority: 0.9 },
  { path: "/partnerships/enquiry", changeFrequency: "monthly", priority: 0.8 },
  { path: "/partnerships/sponsorship-enquiry", changeFrequency: "monthly", priority: 0.8 },
  { path: "/partnerships/volunteer", changeFrequency: "monthly", priority: 0.8 },
  { path: "/venue-and-travel", changeFrequency: "monthly", priority: 0.9 },
  { path: "/insights", changeFrequency: "weekly", priority: 0.8 },
  { path: "/register-interest", changeFrequency: "weekly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms-and-conditions", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
