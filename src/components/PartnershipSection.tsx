import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

const FOUNDING_PARTNER_CATEGORIES = [
  "Government",
  "Employers",
  "Universities",
  "Technology Companies",
  "Development Partners",
];

export default function PartnershipSection() {
  return (
    <section
      id="partnerships"
      className="bg-white py-24 sm:py-28 border-t border-neutral-200"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Left-Aligned Header matching Empty state for partnerships.png */}
        <div className="mb-10 sm:mb-12 text-left">
          <h2 className="text-3xl sm:text-4xl lg:text-[50px] xl:text-[54px] font-bold text-neutral-950 mb-3.5 tracking-tight">
            BUILT THROUGH <span className="text-[#F5A623]">PARTNERSHIP</span>
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
            WDLA is bringing together institutional, corporate, technology and development
            partners committed to strengthening Africa&apos;s education-to-employment pathways.
          </p>
          <p className="mt-4 text-neutral-600 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
            We welcome organisations interested in contributing expertise, solutions,
            networks and practical collaboration opportunities.
          </p>
          <Link
            href="/partnerships"
            className="mt-6 bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-xl inline-flex items-center gap-2.5 transition-all shadow-sm"
          >
            Explore Partnership Opportunities
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
          <div className="lg:col-span-7 bg-[#E7ECEF] border border-dashed border-[#0B1F33]/55 rounded-[24px] p-7 sm:p-9 lg:p-10 flex flex-col justify-between text-left">
            <div>
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 bg-[#9AA5B1] text-[#0B1F33] text-xs sm:text-[13px] font-semibold px-4 py-2 rounded-full mb-6">
                <Star className="w-3.5 h-3.5 fill-[#0B1F33] text-[#0B1F33]" />
                <span>Founding Partners</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F33] tracking-tight mb-3">
                BECOME A FOUNDING PARTNER
              </h3>
              <p className="text-lg font-bold text-[#0B1F33] mb-3">
                Help shape a practical continental platform.
              </p>
              <p className="text-neutral-800 text-sm sm:text-base lg:text-[17px] leading-relaxed font-normal max-w-2xl mb-7">
                Join us in building a platform that brings African universities, employers and
                innovators together to advance solutions, partnerships and opportunities for the future workforce.
              </p>

              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8">
                {FOUNDING_PARTNER_CATEGORIES.map((label) => (
                  <span
                    key={label}
                    className="bg-white border border-[#0B1F33]/65 text-[#0B1F33] text-xs font-medium px-4 sm:px-5 py-2.5 rounded-full"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <Link
                href="/partnerships/enquiry"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-xl inline-flex items-center gap-2.5 transition-all shadow-sm"
              >
                <span>Enquire About Becoming a Founding Partner</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </div>
          <div className="relative overflow-hidden lg:col-span-5 flex flex-col justify-center rounded-[24px] border border-neutral-300 p-7 sm:p-10 py-20 sm:py-24">
            <Image
              src="/images/about/aboutring.png"
              alt=""
              width={400}
              height={340}
              className="absolute -left-28 -top-24 opacity-80 pointer-events-none"
            />
            <h3 className="relative text-3xl sm:text-4xl xl:text-[54px] font-bold text-neutral-950 leading-[1.1] tracking-tight mb-6">
              Partners <br />
              <span className="text-[#F5A623]">Coming Soon</span>
            </h3>
            <p className="relative text-neutral-600 text-lg sm:text-xl leading-relaxed">
              We&apos;ll introduce our partners here as they confirm their participation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
