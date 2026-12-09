"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

function navigateBackToFormOrHome(router: ReturnType<typeof useRouter>) {
  if (typeof window !== "undefined") {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    window.close();
    if (!window.closed) {
      router.push("/");
    }
    return;
  }
  router.push("/");
}

export function LegalBackButton() {
  const router = useRouter();

  const handleBack = () => {
    navigateBackToFormOrHome(router);
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-2 text-sm font-medium text-[#0B1F33] hover:text-[#F5A623] transition-colors cursor-pointer print:hidden"
    >
      <ArrowLeft className="w-4 h-4" />
      <span>Back</span>
    </button>
  );
}

export function PrivacyActionButtons() {
  const router = useRouter();

  const handleUnderstand = () => {
    navigateBackToFormOrHome(router);
  };

  const handleDownloadPdf = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="pt-8 pb-4 flex flex-wrap items-center justify-center gap-4 print:hidden">
      <button
        type="button"
        onClick={handleUnderstand}
        className="min-w-[168px] px-8 py-3.5 rounded-xl bg-[#F5A623] hover:bg-[#E09419] text-white text-sm font-medium transition-colors cursor-pointer"
      >
        I Understand
      </button>
      <button
        type="button"
        onClick={handleDownloadPdf}
        className="min-w-[168px] px-8 py-3.5 rounded-xl bg-white border border-[#F5A623] text-[#F5A623] hover:bg-[#F5A623]/5 text-sm font-medium transition-colors cursor-pointer"
      >
        Download PDF
      </button>
    </div>
  );
}
