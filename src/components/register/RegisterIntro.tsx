import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HOW_IT_WORKS_STEPS = [
  {
    number: "1",
    title: "Register your Interest",
    subtitle: "Takes about two minutes",
  },
  {
    number: "2",
    title: "Receive confirmation",
    subtitle: "By email, straight away",
  },
  {
    number: "3",
    title: "Get programme updates",
    subtitle: "As sessions are confirmed",
  },
  {
    number: "4",
    title: "Registration opens",
    subtitle: "You’ll be told when",
  },
];

export default function RegisterIntro() {
  return (
    <section className="relative bg-white py-24 sm:py-32 overflow-hidden border-b border-neutral-300/80">
      {/* 1. Bottom-Left Decorative Ring - Borrowed from Partnerships intro, cutting off at bottom-left edge */}
      <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-24 sm:-bottom-28 lg:-bottom-32 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Bottom Left"
          width={620}
          height={430}
          className="w-full h-full object-contain"
        />
      </div>

      {/* 2. Top-Right Decorative Ring - Borrowed from Partnerships right-col ring, shifted to top-right edge */}
      <div className="absolute -right-28 sm:-right-36 lg:-right-40 -top-24 sm:-top-28 lg:-top-32 w-[460px] sm:w-[560px] lg:w-[660px] h-[340px] sm:h-[420px] lg:h-[480px] pointer-events-none select-none opacity-85 z-0 rotate-180">
        <Image
          src="/images/partnerships/aboutring.png"
          alt="Decorative Ring Accent Top Right"
          width={660}
          height={480}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Content Grid */}
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Attend Heading, Copy, Dual Buttons */}
          <div className="lg:col-span-7 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-neutral-900 leading-[1.12] tracking-tight">
              <span className="text-[#F5A623] block mb-1">Attend</span>
              Workforce DealLab Africa
            </h2>

            <p className="text-base sm:text-lg lg:text-[19px] text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-xl">
              Register your interest to join the people shaping Africa’s education-to-employment
              landscape, 19–21 May 2027 in Nairobi
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="#register-form"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-bold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md"
              >
                Register Interest
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="#who-can-attend"
                className="bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-bold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg transition-all inline-flex items-center justify-center"
              >
                Who Can Attend
              </Link>
            </div>
          </div>

          {/* Right Column: "HOW IT WORKS" Card */}
          <div className="lg:col-span-5 relative z-10 flex justify-center lg:justify-end">
            <div className="w-full max-w-[480px] bg-[#E6E6E6]/90 rounded-[24px] p-8 sm:p-10 shadow-sm">
              <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.18em] mb-7">
                How it works
              </p>

              <div className="space-y-6">
                {HOW_IT_WORKS_STEPS.map((step) => (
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
