"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    id: "hospitality",
    name: "Hospitality and Venue Partners",
    summary:
      "Hotels, accommodation providers, transport companies and hospitality businesses supporting the experience of delegates, speakers and participants.",
    points: [
      "Provide conference venues, meeting rooms and exhibition spaces.",
      "Offer accommodation, catering and hospitality packages.",
      "Support local transport, logistics and participant services.",
      "Provide discounted rates or in-kind services for the Summit.",
    ],
  },
  {
    id: "research",
    name: "Research and Knowledge Partners",
    summary:
      "Research institutions, think tanks, academic networks and knowledge organisations contributing evidence, publications, expertise and research perspectives.",
    points: [
      "Share research, labour market data and workforce insights.",
      "Contribute experts and speakers to Summit sessions.",
      "Lead technical discussions, workshops or knowledge sessions.",
      "Collaborate on research briefs, policy recommendations and post-Summit knowledge products.",
    ],
  },
  {
    id: "education",
    name: "Education and Skills Partners",
    summary:
      "Universities, TVET institutions, training providers and skills development organisations contributing programmes, institutional perspectives and practical approaches to education and workforce development.",
    points: [
      "Share practice and programmes",
      "Convene institutions in your network",
      "Take part in Partner Labs",
    ],
  },
  {
    id: "technology",
    name: "Technology and Innovation Partners",
    summary:
      "Technology companies, startups, digital platforms and innovation ecosystem organisations with solutions relevant to education, skills and employment.",
    points: [
      "Demonstrate EdTech, AI and workforce technology solutions.",
      "Showcase digital platforms, products and emerging innovations.",
      "Contribute technical experts to panels, workshops and demonstrations.",
      "Explore collaboration on technology-enabled skills development, career guidance and talent matching.",
    ],
  },
  {
    id: "industry",
    name: "Industry and Employer Partners",
    summary:
      "Companies, business associations and employer networks interested in workforce development, skills requirements, recruitment and stronger links with education institutions.",
    points: [
      "Share current and emerging workforce needs and skills gaps.",
      "Identify opportunities for internships, apprenticeships and work-based learning.",
      "Participate in talent engagement, recruitment and employer discussions.",
      "Explore partnerships with universities and training institutions to strengthen graduate readiness.",
    ],
  },
  {
    id: "development",
    name: "Development, Foundation and Impact Partners",
    summary:
      "Foundations, development agencies and impact organisations supporting education, youth employment, skills development, enterprise and inclusive economic participation.",
    points: [
      "Provide financial or in-kind support for Summit activities.",
      "Support participation by universities, young people and relevant stakeholders.",
      "Share evidence and lessons from workforce and education programmes.",
      "Explore partnerships to develop, test and scale solutions with measurable impact.",
    ],
  },
  {
    id: "government",
    name: "Public Policy and Government Partners",
    summary:
      "Government ministries, public agencies, regional institutions and policymakers working on education, labour, skills, innovation and economic development.",
    points: [
      "Share national and regional priorities on education, skills and employment.",
      "Contribute policymakers and technical experts to Summit discussions.",
      "Highlight relevant policies, reforms and public-sector initiatives.",
      "Support dialogue on public-private partnerships and policy actions that improve workforce readiness.",
    ],
  },
  {
    id: "solutions",
    name: "Solutions Showcase and Exhibition Partners",
    summary:
      "Organisations supporting the participation of startups, EdTech companies, innovators and other solution providers in the WDLA Solutions Showcase.",
    points: [
      "Exhibit products, services, technologies and workforce solutions.",
      "Demonstrate tools and approaches to employers, universities and development partners.",
      "Engage potential clients, collaborators, investors and institutional partners.",
      "Share practical results, lessons and opportunities for wider adoption.",
    ],
  },
  {
    id: "media",
    name: "Media and Communications Partners",
    summary:
      "Media houses, communications agencies, professional networks and platforms interested in sharing the summit's discussions, outcomes and insights.",
    points: [
      "Provide media coverage before, during and after the Summit.",
      "Support interviews, speaker features and event reporting.",
      "Amplify Summit announcements, discussions and partnership opportunities.",
      "Collaborate on digital campaigns, storytelling and post-Summit communications.",
    ],
  },
];
export default function PartnershipCategories() {
  const [selectedId, setSelectedId] = useState(CATEGORIES[0].id);

  const activeCategory =
    CATEGORIES.find((cat) => cat.id === selectedId) || CATEGORIES[0];

  return (
    <section
      id="categories"
      className="bg-[#0B1F33] py-24 sm:py-32 scroll-mt-20"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
            Find Where Your Organisation Fits
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-white leading-[1.1] tracking-tight mb-4">
            Nine ways to <span className="text-[#F5A623]">contribute</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg font-normal">
            Partnership opportunities are open to organisations with relevant
            expertise, networks, programmes, resources or solutions.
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
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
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
                    Submit a Partnership Enquiry
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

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
