import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutConvenor() {
  return (
    <section className="bg-[#0B1F33] text-white pt-24 sm:pt-32 pb-0">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Eyebrow and Heading */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              G · THE CONVENOR
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
              Convened by <br className="hidden sm:inline" />
              <span className="text-[#F5A623]">Nanaade</span>
            </h2>
          </div>

          {/* Right Column: About Nanaade Heading, Copy and Link */}
          <div className="lg:col-span-7">
            <h3 className="text-lg sm:text-xl font-bold text-[#F5A623] tracking-tight mb-4">
              About Nanaade
            </h3>

            <div className="space-y-4 text-neutral-200 text-base sm:text-lg lg:text-[19px] leading-relaxed font-normal">
              <p>
                Workforce Deal Lab Africa is an initiative of Nanaade, an African technology
                company incubated at the Harvard Innovation Labs, building AI-powered solutions to
                strengthen the transition from education to employment. Nanaade develops technology
                to improve career guidance, skills assessment, talent development and connections
                between employers and job seekers.
              </p>
              <p>
                Recognizing that technology alone cannot address the broader
                education-to-employment challenge, Nanaade is committed to strengthening
                institutional collaboration, improving alignment between education and industry,
                and advancing solutions that respond to real workforce needs.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="https://nanaade.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5A623] hover:text-[#E09419] underline underline-offset-8 text-base font-bold inline-flex items-center gap-2 transition-colors"
              >
                Visit Nanaade
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Clean Divider Line separating Convenor and CTA section */}
        <div className="border-t border-white/15 mt-20" />
      </div>
    </section>
  );
}
