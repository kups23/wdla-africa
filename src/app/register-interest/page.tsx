import type { Metadata } from "next";
import RegisterInterestFlow from "@/components/register/RegisterInterestFlow";

export const metadata: Metadata = {
  title: "Register Interest | Workforce Deal Lab Africa",
  description:
    "Pre-register your interest for Workforce Deal Lab Africa 2027 (19–21 May 2027, Nairobi).",
};

export default function RegisterInterestPage() {
  return <RegisterInterestFlow />;
}
