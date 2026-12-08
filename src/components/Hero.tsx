"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  SlidersHorizontal,
  Users,
  Menu,
  X,
} from "lucide-react";
import ProgrammeDropdown from "@/components/ProgrammeDropdown";
import SolutionsDropdown from "@/components/SolutionsDropdown";
import PartnershipsDropdown from "@/components/PartnershipsDropdown";
import MobileNavDrawer from "@/components/MobileNavDrawer";

const scrollLogos = [
  {
    src: "/images/scroll01.png",
    alt: "Sinus",
    width: 294,
    height: 97,
    sizeClass: "h-9 sm:h-10 md:h-11",
  },
  {
    src: "/images/scrool02.png",
    alt: "Connect",
    width: 346,
    height: 55,
    sizeClass: "h-6 sm:h-[26px] md:h-7",
  },
  {
    src: "/images/scroll03.png",
    alt: "Fuse",
    width: 325,
    height: 152,
    sizeClass: "h-9 sm:h-10 md:h-11",
  },
  {
    src: "/images/scroll04.png",
    alt: "Search",
    width: 370,
    height: 66,
    sizeClass: "h-7 sm:h-8 md:h-9",
  },
  {
    src: "/images/scroll05.png",
    alt: "Hide Design",
    width: 224,
    height: 110,
    sizeClass: "h-9 sm:h-10 md:h-11",
  },
  {
    src: "/images/scroll06.png",
    alt: "Signal",
    width: 306,
    height: 89,
    sizeClass: "h-8 sm:h-9 md:h-10",
  },
];

const marqueeTrackLogos = [...scrollLogos, ...scrollLogos];

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full flex flex-col justify-between overflow-x-clip">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/homeimage.png"
          alt="Workforce Deal Lab Africa Summit Hall"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Subtle Dark Blue Overlay to match mockup */}
        <div className="absolute inset-0 bg-[#0B1F33]/75 via-[#0B1F33]/60 to-[#0B1F33]/90" />
      </div>

      {/* 1. Transparent Header on Hero */}
      <header className="relative z-30 w-full px-4 sm:px-6 lg:px-6 xl:px-10 2xl:px-12 h-20 sm:h-24 flex items-center justify-between gap-2 xl:gap-4">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/dla.svg"
            alt="Workforce Deal Lab Africa"
            width={266}
            height={29}
            priority
            className="h-5 sm:h-6 lg:h-[22px] xl:h-7 2xl:h-8 w-auto max-w-[185px] sm:max-w-none object-contain"
          />
        </Link>

        {/* Center: Navigation Links in White (scales down smoothly on smaller desktops to prevent wrapping) */}
        <nav className="hidden lg:flex items-center lg:gap-3.5 xl:gap-6 2xl:gap-8">
          <Link
            href="/about"
            className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-white/90 hover:text-[#F5A623] transition-colors"
          >
            About
          </Link>
          <ProgrammeDropdown />
          <Link
            href="/speakers"
            className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-white/90 hover:text-[#F5A623] transition-colors"
          >
            Speakers
          </Link>
          <SolutionsDropdown />
          <PartnershipsDropdown />
          <Link
            href="/venue-and-travel"
            className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-white/90 hover:text-[#F5A623] transition-colors"
          >
            Venue and Travel
          </Link>
        </nav>

        {/* Right Action: Register Interest */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href="/register-interest"
            className="bg-[#F5A623] hover:bg-[#e09419] text-neutral-950 font-bold text-[10px] xl:text-[11px] 2xl:text-xs uppercase tracking-[0.06em] xl:tracking-[0.08em] px-3.5 xl:px-5 2xl:px-6 py-2.5 rounded-lg transition-all inline-flex items-center gap-1.5 xl:gap-2 shadow-md whitespace-nowrap"
          >
            Register Interest
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-[#F5A623] transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </header>

      {/* Full-Screen Scrollable Mobile Drawer */}
      <MobileNavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* 2. Hero Center Content */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12 pt-14 sm:pt-16 pb-20 sm:pb-24 text-center">
        {/* Main Headline */}
        <h1 className="text-[clamp(1.5rem,3.6vw,3.35rem)] font-bold text-white tracking-tight leading-[1.12] mb-5 max-w-7xl mx-auto uppercase">
          THE EDUCATION-TO-EMPLOYMENT <br className="hidden sm:inline" />
          SOLUTIONS SUMMIT
        </h1>

        {/* Subtitles */}
        <p className="text-lg sm:text-xl md:text-[22px] font-normal text-white mb-2 tracking-normal">
          Bridging the Education-to-Employment Gap
        </p>
        <p className="text-sm sm:text-base md:text-[17px] text-white/85 mb-10 max-w-3xl mx-auto font-light">
          Turning Workforce Challenges Into Solutions, Partnerships And Impact.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-14">
          <Link
            href="/register-interest"
            className="bg-[#F5A623] hover:bg-[#e09419] text-neutral-950 font-bold text-xs uppercase tracking-[0.1em] px-8 py-3.5 rounded-md transition-all inline-flex items-center gap-2.5 shadow-md"
          >
            Register Interest
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/partnerships"
            className="bg-transparent border border-white text-white hover:bg-white/10 font-bold text-xs uppercase tracking-[0.1em] px-7 py-3.5 rounded-md inline-flex items-center gap-2 transition-all"
          >
            Partner With Us
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/solutions/apply-to-exhibit"
            className="bg-transparent border border-white text-white hover:bg-white/10 font-bold text-xs uppercase tracking-[0.1em] px-7 py-3.5 rounded-md inline-flex items-center gap-2 transition-all"
          >
            Apply to Exhibit
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Frosted Glass Meta Details Bar */}
        <div className="w-full max-w-5xl mx-auto bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15 shadow-2xl text-left">
          {/* Date */}
          <div className="flex items-center gap-3.5 px-3 py-2">
            <div className="w-10 h-10 rounded-xl border border-[#F5A623]/70 bg-black/30 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                DATE
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                19–21 May 2027
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3.5 px-3 py-2 pt-3 lg:pt-2">
            <div className="w-10 h-10 rounded-xl border border-[#F5A623]/70 bg-black/30 flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                LOCATION
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                Nairobi, Kenya
              </p>
            </div>
          </div>

          {/* Format */}
          <div className="flex items-center gap-3.5 px-3 py-2 pt-3 lg:pt-2">
            <div className="w-10 h-10 rounded-xl border border-[#F5A623]/70 bg-black/30 flex items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                FORMAT
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                Three-day summit
              </p>
            </div>
          </div>

          {/* Convenor */}
          <div className="flex items-center gap-3.5 px-3 py-2 pt-3 lg:pt-2">
            <div className="w-10 h-10 rounded-xl border border-[#F5A623]/70 bg-black/30 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-[#F5A623]" />
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[0.1em] text-neutral-400 uppercase">
                CONVENOR
              </p>
              <p className="text-sm sm:text-base font-bold text-white">
                Nanaade
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Gold Scrolling Logos Bar hidden per request */}
      {false && (
      <div className="relative z-10 w-full bg-[#F5A623] h-[68px] sm:h-[76px] md:h-[80px] flex items-center overflow-hidden shadow-inner">
        <div className="flex w-max animate-marquee">
          {/* First track */}
          <div className="flex items-center gap-16 sm:gap-20 md:gap-24 shrink-0 pr-16 sm:pr-20 md:pr-24">
            {marqueeTrackLogos.map((logo, idx) => (
              <div
                key={`track-1-${idx}`}
                className="flex items-center shrink-0"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className={`${logo.sizeClass} w-auto object-contain`}
                />
              </div>
            ))}
          </div>

          {/* Second track for continuous unending loop */}
          <div
            className="flex items-center gap-16 sm:gap-20 md:gap-24 shrink-0 pr-16 sm:pr-20 md:pr-24"
            aria-hidden="true"
          >
            {marqueeTrackLogos.map((logo, idx) => (
              <div
                key={`track-2-${idx}`}
                className="flex items-center shrink-0"
              >
                <Image
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  className={`${logo.sizeClass} w-auto object-contain`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
