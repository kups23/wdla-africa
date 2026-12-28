import Image from "next/image";

interface ReasonCardProps {
  icon: string;
  bgColor: string;
  title: string;
  description: string;
}

const REASONS: ReasonCardProps[] = [
  {
    icon: "/images/partnerships/iconrow.png",
    bgColor: "bg-[#E7F6ED]",
    title: "Contribute to an Important Agenda",
    description:
      "Help advance conversations and practical responses to Africa’s education, skills and workforce challenges.",
  },
  {
    icon: "/images/partnerships/iconrow1.png",
    bgColor: "bg-[#EFF1F4]",
    title: "Engage Key Stakeholders",
    description:
      "Connect with university leaders, employers, policymakers, technology innovators and development partners.",
  },
  {
    icon: "/images/partnerships/iconrow2.png",
    bgColor: "bg-[#FDF2F8]",
    title: "Share Knowledge and Experience",
    description:
      "Bring research, programmes and practical insights to discussions that can inform policy and institutional practice.",
  },
  {
    icon: "/images/partnerships/iconrow3.png",
    bgColor: "bg-[#FEF7EC]",
    title: "Demonstrate Solutions",
    description:
      "Present technologies, services and approaches that can help address education and workforce challenges.",
  },
  {
    icon: "/images/partnerships/iconrow2.png",
    bgColor: "bg-[#FDF2F8]",
    title: "Build Institutional Relationships",
    description:
      "Explore opportunities to work with universities, employers and other organisations beyond the summit.",
  },
  {
    icon: "/images/partnerships/iconrow4.png",
    bgColor: "bg-[#EEF4FF]",
    title: "Support Practical Collaboration",
    description:
      "Help identify opportunities for partnerships, joint initiatives and continued engagement through the WDLA network.",
  },
];

export default function PartnershipReasons() {
  return (
    <section
      id="why-partner"
      className="bg-white py-20 sm:py-28 border-t border-neutral-100 scroll-mt-20"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
            Why Partner with WDLA?
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
            Be part of a <span className="text-[#F5A623]">shared effort</span>{" "}
            to strengthen education-to-employment pathways.
          </h2>
        </div>

        {/* 6 Themed Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {REASONS.map((card, idx) => (
            <div
              key={idx}
              className={`${card.bgColor} rounded-[26px] p-8 sm:p-9 min-h-[250px] flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Card Icon */}
              <div className="w-12 h-12 relative mb-6">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={48}
                  height={48}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 leading-snug tracking-tight mb-2.5">
                  {card.title}
                </h3>
                <p className="text-[15px] sm:text-base text-neutral-600 leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
