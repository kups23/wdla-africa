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
    "Plan your visit to Glee Hotel, Runda, Nairobi, Kenya for Workforce Deal Lab Africa, 19–21 May 2027.",
};

const THREE_WAYS_CARDS = [
  {
    number: "01",
    title: "By Air",
    description:
      "Fly into Jomo Kenyatta International Airport (JKIA), Nairobi. From the airport, delegates can arrange a taxi, pre-booked transfer or other suitable road transport to Glee Hotel.",
    image: "/images/venue/byair.jpeg",
  },
  {
    number: "02",
    title: "By Road",
    description:
      "Glee Hotel is located along Northern Bypass Road in Runda. Delegates travelling from within Nairobi or other parts of Kenya can reach the venue by road.",
    image: "/images/venue/airport.jpeg",
  },
  {
    number: "03",
    title: "Local Transport",
    description:
      "Delegates can use taxis, ride-hailing services or pre-arranged transport for journeys between the airport, accommodation and summit venue. Further guidance on local transport will be shared closer to the event.",
    image: "/images/venue/arroundnairobi.jpeg",
  },
];
const VISA_STEPS = [
  {
    number: "01",
    text: "Check the entry and travel authorisation requirements that apply to their nationality.",
  },
  {
    number: "02",
    text: "Ensure their passport meets Kenya's validity requirements.",
  },
  {
    number: "03",
    text: "Complete any required electronic travel authorisation or visa process in good time.",
  },
  {
    number: "04",
    text: "Keep copies of their travel documents and summit registration details.",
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
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
                <h2 className="font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight">
                  Plan Your Visit to{" "}
                  <span className="text-[#F5A623]">Nairobi</span>
                </h2>
                <div className="space-y-5 text-lg leading-relaxed text-neutral-700">
                  <p>
                    Workforce Deal Lab Africa will take place at Glee Hotel,
                    Runda, Nairobi, Kenya, from 19–21 May 2027.
                  </p>
                  <p>
                    This page provides information to help delegates plan their
                    visit, including the summit venue, travel to Nairobi, entry
                    requirements and accommodation.
                  </p>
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
                    The Venue
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.1] tracking-tight">
                    Glee Hotel, <span className="text-[#F5A623]">Nairobi</span>
                  </h2>
                  <div className="space-y-5 text-neutral-200 leading-relaxed">
                    <p>
                      The summit will be hosted at Glee Hotel, located along
                      Northern Bypass Road in Runda, Nairobi.
                    </p>
                    <p>
                      The venue will host the main conference programme and
                      related summit activities. Further information on event
                      facilities, accessibility, meeting spaces and delegate
                      arrangements will be shared ahead of the summit.
                    </p>
                    <div className="border-l-2 border-[#F5A623] pl-5 space-y-2">
                      <p>
                        <strong>Venue:</strong> Glee Hotel
                      </p>
                      <p>
                        <strong>Location:</strong> Northern Bypass Road, Runda,
                        Nairobi, Kenya
                      </p>
                      <p>
                        <strong>Dates:</strong> 19–21 May 2027
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm font-bold">
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Glee+Hotel+Northern+Bypass+Runda+Nairobi+Kenya"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#F5A623] text-[#0B1F33] hover:bg-amber-400 rounded-lg px-5 py-4"
                      >
                        View Venue Location
                      </a>
                      <a
                        href="https://gleehotelnairobi.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border rounded-lg px-5 py-4 hover:bg-white hover:text-[#0B1F33]"
                      >
                        Visit Glee Hotel
                      </a>
                    </div>
                  </div>
                </div>

                {/* Right Column: Airport route map */}
                <div className="lg:col-span-7 flex justify-center lg:justify-end">
                  <div className="w-full max-w-[660px] rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                      src="/images/venue/jkia-to-glee-hotel.png"
                      alt="Route from Jomo Kenyatta International Airport to Glee Hotel, Nairobi"
                      width={1816}
                      height={871}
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
                  <p className="text-xs font-bold tracking-widest uppercase mb-4">
                    Getting to Nairobi
                  </p>
                  <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-950 leading-[1.08] tracking-tight">
                    Travelling to <span className="text-[#F5A623]">Kenya</span>
                  </h2>
                </div>
                <div className="lg:col-span-6 lg:pt-2">
                  <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal max-w-xl">
                    Nairobi is served by Jomo Kenyatta International Airport
                    (JKIA), Kenya&apos;s main international airport. Delegates
                    travelling from outside Kenya can arrange flights into
                    Nairobi and make onward road arrangements to the summit
                    venue.
                  </p>
                  <p className="mt-5 text-lg text-neutral-700 leading-relaxed">
                    We recommend booking travel early, particularly for
                    international delegates and those travelling as part of
                    institutional or organisational delegations.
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
                <p className="text-xs font-bold tracking-widest uppercase mb-4">
                  Getting to the Venue
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-bold text-neutral-950 tracking-tight mb-8">
                  Travel <span className="text-[#F5A623]">options</span>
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
                    Visas and Entry Requirements
                  </p>
                  <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white leading-[1.1] tracking-tight">
                    Prepare for your travel to{" "}
                    <span className="text-[#F5A623]">Kenya</span>
                  </h2>
                  <p className="mt-6 leading-relaxed text-neutral-200">
                    Entry requirements depend on your nationality and travel
                    circumstances. Delegates should check the latest
                    requirements through official Kenyan government channels
                    before booking or travelling.
                  </p>
                  <p className="mt-6">
                    For official information, visit the{" "}
                    <a
                      className="text-[#F5A623] underline"
                      href="https://www.etakenya.go.ke/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Kenya Electronic Travel Authorisation (eTA) website
                    </a>
                    .
                  </p>
                </div>

                {/* Right Column: 4 Numbered Rows */}
                <div className="lg:col-span-7">
                  <p className="mb-4 font-bold">
                    We recommend that international delegates:
                  </p>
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

          <section className="px-6 py-20 lg:px-12 lg:py-28 text-[#0B1F33]">
            <div className="grid lg:grid-cols-2 gap-10">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase mb-4">
                  Accommodation
                </p>
                <h2 className="text-4xl sm:text-5xl font-bold">
                  Where to stay in{" "}
                  <span className="text-[#F5A623]">Nairobi</span>
                </h2>
              </div>
              <div className="space-y-4 text-lg leading-relaxed text-neutral-700">
                <p>
                  Delegates can choose from a range of accommodation options in
                  Nairobi, including hotels close to the summit venue and in
                  other parts of the city.
                </p>
                <p>
                  WDLA is engaging with hospitality providers to explore
                  suitable accommodation arrangements and rates for delegates.
                  Details of any confirmed hotel arrangements, booking
                  instructions and applicable rates will be published here.
                </p>
                <p>
                  Delegates are encouraged to make accommodation arrangements
                  early, particularly if travelling as part of a group.
                </p>
              </div>
            </div>
            <div className="grid gap-6 lg:grid-cols-2 mt-16">
              <article className="bg-[#F7F6F1] rounded-2xl p-7 sm:p-10 space-y-4 leading-relaxed">
                <p className="text-xs font-bold tracking-widest uppercase mb-4">
                  Hospitality and Delegate Support
                </p>
                <h3 className="text-3xl font-bold">Making your visit easier</h3>
                <p>
                  We are working to provide practical information and support to
                  help delegates plan their stay in Nairobi.
                </p>
                <p>Updates will include:</p>
                <ul className="list-disc pl-5 space-y-2 marker:text-[#F5A623]">
                  <li>
                    Confirmed accommodation options and applicable delegate
                    rates.
                  </li>
                  <li>Information on airport transfers and local transport.</li>
                  <li>Venue access and arrival arrangements.</li>
                  <li>Guidance for international delegates.</li>
                  <li>
                    Contact details for travel and accommodation enquiries.
                  </li>
                </ul>
              </article>
              <article className="bg-[#E7F6ED] rounded-2xl p-7 sm:p-10 space-y-4 leading-relaxed">
                <p className="text-xs font-bold tracking-widest uppercase mb-4">
                  Accessibility
                </p>
                <h3 className="text-3xl font-bold">
                  Planning an accessible visit
                </h3>
                <p>
                  We want delegates to be able to participate comfortably in the
                  summit. Information about venue access, facilities and any
                  specific accessibility arrangements will be shared following
                  confirmation with the venue.
                </p>
                <p>
                  Delegates with accessibility requirements are encouraged to{" "}
                  <a
                    className="underline"
                    href="mailto:info@wdlafrica.org"
                  >
                    contact the WDLA team
                  </a>{" "}
                  ahead of the event so that we can discuss arrangements.
                </p>
              </article>
            </div>
          </section>

          {/* 7. Venue & Hospitality Partners Banner (Dark Navy) */}
          <section className="bg-[#0B1F33] text-white py-24 sm:py-28">
            <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-6">
                  <p className="text-xs font-mono font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                    Hospitality Partners
                  </p>
                  <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
                    Interested in supporting{" "}
                    <span className="text-[#F5A623]">
                      delegate hospitality?
                    </span>
                  </h2>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal mb-7 max-w-lg">
                    WDLA welcomes discussions with hotels and hospitality
                    providers interested in supporting the summit through
                    accommodation, catering, transport and related services.
                  </p>
                  <Link
                    href="/partnerships#categories"
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-xl inline-flex items-center transition-colors shadow-md"
                  >
                    Explore Partnership Opportunities
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 8. See you at Glee Hotel CTA Band (Black) */}
          <section className="bg-black text-white py-24 sm:py-28 px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-bold text-white tracking-tight leading-tight">
                See You in <span className="text-[#F5A623]">Nairobi</span>
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed mt-4">
                We look forward to welcoming delegates, speakers, partners and
                exhibitors to Workforce Deal Lab Africa.
              </p>
              <p className="mb-8 text-lg text-neutral-300">
                Register your interest to receive updates on the venue, travel
                arrangements, accommodation and summit registration.
              </p>
              <div className="mt-8">
                <Link
                  href="/register-interest"
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.14em] px-8 py-4 rounded-xl inline-flex items-center justify-center transition-colors shadow-md"
                >
                  Register Your Interest
                </Link>
              </div>
              <p className="mt-8 text-neutral-300">
                For venue and travel enquiries, contact the WDLA team at{" "}
                <a
                  className="underline text-[#F5A623] break-words"
                  href="mailto:info@wdlafrica.org"
                >
                  info@wdlafrica.org
                </a>
                .
              </p>
            </div>
          </section>
        </SiteSections>
      </main>

      {/* 9. Shared Global Footer */}
      <Footer />
    </div>
  );
}
