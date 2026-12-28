import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function PartnershipIntro() {
  return (
    <section className="relative bg-white py-24 sm:py-32 overflow-hidden border-b border-neutral-200">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column: Heading, Copy, CTA Buttons */}
          <div className="lg:col-span-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-neutral-900 leading-[1.12] tracking-tight">
              <span className="text-[#F5A623]">Partner</span> With Us to Advance
              Africa’s Education-to-Employment Agenda
            </h2>

            <div className="mt-6 mb-9 space-y-4 text-lg leading-relaxed text-neutral-700">
              <p>
                Workforce Deal Lab Africa brings together universities,
                employers, government, technology companies, innovators and
                development partners to address challenges across education,
                skills and employment.
              </p>
              <p>
                We welcome organisations that want to contribute their
                expertise, research, technology, networks, resources or
                platforms to help make the summit meaningful and advance
                collaboration beyond the event.
              </p>
              <p>
                Partnership is not limited to financial sponsorship. We are
                interested in contributions that bring practical value to the
                summit and its wider objectives.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="/partnerships/enquiry"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md"
              >
                Submit a Partnership Enquiry
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="#categories"
                className="bg-transparent border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.1em] px-7 py-4 rounded-lg transition-all inline-flex items-center gap-2"
              >
                Explore Partnership Opportunities
                <ArrowDown className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Portrait Image (im.png) + Overlapping White Partnership At A Glance Card */}
          <div className="lg:col-span-6 relative z-10 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[550px] pb-4 sm:pb-6">
              {/* Portrait Photo positioned on the right */}
              <div className="relative w-[290px] sm:w-[340px] lg:w-[355px] aspect-[341/510] mx-auto sm:mr-0 sm:ml-auto rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/images/partnerships/im.png"
                  alt="Workforce Deal Lab Africa Partner"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 290px, 355px"
                  priority
                />
              </div>

              {/* Floating White Partnership At A Glance Card overlapping bottom-left of image */}
              <div className="relative sm:absolute sm:left-0 sm:bottom-0 -mt-12 sm:mt-0 mx-auto sm:mx-0 w-full max-w-[345px] bg-white rounded-[20px] p-6 sm:p-7 shadow-[0_14px_38px_rgba(11,31,51,0.14)] border border-neutral-200/90 z-20">
                <p className="text-xs font-bold text-[#0B1F33] uppercase tracking-[0.1em] mb-5">
                  Partnership at a Glance
                </p>

                <div className="space-y-4">
                  {/* Milestone 1 */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#0B1F33] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      1
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F33] leading-snug">
                        Nine Partnership Areas
                      </h3>
                      <p className="text-xs text-[#2C4257]">
                        Different ways for organisations to contribute.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 2 */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#0B1F33] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      2
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F33] leading-snug">
                        Contribution-Based Recognition
                      </h3>
                      <p className="text-xs text-[#2C4257] mt-0.5">
                        Recognition reflects the nature and scope of each agreed
                        contribution.
                      </p>
                    </div>
                  </div>

                  {/* Milestone 3 */}
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-full bg-[#0B1F33] text-white flex items-center justify-center font-bold text-xs shrink-0">
                      3
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#0B1F33] leading-snug">
                        No Fixed Sponsorship Tiers
                      </h3>
                      <p className="text-xs text-[#2C4257] mt-0.5">
                        Partnerships are developed around shared objectives and
                        agreed contributions, not Gold, Silver or Platinum
                        packages.
                      </p>
                    </div>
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
