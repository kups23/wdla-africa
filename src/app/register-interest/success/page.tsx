import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

export const metadata: Metadata = {
  title: "Details Received | Register Interest | Workforce Deal Lab Africa",
  description:
    "Thank you for your interest in Workforce Deal Lab Africa. We have received your details.",
  robots: { index: false, follow: false },
};

export default function RegisterInterestSuccessPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#A3A6A9] flex items-center justify-center px-4 sm:px-8 py-12 overflow-hidden">
      {/* Top Background Hero Image (hero.png) with subtle dark modal overlay */}
      <div className="absolute inset-x-0 top-0 h-[44vh] min-h-[340px] z-0 overflow-hidden">
        <Image
          src="/images/register/hero.png"
          alt="Workforce Deal Lab Africa Venue"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Subtle full-screen backdrop tint over both halves */}
      <div className="absolute inset-0 bg-black/10 z-[1] pointer-events-none" />

      {/* Centered Success Modal Card */}
      <div className="relative z-10 w-full max-w-[830px] bg-white rounded-[24px] px-7 sm:px-14 py-12 sm:py-16 shadow-[0_20px_60px_rgba(11,31,51,0.22)] text-center">
        {/* Top-Right Close Button */}
        <Link
          href="/register-interest"
          aria-label="Close"
          className="absolute top-6 right-6 w-10 h-10 rounded-lg border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </Link>

        {/* Center Green Checkmark Icon (Frame 1752.png) */}
        <div className="flex justify-center mb-6">
          <Image
            src="/images/register/Frame 1752.png"
            alt="Details Received"
            width={100}
            height={100}
            priority
            className="w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] object-contain"
          />
        </div>

        {/* Eyebrow */}
        <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.16em] mb-4">
          DETAILS RECEIVED
        </p>

        {/* Heading (Syne Bold via global h1) */}
        <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-bold text-neutral-950 leading-[1.18] tracking-tight mb-4">
          Thank you for your interest in <br />
          <span className="text-[#F5A623]">Workforce Deal Lab Africa</span>.
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg mx-auto mb-10 font-normal">
          We have received your details and will share relevant updates and opportunities
          as the programme develops.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-lg inline-flex items-center justify-center transition-all shadow-sm min-w-[190px]"
          >
            Back to Homepage
          </Link>
          <Link
            href="/programme"
            className="bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-lg inline-flex items-center justify-center transition-all min-w-[215px]"
          >
            Explore the Programme
          </Link>
        </div>
      </div>
    </div>
  );
}
