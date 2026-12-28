import Image from "next/image";

const challengeCards = [
  {
    bg: "bg-[#FDF2F7]",
    iconTop: "/images/about/abouticon1.png",
    iconWatermark: "/images/about/abouticon01.png",
    title: "Skills Development and Employer Demand",
    desc: "Aligning education and training with the skills employers need now and in the future.",
  },
  {
    bg: "bg-[#EEF9F2]",
    iconTop: "/images/about/abouticone2.png",
    iconWatermark: "/images/about/abouticon02.png",
    title: "Education and Industry Alignment",
    desc: "Strengthening relationships between education institutions and employers so that learning responds to real economic and industry needs.",
  },
  {
    bg: "bg-[#F5F0FB]",
    iconTop: "/images/about/abouticon3.png",
    iconWatermark: "/images/about/abouticon03.png",
    title: "Technology and Workforce Transformation",
    desc: "Understanding how AI, automation and digital transformation are changing jobs, skills and the workplace.",
  },
  {
    bg: "bg-[#FEF7EC]",
    iconTop: "/images/about/abouticon4.png",
    iconWatermark: "/images/about/abouticon04.png",
    title: "Transitions into Meaningful Work",
    desc: "Making it easier for people to move from education and training into employment, entrepreneurship and wider economic participation.",
  },
];

export default function AboutChallengeCards() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Header */}
        <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
          B · THE CHALLENGE
        </p>

        <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-bold text-neutral-900 leading-[1.12] tracking-tight mb-4 max-w-4xl">
          <span className="text-[#F5A623]">The challenge</span> is not simply access to education.
          It is what happens next.
        </h2>

        <p className="text-neutral-600 text-base sm:text-lg font-normal mb-14 max-w-2xl">
          Four connected challenges affect the transition from education and training into meaningful work.
        </p>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {challengeCards.map((card, idx) => (
            <div
              key={idx}
              className={`relative ${card.bg} rounded-[28px] p-8 sm:p-9 overflow-hidden flex flex-col justify-between min-h-[300px] shadow-sm hover:shadow-md transition-shadow`}
            >
              {/* Bottom-right Corner Watermark Graphic */}
              <div className="absolute right-0 bottom-0 w-36 h-36 pointer-events-none select-none opacity-90 z-0 translate-x-2 translate-y-2">
                <Image
                  src={card.iconWatermark}
                  alt="Decorative watermark"
                  width={144}
                  height={144}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Card Content */}
              <div className="relative z-10">
                {/* Top-Left Icon Badge */}
                <div className="w-12 h-12 rounded-xl mb-7 flex items-center justify-center">
                  <Image
                    src={card.iconTop}
                    alt={card.title}
                    width={48}
                    height={48}
                    className="w-11 h-11 object-contain"
                  />
                </div>

                <h3 className="text-xl font-bold text-neutral-950 mb-3.5 leading-snug">
                  {card.title}
                </h3>
              </div>

              <p className="relative z-10 text-neutral-700 text-sm leading-relaxed font-normal mt-4">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
