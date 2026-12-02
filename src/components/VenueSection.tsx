import Image from "next/image";

const venueHighlights = [
  {
    title: "Address",
    description: "Glee Hotels, Nairobi, Kenya",
  },
  {
    title: "Access",
    description: "Parking, rideshare drop-off, and public transport nearby",
  },
  {
    title: "Nearby",
    description: "Hotels, restaurants, cafes, and airport access",
  },
];

export default function VenueSection() {
  return (
    <section
      id="venue"
      className="relative w-full py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      {/* Background Image: gleehot.png */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/gleehot.png"
          alt="Glee Hotels, Nairobi, Kenya"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Subtle scrim to keep left white typography crisp while showing full architecture */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33]/65 via-[#0B1F33]/25 to-[#0B1F33]/20" />
      </div>

      {/* Main 2-Column Content */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: THE VENUE eyebrow, Glee Hotels heading, description */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5A623] mb-3">
              THE VENUE
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] tracking-tight mb-5">
              <span className="text-[#F5A623]">Glee Hotels</span>
              <br />
              <span className="text-white">Nairobi, Kenya</span>
            </h2>
            <p className="text-white/95 text-lg sm:text-xl lg:text-[22px] leading-[1.45] font-normal max-w-md">
              A modern venue designed for keynotes, breakout rooms, partner booths, and networking
              moments.
            </p>
          </div>

          {/* Right Column: 3 Stacked Almost-Transparent Glass Cards */}
          <div className="lg:col-span-6 w-full lg:max-w-[550px] lg:ml-auto space-y-5">
            {venueHighlights.map((item) => (
              <div
                key={item.title}
                className="bg-white/40 backdrop-blur-md border border-[#F5A623]/80 rounded-2xl px-7 py-6 shadow-lg transition-all hover:bg-white/50"
              >
                <h3 className="text-lg sm:text-xl font-bold text-[#F5A623] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-neutral-950 text-sm sm:text-[15px] font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
