"use client";

import PageHero from "@/components/PageHero";

export default function InsightsHero() {
  return (
    <PageHero
      backgroundImage="/images/insights/insightimage.png"
      titleLines={["Insights and News"]}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]}
      activeNav="insights"
      overlayClassName="bg-[#0B1F33]/35"
    />
  );
}
