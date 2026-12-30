"use client";

import {HeroContent} from "./HomeSections";
import { useState,useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import ProgrammeDropdown from "@/components/ProgrammeDropdown";
import SolutionsDropdown from "@/components/SolutionsDropdown";
import PartnershipsDropdown from "@/components/PartnershipsDropdown";
import MobileNavDrawer from "@/components/MobileNavDrawer";
import { HeroYouTubeLoop } from "@/components/venue/YouTubeVideoPlayers";

export type ActiveNavSection =
  | "about"
  | "programme"
  | "speakers"
  | "solutions"
  | "partnerships"
  | "insights"
  | "venue-and-travel"
  | "none";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  backgroundImage: string;
  backgroundPosition?: string;
  backgroundClassName?: string;
  backgroundVideoId?: string;
  backgroundVideoLoopSeconds?: number;
  titleLines: string[];
  breadcrumbs: BreadcrumbItem[];
  activeNav?: ActiveNavSection;
  activeSubSlug?: string;
  overlayClassName?: string;
}

export default function PageHero({
  backgroundImage: originalImage,
  backgroundPosition,
  backgroundClassName = "",
  backgroundVideoId: originalVideo,
  backgroundVideoLoopSeconds = 15,
  titleLines: originalTitle,
  breadcrumbs,
  activeNav = "none",
  activeSubSlug,
  overlayClassName = "bg-[#0B1F33]/35",
}: PageHeroProps) {
  const block = useContext(HeroContent);
  const titleLines = block?.title ? block.title.split("\n") : originalTitle;
  const backgroundImage = block?.image || originalImage;
  const backgroundVideoId = block?.image ? undefined : originalVideo;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={`relative w-full flex flex-col justify-between overflow-x-clip ${activeNav === "about" ? "h-[550px] sm:h-[660px] lg:h-[740px]" : "h-[500px] sm:h-[580px] lg:h-[640px]"}`}>
      {/* Hero Background Image or Auto-Looping Silent YouTube Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {backgroundVideoId ? (
          <HeroYouTubeLoop
            videoId={backgroundVideoId}
            loopSeconds={backgroundVideoLoopSeconds}
            posterSrc={backgroundImage}
            posterAlt={titleLines.join(" ")}
          />
        ) : (
          <Image
            src={backgroundImage}
            alt={titleLines.join(" ")}
            fill
            priority
            style={{ objectPosition: block?.image ? undefined : backgroundPosition }}
            className={`object-cover object-center ${block?.image ? "" : backgroundClassName}`}
            sizes="100vw"
          />
        )}
        <div className={`absolute inset-0 ${overlayClassName}`} />
      </div>

      {/* 1. Transparent Header on Hero */}
      <header className="relative z-30 w-full px-4 sm:px-6 lg:px-6 xl:px-10 2xl:px-12 h-20 sm:h-24 flex items-center justify-between gap-2 xl:gap-4">
        {/* Left: Crisp Vector Brand Logo */}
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

        {/* Center: Navigation Links (scales down smoothly on smaller desktops to prevent wrapping) */}
        <nav className="hidden lg:flex items-center lg:gap-3.5 xl:gap-6 2xl:gap-8">
          <Link
            href="/about"
            className={`lg:text-[11px] xl:text-[12px] 2xl:text-[13px] uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors ${
              activeNav === "about"
                ? "font-bold text-[#F5A623]"
                : "font-semibold text-white/90 hover:text-[#F5A623]"
            }`}
          >
            About
          </Link>

          <ProgrammeDropdown
            active={activeNav === "programme"}
            activeSubSlug={activeNav === "programme" ? activeSubSlug : undefined}
          />

          <Link
            href="/speakers"
            className={`lg:text-[11px] xl:text-[12px] 2xl:text-[13px] uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors ${
              activeNav === "speakers"
                ? "font-bold text-[#F5A623]"
                : "font-semibold text-white/90 hover:text-[#F5A623]"
            }`}
          >
            Speakers
          </Link>

          <SolutionsDropdown
            active={activeNav === "solutions"}
            activeSubSlug={activeNav === "solutions" ? activeSubSlug : undefined}
          />

          <PartnershipsDropdown
            active={activeNav === "partnerships"}
            activeSubSlug={activeNav === "partnerships" ? activeSubSlug : undefined}
          />

          <Link
            href="/venue-and-travel"
            className={`lg:text-[11px] xl:text-[12px] 2xl:text-[13px] uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors ${
              activeNav === "venue-and-travel"
                ? "font-bold text-[#F5A623]"
                : "font-semibold text-white/90 hover:text-[#F5A623]"
            }`}
          >
            Venue and Travel
          </Link>
        </nav>

        {/* Right Action: Register Interest */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            href={activeNav === "speakers" ? "/speakers#express-interest-speaker" : "/register-interest"}
            className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-[10px] xl:text-[11px] 2xl:text-xs uppercase tracking-[0.06em] xl:tracking-[0.08em] px-3.5 xl:px-5 2xl:px-6 py-2.5 rounded-lg transition-all inline-flex items-center gap-1.5 xl:gap-2 shadow-md whitespace-nowrap"
          >
            Register Interest
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-white hover:text-[#F5A623] transition-colors shrink-0"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Full-Screen Scrollable Mobile Drawer */}
      <MobileNavDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeNav={activeNav}
        activeSubSlug={activeSubSlug}
      />

      {/* 2. Hero Center Content */}
      <div className={`relative z-10 w-full px-5 sm:px-8 md:px-10 lg:px-12 my-auto text-center flex flex-col items-center justify-center ${activeNav === "about" ? "sm:pt-32" : ""}`}>
        <h1 className="text-3xl sm:text-5xl lg:text-[60px] font-bold text-white tracking-tight leading-[1.08] mb-4 drop-shadow-sm">
          {titleLines.map((line, idx) => (
            <span key={idx}>
              {line}
              {idx < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>

        {block?.description && <p className="text-white mb-4">{block.description}</p>}
        {block?.button && <Link className="mb-4 px-4 py-2 bg-brand-gold rounded" href={block.href||"/register-interest"}>{block.button}</Link>}
        {/* Breadcrumb */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 text-sm sm:text-lg font-bold">
          {breadcrumbs.map((crumb, idx) => (
            <span key={idx} className="inline-flex items-center gap-2">
              {idx > 0 && <span className="text-[#F5A623] font-bold">&gt;</span>}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="text-white hover:text-[#F5A623] transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white">{crumb.label}</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom spacer balancing header height */}
      <div className="relative z-10 h-16 sm:h-24 pointer-events-none" />
    </div>
  );
}
