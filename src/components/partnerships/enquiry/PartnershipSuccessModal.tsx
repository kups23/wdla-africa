"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

interface PartnershipSuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PartnershipSuccessModal({
  open,
  onClose,
}: PartnershipSuccessModalProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F7F7F5] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry submitted"
    >
      {/* Top Full-Width Hero Background Image (Hero.png) */}
      <div className="relative w-full h-[270px] sm:h-[340px] lg:h-[380px] overflow-hidden">
        <Image
          src="/images/partnerships/enquiry-hero.png"
          alt="Workforce Deal Lab Africa"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />
      </div>

      {/* Overlapping Centered Confirmation Card */}
      <div className="px-4 sm:px-6 pb-16">
        <div className="relative z-10 max-w-[780px] mx-auto -mt-32 sm:-mt-40 bg-[#FAF9F6] rounded-[24px] shadow-[0_18px_50px_rgba(11,31,51,0.16)] border border-neutral-200/80 px-6 sm:px-14 py-12 sm:py-16 text-center">
          {/* Top-Right Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close confirmation modal"
            className="absolute top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 rounded-lg border border-neutral-400/70 bg-white hover:bg-neutral-100 text-neutral-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Green Tick Icon (tick.png) */}
          <div className="mb-6 flex justify-center">
            <Image
              src="/images/partnerships/tick.png"
              alt="Success"
              width={80}
              height={80}
              className="w-[74px] h-[74px] sm:w-20 sm:h-20 object-contain"
            />
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-950 leading-[1.2] tracking-tight">
            Thank you for your interest in partnering with{" "}
            <span className="block text-[#F5A623] mt-1">
              Workforce Deal Lab Africa
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg mx-auto mt-4">
            We look forward to exploring how your organisation’s expertise, networks and resources
            can contribute to the summit and its wider objectives.
          </p>

          {/* Bottom Two Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              onClick={onClose}
              className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg transition-colors shadow-sm"
            >
              BACK TO HOMEPAGE
            </Link>
            <Link
              href="/programme"
              onClick={onClose}
              className="bg-white hover:bg-neutral-50 border border-neutral-700 text-neutral-900 font-mono font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg transition-colors"
            >
              EXPLORE THE PROGRAMME
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
