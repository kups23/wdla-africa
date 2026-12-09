"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCheck, ChevronDown, Loader2, X } from "lucide-react";
import { COUNTRIES, type CountryOption } from "@/data/countries";
import {
  GENDER_OPTIONS,
  submitSiteForm,
  type GenderOption,
} from "@/lib/submitForm";

const ORGANISATION_TYPES = [
  "University / Higher Education",
  "TVET / Training Provider",
  "Employer / Corporate",
  "Technology / Innovation Ecosystem",
  "Foundation / Development Partner",
  "Government / Public Policy",
  "Research / Think Tank",
  "Hospitality / Venue",
  "Media / Communications",
  "Other",
];

const PARTNERSHIP_CATEGORIES = [
  { id: "hospitality", label: "Hospitality and Venue Partners" },
  { id: "research", label: "Research and Knowledge Partners" },
  { id: "education", label: "Education and Skills Partners" },
  { id: "technology", label: "Technology and Innovation Ecosystem Partners" },
  { id: "industry", label: "Industry and Employer Partners" },
  { id: "development", label: "Development, Foundation and Impact Partners" },
  { id: "government", label: "Public Policy and Government Partners" },
  { id: "solutions", label: "Solutions Showcase and Exhibition Partners" },
  { id: "media", label: "Media and Communications Partners" },
];

const GOOD_TO_KNOW_ITEMS = [
  "Partnership is not only financial sponsorship.",
  "Recognition reflects your agreed contribution.",
  "Only confirmed partners are listed on the site.",
];

export default function EnquiryFormSection() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "";

  const matchedInitialCategory =
    PARTNERSHIP_CATEGORIES.find(
      (cat) => cat.id === categoryParam || cat.label === categoryParam,
    )?.label ?? "";

  const [organisationName, setOrganisationName] = useState("");
  const [website, setWebsite] = useState("");
  const [contactName, setContactName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState<GenderOption | "">("");

  // Phone country flag + phone number
  const [phoneCountry, setPhoneCountry] = useState<CountryOption>(COUNTRIES[0]);
  const [phoneDropdownOpen, setPhoneDropdownOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  // Country flag + autocomplete input
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(
    COUNTRIES[0],
  );
  const [countryQuery, setCountryQuery] = useState(COUNTRIES[0].name);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);

  const [organisationType, setOrganisationType] = useState("");
  const [partnershipInterest, setPartnershipInterest] = useState(
    matchedInitialCategory,
  );
  const [contribution, setContribution] = useState("");
  const [discussOpportunity, setDiscussOpportunity] = useState<
    "YES" | "NO" | null
  >(null);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [receiveUpdates, setReceiveUpdates] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const phoneRef = useRef<HTMLDivElement>(null);
  const countryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchedInitialCategory) {
      setPartnershipInterest(matchedInitialCategory);
    }
  }, [matchedInitialCategory]);

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (phoneRef.current && !phoneRef.current.contains(e.target as Node)) {
        setPhoneDropdownOpen(false);
      }
      if (
        countryRef.current &&
        !countryRef.current.contains(e.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll & Escape to close success modal
  useEffect(() => {
    if (!showSuccessModal) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowSuccessModal(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showSuccessModal]);

  const filteredCountries = COUNTRIES.filter((c) => {
    const q = countryQuery.trim().toLowerCase();
    if (!q || q === selectedCountry.name.toLowerCase()) return true;
    return c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q);
  });

  const handleSelectCountry = (country: CountryOption) => {
    setSelectedCountry(country);
    setCountryQuery(country.name);
    setCountryDropdownOpen(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!gender || !agreedTerms || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitSiteForm({
        formType: "partnership-enquiry",
        senderName: contactName.trim(),
        senderEmail: email.trim(),
        sourcePath: "/partnerships/enquiry",
        gender,
        agreedToTerms: agreedTerms,
        fields: [
          { label: "Organisation Name", value: organisationName.trim() },
          { label: "Website", value: website.trim() },
          { label: "Contact Person's Name", value: contactName.trim() },
          { label: "Gender", value: gender },
          { label: "Job Title", value: jobTitle.trim() },
          { label: "Email", value: email.trim() },
          {
            label: "Phone Number",
            value: phoneNumber.trim()
              ? `${phoneCountry.name} (${phoneCountry.code}) ${phoneNumber.trim()}`
              : "",
          },
          {
            label: "Country",
            value: countryQuery.trim() || selectedCountry.name,
          },
          { label: "Organisation Type", value: organisationType },
          { label: "Partnership Interest", value: partnershipInterest },
          { label: "Proposed Contribution", value: contribution.trim() },
          {
            label: "Discuss Opportunity with Team",
            value: discussOpportunity ?? "Not specified",
          },
          {
            label: "Receive WDLA Updates",
            value: receiveUpdates ? "Yes" : "No",
          },
        ],
      });

      setShowSuccessModal(true);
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

  const handleCloseModal = () => {
    setShowSuccessModal(false);
  };

  return (
    <section className="relative w-full py-16 sm:py-24 overflow-hidden">
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/partnerships/partnerenqiryimage.png"
          alt="Workforce Deal Lab Africa Conference Room"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0B1F33]/35" />
      </div>

      {/* Content Grid */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Frosted Glass Partnership Enquiry Form matching Partner Enquiry.png */}
          <div className="lg:col-span-7 bg-[#2E3F50]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Organisation name & Website */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="organisationName"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Organisation name
                  </label>
                  <input
                    id="organisationName"
                    type="text"
                    required
                    value={organisationName}
                    onChange={(e) => setOrganisationName(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="website"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Website
                  </label>
                  <input
                    id="website"
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
              </div>

              {/* Row 2: Contact person's name & Job title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Contact person’s name
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="jobTitle"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Job title
                  </label>
                  <input
                    id="jobTitle"
                    type="text"
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
              </div>

              {/* Row 3: Email address & Gender (Required) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="enquiry-gender"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Gender <span className="text-[#F5A623]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="enquiry-gender"
                      required
                      value={gender}
                      onChange={(e) => setGender(e.target.value as GenderOption | "")}
                      className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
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
                    <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              {/* Row 4: Phone number & Country (both with flag selector dropdowns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone number with flag dropdown */}
                <div ref={phoneRef} className="relative">
                  <label
                    htmlFor="phoneNumber"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Phone number
                  </label>
                  <div className="flex items-center bg-white rounded-xl focus-within:ring-2 focus-within:ring-[#F5A623] transition-shadow">
                    <button
                      type="button"
                      onClick={() => setPhoneDropdownOpen((prev) => !prev)}
                      className="pl-3.5 pr-2 py-3.5 inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 shrink-0 cursor-pointer"
                      aria-label="Select phone country code"
                    >
                      <span className="text-base leading-none">
                        {phoneCountry.flag}
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                    </button>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      placeholder="800-0000-000"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full bg-transparent text-neutral-900 placeholder:text-neutral-400 pr-4 py-3.5 text-sm outline-none"
                    />
                  </div>

                  {phoneDropdownOpen && (
                    <div className="absolute z-30 left-0 right-0 mt-1.5 bg-white rounded-xl border border-neutral-200 shadow-xl max-h-56 overflow-y-auto py-1">
                      {COUNTRIES.map((c) => (
                        <button
                          key={`phone-${c.code}`}
                          type="button"
                          onClick={() => {
                            setPhoneCountry(c);
                            setPhoneDropdownOpen(false);
                          }}
                          className={`w-full px-3.5 py-2 text-left text-sm flex items-center gap-2.5 hover:bg-neutral-100 transition-colors cursor-pointer ${
                            phoneCountry.code === c.code
                              ? "bg-[#F5A623]/10 text-[#0B1F33] font-semibold"
                              : "text-neutral-800"
                          }`}
                        >
                          <span className="text-base leading-none">
                            {c.flag}
                          </span>
                          <span className="truncate">{c.name}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Country with flag selector & autocomplete typing */}
                <div ref={countryRef} className="relative">
                  <label
                    htmlFor="country"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Country
                  </label>
                  <div className="flex items-center bg-white rounded-xl focus-within:ring-2 focus-within:ring-[#F5A623] transition-shadow">
                    <button
                      type="button"
                      onClick={() => setCountryDropdownOpen((prev) => !prev)}
                      className="pl-3.5 pr-2 py-3.5 inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 shrink-0 cursor-pointer"
                      aria-label="Toggle country list"
                    >
                      <span className="text-base leading-none">
                        {selectedCountry.flag}
                      </span>
                      <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                    </button>
                    <input
                      id="country"
                      type="text"
                      required
                      value={countryQuery}
                      onFocus={() => setCountryDropdownOpen(true)}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCountryQuery(val);
                        setCountryDropdownOpen(true);
                        const exact = COUNTRIES.find(
                          (c) =>
                            c.name.toLowerCase() === val.trim().toLowerCase(),
                        );
                        if (exact) setSelectedCountry(exact);
                      }}
                      className="w-full bg-transparent text-neutral-900 placeholder:text-neutral-400 pr-4 py-3.5 text-sm outline-none"
                    />
                  </div>

                  {countryDropdownOpen && (
                    <div className="absolute z-30 left-0 right-0 mt-1.5 bg-white rounded-xl border border-neutral-200 shadow-xl max-h-56 overflow-y-auto py-1">
                      {filteredCountries.length === 0 ? (
                        <p className="px-4 py-2.5 text-xs text-neutral-500">
                          No matching country
                        </p>
                      ) : (
                        filteredCountries.map((c) => (
                          <button
                            key={`country-${c.code}`}
                            type="button"
                            onClick={() => handleSelectCountry(c)}
                            className={`w-full px-3.5 py-2 text-left text-sm flex items-center gap-2.5 hover:bg-neutral-100 transition-colors cursor-pointer ${
                              selectedCountry.code === c.code
                                ? "bg-[#F5A623]/10 text-[#0B1F33] font-semibold"
                                : "text-neutral-800"
                            }`}
                          >
                            <span className="text-base leading-none">
                              {c.flag}
                            </span>
                            <span className="truncate">{c.name}</span>
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Row 5: Organisation type */}
              <div>
                <label
                  htmlFor="organisationType"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Organisation type
                </label>
                <div className="relative">
                  <select
                    id="organisationType"
                    required
                    value={organisationType}
                    onChange={(e) => setOrganisationType(e.target.value)}
                    className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                      organisationType ? "text-neutral-900" : "text-neutral-500"
                    }`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {ORGANISATION_TYPES.map((type) => (
                      <option
                        key={type}
                        value={type}
                        className="text-neutral-900"
                      >
                        {type}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Row 6: What type of partnership interests you? */}
              <div>
                <label
                  htmlFor="partnershipInterest"
                  className="block text-sm font-medium text-white mb-2"
                >
                  What type of partnership interests you?
                </label>
                <div className="relative">
                  <select
                    id="partnershipInterest"
                    required
                    value={partnershipInterest}
                    onChange={(e) => setPartnershipInterest(e.target.value)}
                    className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                      partnershipInterest
                        ? "text-neutral-900"
                        : "text-neutral-500"
                    }`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {PARTNERSHIP_CATEGORIES.map((cat) => (
                      <option
                        key={cat.id}
                        value={cat.label}
                        className="text-neutral-900"
                      >
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Row 7: Briefly describe how your organisation could contribute */}
              <div>
                <label
                  htmlFor="contribution"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Briefly describe how your organisation could contribute
                </label>
                <textarea
                  id="contribution"
                  rows={5}
                  value={contribution}
                  onChange={(e) => setContribution(e.target.value)}
                  className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow resize-y"
                />
              </div>

              {/* Row 8: Would you like to discuss the opportunity with our team (YES / NO) */}
              <div>
                <p className="block text-sm font-medium text-white mb-2.5">
                  Would you like to discuss the opportunity with our team
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDiscussOpportunity("YES")}
                    className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      discussOpportunity === "YES"
                        ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                        : "bg-white text-neutral-700 hover:bg-neutral-50"
                    }`}
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    onClick={() => setDiscussOpportunity("NO")}
                    className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      discussOpportunity === "NO"
                        ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                        : "bg-white text-neutral-700 hover:bg-neutral-50"
                    }`}
                  >
                    NO
                  </button>
                </div>
              </div>

              {/* Row 9: Required Policy & Terms Checkbox */}
              <div className="space-y-4 pt-1">
                <label className="flex items-start gap-3.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border border-white/60 bg-transparent accent-[#F5A623] shrink-0 cursor-pointer"
                  />
                  <span className="text-sm text-white/90 leading-relaxed">
                    I have read and agree to the{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#4F8BFF] hover:text-[#7AA8FF] underline font-medium"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/terms-and-conditions"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[#4F8BFF] hover:text-[#7AA8FF] underline font-medium"
                    >
                      Terms and Conditions
                    </Link>
                    . I understand how my information will be collected and used
                    to process this submission.
                  </span>
                </label>

                {/* Row 10: Optional Updates Checkbox */}
                <label className="flex items-start gap-3.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={receiveUpdates}
                    onChange={(e) => setReceiveUpdates(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border border-white/60 bg-transparent accent-[#F5A623] shrink-0 cursor-pointer"
                  />
                  <span className="text-sm text-white/90 leading-relaxed">
                    I will also like to receive updates, news and future
                    opportunities from Workforce Deal Lab Africa (optional).
                  </span>
                </label>
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-500/20 border border-red-300/50 px-4 py-3 text-sm text-white"
                >
                  {submitError}
                </p>
              )}

              {/* Row 11: Submit Button — disabled until Terms & Privacy checkbox is checked */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!agreedTerms || isSubmitting}
                  className="bg-[#F5A623] hover:bg-[#e09419] disabled:opacity-45 disabled:hover:bg-[#F5A623] disabled:cursor-not-allowed text-white font-semibold text-xs uppercase tracking-[0.14em] px-8 py-4 rounded-xl inline-flex items-center gap-3 transition-all shadow-md cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>SUBMITTING…</span>
                    </>
                  ) : (
                    <>
                      <span>SUBMIT</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Almost-Transparent Frosted Glass "Good to Know" Card */}
          <div className="lg:col-span-5 bg-[#2E3F50]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-8 sm:p-10 shadow-xl">
            <h3 className="text-2xl sm:text-[28px] font-bold text-white tracking-tight mb-6">
              Good to Know
            </h3>

            <ul className="space-y-5">
              {GOOD_TO_KNOW_ITEMS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5">
                  <CheckCheck className="w-5 h-5 text-[#F5A623] shrink-0 mt-0.5" />
                  <span className="text-[15px] sm:text-base text-white/95 leading-relaxed font-normal">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Partnership Success Modal matching Partnership modal.png */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 bg-[#F7F7F5] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Partnership enquiry submitted"
        >
          {/* Top Full-Width Hero Background Image (Hero.png) */}
          <div className="relative w-full h-[270px] sm:h-[340px] lg:h-[380px] overflow-hidden">
            <Image
              src="/images/partnerships/enquiry-hero.png"
              alt="Workforce Deal Lab Africa"
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
            />
          </div>

          {/* Overlapping Centered Confirmation Card */}
          <div className="px-4 sm:px-6 pb-16">
            <div className="relative z-10 max-w-[780px] mx-auto -mt-32 sm:-mt-40 bg-[#FAF9F6] rounded-[24px] shadow-[0_18px_50px_rgba(11,31,51,0.16)] border border-neutral-200/80 px-6 sm:px-14 py-12 sm:py-16 text-center">
              {/* Top-Right Close Button */}
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close confirmation modal"
                className="absolute top-5 right-5 sm:top-7 sm:right-7 w-10 h-10 rounded-lg border border-neutral-400/70 bg-white hover:bg-neutral-100 text-neutral-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Green Tick Icon (tick.png) */}
              <div className="mb-6 flex justify-center">
                <Image
                  src="/images/partnerships/tick.png"
                  alt="Success"
                  width={80}
                  height={80}
                  className="w-[74px] h-[74px] sm:w-20 sm:h-20 object-contain"
                />
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-950 leading-[1.2] tracking-tight">
                Thank you for your interest in partnering with{" "}
                <span className="block text-[#F5A623] mt-1">
                  Workforce Deal Lab Africa
                </span>
              </h2>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg mx-auto mt-4">
                We look forward to exploring how your organisation’s expertise,
                networks and resources can contribute to the summit and its
                wider objectives.
              </p>

              {/* Bottom Two Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/"
                  onClick={handleCloseModal}
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg transition-colors shadow-sm"
                >
                  BACK TO HOMEPAGE
                </Link>
                <Link
                  href="/programme"
                  onClick={handleCloseModal}
                  className="bg-white hover:bg-neutral-50 border border-neutral-700 text-neutral-900 font-mono font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg transition-colors"
                >
                  EXPLORE THE PROGRAMME
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
