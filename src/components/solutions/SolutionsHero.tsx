"use client";

import PageHero, { type BreadcrumbItem } from "@/components/PageHero";

interface SolutionsHeroProps {
  backgroundImage: string;
  titleLines: string[];
  breadcrumbSubLabel?: string;
  activeSubSlug?: string;
}

export default function SolutionsHero({
  backgroundImage,
  titleLines,
  breadcrumbSubLabel,
  activeSubSlug,
}: SolutionsHeroProps) {
  const positions: Record<string, string> = {
    "enterprise-and-innovation": "76% 20%",
    "university-industry-collab": "50% 40%",
    "education-and-skills": "50% 50%",
    "jobs-and-talent": "50% 40%",
    "ai-and-tech": "50% 59%",
  };
  const backgroundPosition = activeSubSlug ? positions[activeSubSlug] : undefined;
  const imageClasses: Record<string, string> = {
    "ai-and-tech": "origin-[50%_58%] scale-[1.34] sm:scale-105 blur-[2px]",
    "enterprise-and-innovation": "origin-top scale-110 lg:scale-100",
  };
  const breadcrumbs: BreadcrumbItem[] = breadcrumbSubLabel
    ? [
        { label: "Home", href: "/" },
        { label: "Solutions Showcase", href: "/solutions" },
        { label: breadcrumbSubLabel },
      ]
    : [{ label: "Home", href: "/" }, { label: "Solutions Showcase" }];

  return (
    <PageHero
      backgroundImage={backgroundImage}
      titleLines={titleLines}
      breadcrumbs={breadcrumbs}
      activeNav="solutions"
      activeSubSlug={activeSubSlug}
      backgroundPosition={backgroundPosition}
      backgroundClassName={activeSubSlug ? imageClasses[activeSubSlug] : undefined}
      overlayClassName={backgroundPosition
        ? "bg-gradient-to-b from-[#061a30]/65 via-[#061a30]/45 to-[#061a30]/70"
        : "bg-[#0B1F33]/35"}
    />
  );
}
