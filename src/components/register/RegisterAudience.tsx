import Image from "next/image";

const AUDIENCE_CARDS = [
  // Row 1
  {
    icon: "/images/register/audience/gov.png",
    title: "Governments and policymakers",
    description:
      "Policy priorities, system alignment and public-sector partnerships.",
  },
  {
    icon: "/images/register/audience/emp.png",
    title: "Employers and industry leaders",
    description:
      "Skills needs, talent pipelines and working with education providers.",
  },
  {
    icon: "/images/register/audience/uni.png",
    title: "Universities and TVET institutions",
    description: "Employer engagement, curriculum relevance and Partner Labs.",
  },
  {
    icon: "/images/register/audience/tech.png",
    title: "Technology companies and innovators",
    description: "Present solutions and demonstrate what works.",
  },
  // Row 2
  {
    icon: "/images/register/audience/dev.png",
    title: "Development partners and foundations",
    description: "Evidence, impact and strategic partnership opportunities.",
  },
  {
    icon: "/images/register/audience/res.png",
    title: "Researchers and think tanks",
    description: "Contribute research, evidence and expertise.",
  },
  {
    icon: "/images/register/audience/biz.png",
    title: "Entrepreneurs and startups",
    description: "Meet collaborators, partners and potential adopters.",
  },
  {
    icon: "/images/register/audience/yth.png",
    title: "Young professionals and emerging talent",
    description: "Learn, connect and take part in the conversation.",
  },
];

export default function RegisterAudience() {
  return (
    <section
      id="who-can-attend"
      className="bg-[#0B1F33] py-24 sm:py-32 scroll-mt-10"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
            Who can attend
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
            <span className="text-[#F5A623]">Built</span> for the whole <br />
            ecosystem
          </h2>
        </div>

        {/* 2 Rows of 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AUDIENCE_CARDS.map((card) => (
            <div
              key={card.title}
              className="bg-[#153452] rounded-md p-7 sm:p-8 border border-white/5 hover:border-[#F5A623]/40 transition-all duration-200 flex flex-col justify-start"
            >
              <div className="w-8 h-8 relative mb-6 shrink-0">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>

              <h3 className="text-lg sm:text-[19px] font-bold text-white leading-snug tracking-tight mb-3">
                {card.title}
              </h3>

              <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
