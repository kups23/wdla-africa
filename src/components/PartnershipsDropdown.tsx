"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

export const PARTNERSHIPS_MENU_ITEMS = [
  {
    label: "Why Partner",
    href: "/partnerships#why-partner",
    slug: "why-partner",
  },
  {
    label: "Partnership Enquiry",
    href: "/partnerships/enquiry",
    slug: "enquiry",
  },
  {
    label: "Sponsorship Enquiry",
    href: "/partnerships/sponsorship-enquiry",
    slug: "sponsorship-enquiry",
  },
  {
    label: "Volunteer with Us",
    href: "/partnerships/volunteer",
    slug: "volunteer",
  },
];

interface PartnershipsDropdownProps {
  active?: boolean;
  activeSubSlug?: string;
  variant?: "dark" | "light";
}

export default function PartnershipsDropdown({
  active = false,
  activeSubSlug,
  variant = "dark",
}: PartnershipsDropdownProps) {
  const isLight = variant === "light";

  return (
    <div className="relative group flex items-center">
      <Link
        href="/partnerships"
        className={`lg:text-[11px] xl:text-[12px] 2xl:text-[13px] uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors flex items-center gap-1 py-2 ${
          active
            ? "font-bold text-[#F5A623]"
            : isLight
            ? "font-semibold text-neutral-900 group-hover:text-[#F5A623]"
            : "font-semibold text-white/90 group-hover:text-[#F5A623]"
        }`}
      >
        Partnerships
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 ${
            active
              ? "text-[#F5A623]"
              : isLight
              ? "text-neutral-600 group-hover:text-[#F5A623]"
              : "text-white/70 group-hover:text-[#F5A623]"
          }`}
        />
      </Link>

      {/* Hover Dropdown Panel matching Programme & Solutions Showcase exact style */}
      <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 z-50 w-56">
        <div
          className={`rounded-xl shadow-2xl border py-2 overflow-hidden ${
            isLight
              ? "bg-white border-neutral-200"
              : "bg-[#0B1F33]/95 backdrop-blur-xl border-white/15"
          }`}
        >
          {PARTNERSHIPS_MENU_ITEMS.map((item) => {
            const isSubActive = activeSubSlug === item.slug;
            return (
              <Link
                key={item.slug}
                href={item.href}
                className={`block px-4 py-2.5 text-[13px] transition-colors ${
                  isSubActive
                    ? "text-[#F5A623] font-bold bg-white/10"
                    : isLight
                    ? "text-neutral-800 hover:bg-neutral-50 hover:text-[#F5A623] font-medium"
                    : "text-white/90 hover:bg-white/10 hover:text-[#F5A623] font-medium"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
