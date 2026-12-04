import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const solutionCardsRow1 = [
  {
    num: "01",
    icon: "/images/solutions/home-01.png",
    title: "Education and Skills",
    desc: "Programmes, platforms and approaches that build job-relevant skills.",
    href: "/solutions/education-and-skills",
    bgClass: "bg-[#FEF3DE]",
    borderClass: "border-[#F5A623]",
    numColor: "text-[#F4CA7E]",
    linkColor: "text-[#F5A623]",
  },
  {
    num: "02",
    icon: "/images/solutions/home-02.png",
    title: "Jobs and Talent",
    desc: "Solutions that connect people and employers to talent.",
    href: "/solutions/jobs-and-talent",
    bgClass: "bg-[#DBE7FF]",
    borderClass: "border-[#3B82F6]",
    numColor: "text-[#8DB0F6]",
    linkColor: "text-[#2563EB]",
  },
];

const solutionCardsRow2 = [
  {
    num: "03",
    icon: "/images/solutions/home-03.png",
    title: "AI and Technology",
    desc: "Technologies and tools applied to learning, skills and workforce challenges.",
    href: "/solutions/ai-and-tech",
    bgClass: "bg-[#EFE1F5]",
    borderClass: "border-[#7E228B]",
    numColor: "text-[#B693C4]",
    linkColor: "text-[#7E228B]",
  },
  {
    num: "04",
    icon: "/images/solutions/home-04.png",
    title: "Enterprise and Innovation",
    desc: "Approaches that support entrepreneurship, enterprise growth and new markets.",
    href: "/solutions/enterprise-and-innovation",
    bgClass: "bg-[#FCE0F5]",
    borderClass: "border-[#EB2FBD]",
    numColor: "text-[#F099D9]",
    linkColor: "text-[#EB2FBD]",
  },
];

const solutionCardRow3 = {
  num: "05",
  icon: "/images/solutions/home-05.png",
  title: "University–industry Collaboration",
  desc: "Models that help universities and employers design, teach and hire together.",
  href: "/solutions/university-industry-collab",
  bgClass: "bg-[#D8F3DA]",
  borderClass: "border-[#14A800]",
  numColor: "text-[#7ACF7C]",
  linkColor: "text-[#14A800]",
};

const participationWays = [
  {
    title: "Showcase Exhibitor",
    desc: "Present your solution, programme or technology.",
  },
  {
    title: "Showcase Mobilisation Partner",
    desc: "Help identify and mobilise relevant organisations and innovators.",
  },
  {
    title: "Showcase Infrastructure Partner",
    desc: "Support exhibition facilities, equipment and technical requirements.",
  },
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="bg-white py-24 sm:py-28 border-t border-neutral-200">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Main Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-900 mb-14 leading-[1.1] tracking-tight">
          Discover the Solutions Shaping <br className="hidden md:inline" />
          Africa’s <span className="text-[#F5A623]">Education-to-Employment</span>{" "}
          <br className="hidden md:inline" />
          Landscape.
        </h2>

        {/* Row 1: Cards 01 & 02 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {solutionCardsRow1.map((item) => (
            <div
              key={item.num}
              className={`${item.bgClass} ${item.borderClass} border rounded-[20px] p-7 sm:p-8 flex flex-col justify-between min-h-[225px] transition-transform hover:-translate-y-0.5`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 relative shrink-0">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span
                    className={`${item.numColor} text-4xl sm:text-5xl font-bold tracking-wider leading-none select-none font-heading`}
                  >
                    {item.num}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mb-6 max-w-md">
                  {item.desc}
                </p>
              </div>
              <Link
                href={item.href}
                className={`${item.linkColor} text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start`}
              >
                <span>Area Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Row 2: Cards 03 & 04 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
          {solutionCardsRow2.map((item) => (
            <div
              key={item.num}
              className={`${item.bgClass} ${item.borderClass} border rounded-[20px] p-7 sm:p-8 flex flex-col justify-between min-h-[225px] transition-transform hover:-translate-y-0.5`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 relative shrink-0">
                    <Image
                      src={item.icon}
                      alt={item.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span
                    className={`${item.numColor} text-4xl sm:text-5xl font-bold tracking-wider leading-none select-none font-heading`}
                  >
                    {item.num}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mb-6 max-w-md">
                  {item.desc}
                </p>
              </div>
              <Link
                href={item.href}
                className={`${item.linkColor} text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start`}
              >
                <span>Area Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

        {/* Row 3: Full-Width Card 05 */}
        <div className="mb-14">
          <div
            className={`${solutionCardRow3.bgClass} ${solutionCardRow3.borderClass} border rounded-[20px] p-7 sm:p-8 flex flex-col justify-between min-h-[210px] transition-transform hover:-translate-y-0.5`}
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-12 h-12 relative shrink-0">
                  <Image
                    src={solutionCardRow3.icon}
                    alt={solutionCardRow3.title}
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span
                  className={`${solutionCardRow3.numColor} text-4xl sm:text-5xl font-bold tracking-wider leading-none select-none font-heading`}
                >
                  {solutionCardRow3.num}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2 leading-snug">
                {solutionCardRow3.title}
              </h3>
              <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mb-6 max-w-2xl">
                {solutionCardRow3.desc}
              </p>
            </div>
            <Link
              href={solutionCardRow3.href}
              className={`${solutionCardRow3.linkColor} text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start`}
            >
              <span>Area Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Three Ways to Participate (tight, well-fitted spacing matching mockup) */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-600 font-semibold mb-5">
            THREE WAYS TO PARTICIPATE
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {participationWays.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0B1F33] text-white px-7 py-7 rounded-2xl flex flex-col justify-start"
              >
                <h4 className="text-lg sm:text-xl font-bold text-white mb-2 leading-snug">
                  {item.title}
                </h4>
                <p className="text-neutral-300 text-sm leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/solutions/apply-to-exhibit"
              className="bg-[#F5A623] hover:bg-[#e09419] text-neutral-950 font-bold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md inline-flex items-center gap-2.5 transition-all shadow-md mx-auto"
            >
              Apply to Exhibit
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
