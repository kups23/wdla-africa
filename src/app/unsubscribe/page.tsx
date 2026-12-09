import type { Metadata } from "next";
import { Suspense } from "react";
import UnsubscribeClient from "@/components/legal/UnsubscribeClient";

export const metadata: Metadata = {
  title: "Unsubscribe | Workforce Deal Lab Africa",
  description: "Manage your Workforce Deal Lab Africa email preferences.",
  robots: { index: false, follow: false },
};

export default function UnsubscribePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#0B1F33] flex items-center justify-center px-6">
          <div className="bg-white rounded-2xl px-8 py-10 text-center max-w-md w-full">
            <p className="text-sm text-neutral-600">Loading your email preferences…</p>
          </div>
        </main>
      }
    >
      <UnsubscribeClient />
    </Suspense>
  );
}
