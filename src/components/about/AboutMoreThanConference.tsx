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
                src="/images/about/graduate.jpg"
                alt="Graduate holding a diploma and programme at a graduation ceremony"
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
                Workforce Deal Lab Africa (WDLA) is a continental Education-to-Employment Solutions Summit convened by Nanaade. It responds to a persistent challenge: ensuring that education and skills development lead to meaningful work and economic participation.
              </p>
              <p>
                Employers need relevant skills, young people face changing labour markets, and education institutions must respond to evolving economic and industry needs.
              </p>
              <p>
                WDLA brings these stakeholders together to examine shared challenges, showcase practical solutions and advance partnerships. Its ambition extends beyond the three-day summit, creating opportunities for continued collaboration and follow-through.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
