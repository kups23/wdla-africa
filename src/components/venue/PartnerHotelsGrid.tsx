"use client";

import { useState } from "react";
import Image from "next/image";

interface HotelCard {
  id: string;
  name: string;
  rate: string;
  code: string;
  image: string;
}

const PARTNER_HOTELS: HotelCard[] = [
  {
    id: "argyle-1",
    name: "Argyle Hotel",
    rate: "FROM RWF150 A NIGHT",
    code: "WDLA27",
    image: "/images/venue/part.png",
  },
  {
    id: "radisson-1",
    name: "Radisson Blu Hotel",
    rate: "FROM RWF200 A NIGHT",
    code: "WDLA27",
    image: "/images/venue/part1.png",
  },
  {
    id: "radisson-2",
    name: "Radisson Blu Hotel",
    rate: "FROM RWF200 A NIGHT",
    code: "WDLA27",
    image: "/images/venue/part1.png",
  },
  {
    id: "argyle-2",
    name: "Argyle Hotel",
    rate: "FROM RWF150 A NIGHT",
    code: "WDLA27",
    image: "/images/venue/part.png",
  },
];

export default function PartnerHotelsGrid() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback silently if clipboard API is unavailable
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
      {PARTNER_HOTELS.map((hotel) => {
        const isCopied = copiedId === hotel.id;

        return (
          <article
            key={hotel.id}
            className="bg-white rounded-2xl overflow-hidden shadow-[0_8px_28px_rgba(11,31,51,0.08)] border border-neutral-200/70 flex flex-col"
          >
            {/* Hotel Image (already includes distance badge) */}
            <div className="w-full overflow-hidden">
              <Image
                src={hotel.image}
                alt={hotel.name}
                width={640}
                height={320}
                className="w-full h-auto object-cover block"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Bottom Info + Code Bar */}
            <div className="px-5 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight leading-snug">
                  {hotel.name}
                </h3>
                <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.06em] text-neutral-500 mt-1">
                  {hotel.rate}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="bg-neutral-300/75 text-neutral-700 px-4 py-2.5 rounded-lg text-xs font-medium whitespace-nowrap">
                  Code{" "}
                  <strong className="font-bold text-neutral-950 ml-1">
                    {hotel.code}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(hotel.id, hotel.code)}
                  className="bg-black hover:bg-neutral-800 text-white px-5 py-2.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap min-w-[96px]"
                >
                  {isCopied ? "Copied!" : "Copy Code"}
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
