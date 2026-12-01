"use client";

import Image from "next/image";

interface CategoryCard {
  title: string;
  description: string;
  bgClass: string;
  borderClass: string;
}

const ROW_1_CARDS: CategoryCard[] = [
  {
    title: "General Delegate",
    description: "For anyone with a professional interest in education, skills and employment.",
    bgClass: "bg-[#EBF9ED]",
    borderClass: "border-[#22C55E]",
  },
  {
    title: "Government and Public Sector",
    description: "Ministries, agencies and public institutions.",
    bgClass: "bg-[#EAECEF]",
    borderClass: "border-[#1E293B]",
  },
  {
    title: "Employer and Industry",
    description: "Employers, sector leaders and industry bodies.",
    bgClass: "bg-[#FDF2F8]",
    borderClass: "border-[#EC4899]",
  },
];

const ROW_2_CARDS: CategoryCard[] = [
  {
    title: "Education and Research",
    description: "Universities, TVET institutions and research organisations.",
    bgClass: "bg-[#FEF7EB]",
    borderClass: "border-[#F5A623]",
  },
  {
    title: "Development Partner",
    description: "Development agencies, foundations and funders.",
    bgClass: "bg-[#EDF3FF]",
    borderClass: "border-[#3B82F6]",
  },
];

const ROW_3_CARDS: CategoryCard[] = [
  {
    title: "Youth and Emerging Professional",
    description: "Young professionals and emerging leaders.",
    bgClass: "bg-[#FDF2F8]",
    borderClass: "border-[#EC4899]",
  },
  {
    title: "Media",
    description: "Journalists and Communicators",
    bgClass: "bg-[#EDF3FF]",
    borderClass: "border-[#3B82F6]",
  },
  {
    title: "Technology and Innovation",
    description: "Technology companies, startups and innovators.",
    bgClass: "bg-[#FDF2F8]",
    borderClass: "border-[#EC4899]",
  },
];

interface RegisterCategoriesProps {
  onSelectCategory?: (categoryTitle: string) => void;
}

export default function RegisterCategories({ onSelectCategory }: RegisterCategoriesProps) {
  const handleSelect = (title: string) => {
    onSelectCategory?.(title);
    const formEl = document.getElementById("register-form");
    formEl?.scrollIntoView({ behavior: "smooth" });
  };

  const renderCard = (card: CategoryCard) => (
    <button
      key={card.title}
      type="button"
      onClick={() => handleSelect(card.title)}
      className={`text-left w-full ${card.bgClass} border ${card.borderClass} rounded-[22px] p-7 sm:p-9 min-h-[205px] flex flex-col justify-start transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer`}
    >
      <h3 className="text-xl sm:text-[22px] font-bold text-neutral-900 leading-snug tracking-tight mb-3.5 max-w-[260px]">
        {card.title}
      </h3>
      <p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed font-normal max-w-[320px]">
        {card.description}
      </p>
    </button>
  );

  return (
    <section className="relative bg-white py-20 sm:py-28 overflow-hidden">
      {/* 1. Bottom-Left Decorative Ring - Sitting cleanly behind lower-left card, cut off at edge */}
      <div className="absolute -left-24 sm:-left-32 lg:-left-36 -bottom-24 sm:-bottom-28 lg:-bottom-32 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Bottom Left"
          width={620}
          height={430}
          className="w-full h-full object-contain"
        />
      </div>

      {/* 2. Bottom-Right Single Ring - Inverted version of the top-right ring from previous section */}
      <div className="absolute -right-28 sm:-right-36 lg:-right-40 -bottom-24 sm:-bottom-28 lg:-bottom-32 w-[460px] sm:w-[560px] lg:w-[660px] h-[340px] sm:h-[420px] lg:h-[480px] pointer-events-none select-none opacity-85 z-0 scale-x-[-1]">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Bottom Right"
          width={660}
          height={480}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Content */}
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-12 sm:mb-14">
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-3">
            Registration options
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
            Suggested participation <span className="text-[#F5A623]">categories</span>
          </h2>
        </div>

        {/* 3-Row Asymmetric Grid matching mockup: 3 cards / 2 wider cards / 3 cards */}
        <div className="space-y-6">
          {/* Row 1: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROW_1_CARDS.map(renderCard)}
          </div>

          {/* Row 2: 2 Wider Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ROW_2_CARDS.map(renderCard)}
          </div>

          {/* Row 3: 3 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROW_3_CARDS.map(renderCard)}
          </div>
        </div>
      </div>
    </section>
  );
}
