import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutConvenor() {
  return (
    <section className="bg-[#0B1F33] text-white pt-24 sm:pt-32 pb-0">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Eyebrow and Heading */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              G · THE CONVENOR
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
              Convened by <br className="hidden sm:inline" />
              <span className="text-[#F5A623]">Nanaade</span>
            </h2>
          </div>

          {/* Right Column: Paragraph and Link */}
          <div className="lg:col-span-7">
            <p className="text-neutral-200 text-base sm:text-lg lg:text-[19px] leading-relaxed font-normal">
              Nanaade is the organisation that convenes Workforce DealLab Africa. Nanaade is an
              AI-powered career platform connecting students and jobseekers with opportunities, and
              helping employers and universities find and develop relevant talent. The summit extends
              that mission by bringing the wider ecosystem together. Workforce DealLab Africa has its
              own identity, programme and partners. Nanaade’s role is to convene.
            </p>

            <div className="mt-8">
              <Link
                href="https://nanaade.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5A623] hover:text-[#E09419] underline underline-offset-8 text-base font-bold inline-flex items-center gap-2 transition-colors"
              >
                Visit Nanaade
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Clean Divider Line separating Convenor and CTA section */}
        <div className="border-t border-white/15 mt-20" />
      </div>
    </section>
  );
}
