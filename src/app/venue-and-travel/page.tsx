import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import { SilentHoverYouTubePlayer } from "@/components/venue/YouTubeVideoPlayers";

const NAIROBI_YOUTUBE_VIDEO_ID = "dn7f0EmcR68";

export const metadata: Metadata = {
  title: "Venue & Travel | Workforce Deal Lab Africa",
  description:
    "Plan your visit to Workforce Deal Lab Africa 2027 at Glee Hotel, Nairobi — venue location, getting to Nairobi, visa and entry requirements, and partner hotels.",
};

const THREE_WAYS_CARDS = [
  {
    number: "01",
    title: "By Air",
    subtitle: "28km from Jomo Kenyatta International Airport",
    description:
      "Fly into Nairobi via JKIA, the city’s main international gateway. Glee Nairobi is approximately 28km from the airport, with road transfers connecting you to the venue.",
    image: "/images/venue/byair.jpeg",
  },
  {
    number: "02",
    title: "By Road",
    subtitle: "Direct access via Northern Bypass",
    description:
      "Arriving from within Nairobi or other parts of Kenya? Glee Nairobi is situated along Northern Bypass Road in Runda, offering convenient road connections to different parts of the city.",
    image: "/images/venue/airport.jpeg",
  },
  {
    number: "03",
    title: "Around Nairobi",
    subtitle: "Close to key city destinations",
    description:
      "Located in the leafy Runda neighbourhood, Glee Nairobi is approximately 3.2km from the United Nations Office and a short drive from Village Market.",
    image: "/images/venue/arroundnairobi.jpeg",
  },
];

const VISA_STEPS = [
  {
    number: "01",
    text: "Check entry requirements for your nationality with official government sources.",
  },
  {
    number: "02",
    text: "Check that your passport is valid for your travel dates.",
  },
  {
    number: "03",
    text: "Register your interest so we can reach you with updates.",
  },
  {
    number: "04",
    text: "Apply for any visa or travel authorisation as early as you can, once dates are confirmed.",
  },
];

export default function VenueAndTravelPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="venue-and-travel">
        {/* 1. Hero Section — Autoplay silent 15-second looping YouTube video background */}
        <PageHero
          backgroundImage="/images/venue/venu.png"
          backgroundVideoId={NAIROBI_YOUTUBE_VIDEO_ID}
          backgroundVideoLoopSeconds={15}
          titleLines={["Venue & Travel"]}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Venue & Travel" },
          ]}
          activeNav="venue-and-travel"
          overlayClassName="bg-[#0B1F33]/40"
        />

        {/* 2. Intro Section: Everything you need to plan your visit + 4 staggered stat cards + About rings */}
        <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
          {/* Bottom-Left Decorative Ring (borrowed from About page) */}
          <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-20 sm:-bottom-24 lg:-bottom-28 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
            <Image
              src="/images/about/aboutring.png"
              alt="Decorative Ring Bottom Left"
              width={620}
              height={430}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Top-Right Decorative Ring (borrowed from About page) */}
          <div className="absolute -right-24 sm:-right-32 lg:-right-36 -top-20 sm:-top-24 lg:-top-28 w-[460px] sm:w-[560px] lg:w-[640px] h-[340px] sm:h-[420px] lg:h-[460px] pointer-events-none select-none opacity-85 z-0 rotate-180">
            <Image
              src="/images/about/aboutring.png"
              alt="Decorative Ring Top Right"
              width={640}
              height={460}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
              {/* Left Column */}
              <div className="lg:col-span-6">
                <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-950 leading-[1.08] tracking-tight">
                  Everything you <br />
                  need to <span className="text-[#F5A623]">plan</span> your <br />
                  visit.
                </h2>
                <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal mt-6 max-w-lg">
                  The summit takes place at{" "}
                  <span className="text-[#F5A623] font-medium">Glee Hotel</span> in Nairobi. Here
                  is everything you need to plan your visit: the venue, getting there, entry and
                  visas, where to stay and accessibility.
                </p>
              </div>

              {/* Right Column: Staggered 2x2 Stat Cards positioned lower down relative to left heading */}
              <div className="lg:col-span-6 lg:pt-14">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-[540px] lg:ml-auto">
                  {/* Left Sub-Column */}
                  <div className="space-y-5">
                    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_28px_rgba(11,31,51,0.08)] border border-neutral-100">
                      <p className="text-2xl sm:text-[30px] font-bold text-[#F5A623] tracking-tight leading-tight">
                        1,800
                      </p>
                      <p className="text-sm text-neutral-700 mt-2.5 leading-snug">
                        seats in the main hall
                      </p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_28px_rgba(11,31,51,0.08)] border border-neutral-100">
                      <p className="text-2xl sm:text-[30px] font-bold text-[#F5A623] tracking-tight leading-tight">
                        12 mins
                      </p>
                      <p className="text-sm text-neutral-700 mt-2.5 leading-snug">
                        from the airport by road
                      </p>
                    </div>
                  </div>

                  {/* Right Sub-Column (offset slightly downward matching Venue and Travel.png) */}
                  <div className="space-y-5 sm:mt-8">
                    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_28px_rgba(11,31,51,0.08)] border border-neutral-100">
                      <p className="text-2xl sm:text-[30px] font-bold text-[#F5A623] tracking-tight leading-tight">
                        6
                      </p>
                      <p className="text-sm text-neutral-700 mt-2.5 leading-snug">
                        breakout rooms
                      </p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-[0_8px_28px_rgba(11,31,51,0.08)] border border-neutral-100">
                      <p className="text-2xl sm:text-[30px] font-bold text-[#F5A623] tracking-tight leading-tight">
                        Step-free
                      </p>
                      <p className="text-sm text-neutral-700 mt-2.5 leading-snug">
                        from street to stage
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Location Section (Dark Navy) */}
        <section className="bg-[#0B1F33] text-white py-24 sm:py-28">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-5">
                <p className="text-xs font-mono font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                  LOCATION
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.1] tracking-tight">
                  Ten minutes <br />
                  <span className="text-[#F5A623]">from everything.</span>
                </h2>
                <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-normal mt-6 max-w-md">
                  In the city, a short walk from the metro and the partner hotels. Step-free from
                  the street to every room.
                </p>
                <p className="text-white text-lg sm:text-xl font-medium leading-snug mt-7 max-w-md">
                  Northern Bypass Road, Runda, Nairobi, Kenya
                </p>
              </div>

              {/* Right Column: location.png Map */}
              <div className="lg:col-span-7 flex justify-center lg:justify-end">
                <div className="w-full max-w-[660px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/venue/location.png"
                    alt="Glee Hotel Nairobi location map"
                    width={660}
                    height={520}
                    className="w-full h-auto object-cover block"
                    sizes="(max-width: 1024px) 100vw, 660px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Getting to Nairobi + Full-Width Banner + In three ways */}
        <section className="bg-white py-24 sm:py-28">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
            {/* Top 2-Col Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10 sm:mb-12">
              <div className="lg:col-span-6">
                <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-950 leading-[1.08] tracking-tight">
                  Getting to <br />
                  <span className="text-[#F5A623]">Nairobi.</span>
                </h2>
              </div>
              <div className="lg:col-span-6 lg:pt-2">
                <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal max-w-xl">
                  Nairobi is East Africa’s vibrant business and innovation hub, welcoming visitors
                  from across the world, with its international airport, established transport
                  networks and diverse accommodation options.
                </p>
              </div>
            </div>

            {/* Full-Width Silent YouTube Video with Hover-Only Controls */}
            <SilentHoverYouTubePlayer
              videoId={NAIROBI_YOUTUBE_VIDEO_ID}
              posterSrc="/images/venue/gettingnairobi.png"
              title="Nairobi, Kenya — Getting to Nairobi"
            />

            {/* In three ways */}
            <div className="mt-16 sm:mt-20">
              <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-neutral-950 tracking-tight mb-8">
                In three <span className="text-[#F5A623]">ways</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {THREE_WAYS_CARDS.map((card) => (
                  <article
                    key={card.number}
                    className="bg-white rounded-2xl overflow-hidden border border-[#F5A623]/75 shadow-[0_6px_22px_rgba(11,31,51,0.06)] flex flex-col"
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-6 sm:p-7 flex-1 flex flex-col">
                      <p className="text-lg sm:text-xl font-mono font-medium text-[#F5A623] mb-3">
                        {card.number}
                      </p>
                      <h3 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] font-medium text-[#F5A623] mb-4">
                        {card.subtitle}
                      </p>
                      <p className="text-sm text-neutral-700 leading-relaxed font-normal">
                        {card.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Visa and Entry Section (Dark Navy) */}
        <section className="bg-[#0B1F33] text-white py-24 sm:py-28">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
              {/* Left Column */}
              <div className="lg:col-span-5">
                <p className="text-xs font-mono font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                  VISA AND ENTRY
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.1] tracking-tight">
                  Visas and entry <br />
                  <span className="text-[#F5A623]">requirements</span>
                </h2>
              </div>

              {/* Right Column: 4 Numbered Rows */}
              <div className="lg:col-span-7">
                <div className="divide-y divide-white/15 border-t border-white/15">
                  {VISA_STEPS.map((step) => (
                    <div
                      key={step.number}
                      className="py-5 sm:py-6 flex items-start gap-5 sm:gap-7"
                    >
                      <span className="text-xs font-mono font-bold text-[#F5A623] tracking-widest pt-1 shrink-0">
                        {step.number}
                      </span>
                      <p className="text-sm sm:text-base text-white/90 leading-relaxed font-normal">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Partner Hotels Section (White) */}
        <section className="bg-white py-24 sm:py-28">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
            {/* Top 2-Col Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-950 leading-[1.08] tracking-tight">
                  Partner hotels, <br />
                  <span className="text-[#F5A623]">walking distance.</span>
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal max-w-xl">
                  Rooms are held for attendees at a fixed rate until 1 April. Book with the code
                  and the rate is applied at checkout.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Venue & Hospitality Partners Banner (Dark Navy) */}
        <section className="bg-[#0B1F33] text-white py-24 sm:py-28">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-mono font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                  VENUE AND HOSPITALITY PARTNERS
                </p>
                <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
                  Do you run a <br />
                  hotel <span className="text-[#F5A623]">nearby?</span>
                </h2>
              </div>

              <div className="lg:col-span-6">
                <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal mb-7 max-w-lg">
                  We welcome hospitality partners who can support delegates, from accommodation and
                  catering to transport.
                </p>
                <Link
                  href="/partnerships/enquiry?category=hospitality"
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-xl inline-flex items-center transition-colors shadow-md"
                >
                  PARTNER WITH US
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8. See you at Glee Hotel CTA Band (Black) */}
        <section className="bg-black text-white py-24 sm:py-28 px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white tracking-tight leading-tight">
              See you at <span className="text-[#F5A623]">Glee Hotel.</span>
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mt-4">
              Register your interest to hear first about venue details and when registration opens.
            </p>
            <div className="mt-8">
              <Link
                href="/register-interest"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.14em] px-8 py-4 rounded-xl inline-flex items-center justify-center transition-colors shadow-md"
              >
                REGISTER INTEREST
              </Link>
            </div>
          </div>
        </section>
        </SiteSections>
      </main>

      {/* 9. Shared Global Footer */}
      <Footer />
    </div>
  );
}
