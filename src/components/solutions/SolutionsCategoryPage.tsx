import { SiteSections } from "@/components/HomeSections";
import Image from "next/image";
import Link from "next/link";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import SolutionsDirectory from "@/components/solutions/SolutionsDirectory";
import Footer from "@/components/Footer";
import type { CategoryPageConfig } from "@/data/solutionsData";

interface SolutionsCategoryPageProps {
  config: CategoryPageConfig;
}

function QuestionsBlock({ questions }: { questions: [string, string, string] }) {
  return (
    <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
            BEFORE YOU APPLY
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[50px] font-bold text-white leading-[1.1] tracking-tight">
            <span className="text-[#F5A623]">Questions</span> this <br />
            category will help <br />
            answer
          </h2>
        </div>

        <div className="lg:col-span-6">
          <div className="border-t border-white/15 divide-y divide-white/15">
            {questions.map((question, idx) => (
              <div key={idx} className="py-4 flex items-start gap-5">
                <span className="text-xs font-mono font-bold text-[#F5A623] pt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  {question}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PresentSolutionCta() {
  return (
    <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24 text-center">
      <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-4">
        <span className="text-[#F5A623]">Present</span> your Solution
      </h2>
      <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-9 font-normal">
        Applications are reviewed against the five Showcase areas.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/solutions/apply-to-exhibit"
          className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all shadow-md"
        >
          Apply to Exhibit
        </Link>
        <Link
          href="/partnerships"
          className="bg-transparent border border-white/80 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all"
        >
          Partner With Us
        </Link>
      </div>
    </div>
  );
}

export default function SolutionsCategoryPage({
  config,
}: SolutionsCategoryPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1">
        <SiteSections page={"solutions/"+config.slug}>
        {/* 1. Hero with custom background, transparent header + hover submenu, title & 3-level breadcrumb */}
        <SolutionsHero
          backgroundImage={config.heroImage}
          titleLines={config.heroTitleLines}
          breadcrumbSubLabel={config.breadcrumbLabel}
          activeSubSlug={config.slug}
        />

        {/* 2. Intro Section with bottom-left & top-right decorative rings + bottom HR divider */}
        <section className="relative bg-white py-24 sm:py-32 overflow-hidden border-b border-neutral-200">
          {/* Bottom-Left Decorative Ring */}
          <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-24 sm:-bottom-28 lg:-bottom-32 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
            <Image
              src="/images/about/aboutring.png"
              alt="Decorative Ring Accent Bottom Left"
              width={620}
              height={430}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Top-Right Decorative Ring */}
          <div className="absolute -right-28 sm:-right-36 lg:-right-40 -top-20 sm:-top-24 lg:-top-28 w-[460px] sm:w-[560px] lg:w-[660px] h-[340px] sm:h-[420px] lg:h-[480px] pointer-events-none select-none opacity-85 z-0 rotate-180">
            <Image
              src="/images/about/aboutring.png"
              alt="Decorative Ring Accent Top Right"
              width={660}
              height={480}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
            <div className="max-w-5xl">
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] xl:text-[50px] font-bold text-neutral-900 leading-[1.12] tracking-tight">
                {config.introHeadingLines?.map((line, lineIdx) => (
                  <span key={lineIdx}>
                    {line.segments.map((seg, segIdx) =>
                      seg.gold ? (
                        <span key={segIdx} className="text-[#F5A623]">
                          {seg.text}
                        </span>
                      ) : (
                        <span key={segIdx}>{seg.text}</span>
                      )
                    )}
                    {lineIdx < (config.introHeadingLines?.length ?? 0) - 1 && (
                      <br className="hidden md:inline" />
                    )}
                    {lineIdx < (config.introHeadingLines?.length ?? 0) - 1 && " "}
                  </span>
                ))}
              </h2>

              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal mt-6 mb-10 max-w-2xl">
                {config.introCopy}
              </p>

              <Link
                href="/solutions/apply-to-exhibit"
                className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center transition-all shadow-md"
              >
                Apply to Exhibit
              </Link>
            </div>
          </div>
        </section>

        {/* 3. THE PROBLEM: Why this category matters */}
        <section className="bg-white py-20 sm:py-24">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-3">
                  THE PROBLEM
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-neutral-900 leading-[1.12] tracking-tight">
                  <span className="text-[#F5A623]">Why</span> this category <br />
                  matters
                </h2>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xl sm:text-2xl lg:text-[28px] text-neutral-900 leading-[1.45] font-normal">
                  {config.problemCopy}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. WHAT WE'RE LOOKING FOR: Solutions that fit this category */}
        <section className="bg-[#0B1F33] text-white">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-20 sm:py-24">
            <div className="max-w-3xl mb-12 sm:mb-14">
              <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
                WHAT WE’RE LOOKING FOR
              </p>
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-tight">
                Solutions that fit this <br />
                <span className="text-[#F5A623]">category</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {config.fitCards.map((card) => (
                <div
                  key={card.title}
                  className="bg-[#394A5A] border border-white/10 rounded-[20px] p-7 sm:p-8 flex flex-col justify-start"
                >
                  <div className="w-11 h-11 mb-5 relative">
                    <Image
                      src={card.icon}
                      alt={card.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-neutral-300 text-sm sm:text-[15px] leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Standard layout: HR + Before You Apply stays inside this navy section before Directory */}
          {!config.directoryBeforeQuestions && (
            <>
              <hr className="border-white/15" />
              <QuestionsBlock questions={config.questions} />
            </>
          )}
        </section>

        {/* 5. DIRECTORY: Browse the Solutions (Empty State across all submenu pages, no filter badges) */}
        <SolutionsDirectory fixedCategory={config.directoryKey} forceEmpty />

        {/* 6. Bottom Dark Navy Section(s):
            - Jobs and Talent: Before You Apply -> HR -> Present your Solution
            - Other 4 pages: Present your Solution */}
        <section className="bg-[#0B1F33] text-white border-b border-white/15">
          {config.directoryBeforeQuestions && (
            <>
              <QuestionsBlock questions={config.questions} />
              <hr className="border-white/15" />
            </>
          )}
          <PresentSolutionCta />
        </section>
        </SiteSections>
      </main>

      {/* 7. Shared Global Footer */}
      <Footer />
    </div>
  );
}
