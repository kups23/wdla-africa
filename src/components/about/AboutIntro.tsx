import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function AboutIntro() {
  return (
    <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
      {/* 1. Bottom-Left Decorative Ring - Positioned at screen edge, cut off by section boundaries */}
      <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-16 sm:-bottom-24 lg:-bottom-28 w-[420px] sm:w-[540px] lg:w-[640px] h-[300px] sm:h-[380px] lg:h-[450px] pointer-events-none select-none opacity-85 z-0">
        <Image
          src="/images/about/aboutring.png"
          alt="Decorative Ring Accent Bottom Left"
          width={640}
          height={450}
          className="w-full h-full object-contain"
        />
      </div>

      {/* 2. Top-Right Inverted Decorative Ring - Positioned at screen edge, cut off by section boundaries */}
      <div className="absolute -right-20 sm:-right-28 lg:-right-36 -top-16 sm:-top-24 lg:-top-28 w-[420px] sm:w-[540px] lg:w-[640px] h-[300px] sm:h-[380px] lg:h-[450px] pointer-events-none select-none opacity-85 z-0 rotate-180">
        <Image
          src="/images/about/aboutring.png"
          alt="Decorative Ring Accent Top Right"
          width={640}
          height={450}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Main Content Grid */}
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading, Copy, Buttons */}
          <div className="lg:col-span-6 relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
              <span className="text-[#F5A623]">About</span> Workforce <br />
              Deal Lab Africa
            </h2>

            <div className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-xl space-y-5">
              <p>
                Across Africa, millions of young people are entering the workforce, while employers are navigating changing skills requirements, technological advances and new forms of work.
              </p>
              <p>
                Universities and training institutions are adapting to these changes, but stronger relationships between education, industry and the wider economy are needed.
              </p>
              <p>Workforce Deal Lab Africa (WDLA) was created to help address this gap.</p>
              <p>
                WDLA is a continental platform bringing together the institutions, businesses, people and solutions shaping Africa’s education-to-employment landscape.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <Link
                href="/register-interest"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md inline-flex items-center gap-2.5 transition-all shadow-md"
              >
                Register Interest
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/#programme"
                className="bg-transparent border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-bold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md transition-all inline-flex items-center gap-2"
              >
                See the Programme
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Workforce Image sitting over the top-right ring */}
          <div className="lg:col-span-6 relative z-10 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[513px] aspect-[513/579] overflow-hidden rounded-[22px] border border-[#F5A623] group drop-shadow-xl">
              <Image
                src="/images/about/workshop-audience.jpg"
                alt="Audience members listening during a workshop"
                fill
                priority
                className="object-cover object-[center_50%] scale-105 group-hover:scale-[1.07] transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 513px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
