import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PartnershipCta() {
  return (
    <section id="enquiry" className="bg-[#0B1F33] py-24 sm:py-32 scroll-mt-20">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 text-center max-w-4xl mx-auto">
        {/* Main Headline */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.1] mb-6 text-white">
          Tell Us How You Would Like to{" "}
          <span className="text-[#8EB7AA]">Contribute</span>
        </h2>

        {/* Subtitle */}
        <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-10 font-normal">
          Partnership conversations begin with a short enquiry. Tell us what
          your organisation does, what interests you about WDLA and how you
          might contribute.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <Link
            href="/partnerships/enquiry"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-8 py-4 rounded-md inline-flex items-center gap-2.5 transition-all shadow-md"
          >
            Submit a Partnership Enquiry
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <p className="mt-6 text-sm text-neutral-300">
          For financial sponsorship enquiries, please indicate this in your
          submission so that we can direct your enquiry appropriately.
        </p>
      </div>
    </section>
  );
}
