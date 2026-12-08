const leftObjectives = [
  {
    num: "01",
    text: "Strengthen dialogue between education institutions and employers.",
  },
  {
    num: "02",
    text: "Highlight practical approaches to education, training and employment.",
  },
  {
    num: "03",
    text: "Facilitate institutional partnerships and collaboration.",
  },
  {
    num: "04",
    text: "Encourage continued engagement beyond the summit.",
  },
];

const rightObjectives = [
  {
    num: "05",
    text: "Examine emerging workforce trends and skills requirements.",
  },
  {
    num: "06",
    text: "Promote responsible use of technology and AI in workforce development.",
  },
  {
    num: "07",
    text: "Elevate research, evidence and practical experience.",
  },
  {
    num: "08",
    text: "Advance gender equality and women’s economic participation.",
  },
];

export default function AboutGoalAndObjectives() {
  return (
    <section className="bg-[#0B1F33] text-white py-24 sm:py-32">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Part 1: C · Our Goal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              C · OUR GOAL
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white leading-[1.12] tracking-tight">
              <span className="text-[#F5A623]">One platform</span> to examine, share and advance.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <p className="text-neutral-200 text-lg sm:text-xl lg:text-[22px] leading-relaxed font-normal">
              To provide a platform for stakeholders across education, industry, government,
              technology and development to examine workforce challenges, share solutions and advance
              collaboration that strengthens transitions from education to employment.
            </p>
          </div>
        </div>

        {/* Clean Divider Line */}
        <div className="w-full border-t border-white/15 my-16 sm:my-20" />

        {/* Part 2: D · What the summit sets out to do */}
        <div>
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
            D · OBJECTIVES
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-bold text-white leading-[1.12] tracking-tight mb-14">
            What the <span className="text-[#F5A623]">summit</span> sets out to do
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
            {/* Left Column (01 to 04) */}
            <div className="space-y-6">
              {leftObjectives.map((item) => (
                <div
                  key={item.num}
                  className="flex items-start gap-5 border-b border-white/10 pb-5"
                >
                  <span className="text-xs font-mono text-[#F5A623] tracking-widest pt-0.5 w-8 shrink-0">
                    {item.num}
                  </span>
                  <p className="text-neutral-200 text-sm sm:text-base font-normal leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Right Column (05 to 07) */}
            <div className="space-y-6">
              {rightObjectives.map((item) => (
                <div
                  key={item.num}
                  className="flex items-start gap-5 border-b border-white/10 pb-5"
                >
                  <span className="text-xs font-mono text-[#F5A623] tracking-widest pt-0.5 w-8 shrink-0">
                    {item.num}
                  </span>
                  <p className="text-neutral-200 text-sm sm:text-base font-normal leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
