export default function AboutGenderEquality() {
  return (
    <section className="bg-[#F7F4EC] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Top 2-Column Heading & Lead Copy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 sm:mb-16">
          <div className="lg:col-span-6">
            <p className="text-xs font-mono font-semibold text-[#7D9B93] uppercase tracking-[0.14em] mb-4">
              CROSS-CUTTING SUMMIT OBJECTIVE
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[50px] xl:text-[54px] font-bold leading-[1.08] tracking-tight">
              <span className="text-neutral-950">Gender Equality</span>
              <br />
              <span className="text-neutral-950">and </span>
              <span className="text-[#F599D3]">Inclusive</span>
              <br />
              <span className="text-[#F599D3]">Participation</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pt-8">
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal max-w-xl">
              Workforce Deal Lab Africa recognises that education-to-employment pathways do not
              present the same opportunities and challenges for everyone. Women and girls continue
              to face barriers relating to:
            </p>
          </div>
        </div>

        {/* Middle Row: BARRIERS RELATING TO + 3-Row Tilted Pastel Pill Cluster matching About Page.png */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-center gap-6 lg:gap-10 py-4 sm:py-6">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.06em] text-neutral-600 lg:pt-5 shrink-0">
            BARRIERS RELATING TO
          </p>

          <div className="flex flex-col gap-3.5 sm:gap-4">
            {/* Row 1 */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center justify-center rounded-full border border-neutral-800/80 bg-[#FDE8C8] px-6 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900 -rotate-[2.5deg]">
                Access to education and technical skills
              </span>
              <span className="inline-flex items-center justify-center rounded-full border border-neutral-800/80 bg-[#D6E2FF] px-6 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900 rotate-[2.5deg]">
                Digital inclusion
              </span>
            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center justify-center rounded-full border border-neutral-800/80 bg-[#FAD9EE] px-6 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900 -rotate-[2deg]">
                Work-based learning
              </span>
              <span className="inline-flex items-center justify-center rounded-full border border-neutral-800/80 bg-[#D8EED9] px-6 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900">
                Recruitment
              </span>
              <span className="inline-flex items-center justify-center rounded-full border border-neutral-800/80 bg-[#EADAF5] px-6 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900 -rotate-[1.5deg]">
                Career progression
              </span>
            </div>

            {/* Row 3 */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="inline-flex items-center justify-center rounded-full border border-neutral-800/80 bg-[#FDE8C8] px-6 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900">
                Entrepreneurship
              </span>
              <span className="inline-flex items-center justify-center rounded-full border border-neutral-800/80 bg-[#D6E2FF] px-6 sm:px-9 py-3.5 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900 -rotate-[1.5deg]">
                Participation in emerging industries
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Monospace Statement */}
        <p className="text-xs sm:text-sm font-mono text-neutral-600 tracking-wide mt-12 sm:mt-16">
          WDLA will place these issues within the broader conversation on Africa&apos;s workforce
          and economic transformation.
        </p>
      </div>
    </section>
  );
}
