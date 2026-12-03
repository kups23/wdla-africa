import type { Metadata } from "next";
import SolutionsCategoryPage from "@/components/solutions/SolutionsCategoryPage";
import { SOLUTIONS_CATEGORIES } from "@/data/solutionsData";

const config = SOLUTIONS_CATEGORIES["university-industry-collab"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function UniversityIndustryCollabPage() {
  return <SolutionsCategoryPage config={config} />;
}
