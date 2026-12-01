import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface InsightArticle {
  image: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
}

const BASE_INSIGHTS: InsightArticle[] = [
  {
    image: "/images/beyound.png",
    category: "WORKFORCE INSIGHTS",
    date: "18 SEPTEMBER 2026",
    title: "Beyond credentials: building pathways to meaningful work",
    excerpt:
      "What would it take to build stronger transitions between learning, skills and opportunity across Africa?",
  },
  {
    image: "/images/ai.png",
    category: "AI AND THE FUTURE OF WORK",
    date: "04 SEPTEMBER 2026",
    title: "AI is changing work. Skills systems must change with it.",
    excerpt:
      "A practical look at how institutions can prepare learners and workers for technology-enabled economies.",
  },
  {
    image: "/images/nairobi.png",
    category: "SUMMIT ANNOUNCEMENTS",
    date: "22 AUGUST 2026",
    title: "Why Nairobi is a natural meeting point for workforce innovation",
    excerpt:
      "A city where policy, enterprise, education and an ambitious technology ecosystem meet.",
  },
  {
    image: "/images/nairobi.png",
    category: "EMPLOYER PERSPECTIVES",
    date: "08 AUGUST 2026",
    title: "What employers expect from education institutions",
    excerpt:
      "Employer perspectives on the skills and partnerships that make education more relevant to work.",
  },
];

// Row 1: Cards 1, 2, 3, 4 (exact homepage order)
// Row 2: Cards 3, 4, 1, 2 (last two first, first two last)
// Row 3: Card 2 (single card in first column matching mockup)
const ALL_ARTICLES: InsightArticle[] = [
  BASE_INSIGHTS[0],
  BASE_INSIGHTS[1],
  BASE_INSIGHTS[2],
  BASE_INSIGHTS[3],
  BASE_INSIGHTS[2],
  BASE_INSIGHTS[3],
  BASE_INSIGHTS[0],
  BASE_INSIGHTS[1],
  BASE_INSIGHTS[1],
];

export default function InsightsGrid() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-neutral-900 leading-[1.1] tracking-tight mb-4">
            <span className="text-[#F5A623]">Articles</span> and Announcements.
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
            Thinking, evidence and updates on Africa’s education-to-employment transition, from the
            summit and the wider community.
          </p>
        </div>

        {/* 9 Article Cards in 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-16">
          {ALL_ARTICLES.map((item, idx) => (
            <article key={idx} className="flex flex-col group">
              {/* Thumbnail */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Meta: Bold Category — Muted Date */}
              <p className="text-[11px] font-bold tracking-[0.08em] uppercase mt-5 mb-2.5">
                <span className="text-neutral-900">{item.category}</span>
                <span className="text-neutral-400 font-medium"> — {item.date}</span>
              </p>

              {/* Title (Syne via global h3 rule) */}
              <h3 className="text-xl font-bold text-neutral-900 mb-3 leading-snug group-hover:text-[#F5A623] transition-colors">
                {item.title}
              </h3>

              {/* Excerpt */}
              <p className="text-neutral-500 text-[13px] sm:text-sm leading-relaxed mb-5 flex-1 font-normal">
                {item.excerpt}
              </p>

              {/* Read More */}
              <Link
                href="#subscribe-insights"
                className="text-xs uppercase font-bold tracking-[0.1em] text-neutral-900 inline-flex items-center gap-2 group-hover:text-[#F5A623] transition-colors self-start border-b border-neutral-900 group-hover:border-[#F5A623] pb-1"
              >
                Read More
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
