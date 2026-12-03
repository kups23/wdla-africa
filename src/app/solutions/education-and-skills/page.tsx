import type { Metadata } from "next";
import SolutionsCategoryPage from "@/components/solutions/SolutionsCategoryPage";
import { SOLUTIONS_CATEGORIES } from "@/data/solutionsData";

const config = SOLUTIONS_CATEGORIES["education-and-skills"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function EducationAndSkillsPage() {
  return <SolutionsCategoryPage config={config} />;
}
