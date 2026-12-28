import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const LEFT_COLUMN_SPEAKERS = [
  {
    title: "Practitioners",
    description:
      "People working directly on the move from education to employment.",
  },
  {
    title: "Researchers",
    description:
      "People studying education-to-employment challenges, with practical experience of them.",
  },
];

const RIGHT_COLUMN_SPEAKERS = [
  {
    title: "Institutional Leaders",
    description:
      "Leaders of institutions with first-hand experience of these challenges.",
  },
  {
    title: "Keynote speakers",
    description: "Opening and plenary voices on Africa’s workforce future",
  },
];

export default function SpeakersSection() {
  return (
    <section id="speakers" className="bg-white pt-24 sm:pt-28 pb-0">
      <div className="relative overflow-hidden pb-20 sm:pb-24">
        {/* Top-Left Decorative Rings matching Speakers - Empty state.png */}
        <div className="absolute -left-24 sm:-left-28 -top-20 sm:-top-24 w-[320px] sm:w-[400px] h-[280px] sm:h-[340px] pointer-events-none select-none opacity-80 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Accent"
            width={400}
            height={340}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Speaker announcements */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-neutral-600 mb-3">
                SPEAKERS AND CONTRIBUTORS
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[54px] font-bold text-neutral-950 leading-[1.1] tracking-tight mb-6">
                Voices shaping Africa&apos;s education and{" "}
                <span className="text-[#F5A623]">workforce future.</span>
              </h2>

              <p className="text-neutral-600 text-lg sm:text-xl leading-relaxed mb-4 max-w-lg font-normal">
                WDLA will bring together business leaders, university leaders, policymakers,
                researchers, practitioners and innovators from across Africa and beyond.
              </p>
              <p className="text-neutral-600 text-lg sm:text-xl leading-relaxed mb-9 max-w-lg font-normal">
                The first speakers and contributors will be announced soon.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/register-interest"
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-xl inline-flex items-center justify-center transition-all shadow-sm"
                >
                  Register Your Interest for Speaker Announcements →
                </Link>
                <Link
                  href="/speakers?mode=nominate#express-interest-speaker"
                  className="bg-white hover:bg-[#0B1F33] text-neutral-900 hover:text-white border border-neutral-800 font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-xl inline-flex items-center justify-center transition-all"
                >
                  NOMINATE A SPEAKER
                </Link>
              </div>
            </div>

            {/* Right Column: 2x2 Staggered Speaker Placeholder Cards (not on same horizontal line) */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start max-w-[560px] lg:ml-auto">
                {/* Left Sub-Column */}
                <div className="space-y-6">
                  {LEFT_COLUMN_SPEAKERS.map((item) => (
                    <article
                      key={item.title}
                      className="bg-[#F7F6F1] rounded-2xl px-7 py-8 sm:py-9 min-h-[250px] flex flex-col justify-start"
                    >
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-[#0B1F33] mb-3.5">
                        TO BE ANNOUNCED
                      </p>
                      <h3 className="text-xl font-bold text-[#0B1F33] leading-snug tracking-tight mb-3.5">
                        {item.title}
                      </h3>
                      <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>

                {/* Right Sub-Column (staggered downward matching Speakers - Empty state.png) */}
                <div className="space-y-6 sm:mt-10 lg:mt-12">
                  {RIGHT_COLUMN_SPEAKERS.map((item) => (
                    <article
                      key={item.title}
                      className="bg-[#F7F6F1] rounded-2xl px-7 py-8 sm:py-9 min-h-[250px] flex flex-col justify-start"
                    >
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-[#0B1F33] mb-3.5">
                        TO BE ANNOUNCED
                      </p>
                      <h3 className="text-xl font-bold text-[#0B1F33] leading-snug tracking-tight mb-3.5">
                        {item.title}
                      </h3>
                      <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Dark Callout Banner */}
      <div className="w-full bg-[#0B1F33] text-white">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F5A623] mb-3">
              SPEAK AT WORKFORCE DEAL LAB AFRICA
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2.5 tracking-tight">
              Bring your experience to the conversation.
            </h3>
            <p className="text-neutral-300 text-[15px] max-w-3xl leading-relaxed font-normal">
              We welcome expressions of interest from practitioners, researchers, business
              leaders and institutional leaders with relevant experience in education,
              skills development, technology, employment and workforce transformation.
            </p>
          </div>
          <Link
            href="/speakers#express-interest-speaker"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.08em] px-8 py-5 whitespace-nowrap inline-flex items-center gap-2.5 transition-all shadow-md self-start md:self-auto rounded-md"
          >
            Express Interest in Speaking
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
