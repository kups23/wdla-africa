import Image from "next/image";

export default function PartnershipRecognition() {
  return (
    <section className="relative bg-white py-24 sm:py-36 overflow-hidden border-t border-neutral-100">
      {/* 1. Bottom-Left Decorative Ring */}
      <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-16 sm:-bottom-24 lg:-bottom-28 w-[420px] sm:w-[540px] lg:w-[640px] h-[300px] sm:h-[380px] lg:h-[450px] pointer-events-none select-none opacity-85 z-0">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Bottom Left"
          width={640}
          height={450}
          className="w-full h-full object-contain"
        />
      </div>

      {/* 2. Top-Right Inverted Decorative Ring */}
      <div className="absolute right-12 sm:right-24 lg:right-32 -top-20 sm:-top-28 lg:-top-32 w-[420px] sm:w-[540px] lg:w-[640px] h-[300px] sm:h-[380px] lg:h-[450px] pointer-events-none select-none opacity-80 z-0 rotate-180">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Top Right"
          width={640}
          height={450}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Content Grid */}
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Heading */}
          <div className="lg:col-span-5 relative z-10">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              Partner recognition
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
              <span className="text-[#F5A623]">Recognition</span> that reflects
              contribution.
            </h2>
          </div>

          {/* Right Column: Paragraphs */}
          <div className="lg:col-span-7 relative z-10 max-w-2xl">
            <p className="text-neutral-900 text-lg sm:text-xl lg:text-[22px] leading-relaxed font-normal mb-8">
              WDLA recognises partners according to the nature and extent of
              their agreed contribution. Recognition may include appropriate
              visibility across summit communications, programme materials, the
              website, event activities and other agreed engagement
              opportunities.
            </p>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed font-normal">
              The form of recognition will be discussed and agreed with each
              partner. We do not use standard Gold, Silver or Platinum
              sponsorship tiers.
            </p>
            <p className="mt-5 text-neutral-600 text-lg">
              Only organisations that have formally agreed to participate and
              approved the use of their name and logo will be presented as WDLA
              partners.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
