"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import mechanics from "../../public/images/auto-mechanics.jpg";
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

// Event start: Wednesday, 19 May 2027 at 07:00 EAT (Nairobi, UTC+3)
const SUMMIT_START_SEC = Math.floor(Date.UTC(2027, 4, 19, 4, 0, 0) / 1000);

function subscribeEverySecond(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 1000);
  return () => window.clearInterval(id);
}

function getNowSecond(): number {
  return Math.floor(Date.now() / 1000);
}

function getCountdownParts(nowSec: number | null) {
  if (nowSec === null) {
    return [
      { value: "--", label: "DAYS" },
      { value: "--", label: "HOURS" },
      { value: "--", label: "MINUTES" },
      { value: "--", label: "SECONDS" },
    ];
  }

  const remaining = Math.max(0, SUMMIT_START_SEC - nowSec);
  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  return [
    { value: String(days), label: "DAYS" },
    { value: String(hours).padStart(2, "0"), label: "HOURS" },
    { value: String(minutes).padStart(2, "0"), label: "MINUTES" },
    { value: String(seconds).padStart(2, "0"), label: "SECONDS" },
  ];
}

export default function Hero({block}:{block?:import("@/lib/admin/model").Block}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const nowSec = useSyncExternalStore(
    subscribeEverySecond,
    getNowSecond,
    () => null,
  );
  const countdownItems = getCountdownParts(nowSec);

  const heroImage = block?.image || "/images/about/no-jobs.jpg";
  const showSlideshow = heroImage === "/images/about/no-jobs.jpg";
  const slides = [
    { src: heroImage, position: "50% 50%" },
    { src: "/images/school-learning.jpg", position: "50% 59%" },
    { src: "/images/solo-graduate.jpg", position: "50% 5%" },
    { src: mechanics.src, position: "62% 50%" },
  ];
  const [activeSlide, setActiveSlide] = useState(0);
  const [loaded, setLoaded] = useState<number[]>([]);
  const nextSlide = (activeSlide + 1) % slides.length;
  const ready = loaded.includes(activeSlide) && loaded.includes(nextSlide);

  useEffect(() => {
    if (!showSlideshow || !ready || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActiveSlide(nextSlide), 5000);
    return () => window.clearTimeout(timer);
  }, [showSlideshow, ready, nextSlide]);

  return (
    <div className="relative w-full flex flex-col justify-between overflow-x-clip">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#020d21]">
        <div className={showSlideshow
          ? "absolute right-0 top-16 w-full aspect-[1/0.84] sm:w-[50%] sm:top-20 [mask-image:linear-gradient(transparent,black_12%,black_48%,transparent_92%)] sm:[mask-image:linear-gradient(transparent,black_28%,black_65%,transparent)]"
          : "absolute inset-0"}>
          {(showSlideshow ? slides : slides.slice(0, 1)).map(({ src, position }, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              priority={index === 0}
              unoptimized={src === mechanics.src}
              loading={index === 0 ? undefined : "eager"}
              sizes={showSlideshow ? "(max-width: 639px) 100vw, 50vw" : "100vw"}
              onLoad={() => setLoaded(prev => prev.includes(index) ? prev : [...prev, index])}
              className="object-cover motion-safe:transition-opacity motion-safe:duration-700"
              style={{
                objectPosition: position,
                filter: src === mechanics.src ? "contrast(1.07) brightness(1.06)" : undefined,
                opacity: !showSlideshow || index === activeSlide ? 1 : 0,
              }}
            />
          ))}
        </div>
        {showSlideshow && (
          <div className="absolute inset-0 hidden sm:block bg-[linear-gradient(to_right,#020d21_50%,rgba(2,13,33,0.84)_57%,rgba(2,13,33,0.12)_68%,transparent_79%)]" />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,31,51,0.35),rgba(11,31,51,0.18)_25%,rgba(11,31,51,0.22)_65%,rgba(11,31,51,0.3))]" />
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
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-[10px] xl:text-[11px] 2xl:text-xs uppercase tracking-[0.06em] xl:tracking-[0.08em] px-3.5 xl:px-5 2xl:px-6 py-2.5 rounded-lg transition-all inline-flex items-center gap-1.5 xl:gap-2 shadow-md whitespace-nowrap"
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

      {/* 2. Hero Content — Left-Aligned matching Homepage.png */}
      <div className={`relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12 ${showSlideshow ? "pt-[60vw]" : "pt-[calc(48vw-2rem)]"} sm:pt-16 pb-14 sm:pb-16 text-left`}>
        {/* Eyebrow */}
        <p className="text-[11px] sm:text-xs font-semibold text-[#F5A623] uppercase tracking-[0.14em] mb-4 sm:max-w-[58vw]">
          THE EDUCATION-TO-EMPLOYMENT SOLUTIONS SUMMIT
        </p>

        {/* Main Headline */}
        <h1 className="text-[clamp(1.85rem,4.2vw,3.75rem)] font-bold text-white tracking-tight leading-[1.08] mb-5 sm:max-w-[60vw] xl:max-w-[min(60vw,56rem)] uppercase">
          {block?.title || <>BRIDGING THE EDUCATION- <br className="hidden sm:inline" />
          TO-EMPLOYMENT GAP</>}
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-[21px] text-white/95 mb-8 sm:max-w-[min(58vw,42rem)] font-normal leading-relaxed">
          {block?.description || "Turning Workforce Challenges Into Solutions, Partnerships And Impact."}
        </p>

        {/* CTA Row */}
        <div className="flex flex-wrap items-center gap-6 sm:gap-8 mb-10 sm:mb-12">
          <Link
            href={block?.href || "/register-interest"}
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-lg transition-all inline-flex items-center gap-2.5 shadow-md"
          >
            {block?.button || "Register Interest"}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/partnerships"
            className="text-white hover:text-[#F5A623] font-semibold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors"
          >
            <span className="underline underline-offset-4">Partner With Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/solutions/apply-to-exhibit"
            className="text-white hover:text-[#F5A623] font-semibold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors"
          >
            <span className="underline underline-offset-4">Apply to Exhibit</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Live Countdown Timer (Days, Hours, Minutes, Seconds) matching countdown.png */}
        <div
          className="mb-10 sm:mb-12 flex flex-wrap items-center gap-3 sm:gap-4"
          aria-label="Countdown to Workforce Deal Lab Africa 2027"
        >
          {countdownItems.map((item) => (
            <div
              key={item.label}
              className="w-[74px] h-[78px] sm:w-[84px] sm:h-[88px] rounded-xl border border-[#F5A623]/75 bg-black/40 backdrop-blur-md shadow-lg flex flex-col items-center justify-center px-2"
            >
              <span className="text-2xl sm:text-[28px] font-medium text-[#F5A623] leading-none tabular-nums">
                {item.value}
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.06em] text-white/85 mt-2">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Frosted Glass Meta Details Bar */}
        <div className="w-full bg-black/45 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 divide-y sm:divide-y-0 lg:divide-x divide-white/15 shadow-2xl text-left">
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
