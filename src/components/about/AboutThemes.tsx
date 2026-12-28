import Image from "next/image";

const themes = [
  // Row 1
  {
    icon: "/images/about/iconrow.png",
    bg: "bg-[#E7F6ED]",
    title: "Education and Skills",
    desc: "Improving the relevance of education, training and skills development in response to changing workforce needs.",
  },
  {
    icon: "/images/about/iconrow1.png",
    bg: "bg-[#EFF1F4]",
    title: "Jobs and Talent",
    desc: "Strengthening pathways into employment through work readiness, internships, apprenticeships and access to decent work.",
  },
  {
    icon: "/images/about/iconrow2.png",
    bg: "bg-[#FDF2F8]",
    title: "AI and Technology",
    desc: "Exploring how AI and digital technologies can transform learning, skills assessment, career development and the future of work.",
  },
  // Row 2
  {
    icon: "/images/about/iconrow3.png",
    bg: "bg-[#FEF7EC]",
    title: "Enterprise and Innovation",
    desc: "Supporting entrepreneurship, innovation and enterprise development as pathways to economic participation and job creation.",
  },
  {
    icon: "/images/about/iconrow2.png",
    bg: "bg-[#FDF2F8]",
    title: "University–Industry Collaboration",
    desc: "Building practical partnerships between universities and employers in areas such as curriculum development, research, work-based learning and recruitment.",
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
          Five areas, <span className="text-[#F5A623]">one shared agenda.</span>
        </h2>

        <p className="text-neutral-600 text-base sm:text-lg font-normal mb-14 max-w-2xl">
          WDLA focuses on five connected areas that shape the transition from education to employment.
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
