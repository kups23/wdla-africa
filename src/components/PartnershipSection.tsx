import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

const FOUNDING_PARTNER_CATEGORIES = [
  "Government",
  "Employers",
  "Universities",
  "Technology Companies",
  "Development Partners",
];

const PARTNER_LOGO_SLOTS = Array.from({ length: 4 }, (_, i) => i + 1);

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
            Built Through <span className="text-[#F5A623]">Partnership</span>.
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base max-w-xl leading-relaxed font-normal">
            We are developing a carefully aligned group of institutional
            partners. Approved partners will be recognised here as
            collaborations are confirmed.
          </p>
        </div>

        {/* 2-Column Layout matching ui/newupdates/Empty state for partnerships.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
          {/* Left Column: Founding Partners Dashed Card */}
          <div className="lg:col-span-7 bg-[#E7ECEF] border border-dashed border-[#0B1F33]/55 rounded-[24px] p-7 sm:p-9 lg:p-10 flex flex-col justify-between text-left">
            <div>
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 bg-[#9AA5B1] text-[#0B1F33] text-xs sm:text-[13px] font-semibold px-4 py-2 rounded-full mb-6">
                <Star className="w-3.5 h-3.5 fill-[#0B1F33] text-[#0B1F33]" />
                <span>Founding Partners</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F33] tracking-tight mb-3">
                Become A Founding Partner
              </h3>
              <p className="text-neutral-800 text-sm sm:text-base lg:text-[17px] leading-relaxed font-normal max-w-2xl mb-7">
                Shape A Practical Continental Platform. Founding Partners Will
                Be Recognised Here As Collaborations Are Confirmed.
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
                href="/partnerships"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-xl inline-flex items-center gap-2.5 transition-all shadow-sm"
              >
                <span>PARTNER WITH US</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: 2x2 Partner Logo Placeholders Card */}
          <div className="lg:col-span-5 bg-white border border-neutral-300 rounded-[24px] p-6 sm:p-7 flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full">
              {PARTNER_LOGO_SLOTS.map((slot) => (
                <div
                  key={slot}
                  className="bg-[#F7F6F1] border border-dashed border-neutral-400 rounded-2xl min-h-[120px] sm:min-h-[135px] flex items-center justify-center px-4"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-neutral-600">
                    PARTNER LOGO
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
