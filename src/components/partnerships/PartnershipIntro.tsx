import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function PartnershipIntro() {
  return (
    <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
      {/* 1. Bottom-Left Decorative Ring - Positioned at screen edge, cut off by section boundary */}
      <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-16 sm:-bottom-24 lg:-bottom-28 w-[420px] sm:w-[540px] lg:w-[640px] h-[300px] sm:h-[380px] lg:h-[450px] pointer-events-none select-none opacity-85 z-0">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Bottom Left"
          width={640}
          height={450}
          className="w-full h-full object-contain"
        />
      </div>

      {/* 2. Top-Right Inverted Decorative Ring - Positioned at screen edge, cut off by section boundary */}
      <div className="absolute -right-20 sm:-right-28 lg:-right-36 -top-16 sm:-top-24 lg:-top-28 w-[420px] sm:w-[540px] lg:w-[640px] h-[300px] sm:h-[380px] lg:h-[450px] pointer-events-none select-none opacity-85 z-0 rotate-180">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Top Right"
          width={640}
          height={450}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Content Grid */}
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading, Copy, CTA Buttons */}
          <div className="lg:col-span-7 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-neutral-900 leading-[1.12] tracking-tight">
              <span className="text-[#F5A623]">Partner</span> With Us to <br />
              Advance Africa’s <br />
              Education-to-Employment <br />
              Agenda.
            </h2>

            <p className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-xl">
              The summit welcomes different forms of partnership, not only financial sponsorship.
              Bring your research, networks, technology, venue or voice.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="/partnerships/enquiry"
                className="bg-[#F5A623] hover:bg-[#e09419] text-neutral-950 font-bold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md inline-flex items-center gap-2.5 transition-all shadow-md"
              >
                Submit a Partnership Enquiry
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="#categories"
                className="bg-transparent border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-bold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md transition-all inline-flex items-center gap-2"
              >
                Explore the Categories
                <ArrowDown className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Partnership At A Glance Card */}
          <div className="lg:col-span-5 relative z-10 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px] bg-[#CCD5DE] rounded-[28px] p-8 sm:p-10 shadow-sm border border-neutral-300/80">
              <p className="text-xs font-bold text-neutral-800 uppercase tracking-[0.2em] mb-8">
                Partnership at a glance
              </p>

              <div className="space-y-6">
                {/* Milestone 1 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#0B1F33] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    1
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-neutral-900">Nine Categories</h3>
                    <p className="text-xs text-neutral-600 mt-0.5">Choose where you fit</p>
                  </div>
                </div>

                {/* Milestone 2 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#0B1F33] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    2
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-neutral-900">Partner Recognition</h3>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      Recognition that reflects contribution
                    </p>
                  </div>
                </div>

                {/* Milestone 3 */}
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#0B1F33] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-sm">
                    3
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-neutral-900">No sponsorship tiers</h3>
                    <p className="text-xs text-neutral-600 mt-0.5">
                      No gold, silver or platinum tiers
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
