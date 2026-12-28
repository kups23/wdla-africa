import {
  Landmark,
  Briefcase,
  GraduationCap,
  Cpu,
  Globe,
  Users,
} from "lucide-react";

const attendees = [
  {
    icon: GraduationCap,
    title: "Universities and higher education institutions",
    desc: "Vice-Chancellors, university leaders, faculty, researchers and career services teams.",
  },
  {
    icon: Briefcase,
    title: "Employers and the private sector",
    desc: "CEOs, HR leaders, industry associations and businesses shaping workforce demand.",
  },
  {
    icon: Landmark,
    title: "Government and policymakers",
    desc: "Leaders responsible for education, skills, labour, employment and economic development.",
  },
  {
    icon: Cpu,
    title: "Technology companies and innovators",
    desc: "AI, EdTech, HRTech, digital learning and workforce solution providers.",
  },
  {
    icon: Globe,
    title: "Development and research organisations",
    desc: "Institutions supporting education, skills development, enterprise and employment.",
  },
  {
    icon: Users,
    title: "Young people and emerging entrepreneurs",
    desc: "Students, graduates, young professionals and founders.",
  },
];

export default function WhoShouldAttend() {
  return (
    <section className="bg-[#0B1F33] text-white pt-28 pb-24">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start mb-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.2em] mb-3">WHO SHOULD ATTEND?</p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-bold text-white leading-[1.1] mb-5 tracking-tight">
              Who should be part of the <span className="text-[#F5A623]">conversation</span>?
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xl sm:text-2xl lg:text-[26px] font-normal text-neutral-200 leading-[1.5]">
              WDLA brings together the people and institutions shaping how Africa moves from education to meaningful work.
            </p>
          </div>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {attendees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#173B5E] border border-white/5 p-7 rounded-xl flex flex-col justify-between hover:border-white/20 transition-all min-h-[220px]"
              >
                <div>
                  <Icon className="w-6 h-6 text-[#8EB7AA] mb-5" strokeWidth={1.75} />
                  <h3 className="text-lg font-bold text-white mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-neutral-300 text-[13px] leading-relaxed font-normal">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
