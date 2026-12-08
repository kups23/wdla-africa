import Link from "next/link";
import { ArrowRight } from "lucide-react";

const COMING_SOON_INSIGHTS = [
  {
    title: "Workforce insights",
    description: "Pathways from learning to meaningful work.",
  },
  {
    title: "AI and the future of work",
    description: "How skills systems can respond to changing work.",
  },
  {
    title: "Employer perspectives",
    description: "The skills and partnerships employers look for.",
  },
  {
    title: "Summit announcements",
    description: "Updates on the programme, speakers and partners.",
  },
];

export default function InsightsSection() {
  return (
    <section id="insights" className="bg-white py-24 sm:py-28 border-t border-neutral-200">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="mb-12 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-950 tracking-tight">
            Ideas for what comes <span className="text-[#F5A623]">next.</span>
          </h2>
        </div>

        {/* 4 Coming Soon Cards matching Insights empty state.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {COMING_SOON_INSIGHTS.map((item) => (
            <article
              key={item.title}
              className="bg-[#F7F6F1] px-7 py-8 sm:px-8 sm:py-9 flex flex-col justify-start min-h-[250px]"
            >
              <p className="text-[11px] font-bold text-[#0B1F33] tracking-[0.08em] uppercase mb-5">
                COMING SOON
              </p>
              <h3 className="text-2xl sm:text-[26px] font-normal text-neutral-950 leading-[1.2] tracking-tight mb-4">
                {item.title}
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed font-normal">
                {item.description}
              </p>
              <div className="w-14 h-[2.5px] bg-[#F5A623] rounded-full mt-6" />
            </article>
          ))}
        </div>

        {/* Bottom Centered Register Interest Card */}
        <div className="max-w-[900px] mx-auto border border-neutral-200 bg-white px-7 sm:px-10 py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-left">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-900 font-bold mb-1.5">
              FIRST INSIGHTS ON THE WAY
            </p>
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 tracking-tight">
              Register your interest to hear when we publish.
            </h3>
          </div>
          <Link
            href="/register-interest"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-6 py-3.5 rounded-lg transition-all inline-flex items-center gap-2.5 whitespace-nowrap shadow-sm"
          >
            Register Interest
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
