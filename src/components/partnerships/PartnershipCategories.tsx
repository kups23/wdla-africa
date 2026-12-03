"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CategoryData {
  id: string;
  name: string;
  summary: string;
  points: [string, string, string];
}

const CATEGORIES: CategoryData[] = [
  {
    id: "hospitality",
    name: "Hospitality and Venue Partners",
    summary:
      "Hotels, venue operators, logistics providers and hospitality management partners.",
    points: [
      "Deliver premier summit experiences and facilities",
      "Host VIP and executive networking sessions",
      "Provide seamless delegate operations",
    ],
  },
  {
    id: "research",
    name: "Research and Knowledge Partners",
    summary:
      "Think tanks, academic institutions, research bodies and policy institutes.",
    points: [
      "Share evidence, datasets and research findings",
      "Lead thematic analytical sessions and keynotes",
      "Publish post-summit insights and policy papers",
    ],
  },
  {
    id: "education",
    name: "Education and Skills Partners",
    summary:
      "Universities, TVET institutions, training providers and skills organisations.",
    points: [
      "Share practice and programmes",
      "Convene institutions in your network",
      "Take part in Partner Labs",
    ],
  },
  {
    id: "technology",
    name: "Technology and Innovation Ecosystem Partners",
    summary:
      "Tech companies, hubs, incubators, accelerators and infrastructure providers.",
    points: [
      "Showcase digital platforms and tools",
      "Connect innovators with institutions",
      "Facilitate hands-on technical workshops",
    ],
  },
  {
    id: "industry",
    name: "Industry and Employer Partners",
    summary:
      "Corporates, SMEs, business associations, industry councils and sector leaders.",
    points: [
      "Define required workforce competencies",
      "Offer apprenticeship and job pipelines",
      "Participate in employer roundtables",
    ],
  },
  {
    id: "development",
    name: "Development, Foundation and Impact Partners",
    summary:
      "Philanthropic foundations, bilateral agencies, development finance and NGOs.",
    points: [
      "Support catalytic workforce initiatives",
      "Scale verified high-impact training models",
      "Co-host strategic outcome sessions",
    ],
  },
  {
    id: "government",
    name: "Public Policy and Government Partners",
    summary:
      "Ministries of education, labour, youth, science and regional regulatory agencies.",
    points: [
      "Shape policy and regulatory frameworks",
      "Align national skills development agendas",
      "Champion continental cross-border mobility",
    ],
  },
  {
    id: "solutions",
    name: "Solutions Showcase and Exhibition Partners",
    summary:
      "Exhibitors, innovative ventures, learning solution creators and service vendors.",
    points: [
      "Live demonstration of cutting-edge solutions",
      "Direct engagement with buyers and partners",
      "Brand visibility across exhibition floors",
    ],
  },
  {
    id: "media",
    name: "Media and Communications Partners",
    summary:
      "Broadcasters, digital publications, journalists and African media networks.",
    points: [
      "Amplify summit coverage across the continent",
      "Broadcast keynotes and panel highlights",
      "Lead media briefings and press discussions",
    ],
  },
];

export default function PartnershipCategories() {
  // Education and Skills Partners selected by default matching mockup
  const [selectedId, setSelectedId] = useState<string>("education");

  const activeCategory =
    CATEGORIES.find((cat) => cat.id === selectedId) || CATEGORIES[2];

  return (
    <section id="categories" className="bg-[#0B1F33] py-24 sm:py-32 scroll-mt-20">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
            Why partner?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-white leading-[1.1] tracking-tight mb-4">
            Find where you <span className="text-[#F5A623]">fit</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg font-normal">
            Choose a category to see what it involves and how your organisation could contribute.
          </p>
        </div>

        {/* Two-Column Layout: Left Vertically Stacked Category Cards + Right Full Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: 9 Category Cards Stacked Vertically */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedId === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedId(cat.id)}
                  className={`text-left w-full rounded-[18px] px-5 py-3.5 min-h-[64px] flex items-center gap-4 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#3A3A30] border border-[#F5A623] shadow-lg shadow-black/25"
                      : "bg-[#3C4C5C]/90 border border-transparent hover:bg-[#465768] hover:border-white/15"
                  }`}
                >
                  {/* Compact Icon Badge */}
                  <span className="w-9 h-9 relative shrink-0 block pointer-events-none">
                    <Image
                      src={
                        isSelected
                          ? "/images/partnerships/particon_active.png"
                          : "/images/partnerships/particon.png"
                      }
                      alt={cat.name}
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </span>

                  {/* Category Title */}
                  <span className="text-sm sm:text-[15px] font-semibold text-white leading-snug tracking-tight pointer-events-none">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Full Interactive Detail Card */}
          <div className="lg:col-span-8">
            <div className="bg-[#1B2F44] border border-white/10 rounded-[24px] p-8 sm:p-10 lg:p-12 shadow-2xl transition-all duration-300">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Content inside Card: Title, Summary, CTA */}
                <div className="md:col-span-7">
                  <h3 className="text-2xl sm:text-[26px] lg:text-[28px] font-bold text-white tracking-tight leading-snug mb-4">
                    {activeCategory.name}
                  </h3>
                  <p className="text-neutral-300 text-base sm:text-[17px] leading-relaxed font-normal mb-8 max-w-lg">
                    {activeCategory.summary}
                  </p>
                  <Link
                    href={`/partnerships/enquiry?category=${activeCategory.id}`}
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md"
                  >
                    Enquire as this Partner
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {/* Right Content inside Card: 3 Numbered Contribution Bullets */}
                <div className="md:col-span-5 space-y-5 border-t md:border-t border-white/10 pt-5">
                  {activeCategory.points.map((point, index) => {
                    const numeral = `0${index + 1}`;
                    return (
                      <div
                        key={index}
                        className="flex items-start gap-4 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
                      >
                        <span className="text-xs font-mono font-bold text-[#F5A623] tracking-widest pt-1 shrink-0">
                          {numeral}
                        </span>
                        <p className="text-neutral-200 text-sm sm:text-[15px] font-medium leading-relaxed">
                          {point}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
