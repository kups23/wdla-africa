"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import {
  DIRECTORY_FILTER_TABS,
  DIRECTORY_SOLUTIONS,
  type DirectoryCategoryKey,
  type DirectorySolution,
} from "@/data/solutionsData";

interface SolutionsDirectoryProps {
  /** If set, restricts the directory to a single category (for submenu pages) and hides category pills */
  fixedCategory?: DirectoryCategoryKey;
  /** If true, displays the empty state instead of listed solution cards */
  forceEmpty?: boolean;
  introduction?: string;
}

export default function SolutionsDirectory({
  fixedCategory,
  forceEmpty = false,
  introduction,
}: SolutionsDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<
    "all" | DirectoryCategoryKey
  >(fixedCategory ?? "all");
  const [selectedSolution, setSelectedSolution] =
    useState<DirectorySolution | null>(null);

  // Lock body scroll & support Escape key when modal is open
  useEffect(() => {
    if (!selectedSolution) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedSolution(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedSolution]);

  const effectiveFilter = fixedCategory ?? activeFilter;

  const baseList =
    effectiveFilter === "all"
      ? DIRECTORY_SOLUTIONS
      : DIRECTORY_SOLUTIONS.filter((s) => s.categoryKey === effectiveFilter);

  const filteredSolutions = baseList.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.locationStage.toLowerCase().includes(q) ||
      item.categoryBadge.toLowerCase().includes(q)
    );
  });

  const isEmptyCategory = forceEmpty || baseList.length === 0;

  return (
    <section id="directory" className="bg-white py-20 sm:py-24">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-3">
            DIRECTORY
          </p>
          <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-900 leading-[1.08] tracking-tight">
            Browse the <br />
            <span className="text-[#F5A623]">Solutions</span>
          </h2>
          {introduction && (
            <p className="mt-5 text-lg text-neutral-600">{introduction}</p>
          )}
          {!fixedCategory && (
            <p className="mt-5 text-lg text-neutral-600">
              Explore participating organisations and their solutions across the
              five areas of the Showcase.
            </p>
          )}
        </div>

        {/* Search Input + Optional Filter Pills */}
        <div className="flex flex-wrap items-center gap-3 mb-7">
          <div className="relative w-full sm:w-[320px]">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search Solutions"
              placeholder="Search Solutions..."
              className="w-full rounded-full border border-neutral-300 bg-white pl-11 pr-5 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 outline-none focus:border-[#F5A623] transition-colors"
            />
          </div>

          {!fixedCategory && (
            <div className="flex flex-wrap items-center gap-2.5">
              {DIRECTORY_FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveFilter(tab.key)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? "border-[#F5A623] text-[#F5A623] bg-[#F5A623]/5 font-semibold"
                        : "border-neutral-300 text-neutral-600 hover:border-neutral-500 hover:text-neutral-900 bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Empty State (Dotted Border Box matching Jobs and Talent.png) */}
        {isEmptyCategory ? (
          <div className="max-w-5xl mx-auto mt-10 bg-neutral-100/80 border-2 border-dashed border-neutral-600 rounded-[20px] py-16 sm:py-20 px-6 text-center">
            <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-2">
              No solutions listed yet
            </h3>
            <p className="text-sm sm:text-[15px] text-neutral-600 max-w-md mx-auto leading-relaxed mb-8">
              {fixedCategory
                ? "Profiles go live after review and approval. Be among the first organisations listed."
                : "The directory will feature selected organisations and solutions following application review and approval. Apply to exhibit and be considered for inclusion."}
            </p>
            <Link
              href="/solutions/apply-to-exhibit"
              className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center justify-center transition-all shadow-sm"
            >
              Apply to Exhibit
            </Link>
          </div>
        ) : (
          <>
            {/* Count indicator */}
            <p className="text-xs sm:text-[13px] text-neutral-500 mb-5">
              Showing {filteredSolutions.length} of {baseList.length} solutions
            </p>

            {filteredSolutions.length === 0 ? (
              <div className="bg-neutral-50 border border-dashed border-neutral-300 rounded-2xl py-12 px-6 text-center">
                <p className="text-sm text-neutral-600">
                  No solutions match &ldquo;{searchQuery}&rdquo;.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSolutions.map((sol) => (
                  <article
                    key={sol.id}
                    style={{ borderTopColor: sol.accentColor }}
                    className="bg-white rounded-[20px] border border-neutral-200 border-t-[4px] p-6 sm:p-7 shadow-[0_6px_22px_rgba(11,31,51,0.08)] flex flex-col justify-between min-h-[260px] transition-transform hover:-translate-y-0.5"
                  >
                    <div>
                      {/* Top Row: Initials Box + Category Label */}
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div
                          style={{
                            borderColor: sol.accentColor,
                            color: sol.accentColor,
                          }}
                          className="w-14 h-14 rounded-lg border flex items-center justify-center text-lg font-bold tracking-tight shrink-0"
                        >
                          {sol.initials}
                        </div>
                        <span
                          style={{ color: sol.accentColor }}
                          className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-right pt-1"
                        >
                          {sol.categoryBadge}
                        </span>
                      </div>

                      {/* Name & Location */}
                      <h3 className="text-lg sm:text-xl font-bold text-neutral-950 leading-snug mb-1">
                        {sol.name}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-neutral-500 mb-4">
                        {sol.locationStage}
                      </p>

                      {/* Description */}
                      <p className="text-sm text-neutral-700 leading-relaxed font-normal mb-6">
                        {sol.description}
                      </p>
                    </div>

                    {/* View Solution Trigger Button */}
                    <button
                      type="button"
                      onClick={() => setSelectedSolution(sol)}
                      style={{ color: sol.accentColor }}
                      className="text-xs sm:text-[13px] font-semibold inline-flex items-center gap-2 hover:opacity-80 transition-opacity self-start cursor-pointer"
                    >
                      <span>View Solution</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Solution Detail Modal Popup matching skill.png, dynamically colored per card */}
      {selectedSolution && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-[2px] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={selectedSolution.name}
          onClick={() => setSelectedSolution(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[760px] rounded-[20px] overflow-hidden bg-white shadow-2xl my-auto"
          >
            {/* Colored Header Banner */}
            <div
              style={{ backgroundColor: selectedSolution.accentColor }}
              className="px-6 sm:px-9 py-6 sm:py-7 flex items-center gap-4 sm:gap-5"
            >
              {/* Light-tinted Avatar Box with Card Accent Initials */}
              <div
                style={{
                  backgroundColor: selectedSolution.avatarBgColor,
                  color: selectedSolution.accentColor,
                }}
                className="w-14 h-14 sm:w-[62px] sm:h-[62px] rounded-xl border border-white/80 flex items-center justify-center text-lg sm:text-xl font-bold tracking-tight shrink-0"
              >
                {selectedSolution.initials}
              </div>

              <div className="min-w-0">
                <h3 className="text-xl sm:text-[28px] font-bold text-white leading-tight tracking-tight">
                  {selectedSolution.name}
                </h3>
                <p className="text-xs sm:text-[15px] text-white/95 font-normal mt-1">
                  {selectedSolution.locationStage}
                </p>
              </div>
            </div>

            {/* White Modal Content Body */}
            <div className="px-6 sm:px-9 py-6 sm:py-8">
              {/* 3 Pills Row */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-6 sm:mb-7">
                <span
                  style={{
                    backgroundColor: selectedSolution.lightBgColor,
                    borderColor: selectedSolution.accentColor,
                    color: selectedSolution.accentColor,
                  }}
                  className="rounded-full border px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-medium"
                >
                  {selectedSolution.areaPillLabel}
                </span>
                <span className="rounded-full border border-neutral-500 bg-white text-neutral-700 px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-medium">
                  {selectedSolution.stagePillLabel}
                </span>
                <span className="rounded-full border border-neutral-500 bg-white text-neutral-700 px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-medium">
                  Open to Collaboration
                </span>
              </div>

              {/* Lead Summary */}
              <p className="text-base sm:text-[18px] font-medium text-neutral-950 leading-snug mb-6">
                {selectedSolution.description}
              </p>

              {/* 5 Structured Detail Blocks */}
              <div className="space-y-5 mb-8">
                <div>
                  <p
                    style={{ color: selectedSolution.accentColor }}
                    className="text-[11px] font-bold uppercase tracking-[0.1em] mb-1"
                  >
                    THE PROBLEM
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-neutral-900 leading-relaxed">
                    {selectedSolution.problem}
                  </p>
                </div>

                <div>
                  <p
                    style={{ color: selectedSolution.accentColor }}
                    className="text-[11px] font-bold uppercase tracking-[0.1em] mb-1"
                  >
                    THE SOLUTION
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-neutral-900 leading-relaxed">
                    {selectedSolution.solution}
                  </p>
                </div>

                <div>
                  <p
                    style={{ color: selectedSolution.accentColor }}
                    className="text-[11px] font-bold uppercase tracking-[0.1em] mb-1"
                  >
                    WHO IT SERVES
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-neutral-900 leading-relaxed">
                    {selectedSolution.whoItServes}
                  </p>
                </div>

                <div>
                  <p
                    style={{ color: selectedSolution.accentColor }}
                    className="text-[11px] font-bold uppercase tracking-[0.1em] mb-1"
                  >
                    EVIDENCE
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-neutral-900 leading-relaxed">
                    {selectedSolution.evidence}
                  </p>
                </div>

                <div>
                  <p
                    style={{ color: selectedSolution.accentColor }}
                    className="text-[11px] font-bold uppercase tracking-[0.1em] mb-1"
                  >
                    COLLABORATION
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-neutral-900 leading-relaxed">
                    {selectedSolution.collaboration}
                  </p>
                </div>
              </div>

              {/* Bottom Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-1">
                <Link
                  href="/contact"
                  onClick={() => setSelectedSolution(null)}
                  style={{ backgroundColor: selectedSolution.accentColor }}
                  className="hover:opacity-90 text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-xl inline-flex items-center justify-center transition-opacity shadow-sm min-w-[160px] sm:min-w-[175px]"
                >
                  Get in Touch
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedSolution(null)}
                  className="bg-white border border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer min-w-[160px] sm:min-w-[175px]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
