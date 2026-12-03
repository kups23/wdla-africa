import type { Metadata } from "next";
import SolutionsCategoryPage from "@/components/solutions/SolutionsCategoryPage";
import { SOLUTIONS_CATEGORIES } from "@/data/solutionsData";

const config = SOLUTIONS_CATEGORIES["enterprise-and-innovation"];

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
};

export default function EnterpriseAndInnovationPage() {
  return <SolutionsCategoryPage config={config} />;
}
