"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowRight, Menu, X } from "lucide-react";
import SolutionsDropdown from "@/components/SolutionsDropdown";
import { SOLUTIONS_MENU_ITEMS } from "@/data/solutionsData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-neutral-100 transition-all">
      <div className="w-full px-4 sm:px-6 lg:px-6 xl:px-10 2xl:px-12 h-[74px] flex items-center justify-between gap-2 xl:gap-4">
        {/* Left: Brand Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src="/images/dla-dark.svg"
            alt="Workforce Deal Lab Africa"
            width={266}
            height={29}
            priority
            className="h-5 sm:h-6 lg:h-[22px] xl:h-7 2xl:h-8 w-auto object-contain"
          />
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center lg:gap-3.5 xl:gap-6 2xl:gap-8">
          <Link
            href="#about"
            className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-neutral-900 hover:text-[#F5A623] transition-colors"
          >
            About
          </Link>
          <div className="relative group flex items-center gap-1 cursor-pointer shrink-0">
            <Link
              href="#programme"
              className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap text-neutral-900 group-hover:text-[#F5A623] transition-colors flex items-center gap-1"
            >
              Programme
              <ChevronDown className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#F5A623] transition-transform group-hover:translate-y-0.5" />
            </Link>
          </div>
          <Link
            href="#speakers"
            className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-neutral-900 hover:text-[#F5A623] transition-colors"
          >
            Speakers
          </Link>
          <SolutionsDropdown variant="light" />
          <div className="relative group flex items-center gap-1 cursor-pointer shrink-0">
            <Link
              href="#partnerships"
              className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap text-neutral-900 group-hover:text-[#F5A623] transition-colors flex items-center gap-1"
            >
              Partnerships
              <ChevronDown className="w-3.5 h-3.5 text-neutral-600 group-hover:text-[#F5A623] transition-transform group-hover:translate-y-0.5" />
            </Link>
          </div>
          <Link
            href="/venue-and-travel"
            className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-neutral-900 hover:text-[#F5A623] transition-colors"
          >
            Venue and Travel
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2 xl:gap-3.5 shrink-0">
          <Link
            href="#partnerships"
            className="border border-neutral-900 text-neutral-900 px-3.5 xl:px-5 2xl:px-6 py-2.5 text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.06em] xl:tracking-[0.08em] hover:bg-neutral-900 hover:text-white transition-all inline-flex items-center gap-1.5 xl:gap-2 whitespace-nowrap"
          >
            Partner With Us
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
          <Link
            href="/register-interest"
            className="bg-[#F5A623] hover:bg-[#e09419] text-white px-3.5 xl:px-5 2xl:px-6 py-2.5 text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.06em] xl:tracking-[0.08em] transition-all inline-flex items-center gap-1.5 xl:gap-2 shadow-sm whitespace-nowrap"
          >
            Register Interest
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-neutral-800 hover:text-[#F5A623] transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-neutral-200 px-6 py-6 space-y-4">
          <Link
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-neutral-800"
          >
            About
          </Link>
          <Link
            href="#programme"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-neutral-800"
          >
            Programme
          </Link>
          <Link
            href="#speakers"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-neutral-800"
          >
            Speakers
          </Link>
          <div className="space-y-2">
            <Link
              href="/solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-semibold uppercase tracking-wider text-neutral-800"
            >
              Solutions Showcase
            </Link>
            <div className="pl-4 space-y-2 border-l border-neutral-200">
              {SOLUTIONS_MENU_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between gap-2 text-xs tracking-wide text-neutral-600 hover:text-[#F5A623]"
                >
                  <span>{item.label}</span>
                  {item.slug === "apply-to-exhibit" && (
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  )}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="#partnerships"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-neutral-800"
          >
            Partnerships
          </Link>
          <Link
            href="/venue-and-travel"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-semibold uppercase tracking-wider text-neutral-800"
          >
            Venue and Travel
          </Link>
          <div className="pt-4 border-t border-neutral-100 flex flex-col gap-3">
            <Link
              href="#partnerships"
              onClick={() => setMobileMenuOpen(false)}
              className="border border-neutral-900 text-neutral-900 text-center py-2.5 text-xs font-bold uppercase tracking-wider"
            >
              Partner With Us →
            </Link>
            <Link
              href="/register-interest"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-[#F5A623] text-white text-center py-2.5 text-xs font-bold uppercase tracking-wider"
            >
              Register Interest →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
