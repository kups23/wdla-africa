"use client";

import PageHero from "@/components/PageHero";

export default function PartnershipHero() {
  return (
    <PageHero
      backgroundImage="/images/partnerships/partnershipimage.png"
      titleLines={["Partnerships"]}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Partnerships" }]}
      activeNav="partnerships"
      overlayClassName="bg-[#0B1F33]/70"
    />
  );
}
