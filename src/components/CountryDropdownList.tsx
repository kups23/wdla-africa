"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Search } from "lucide-react";
import { filterCountries, type CountryOption } from "@/data/countries";

interface CountryDropdownListProps {
  selectedCode: string;
  /** Optional text currently typed in the outer Country text input */
  externalQuery?: string;
  /** Selected country name so matching the full selected name still shows all options when opened */
  currentCountryName?: string;
  onSelect: (country: CountryOption) => void;
  showCheck?: boolean;
  /** Auto-focus the filter input when opened via the flag button */
  autoFocusSearch?: boolean;
  zIndexClass?: string;
}

export default function CountryDropdownList({
  selectedCode,
  externalQuery = "",
  currentCountryName = "",
  onSelect,
  showCheck = false,
  autoFocusSearch = false,
  zIndexClass = "z-50",
}: CountryDropdownListProps) {
  const [localSearch, setLocalSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocusSearch) {
      searchInputRef.current?.focus();
    }
  }, [autoFocusSearch]);

  const activeList = localSearch.trim()
    ? filterCountries(localSearch)
    : filterCountries(externalQuery, currentCountryName);

  return (
    <div
      className={`absolute left-0 right-0 top-full mt-1.5 bg-white border border-neutral-200 rounded-xl shadow-xl ${zIndexClass} overflow-hidden`}
    >
      {/* Sticky Filter Input */}
      <div className="p-2 border-b border-neutral-100 bg-neutral-50/80">
        <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-lg px-2.5 py-1.5 focus-within:border-[#F5A623] focus-within:ring-1 focus-within:ring-[#F5A623]">
          <Search className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
          <input
            ref={searchInputRef}
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && activeList.length > 0) {
                e.preventDefault();
                onSelect(activeList[0]);
              }
            }}
            placeholder="Search country..."
            aria-label="Filter countries"
            className="w-full bg-transparent text-xs sm:text-sm text-neutral-900 placeholder:text-neutral-400 outline-none"
          />
        </div>
      </div>

      {/* Scrollable Country List */}
      <div className="max-h-56 overflow-y-auto py-1">
        {activeList.length === 0 ? (
          <p className="px-4 py-2.5 text-xs text-neutral-500">
            No matching countries found
          </p>
        ) : (
          activeList.map((country) => {
            const isSelected = selectedCode === country.code;
            return (
              <button
                key={country.code}
                type="button"
                onClick={() => onSelect(country)}
                className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#F5A623]/10 text-[#0B1F33] font-semibold"
                    : "text-neutral-800 hover:bg-neutral-100"
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="text-lg leading-none shrink-0">
                    {country.flag}
                  </span>
                  <span className="truncate">{country.name}</span>
                </span>
                {showCheck && isSelected && (
                  <Check className="w-3.5 h-3.5 text-[#F5A623] shrink-0" />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
