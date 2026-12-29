import { SiteSections } from "@/components/HomeSections";
import Link from "next/link";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import SolutionsDirectory from "@/components/solutions/SolutionsDirectory";
import Footer from "@/components/Footer";
import type { CategoryPageConfig } from "@/data/solutionsData";

import { Feature, Highlights } from "@/components/SummitFeatures";
export default function SolutionsCategoryPage({
  config,
}: {
  config: CategoryPageConfig;
}) {
  const apply = (
    <Link
      className="inline-block mt-7 rounded-lg bg-[#F5A623] px-6 py-4 font-bold text-[#0B1F33] hover:bg-amber-300"
      href="/solutions/apply-to-exhibit"
    >
      Apply to Exhibit
    </Link>
  );
  return (
    <>
      <main>
        <SiteSections page={"solutions/" + config.slug}>
          <SolutionsHero
            backgroundImage={config.heroImage}
            titleLines={config.heroTitleLines}
            breadcrumbSubLabel={config.breadcrumbLabel}
            activeSubSlug={config.slug}
          />
          <Feature label="Solutions Showcase" title={config.metaDescription}>
            <p className="mt-6 text-lg leading-relaxed max-w-4xl">
              {config.introCopy}
            </p>
            {apply}
          </Feature>
          <Feature label="The Challenge" title={config.challenge}>
            <p className="mt-6 text-lg leading-relaxed max-w-4xl">
              {config.problemCopy}
            </p>
          </Feature>
          <Feature
            dark
            label="What We’re Looking For"
            title="Solutions that fit this category"
          >
            <Highlights items={config.fitCards} />
            <h3 className="mt-16 mb-6 font-bold text-2xl">
              Questions This Category Will Help Answer
            </h3>
            <ul className="list-disc pl-6 marker:text-[#F5A623] space-y-4 text-lg">
              {config.questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </Feature>
          <SolutionsDirectory
            fixedCategory={config.slug}
            introduction={config.browse}
            forceEmpty
          />
          <Feature
            dark
            label="Solutions Showcase"
            title="Present Your Solution"
          >
            <p className="mt-6 text-lg max-w-4xl leading-relaxed">
              {config.invitation}
            </p>
            {apply}
          </Feature>
        </SiteSections>
      </main>
      <Footer />
    </>
  );
}
