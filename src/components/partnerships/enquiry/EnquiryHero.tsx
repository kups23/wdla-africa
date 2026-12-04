"use client";

import PageHero from "@/components/PageHero";

export default function EnquiryHero() {
  return (
    <PageHero
      backgroundImage="/images/partnerships/partnerenqiryimage.png"
      titleLines={["Partnership enquiry"]}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Partnerships", href: "/partnerships" },
        { label: "Partnership enquiry" },
      ]}
      activeNav="partnerships"
      activeSubSlug="enquiry"
      overlayClassName="bg-[#0B1F33]/55"
    />
  );
}
