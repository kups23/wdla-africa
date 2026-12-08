import Image from "next/image";
import Link from "next/link";

export default function VenueSection() {
  return (
    <section
      id="venue"
      className="relative w-full py-28 sm:py-36 lg:py-44 overflow-hidden"
    >
      {/* Background Image: hotel.png */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hotel.png"
          alt="Glee Hotels, Nairobi, Kenya"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Left-weighted subtle scrim so white & gold typography stays crisp while showing full hotel */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33]/75 via-[#0B1F33]/35 to-transparent" />
      </div>

      {/* Left-Aligned Content Column matching Homepage v3 (PRD-aligned).png */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="max-w-xl">
          <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#F5A623] mb-3">
            THE VENUE
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-tight mb-5">
            <span className="text-[#F5A623]">Glee Hotels</span>
            <br />
            <span className="text-white">Nairobi, Kenya</span>
          </h2>
          <p className="text-white/95 text-lg sm:text-xl lg:text-[21px] leading-[1.48] font-normal max-w-md mb-8">
            A modern venue designed for keynotes, breakout rooms, partner booths, and networking
            moments.
          </p>
          <Link
            href="/venue-and-travel"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-lg inline-flex items-center transition-colors shadow-md"
          >
            VISIT VENUE AND TRAVELS
          </Link>
        </div>
      </div>
    </section>
  );
}
