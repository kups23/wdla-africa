import Image from "next/image";

const themes = [
  // Row 1
  {
    icon: "/images/about/iconrow.png",
    bg: "bg-[#E7F6ED]",
    title: "Education–to–Employment Transitions",
    desc: "How learners move from education and training into work, entrepreneurship and economic participation.",
  },
  {
    icon: "/images/about/iconrow1.png",
    bg: "bg-[#EFF1F4]",
    title: "Skills Development and Employer Demand",
    desc: "Aligning what is taught and trained with what employers need now and next.",
  },
  {
    icon: "/images/about/iconrow2.png",
    bg: "bg-[#FDF2F8]",
    title: "AI, Technology and the Future of Work",
    desc: "What AI, automation and digital transformation mean for jobs, skills and the responsible use of technology.",
  },
  // Row 2
  {
    icon: "/images/about/iconrow3.png",
    bg: "bg-[#FEF7EC]",
    title: "University–Industry Collaboration",
    desc: "Practical models for institutions and employers to design, teach and hire together.",
  },
  {
    icon: "/images/about/iconrow2.png",
    bg: "bg-[#FDF2F8]",
    title: "Youth Employment and Enterprise",
    desc: "Routes into work and enterprise for young people and emerging professionals.",
  },
  {
    icon: "/images/about/iconrow4.png",
    bg: "bg-[#EEF4FF]",
    title: "Workforce Policy, Research and Investment",
    desc: "The policy settings, evidence and investment that sustain workforce progress.",
  },
];

export default function AboutThemes() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Header */}
        <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
          E · KEY AREAS OF FOCUS
        </p>

        <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight mb-3">
          Six themes, <span className="text-[#F5A623]">one conversation</span>
        </h2>

        <p className="text-neutral-600 text-base sm:text-lg font-normal mb-14 max-w-2xl">
          Every session, solution and article is tagged to one of these themes.
        </p>

        {/* 6 Themed Cards Grid (2 rows of 3) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {themes.map((item, idx) => (
            <div
              key={idx}
              className={`${item.bg} rounded-[26px] p-8 sm:p-9 flex flex-col justify-between min-h-[260px] shadow-sm hover:shadow-md transition-shadow`}
            >
              <div>
                {/* Top-Left Icon Badge */}
                <div className="w-12 h-12 rounded-xl mb-6 flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={48}
                    height={48}
                    className="w-11 h-11 object-contain"
                  />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 mb-3.5 leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-neutral-700 text-sm sm:text-[15px] leading-relaxed font-normal mt-4">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
