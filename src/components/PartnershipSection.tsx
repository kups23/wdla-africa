import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const partnerLogosRow1 = [
  { src: "/images/01.png", alt: "tvdigital", width: 214, height: 71 },
  { src: "/images/02.png", alt: "changes", width: 231, height: 69 },
  { src: "/images/03.png", alt: "FINANCE", width: 186, height: 64 },
  { src: "/images/04.png", alt: "compact", width: 212, height: 51 },
  { src: "/images/05.png", alt: "Makton", width: 169, height: 39 },
];

const partnerLogosRow2 = [
  { src: "/images/06.png", alt: "Oklae", width: 198, height: 46 },
  { src: "/images/07.png", alt: "Geotel", width: 179, height: 51 },
  { src: "/images/08.png", alt: "Majaeo", width: 206, height: 55 },
  { src: "/images/09.png", alt: "JACKOE", width: 178, height: 55 },
  { src: "/images/10.png", alt: "Versa", width: 196, height: 50 },
];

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
        <p className="text-neutral-600 text-sm sm:text-base max-w-xl mx-auto mb-16 leading-relaxed font-normal">
          We are developing a carefully aligned group of institutional partners. Approved partners
          will be recognised here as collaborations are confirmed.
        </p>

        {/* 2 Rows of 5 Partner Logos filling full responsive row width with minimal side padding */}
        <div className="space-y-10 sm:space-y-14 mb-20 w-full px-0 sm:px-2">
          {/* Row 1: 01 to 05 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 items-center justify-items-center">
            {partnerLogosRow1.map((logo, idx) => (
              <div
                key={`row1-${idx}`}
                className="w-full flex items-center justify-center py-2"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="w-full max-w-[185px] sm:max-w-[215px] lg:max-w-[240px] h-auto max-h-[78px] object-contain hover:scale-105 transition-transform"
                />
              </div>
            ))}
          </div>

          {/* Row 2: 06 to 10 */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 lg:gap-10 items-center justify-items-center">
            {partnerLogosRow2.map((logo, idx) => (
              <div
                key={`row2-${idx}`}
                className="w-full flex items-center justify-center py-2"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="w-full max-w-[185px] sm:max-w-[215px] lg:max-w-[240px] h-auto max-h-[78px] object-contain hover:scale-105 transition-transform"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Centered Partnership Opportunities Card (not full width, matching PRD mockup) */}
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
