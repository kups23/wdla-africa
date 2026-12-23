import { SiteSections } from "@/components/HomeSections";
import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import VolunteerFormSection from "@/components/partnerships/volunteer/VolunteerFormSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Volunteer with Us | Workforce Deal Lab Africa",
  description:
    "Be part of the team bringing Workforce Deal Lab Africa 2027 to life. Apply to volunteer and gain practical experience connecting with leaders across Africa.",
};

const STEPS = [
  {
    number: "1",
    title: "Submit your application",
    subtitle: "Takes a few minutes",
  },
  {
    number: "2",
    title: "Confirmation email",
    subtitle: "Sent straight away",
  },
  {
    number: "3",
    title: "Follow-up",
    subtitle: "From the partnerships team",
  },
];

export default function VolunteerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page="partnerships/volunteer">
        {/* 1. Hero with Hero.png, floating header, title and breadcrumb */}
        <PageHero
          backgroundImage="/images/partnerships/enquiry-hero.png"
          titleLines={["Volunteer with us"]}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Partnerships", href: "/partnerships" },
            { label: "Volunteer with us" },
          ]}
          activeNav="partnerships"
          activeSubSlug="volunteer"
          overlayClassName="bg-[#0B1F33]/25"
        />

        {/* 2. Intro Section: Volunteer at Workforce Deal Lab Africa 2027 + What happens next card + rings */}
        <section className="relative bg-white py-24 sm:py-28 overflow-hidden">
          <div className="absolute -left-20 sm:-left-28 lg:-left-32 -top-16 sm:-top-24 lg:-top-24 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0 scale-y-[-1]">
            <Image
              src="/images/partnerships/aboutring.png"
              alt="Decorative Ring Accent Top Left"
              width={620}
              height={430}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="absolute right-[10%] sm:right-[14%] lg:right-[15%] -top-20 sm:-top-24 lg:-top-28 w-[340px] sm:w-[440px] lg:w-[520px] h-[260px] sm:h-[320px] lg:h-[380px] pointer-events-none select-none opacity-80 z-0 scale-y-[-1]">
            <Image
              src="/images/partnerships/aboutring.png"
              alt="Decorative Ring Accent Right Column Top"
              width={520}
              height={380}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <div className="lg:col-span-6 relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-neutral-900 leading-[1.1] tracking-tight">
                  Volunteer at Workforce <br />
                  Deal Lab Africa 2027
                </h2>

                <p className="mt-6 text-base sm:text-lg text-neutral-700 leading-relaxed font-normal max-w-xl">
                  Be part of the team bringing Workforce Deal Lab Africa to life! We welcome
                  enthusiastic and committed individuals who would like to contribute to the
                  successful delivery of the summit while gaining practical experience, developing
                  new skills and connecting with leaders and organizations across different
                  sectors.
                </p>
              </div>

              <div className="lg:col-span-6 relative z-10 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[640px] sm:pb-20">
                  <div className="relative w-full sm:w-[460px] lg:w-[498px] aspect-[498/332] ml-auto rounded-2xl overflow-hidden shadow-md">
                    <Image
                      src="/images/partnerships/patner.png"
                      alt="Volunteer at Workforce Deal Lab Africa"
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 640px) 100vw, 498px"
                      priority
                    />
                  </div>

                  <div className="relative sm:absolute sm:left-0 sm:bottom-0 -mt-10 sm:mt-0 mx-auto sm:mx-0 w-full max-w-[360px] bg-white rounded-[20px] p-6 sm:p-7 shadow-[0_14px_38px_rgba(11,31,51,0.14)] border border-neutral-200/90 z-20">
                    <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.14em] mb-5">
                      What happens next
                    </p>

                    <div className="space-y-4">
                      {STEPS.map((step) => (
                        <div key={step.number} className="flex items-center gap-3.5">
                          <div className="w-8 h-8 rounded-full bg-[#F5A623] text-neutral-950 flex items-center justify-center font-bold text-xs shrink-0">
                            {step.number}
                          </div>
                          <div>
                            <h3 className="text-sm sm:text-[15px] font-bold text-neutral-900 leading-snug">
                              {step.title}
                            </h3>
                            <p className="text-xs text-neutral-600 mt-0.5">{step.subtitle}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Volunteer Application Form + Good to Know + Confirmation Modal */}
        <VolunteerFormSection />
        </SiteSections>
      </main>

      {/* 4. Shared Global Footer */}
      <Footer />
    </div>
  );
}
