import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function PartnershipCta() {
  return (
    <section id="enquiry" className="bg-[#0B1F33] py-24 sm:py-32 scroll-mt-20">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 text-center max-w-4xl mx-auto">
        {/* Main Headline */}
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.08] mb-6 text-white">
          Tell us how you’d like <br />
          <span className="text-[#8EB7AA]">to help.</span>
        </h2>

        {/* Subtitle */}
        <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-10 font-normal">
          Partnership conversations start with a short enquiry.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <Link
            href="/partnerships/enquiry"
            className="bg-[#F5A623] hover:bg-[#e09419] text-neutral-950 font-bold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md inline-flex items-center gap-2.5 transition-all shadow-md"
          >
            Submit a Partnership Enquiry
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="mailto:contact@workforcedeallab.africa"
            className="bg-transparent border border-white text-white hover:bg-white/10 font-bold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md inline-flex items-center gap-2 transition-all"
          >
            Contact the Team
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
