import Image from "next/image";

const STEPS = [
  {
    number: "1",
    title: "Submit your enquiry",
    subtitle: "Takes a few minutes",
  },
  {
    number: "2",
    title: "Confirmation email",
    subtitle: "Sent straight away",
  },
  {
    number: "3",
    title: "Follow-up",
    subtitle: "From the partnerships team",
  },
];

export default function EnquiryIntro() {
  return (
    <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
      {/* 1. Top-Left Decorative Ring - Borrowed from Partnerships Intro bottom-left ring, inverted on Y-axis */}
      <div className="absolute -left-20 sm:-left-28 lg:-left-32 -top-16 sm:-top-24 lg:-top-24 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0 scale-y-[-1]">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Top Left"
          width={620}
          height={430}
          className="w-full h-full object-contain"
        />
      </div>

      {/* 2. Right-Column Top Decorative Ring - Starts at the top of the right column (not pushed off far-right edge) */}
      <div className="absolute right-[10%] sm:right-[14%] lg:right-[15%] -top-20 sm:-top-24 lg:-top-28 w-[340px] sm:w-[440px] lg:w-[520px] h-[260px] sm:h-[320px] lg:h-[380px] pointer-events-none select-none opacity-80 z-0 scale-y-[-1]">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Right Column Top"
          width={520}
          height={380}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Content Grid */}
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading & Intro Copy */}
          <div className="lg:col-span-7 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
              Tell us <span className="text-[#F5A623]">how</span> you’d like <br />
              to help.
            </h2>

            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-700 leading-relaxed font-normal mt-6 max-w-xl">
              Tell us who you are and how your organisation would like to contribute. The
              partnerships team will follow up.
            </p>
          </div>

          {/* Right Column: "WHAT HAPPENS NEXT" Card */}
          <div className="lg:col-span-5 relative z-10 flex justify-center lg:justify-end">
            <div className="w-full max-w-[480px] bg-[#E6E6E6]/90 rounded-[24px] p-8 sm:p-10 shadow-sm">
              <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.18em] mb-7">
                What happens next
              </p>

              <div className="space-y-6">
                {STEPS.map((step) => (
                  <div key={step.number} className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full bg-[#F5A623] text-neutral-950 flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="text-[15px] sm:text-base font-bold text-neutral-900 leading-snug">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-neutral-600 mt-0.5">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
