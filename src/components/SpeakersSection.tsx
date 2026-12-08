import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const SPEAKER_PLACEHOLDERS = [
  {
    title: "Practitioners",
    description: "People working directly on the move from education to employment.",
  },
  {
    title: "Researchers",
    description:
      "People studying education-to-employment challenges, with practical experience of them.",
  },
  {
    title: "Institutional Leaders",
    description: "Leaders of institutions with first-hand experience of these challenges.",
  },
];

export default function SpeakersSection() {
  return (
    <section id="speakers" className="bg-white pt-24 sm:pt-28 pb-0">
      <div className="relative overflow-hidden pb-20 sm:pb-24">
        {/* Decorative Rings on Left matching Speakers - Empty state.png */}
        <div className="absolute -left-24 sm:-left-28 bottom-4 sm:bottom-0 w-[340px] sm:w-[440px] h-[300px] sm:h-[380px] pointer-events-none select-none opacity-85 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Accent"
            width={440}
            height={380}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Speakers Coming Soon + Copy + Register Interest */}
            <div className="lg:col-span-5 pt-2">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-neutral-950 leading-[1.1] tracking-tight mb-6">
                Speakers <br />
                <span className="text-[#F5A623]">Coming Soon</span>
              </h2>

              <p className="text-neutral-600 text-lg sm:text-xl leading-relaxed mb-8 max-w-md font-normal">
                We&apos;re putting the lineup together. Register your interest to hear when the
                first speakers are announced.
              </p>

              <Link
                href="/register-interest"
                className="text-base sm:text-lg font-mono font-medium text-[#F5A623] hover:text-[#e09419] inline-flex items-center gap-2 underline underline-offset-4 transition-colors"
              >
                Register Interest
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Right Column: 3 Stacked Coming Soon Speaker Cards */}
            <div className="lg:col-span-7 space-y-5">
              {SPEAKER_PLACEHOLDERS.map((item) => (
                <article
                  key={item.title}
                  className="bg-[#F7F6F1] rounded-2xl px-7 sm:px-9 py-8 sm:py-9"
                >
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0B1F33] mb-3">
                    TO BE ANNOUNCED
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F33] tracking-tight mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed font-normal">
                    {item.description}
                  </p>
                  <div className="w-14 h-[2.5px] bg-[#F5A623] rounded-full mt-5" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Dark Callout Banner */}
      <div className="w-full bg-[#0B1F33] text-white">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h4 className="text-2xl sm:text-3xl font-bold text-white mb-2.5 tracking-tight">
              Speak at Workforce Deal Lab Africa
            </h4>
            <p className="text-neutral-300 text-[15px] max-w-3xl leading-relaxed font-normal">
              Practitioners, researchers and institutional leaders with practical experience of
              education-to-employment challenges are invited to express interest.
            </p>
          </div>
          <Link
            href="/speakers#express-interest-speaker"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.08em] px-8 py-5 whitespace-nowrap inline-flex items-center gap-2.5 transition-all shadow-md self-start md:self-auto rounded-md"
          >
            Express Interest to Speak
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
