import Image from "next/image";

export default function AboutMoreThanConference() {
  return (
    <section className="bg-[#0B1F33] text-white py-24 sm:py-32 overflow-hidden">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Second Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] overflow-hidden aspect-[3/4] shadow-2xl group border border-white/10">
              <Image
                src="/images/about/aboutsecondimage.png"
                alt="Student preparing for workforce"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          {/* Right Column: Eyebrow, Heading, 3 Paragraphs */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              A · ABOUT THE SUMMIT
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-white leading-[1.1] tracking-tight mb-8">
              <span className="text-[#F5A623]">More</span> than a conference
            </h2>

            <div className="space-y-6 text-neutral-300 text-base sm:text-lg leading-relaxed font-normal">
              <p>
                Workforce Deal Lab Africa is a continental education-to-employment solutions summit
                convened by Nanaade. It exists because the move from learning to meaningful work is
                still a significant challenge.
              </p>
              <p>
                Employers are seeking relevant skills, young people are navigating increasingly
                complex labour markets, and education institutions are under pressure to respond to
                changing economic needs.
              </p>
              <p>
                The summit brings these groups together to examine the challenges, share practical
                solutions and advance collaboration. Its ambition is continental, and it is designed
                to keep working after the three days, hosting knowledge, solutions, partnerships and
                outcomes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
