import Image from "next/image";
import Link from "next/link";

export default function InsightsIntro() {
  return (
    <section className="relative bg-white py-24 sm:py-32 overflow-hidden border-b border-neutral-300/80">
      {/* 1. Bottom-Left Decorative Ring - Borrowed from Partnerships Intro, cut off at bottom-left edges */}
      <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-24 sm:-bottom-28 lg:-bottom-32 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Bottom Left"
          width={620}
          height={430}
          className="w-full h-full object-contain"
        />
      </div>

      {/* 2. Top-Right Decorative Ring - Borrowed from Partnerships Intro, positioned at top-right end */}
      <div className="absolute -right-28 sm:-right-36 lg:-right-40 -top-24 sm:-top-28 lg:-top-32 w-[460px] sm:w-[560px] lg:w-[660px] h-[340px] sm:h-[420px] lg:h-[480px] pointer-events-none select-none opacity-85 z-0 rotate-180">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Top Right"
          width={660}
          height={480}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Content */}
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold text-neutral-900 leading-[1.06] tracking-tight">
            Ideas for what <br />
            comes <span className="text-[#F5A623]">next</span>.
          </h2>

          <p className="text-base sm:text-lg lg:text-[19px] text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-xl">
            Thinking, evidence and updates on Africa’s education-to-employment transition, from the
            summit and the wider community.
          </p>

          <Link
            href="#subscribe-insights"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-bold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center transition-all shadow-md"
          >
            Subscribe for Updates
          </Link>
        </div>
      </div>
    </section>
  );
}
