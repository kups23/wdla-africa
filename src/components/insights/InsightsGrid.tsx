const COMING_SOON_INSIGHTS = [
  {
    title: "Workforce insights",
    description: "Pathways from learning to meaningful work.",
  },
  {
    title: "AI and the future of work",
    description: "How skills systems can respond to changing work.",
  },
  {
    title: "Employer perspectives",
    description: "The skills and partnerships employers look for.",
  },
  {
    title: "Summit announcements",
    description: "Updates on the programme, speakers and partners.",
  },
];

export default function InsightsGrid() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-neutral-950 leading-[1.12] tracking-tight mb-4">
            <span className="text-[#F5A623]">Articles</span> and Announcements.
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal">
            Thinking, evidence and updates on Africa’s education-to-employment transition, from the
            summit and the wider community.
          </p>
        </div>

        {/* Empty State Notice */}
        <p className="text-sm sm:text-base font-bold text-[#0B1F33] mb-7">
          No articles published yet. Here’s what we’ll be covering.
        </p>

        {/* 4 Coming Soon Cards matching Insights empty state */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMING_SOON_INSIGHTS.map((item) => (
            <article
              key={item.title}
              className="bg-[#F7F6F1] px-7 py-8 sm:px-8 sm:py-9 flex flex-col justify-start min-h-[250px]"
            >
              <p className="text-[11px] font-bold text-[#0B1F33] tracking-[0.08em] uppercase mb-5">
                COMING SOON
              </p>
              <h3 className="text-2xl sm:text-[26px] font-normal text-neutral-950 leading-[1.2] tracking-tight mb-4">
                {item.title}
              </h3>
              <p className="text-neutral-600 text-sm leading-relaxed font-normal">
                {item.description}
              </p>
              <div className="w-14 h-[2.5px] bg-[#F5A623] rounded-full mt-6" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
