"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, ArrowRight, Menu, X, Check, Loader2 } from "lucide-react";
import ProgrammeDropdown from "@/components/ProgrammeDropdown";
import SolutionsDropdown from "@/components/SolutionsDropdown";
import PartnershipsDropdown from "@/components/PartnershipsDropdown";
import MobileNavDrawer from "@/components/MobileNavDrawer";
import { COUNTRIES, type CountryOption } from "@/data/countries";
import {
  GENDER_OPTIONS,
  submitSiteForm,
  type GenderOption,
} from "@/lib/submitForm";

const STAKEHOLDER_CATEGORIES = [
  "General Delegate",
  "Government and Public Sector",
  "Employer and Industry",
  "Education and Research",
  "Development Partner",
  "Technology and Innovation",
  "Youth and Emerging Professional",
  "Media",
];

const AREAS_OF_INTEREST = [
  "Education-to-Employment Transitions",
  "Skills Development and Employer Demand",
  "AI, Technology and the Future of Work",
  "University–Industry Collaboration",
  "Youth Employment and Enterprise",
  "Workforce Policy, Research and Investment",
];

export default function RegisterInterestFlow() {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [rsvpModalOpen, setRsvpModalOpen] = useState(false);

  // Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    COUNTRIES[0], // Nigeria default matching mockup
  );
  const [countryQuery, setCountryQuery] = useState(COUNTRIES[0].name);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [gender, setGender] = useState<GenderOption | "">("");
  const [organization, setOrganization] = useState("");
  const [stakeholderCategory, setStakeholderCategory] = useState("");
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [areasDropdownOpen, setAreasDropdownOpen] = useState(false);
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const countryRef = useRef<HTMLDivElement>(null);
  const areasRef = useRef<HTMLDivElement>(null);

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        countryRef.current &&
        !countryRef.current.contains(e.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
      if (areasRef.current && !areasRef.current.contains(e.target as Node)) {
        setAreasDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (rsvpModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [rsvpModalOpen]);

  const filteredCountries = COUNTRIES.filter((c) => {
    const q = countryQuery.trim().toLowerCase();
    if (!q || q === selectedCountry.name.toLowerCase()) return true;
    return c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
  });

  const toggleArea = (area: string) => {
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area],
    );
  };

  const handleSelectCountry = (country: CountryOption) => {
    setSelectedCountry(country);
    setCountryQuery(country.name);
    setCountryDropdownOpen(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !gender || !consent || isSubmitting)
      return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitSiteForm({
        formType: "register-interest",
        senderName: fullName.trim(),
        senderEmail: email.trim(),
        sourcePath: "/register-interest",
        stakeholderCategory: stakeholderCategory || "General Delegate",
        gender,
        agreedToTerms: consent,
        fields: [
          { label: "Full Name", value: fullName.trim() },
          { label: "Email Address", value: email.trim() },
          { label: "Gender", value: gender },
          { label: "Job Title", value: jobTitle.trim() },
          {
            label: "Country",
            value: countryQuery.trim() || selectedCountry.name,
          },
          { label: "Organization / Institution", value: organization.trim() },
          {
            label: "Stakeholder Category",
            value: stakeholderCategory || "General Delegate",
          },
          {
            label: "Areas of Interest",
            value:
              selectedAreas.length > 0
                ? selectedAreas.join(", ")
                : "Not specified",
          },
          {
            label: "Terms and Privacy Policy Consent",
            value: "Agreed to Terms and Conditions and Privacy Policy",
          },
        ],
      });

      setRsvpModalOpen(false);
      router.push("/register-interest/success");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to submit right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* 1. Shared White Header (same logo & working menus as rest of site) */}
      <header className="relative z-30 w-full bg-white">
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-10 h-20 sm:h-24 flex items-center justify-between gap-3">
          {/* Left: Crisp Dark Vector Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/images/dla-dark.svg"
              alt="Workforce Deal Lab Africa"
              width={266}
              height={29}
              priority
              className="h-5 sm:h-6 lg:h-[22px] xl:h-7 2xl:h-8 w-auto max-w-[185px] sm:max-w-none object-contain"
            />
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center lg:gap-4 xl:gap-7 2xl:gap-9">
            <Link
              href="/about"
              className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-neutral-900 hover:text-[#F5A623] transition-colors"
            >
              About
            </Link>
            <ProgrammeDropdown variant="light" />
            <Link
              href="/speakers"
              className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-neutral-900 hover:text-[#F5A623] transition-colors"
            >
              Speakers
            </Link>
            <SolutionsDropdown variant="light" />
            <PartnershipsDropdown variant="light" />
            <Link
              href="/venue-and-travel"
              className="lg:text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] whitespace-nowrap shrink-0 text-neutral-900 hover:text-[#F5A623] transition-colors"
            >
              Venue and Travel
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-900 hover:text-[#F5A623] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Full-Screen Scrollable Mobile Drawer */}
        <MobileNavDrawer
          open={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
          variant="light"
          hideRegisterButton
        />
      </header>

      {/* 2. Main Centered Pre-Registration Event Card (NO Footer) */}
      <main className="flex-1 w-full px-4 sm:px-8 lg:px-10 pt-2 pb-12 sm:pb-16 flex items-start justify-center">
        <div className="w-full max-w-[1254px] rounded-[16px] overflow-hidden bg-[#F7F7F7] shadow-[0_8px_32px_rgba(11,31,51,0.1)] border border-neutral-200/70">
          {/* Top Hero Image Banner (tio.png) */}
          <div className="relative w-full min-h-[260px] sm:min-h-[346px] flex flex-col items-center justify-center text-center px-6 py-12 overflow-hidden">
            <Image
              src="/images/register/tio.png"
              alt="Workforce Deal Lab Africa 2027"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1254px) 100vw, 1254px"
            />
            <div className="absolute inset-0 bg-black/25" />

            <div className="relative z-10 max-w-4xl mx-auto">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight uppercase drop-shadow-md">
                WORKFORCE DEAL LAB <br />
                AFRICA 2027
              </h1>
              <p className="text-base sm:text-xl lg:text-[22px] text-white/95 font-normal mt-4 drop-shadow">
                Join us to bridge education and employment
              </p>
            </div>
          </div>

          {/* Bottom 2-Column Details Area (Left wider than Right) */}
          <div className="px-6 sm:px-10 lg:px-12 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column (Wider: 8 of 12 cols) */}
            <div className="lg:col-span-8">
              <p className="text-xs text-neutral-500 font-normal mb-2">
                Hosted By
              </p>
              <div className="mb-7">
                <Image
                  src="/images/register/LogoLight 1.png"
                  alt="Nanaade AI"
                  width={89}
                  height={26}
                  className="h-6 w-auto object-contain"
                />
              </div>

              <h3 className="text-lg sm:text-[19px] font-bold text-neutral-950 mb-4">
                WDLA Pre-Registration
              </h3>

              <p className="text-sm sm:text-[15px] text-neutral-600 leading-[1.65] font-normal mb-5 max-w-2xl">
                Workforce Deal Lab Africa, the Education-to-Employment Solutions
                Summit, brings senior leaders from government, industry,
                education and technology together with the next generation to
                turn workforce challenges into solutions, partnerships and
                action.
              </p>

              <p className="text-sm sm:text-[15px] text-neutral-600 leading-[1.65] font-normal max-w-2xl">
                We welcome diverse participation from across Africa and beyond,
                promoting inclusive representation and meaningful engagement
                from individuals and institutions shaping the future of work.
                This pre-registration signals your interest and puts the
                proposed dates in your calendar ahead of the wider audience. A
                formal registration link and more details will follow in the
                months before the summit.
              </p>
            </div>

            {/* Right Column (Narrower: 4 of 12 cols) - Floating White RSVP Card */}
            <div className="lg:col-span-4">
              <div className="bg-white rounded-2xl p-6 shadow-[0_8px_24px_rgba(11,31,51,0.09)] border border-neutral-200/70">
                <div className="flex items-center gap-4 pb-5 border-b border-neutral-200 mb-5">
                  {/* Calendar Date Square */}
                  <div className="w-12 h-12 rounded-xl border border-neutral-200 flex flex-col items-center justify-center shrink-0">
                    <span className="text-base font-bold text-neutral-950 leading-none">
                      19
                    </span>
                    <span className="text-[11px] text-neutral-500 mt-0.5 leading-none">
                      May
                    </span>
                  </div>

                  {/* Date & Time Details */}
                  <div className="text-xs sm:text-[13px] leading-relaxed">
                    <p>
                      <span className="font-bold text-neutral-950">
                        Wed, May 19,
                      </span>{" "}
                      <span className="text-neutral-600">07:00AM —</span>
                    </p>
                    <p>
                      <span className="font-bold text-neutral-950">
                        Fri, May 21,
                      </span>{" "}
                      <span className="text-neutral-600">17:00PM EAT</span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setRsvpModalOpen(true)}
                  className="w-full bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-sm py-3.5 rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  RSVP
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 3. RSVP Popup Modal matching Register interest form.png */}
      {rsvpModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-start lg:items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="WDLA Pre-Registration Form"
        >
          <div className="w-full max-w-[1260px] rounded-[24px] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 my-auto">
            {/* Modal Left Column: Warm Cream/Off-White Background (#FAF8F3) */}
            <div className="lg:col-span-5 bg-[#FAF8F3] p-6 sm:p-9 lg:p-10 flex flex-col items-center">
              {/* Top Horizontally Centered WDLA SVG Logo (Group 16.svg) */}
              <div className="mb-8 flex justify-center">
                <Image
                  src="/images/register/Group 16.svg"
                  alt="WDLA"
                  width={86}
                  height={24}
                  className="h-6 w-auto object-contain"
                />
              </div>

              {/* Event Summary Card */}
              <div className="w-full bg-white rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(11,31,51,0.09)] border border-neutral-200/70">
                {/* Mini Banner with tio.png */}
                <div className="relative w-full h-[175px] sm:h-[195px] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
                  <Image
                    src="/images/register/tio.png"
                    alt="Workforce Deal Lab Africa 2027"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="relative z-10">
                    <h2 className="text-lg sm:text-[21px] font-bold text-white leading-[1.15] tracking-tight uppercase drop-shadow">
                      WORKFORCE DEAL LAB <br />
                      AFRICA 2027
                    </h2>
                    <p className="text-[11px] sm:text-xs text-white/95 font-normal mt-2 drop-shadow">
                      Join us to bridge education and employment
                    </p>
                  </div>
                </div>

                {/* Details List with t.png, t1.png, t2.png */}
                <div className="p-6">
                  <h3 className="text-sm sm:text-[15px] font-bold text-neutral-950 mb-4">
                    WDLA Pre-Registration
                  </h3>

                  <ul className="space-y-3 text-xs text-neutral-600">
                    <li className="flex items-start gap-2.5">
                      <Image
                        src="/images/register/t.png"
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain shrink-0 mt-0.5"
                      />
                      <span className="leading-relaxed">
                        <strong className="font-semibold text-neutral-800">
                          Wednesday, May 19,
                        </strong>{" "}
                        07:00AM —{" "}
                        <strong className="font-semibold text-neutral-800">
                          Friday, May 21,
                        </strong>{" "}
                        17:00PM
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Image
                        src="/images/register/t1.png"
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain shrink-0"
                      />
                      <span>In Person</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Image
                        src="/images/register/t2.png"
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 h-4 object-contain shrink-0"
                      />
                      <span>Hosted by Nanaade</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Modal Right Column: Pure White Background (#FFFFFF) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-9 lg:p-10 relative">
              {/* Top-Right Close Button */}
              <button
                type="button"
                onClick={() => setRsvpModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-6 right-6 w-10 h-10 rounded-lg border border-neutral-300 flex items-center justify-center text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-lg sm:text-xl font-bold text-neutral-950 mb-6">
                Enter Details
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row 1: Full Name + Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-neutral-400 bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-neutral-400 bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]"
                    />
                  </div>
                </div>

                {/* Row 2: Job Title (Optional) + Country Flag Autocomplete Dropdown */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5">
                      Job Title{" "}
                      <span className="text-neutral-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <input
                      type="text"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      className="w-full rounded-xl border border-neutral-400 bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]"
                    />
                  </div>

                  {/* Country Flag + Live Autocomplete Input */}
                  <div ref={countryRef} className="relative">
                    <label className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5">
                      Country
                    </label>
                    <div className="flex items-center rounded-xl border border-neutral-400 bg-white px-3.5 py-2.5 focus-within:border-[#F5A623] focus-within:ring-1 focus-within:ring-[#F5A623]">
                      <button
                        type="button"
                        onClick={() => setCountryDropdownOpen((prev) => !prev)}
                        className="flex items-center gap-1 pr-2.5 mr-2.5 border-r border-neutral-200 cursor-pointer shrink-0"
                        aria-label="Toggle country list"
                      >
                        <span className="text-xl leading-none">
                          {selectedCountry.flag}
                        </span>
                        <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                      </button>
                      <input
                        type="text"
                        value={countryQuery}
                        onFocus={() => setCountryDropdownOpen(true)}
                        onChange={(e) => {
                          setCountryQuery(e.target.value);
                          setCountryDropdownOpen(true);
                          const exact = COUNTRIES.find(
                            (c) =>
                              c.name.toLowerCase() ===
                              e.target.value.trim().toLowerCase(),
                          );
                          if (exact) setSelectedCountry(exact);
                        }}
                        placeholder="Select or type country..."
                        className="w-full bg-transparent text-sm text-neutral-900 outline-none"
                      />
                    </div>

                    {countryDropdownOpen && (
                      <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-neutral-200 rounded-xl shadow-xl max-h-56 overflow-y-auto z-50 py-1.5">
                        {filteredCountries.length === 0 ? (
                          <p className="px-4 py-2.5 text-xs text-neutral-500">
                            No matching countries found
                          </p>
                        ) : (
                          filteredCountries.map((country) => {
                            const isSelected =
                              selectedCountry.code === country.code;
                            return (
                              <button
                                key={country.code}
                                type="button"
                                onClick={() => handleSelectCountry(country)}
                                className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  isSelected
                                    ? "bg-[#F5A623]/10 text-neutral-950 font-semibold"
                                    : "text-neutral-700 hover:bg-neutral-50"
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <span className="text-lg leading-none">
                                    {country.flag}
                                  </span>
                                  <span>{country.name}</span>
                                </span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-[#F5A623]" />
                                )}
                              </button>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Row 3: Gender (Required) + Organization/Institution */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="register-gender"
                      className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5"
                    >
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="register-gender"
                        required
                        value={gender}
                        onChange={(e) => setGender(e.target.value as GenderOption | "")}
                        className={`w-full appearance-none rounded-xl border border-neutral-400 bg-white px-4 py-3 pr-10 text-sm outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623] cursor-pointer ${
                          gender ? "text-neutral-900" : "text-neutral-500"
                        }`}
                      >
                        <option value="" disabled>
                          Select...
                        </option>
                        {GENDER_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="text-neutral-900">
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-neutral-600 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5">
                      Organization/Institution
                    </label>
                    <input
                      type="text"
                      required
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="w-full rounded-xl border border-neutral-400 bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]"
                    />
                  </div>
                </div>

                {/* Row 4: Stakeholder Category */}
                <div>
                  <label className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5">
                    Stakeholder Category
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={stakeholderCategory}
                      onChange={(e) => setStakeholderCategory(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-neutral-400 bg-white px-4 py-3 pr-10 text-sm text-neutral-800 outline-none focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]"
                    >
                      <option value="">Select...</option>
                      {STAKEHOLDER_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-600 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Row 5: Areas of Interest (Allow multiple selections) */}
                <div ref={areasRef} className="relative">
                  <label className="block text-xs sm:text-[13px] font-medium text-neutral-800 mb-1.5">
                    Areas of Interest{" "}
                    <span className="text-neutral-400 font-normal">
                      (Allow multiple selections)
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setAreasDropdownOpen((prev) => !prev)}
                    className="w-full min-h-[46px] rounded-xl border border-neutral-400 bg-white px-4 py-2.5 pr-10 text-left text-sm flex flex-wrap items-center gap-1.5 relative cursor-pointer focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]"
                  >
                    {selectedAreas.length === 0 ? (
                      <span className="text-neutral-400">Select areas...</span>
                    ) : (
                      selectedAreas.map((area) => (
                        <span
                          key={area}
                          className="bg-[#FEF3DE] text-[#B86E08] border border-[#F5A623]/40 text-xs font-medium px-2.5 py-0.5 rounded-full"
                        >
                          {area}
                        </span>
                      ))
                    )}
                    <ChevronDown className="w-4 h-4 text-neutral-600 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </button>

                  {areasDropdownOpen && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-neutral-200 rounded-xl shadow-xl py-2 z-50 max-h-52 overflow-y-auto">
                      {AREAS_OF_INTEREST.map((area) => {
                        const checked = selectedAreas.includes(area);
                        return (
                          <button
                            key={area}
                            type="button"
                            onClick={() => toggleArea(area)}
                            className="w-full text-left px-4 py-2 text-sm text-neutral-800 hover:bg-neutral-50 flex items-center gap-3 cursor-pointer"
                          >
                            <span
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                checked
                                  ? "bg-[#F5A623] border-[#F5A623] text-white"
                                  : "border-neutral-400 bg-white"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span>{area}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Consent Checkbox */}
                <label className="flex items-start gap-3 text-xs sm:text-[13px] text-neutral-800 cursor-pointer pt-1 select-none">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded border-neutral-400 accent-[#F5A623] shrink-0 cursor-pointer"
                  />
                  <span className="leading-relaxed">
                    I consent to registration and agree to the{" "}
                    <Link
                      href="/terms-and-conditions"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#1D5FD6] hover:text-[#1447A6] underline font-semibold"
                    >
                      Terms and Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#1D5FD6] hover:text-[#1447A6] underline font-semibold"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                {submitError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs sm:text-sm text-red-700"
                  >
                    {submitError}
                  </p>
                )}

                {/* Centered Submit Button — disabled until consent checkbox is checked */}
                <div className="pt-3 flex justify-center">
                  <button
                    type="submit"
                    disabled={!consent || isSubmitting}
                    className="bg-[#F5A623] hover:bg-[#e09419] disabled:opacity-45 disabled:hover:bg-[#F5A623] disabled:cursor-not-allowed text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-xl inline-flex items-center gap-2.5 transition-all shadow-md cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting…</span>
                      </>
                    ) : (
                      <>
                        <span>Register Interest</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
