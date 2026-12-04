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
      overlayClassName="bg-[#0B1F33]/35"
    />
  );
}
