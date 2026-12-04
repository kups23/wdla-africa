"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import ProgrammeDropdown, {
  PROGRAMME_MENU_ITEMS,
} from "@/components/ProgrammeDropdown";
import SolutionsDropdown from "@/components/SolutionsDropdown";
import { SOLUTIONS_MENU_ITEMS } from "@/data/solutionsData";

interface SolutionsHeroProps {
  backgroundImage: string;
  titleLines: string[];
  breadcrumbSubLabel?: string;
  activeSubSlug?: string;
}

export default function SolutionsHero({
  backgroundImage,
  titleLines,
  breadcrumbSubLabel,
  activeSubSlug,
}: SolutionsHeroProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full h-[540px] sm:h-[600px] lg:h-[640px] flex flex-col justify-between overflow-x-clip">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={backgroundImage}
          alt={titleLines.join(" ")}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Subtle dark navy overlay to guarantee crisp text legibility */}
        <div className="absolute inset-0 bg-[#0B1F33]/35" />
      </div>

      {/* 1. Transparent Header on Hero */}
      <header className="relative z-30 w-full px-6 sm:px-8 md:px-10 lg:px-12 h-24 flex items-center justify-between">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/images/dla.svg"
            alt="Workforce DealLab Africa"
            width={266}
            height={29}
            priority
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Center: Navigation Links with SOLUTIONS SHOWCASE highlighted & hover dropdown */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
          <Link
            href="/about"
            className="text-[13px] font-semibold uppercase tracking-[0.05em] text-white/90 hover:text-[#F5A623] transition-colors"
          >
            About
          </Link>
          <ProgrammeDropdown />
          <Link
            href="/speakers"
            className="text-[13px] font-semibold uppercase tracking-[0.05em] text-white/90 hover:text-[#F5A623] transition-colors"
          >
            Speakers
          </Link>

          <SolutionsDropdown active activeSubSlug={activeSubSlug} />

          <div className="relative group flex items-center gap-1 cursor-pointer">
            <Link
              href="/partnerships"
              className="text-[13px] font-semibold uppercase tracking-[0.05em] text-white/90 group-hover:text-[#F5A623] transition-colors flex items-center gap-1"
            >
              Partnerships
              <ChevronDown className="w-3.5 h-3.5 text-white/70 group-hover:text-[#F5A623] transition-transform group-hover:translate-y-0.5" />
            </Link>
          </div>
          <Link
            href="/insights"
            className="text-[13px] font-semibold uppercase tracking-[0.05em] text-white/90 hover:text-[#F5A623] transition-colors"
          >
            Insights
          </Link>
        </nav>

        {/* Right Action: Register Interest */}
        <div className="hidden md:flex items-center">
          <Link
            href="/register-interest"
            className="bg-[#F5A623] hover:bg-[#e09419] text-neutral-950 font-bold text-xs uppercase tracking-[0.08em] px-6 py-2.5 rounded-lg transition-all inline-flex items-center gap-2 shadow-md"
          >
            Register Interest
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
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

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="relative z-40 lg:hidden bg-[#0B1F33]/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 space-y-4">
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-white hover:text-[#F5A623]"
          >
            About
          </Link>
          <div className="space-y-2">
            <Link
              href="/programme"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold uppercase tracking-wider text-white hover:text-[#F5A623]"
            >
              Programme
            </Link>
            <div className="pl-4 space-y-2 border-l border-white/15">
              {PROGRAMME_MENU_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-xs tracking-wide text-white/80 hover:text-[#F5A623]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/speakers"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-white"
          >
            Speakers
          </Link>
          <div className="space-y-2">
            <Link
              href="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-bold uppercase tracking-wider text-[#F5A623]"
            >
              Solutions Showcase
            </Link>
            <div className="pl-4 space-y-2 border-l border-white/15">
              {SOLUTIONS_MENU_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-xs tracking-wide ${
                    activeSubSlug === item.slug
                      ? "text-[#F5A623] font-bold"
                      : "text-white/80 hover:text-[#F5A623]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/partnerships"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-white"
          >
            Partnerships
          </Link>
          <Link
            href="/insights"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-white"
          >
            Insights
          </Link>
          <div className="pt-4 border-t border-white/10">
            <Link
              href="/register-interest"
              onClick={() => setMobileMenuOpen(false)}
              className="block bg-[#F5A623] text-neutral-950 font-bold text-center py-2.5 text-xs uppercase tracking-wider rounded-lg"
            >
              Register Interest →
            </Link>
          </div>
        </div>
      )}

      {/* 2. Hero Center Content */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12 my-auto text-center flex flex-col items-center justify-center">
        <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold text-white tracking-tight leading-[1.08] mb-4 drop-shadow-sm">
          {titleLines.map((line, idx) => (
            <span key={idx}>
              {line}
              {idx < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>

        {/* Breadcrumb */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 text-base sm:text-lg font-bold">
          <Link
            href="/"
            className="text-white hover:text-[#F5A623] transition-colors"
          >
            Home
          </Link>
          <span className="text-[#F5A623] font-bold">&gt;</span>
          {breadcrumbSubLabel ? (
            <>
              <Link
                href="/solutions"
                className="text-white hover:text-[#F5A623] transition-colors"
              >
                Solutions Showcase
              </Link>
              <span className="text-[#F5A623] font-bold">&gt;</span>
              <span className="text-white">{breadcrumbSubLabel}</span>
            </>
          ) : (
            <span className="text-white">Solutions Showcase</span>
          )}
        </div>
      </div>

      {/* Bottom spacer balancing header height */}
      <div className="relative z-10 h-24 pointer-events-none hidden sm:block" />
    </div>
  );
}
