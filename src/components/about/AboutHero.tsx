"use client";

import PageHero from "@/components/PageHero";

export default function AboutHero() {
  return (
    <PageHero
      backgroundImage="/images/about/africa-opportunity-hero.png"
      backgroundPosition="center 40%"
      titleLines={["About"]}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      activeNav="about"
      overlayClassName="bg-[linear-gradient(180deg,rgba(4,24,54,0.83),rgba(6,32,68,0.15)_24%,rgba(6,32,68,0.18)_40%,rgba(4,24,54,0.65)_60%,rgba(6,32,68,0.35)_100%)]"
    />
  );
}
