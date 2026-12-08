import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PLACEHOLDER_SLOTS = Array.from({ length: 5 }, (_, i) => i + 1);

export default function PartnershipSection() {
  return (
    <section
      id="partnerships"
      className="bg-white py-24 sm:py-28 border-t border-neutral-200 text-center"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Headline */}
        <h2 className="text-3xl sm:text-4xl lg:text-[54px] font-bold text-neutral-900 mb-4 tracking-tight">
          Built Through <span className="text-[#F5A623]">Partnership</span>.
        </h2>
        <p className="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto mb-14 sm:mb-16 leading-relaxed font-normal">
          We are developing a carefully aligned group of institutional partners. Approved partners
          will be recognised here as collaborations are confirmed.
        </p>

        {/* 5 Dashed Empty-State Partner Cards matching Empty state for partnerships.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 mb-16 sm:mb-20">
          {PLACEHOLDER_SLOTS.map((slot) => (
            <div
              key={slot}
              className="bg-[#F7F6F1] border border-dashed border-neutral-300 rounded-xl min-h-[155px] sm:min-h-[175px] flex items-center justify-center px-4"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-neutral-600">
                TO BE CONFIRMED
              </span>
            </div>
          ))}
        </div>

        {/* Centered Partnership Opportunities Card */}
        <div className="max-w-[900px] mx-auto border border-neutral-200 bg-white px-7 sm:px-10 py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-left">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-neutral-900 font-bold mb-1.5">
              PARTNERSHIP OPPORTUNITIES
            </p>
            <h3 className="text-base sm:text-lg font-semibold text-neutral-900 tracking-tight">
              Help shape a practical continental platform.
            </h3>
          </div>
          <Link
            href="/partnerships"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-6 py-3.5 rounded-lg transition-all inline-flex items-center gap-2.5 whitespace-nowrap shadow-sm"
          >
            Partner With Us
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
