"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, X, ArrowRight } from "lucide-react";
import { PROGRAMME_MENU_ITEMS } from "@/components/ProgrammeDropdown";
import { SOLUTIONS_MENU_ITEMS } from "@/data/solutionsData";
import { PARTNERSHIPS_MENU_ITEMS } from "@/components/PartnershipsDropdown";

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  activeNav?: string;
  activeSubSlug?: string;
  variant?: "dark" | "light";
  hideRegisterButton?: boolean;
}

export default function MobileNavDrawer({
  open,
  onClose,
  activeNav,
  activeSubSlug,
  variant = "dark",
  hideRegisterButton = false,
}: MobileNavDrawerProps) {
  const [expandedGroup, setExpandedGroup] = useState<string | null>(
    activeNav === "programme" ||
      activeNav === "solutions" ||
      activeNav === "partnerships"
      ? activeNav
      : null
  );

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const isLight = variant === "light";
  const toggleGroup = (name: string) =>
    setExpandedGroup((prev) => (prev === name ? null : name));

  return (
    <div
      className={`fixed inset-0 z-[100] lg:hidden flex flex-col min-h-[100dvh] h-[100dvh] overflow-y-auto ${
        isLight
          ? "bg-white text-neutral-900"
          : "bg-[#0B1F33] text-white"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Top Bar inside Drawer */}
      <div
        className={`flex items-center justify-between px-5 sm:px-8 h-20 shrink-0 border-b ${
          isLight ? "border-neutral-200" : "border-white/10"
        }`}
      >
        <Link href="/" onClick={onClose} className="flex items-center">
          <Image
            src={isLight ? "/images/dla-dark.svg" : "/images/dla.svg"}
            alt="Workforce Deal Lab Africa"
            width={266}
            height={29}
            className="h-6 sm:h-7 w-auto max-w-[215px] object-contain"
          />
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Menu"
          className={`p-2 rounded-lg transition-colors ${
            isLight
              ? "text-neutral-900 hover:bg-neutral-100"
              : "text-white hover:bg-white/10"
          }`}
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Scrollable Menu Links */}
      <nav className="flex-1 px-6 py-6 space-y-1 overflow-y-auto">
        <Link
          href="/about"
          onClick={onClose}
          className={`block py-3.5 text-sm uppercase tracking-[0.08em] border-b ${
            isLight ? "border-neutral-100" : "border-white/10"
          } ${
            activeNav === "about"
              ? "font-bold text-[#F5A623]"
              : "font-semibold"
          }`}
        >
          About
        </Link>

        {/* Programme Collapsible Group */}
        <div
          className={`border-b ${
            isLight ? "border-neutral-100" : "border-white/10"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/programme"
              onClick={onClose}
              className={`flex-1 py-3.5 text-sm uppercase tracking-[0.08em] ${
                activeNav === "programme"
                  ? "font-bold text-[#F5A623]"
                  : "font-semibold"
              }`}
            >
              Programme
            </Link>
            <button
              type="button"
              onClick={() => toggleGroup("programme")}
              aria-label="Toggle Programme submenu"
              className="p-3 -mr-2"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  expandedGroup === "programme" ? "rotate-180 text-[#F5A623]" : ""
                }`}
              />
            </button>
          </div>
          {expandedGroup === "programme" && (
            <div
              className={`pl-4 pb-3 space-y-2.5 border-l-2 ml-1 ${
                isLight ? "border-neutral-200" : "border-white/15"
              }`}
            >
              {PROGRAMME_MENU_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={onClose}
                  className={`block py-1 text-sm ${
                    activeSubSlug === item.slug
                      ? "text-[#F5A623] font-bold"
                      : isLight
                      ? "text-neutral-600 hover:text-[#F5A623]"
                      : "text-white/80 hover:text-[#F5A623]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/speakers"
          onClick={onClose}
          className={`block py-3.5 text-sm uppercase tracking-[0.08em] border-b ${
            isLight ? "border-neutral-100" : "border-white/10"
          } ${
            activeNav === "speakers"
              ? "font-bold text-[#F5A623]"
              : "font-semibold"
          }`}
        >
          Speakers
        </Link>

        {/* Solutions Showcase Collapsible Group */}
        <div
          className={`border-b ${
            isLight ? "border-neutral-100" : "border-white/10"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/solutions"
              onClick={onClose}
              className={`flex-1 py-3.5 text-sm uppercase tracking-[0.08em] ${
                activeNav === "solutions"
                  ? "font-bold text-[#F5A623]"
                  : "font-semibold"
              }`}
            >
              Solutions Showcase
            </Link>
            <button
              type="button"
              onClick={() => toggleGroup("solutions")}
              aria-label="Toggle Solutions Showcase submenu"
              className="p-3 -mr-2"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  expandedGroup === "solutions" ? "rotate-180 text-[#F5A623]" : ""
                }`}
              />
            </button>
          </div>
          {expandedGroup === "solutions" && (
            <div
              className={`pl-4 pb-3 space-y-2.5 border-l-2 ml-1 ${
                isLight ? "border-neutral-200" : "border-white/15"
              }`}
            >
              {SOLUTIONS_MENU_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center justify-between gap-2 py-1 text-sm ${
                    activeSubSlug === item.slug
                      ? "text-[#F5A623] font-bold"
                      : isLight
                      ? "text-neutral-600 hover:text-[#F5A623]"
                      : "text-white/80 hover:text-[#F5A623]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.slug === "apply-to-exhibit" && (
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Partnerships Collapsible Group */}
        <div
          className={`border-b ${
            isLight ? "border-neutral-100" : "border-white/10"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/partnerships"
              onClick={onClose}
              className={`flex-1 py-3.5 text-sm uppercase tracking-[0.08em] ${
                activeNav === "partnerships"
                  ? "font-bold text-[#F5A623]"
                  : "font-semibold"
              }`}
            >
              Partnerships
            </Link>
            <button
              type="button"
              onClick={() => toggleGroup("partnerships")}
              aria-label="Toggle Partnerships submenu"
              className="p-3 -mr-2"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  expandedGroup === "partnerships" ? "rotate-180 text-[#F5A623]" : ""
                }`}
              />
            </button>
          </div>
          {expandedGroup === "partnerships" && (
            <div
              className={`pl-4 pb-3 space-y-2.5 border-l-2 ml-1 ${
                isLight ? "border-neutral-200" : "border-white/15"
              }`}
            >
              {PARTNERSHIPS_MENU_ITEMS.map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  onClick={onClose}
                  className={`block py-1 text-sm ${
                    activeSubSlug === item.slug
                      ? "text-[#F5A623] font-bold"
                      : isLight
                      ? "text-neutral-600 hover:text-[#F5A623]"
                      : "text-white/80 hover:text-[#F5A623]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          href="/venue-and-travel"
          onClick={onClose}
          className={`block py-3.5 text-sm uppercase tracking-[0.08em] border-b ${
            isLight ? "border-neutral-100" : "border-white/10"
          } ${
            activeNav === "venue-and-travel"
              ? "font-bold text-[#F5A623]"
              : "font-semibold"
          }`}
        >
          Venue and Travel
        </Link>

        <Link
          href="/contact"
          onClick={onClose}
          className={`block py-3.5 text-sm uppercase tracking-[0.08em] ${
            activeNav === "contact"
              ? "font-bold text-[#F5A623]"
              : "font-semibold"
          }`}
        >
          Contact
        </Link>
      </nav>

      {/* Bottom Sticky CTA */}
      {!hideRegisterButton && (
        <div
          className={`p-6 border-t shrink-0 ${
            isLight ? "border-neutral-200" : "border-white/10"
          }`}
        >
          <Link
            href={activeNav === "speakers" ? "/speakers#express-interest-speaker" : "/register-interest"}
            onClick={onClose}
            className="w-full bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold py-3.5 text-xs uppercase tracking-[0.1em] rounded-xl flex items-center justify-center gap-2 shadow-md"
          >
            <span>Register Interest</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          {activeNav === "speakers" && (
            <Link href="/speakers?mode=nominate#express-interest-speaker" onClick={onClose} className="block text-center text-xs font-semibold text-[#F5A623] underline underline-offset-4 ml-3 py-2">Nominate a Speaker</Link>
          )}
        </div>
      )}
    </div>
  );
}
