"use client";

import PageHero from "@/components/PageHero";

export default function AboutHero() {
  return (
    <PageHero
      backgroundImage="/images/about/abouthero.png"
      titleLines={["About"]}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      activeNav="about"
      overlayClassName="bg-[#0B1F33]/55"
    />
  );
}
