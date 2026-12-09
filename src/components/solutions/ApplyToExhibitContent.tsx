"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Loader2, X } from "lucide-react";
import { COUNTRIES, type CountryOption } from "@/data/countries";
import {
  GENDER_OPTIONS,
  submitSiteForm,
  type GenderOption,
} from "@/lib/submitForm";

const WHAT_WE_LOOK_FOR = [
  "Practical experience of education-to-employment challenges",
  "Evidence, data or results you can share",
  "Insight that is useful to other institutions",
  "A perspective that adds to the six themes",
];

const ORGANIZATION_TYPES = [
  "Technology Company / Startup",
  "University / TVET Institution",
  "Employer / Industry Body",
  "Development Partner / Foundation",
  "Government / Public Agency",
  "Research Institute / Think Tank",
  "Training Provider / Skills Organisation",
  "Other",
];

const SHOWCASE_AREAS = [
  "Education and Skills",
  "Jobs and Talent",
  "AI and Technology",
  "University–Industry Collaboration",
  "Enterprise and Innovation",
];

export default function ApplyToExhibitContent() {
  const [orgName, setOrgName] = useState("");
  const [website, setWebsite] = useState("");
  const [contactName, setContactName] = useState("");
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

  const [orgType, setOrgType] = useState("");
  const [showcaseTitle, setShowcaseTitle] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [solutionArea, setSolutionArea] = useState("");
  const [needsPhysicalSpace, setNeedsPhysicalSpace] = useState<
    "YES" | "NO" | null
  >(null);
  const [interestedInDemo, setInterestedInDemo] = useState<"YES" | "NO" | null>(
    null,
  );
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [receiveUpdates, setReceiveUpdates] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const phoneRef = useRef<HTMLDivElement>(null);
  const countryRef = useRef<HTMLDivElement>(null);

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
    if (
      !orgName.trim() ||
      !email.trim() ||
      !gender ||
      !agreedTerms ||
      isSubmitting
    )
      return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitSiteForm({
        formType: "apply-to-exhibit",
        senderName: contactName.trim() || orgName.trim(),
        senderEmail: email.trim(),
        sourcePath: "/solutions/apply-to-exhibit",
        gender,
        agreedToTerms: agreedTerms,
        fields: [
          { label: "Organisation Name", value: orgName.trim() },
          { label: "Website", value: website.trim() },
          { label: "Contact Person's Name", value: contactName.trim() },
          { label: "Gender", value: gender },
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
          { label: "Organisation Type", value: orgType },
          { label: "Showcase Title", value: showcaseTitle.trim() },
          {
            label: "Product / Solution Description",
            value: productDescription.trim(),
          },
          { label: "Solution Area", value: solutionArea },
          {
            label: "Requires Physical Exhibition Space",
            value: needsPhysicalSpace ?? "Not specified",
          },
          {
            label: "Interested in Product Demonstration",
            value: interestedInDemo ?? "Not specified",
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

  return (
    <>
      {/* 2. Intro Section with rings + la.png + WHAT HAPPENS NEXT card */}
      <section className="relative bg-white py-24 sm:py-32 overflow-hidden">
        {/* Bottom-Left Decorative Ring */}
        <div className="absolute -left-20 sm:-left-28 lg:-left-36 -bottom-20 sm:-bottom-24 lg:-bottom-28 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Bottom Left"
            width={620}
            height={430}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Top-Right Decorative Ring */}
        <div className="absolute -right-24 sm:-right-32 lg:-right-36 -top-20 sm:-top-24 lg:-top-28 w-[460px] sm:w-[560px] lg:w-[640px] h-[340px] sm:h-[420px] lg:h-[460px] pointer-events-none select-none opacity-85 z-0 rotate-180">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Top Right"
            width={640}
            height={460}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-900 leading-[1.08] tracking-tight">
                <span className="text-[#F5A623]">Present</span> your <br />
                Solution
              </h2>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal mt-6 max-w-xl">
                Tell us about your organisation and your solution. The team
                reviews every application against the five Showcase areas.
              </p>
            </div>

            {/* Right Column: Arched semi-circle la.png with WHAT HAPPENS NEXT card inside bottom */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[430px] sm:max-w-[460px] min-h-[520px] sm:min-h-[580px] rounded-t-full rounded-b-[24px] overflow-hidden shadow-xl flex flex-col justify-end p-5 sm:p-6">
                <Image
                  src="/images/program/la.png"
                  alt="Apply to Exhibit"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 460px"
                />

                {/* White Card Inside Bottom of Arched Image */}
                <div className="relative z-10 w-full bg-white rounded-[20px] p-6 sm:p-7 shadow-[0_14px_38px_rgba(11,31,51,0.18)] border border-neutral-200/80">
                  <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.1em] mb-5">
                    WHAT HAPPENS NEXT
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        1
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-950 leading-snug">
                          Submit your application
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          About 10 minutes
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        2
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-950 leading-snug">
                          Confirmation email
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          Sent straight away
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#F5A623] text-white font-bold text-xs flex items-center justify-center shrink-0">
                        3
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-neutral-950 leading-snug">
                          Review
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">
                          Against the five areas
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Application Form Section (di.png background + frosted glass form + What we look for) */}
      <section className="relative w-full py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/program/di.png"
            alt="Application background"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0B1F33]/45" />
        </div>

        <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="mb-10 sm:mb-12">
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
              Apply to Exhibit at the <br />
              <span className="text-[#F5A623]">Solutions Showcase</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Frosted Glass Form Card matching Apply to Exhibit.png */}
            <div className="lg:col-span-7 bg-[#1A2B3C]/60 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-9 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Part 1: Your Organization */}
                <div className="space-y-5">
                  <p className="text-xs font-bold text-[#F5A623] tracking-wide">
                    Your Organization
                  </p>

                  {/* Row 1: Organization name & Website */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="exhibit-org-name"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Organization name
                      </label>
                      <input
                        id="exhibit-org-name"
                        type="text"
                        required
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="exhibit-website"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Website
                      </label>
                      <input
                        id="exhibit-website"
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                      />
                    </div>
                  </div>

                  {/* Row 2: Contact person's name & Email address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="exhibit-contact"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Contact person’s name
                      </label>
                      <input
                        id="exhibit-contact"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="exhibit-email"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Email address
                      </label>
                      <input
                        id="exhibit-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                      />
                    </div>
                  </div>

                  {/* Gender (Required) */}
                  <div>
                    <label
                      htmlFor="exhibit-gender"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Gender <span className="text-[#F5A623]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="exhibit-gender"
                        required
                        value={gender}
                        onChange={(e) =>
                          setGender(e.target.value as GenderOption | "")
                        }
                        className={`w-full appearance-none rounded-xl bg-white px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                          gender ? "text-neutral-900" : "text-neutral-500"
                        }`}
                      >
                        <option value="" disabled>
                          Select...
                        </option>
                        {GENDER_OPTIONS.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="text-neutral-900"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  {/* Row 3: Phone number & Country (flag selectors) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div ref={phoneRef} className="relative">
                      <label
                        htmlFor="exhibit-phone"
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
                          id="exhibit-phone"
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
                              key={`ephone-${c.code}`}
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

                    <div ref={countryRef} className="relative">
                      <label
                        htmlFor="exhibit-country"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Country
                      </label>
                      <div className="flex items-center bg-white rounded-xl focus-within:ring-2 focus-within:ring-[#F5A623] transition-shadow">
                        <button
                          type="button"
                          onClick={() =>
                            setCountryDropdownOpen((prev) => !prev)
                          }
                          className="pl-3.5 pr-2 py-3.5 inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 shrink-0 cursor-pointer"
                          aria-label="Toggle country list"
                        >
                          <span className="text-base leading-none">
                            {selectedCountry.flag}
                          </span>
                          <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
                        </button>
                        <input
                          id="exhibit-country"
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
                                c.name.toLowerCase() ===
                                val.trim().toLowerCase(),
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
                                key={`ecountry-${c.code}`}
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

                  {/* Row 4: Organization type (Full Width) */}
                  <div>
                    <label
                      htmlFor="exhibit-org-type"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Organization type
                    </label>
                    <div className="relative">
                      <select
                        id="exhibit-org-type"
                        required
                        value={orgType}
                        onChange={(e) => setOrgType(e.target.value)}
                        className={`w-full appearance-none rounded-xl bg-white px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                          orgType ? "text-neutral-900" : "text-neutral-500"
                        }`}
                      >
                        <option value="" disabled>
                          Select...
                        </option>
                        {ORGANIZATION_TYPES.map((type) => (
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
                </div>

                {/* Part 2: Your Showcase */}
                <div className="space-y-5 pt-2">
                  <p className="text-xs font-bold text-[#F5A623] tracking-wide">
                    Your Showcase
                  </p>

                  {/* Row 5: What would you like to showcase? */}
                  <div>
                    <label
                      htmlFor="exhibit-showcase-title"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      What would you like to showcase?
                    </label>
                    <input
                      id="exhibit-showcase-title"
                      type="text"
                      required
                      value={showcaseTitle}
                      onChange={(e) => setShowcaseTitle(e.target.value)}
                      className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                    />
                  </div>

                  {/* Row 6: Briefly describe your product, solution or initiative */}
                  <div>
                    <label
                      htmlFor="exhibit-product-desc"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Briefly describe your product, solution or initiative
                    </label>
                    <textarea
                      id="exhibit-product-desc"
                      rows={5}
                      value={productDescription}
                      onChange={(e) => setProductDescription(e.target.value)}
                      className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow resize-y"
                    />
                  </div>

                  {/* Row 7: Which area does your solution address? */}
                  <div>
                    <label
                      htmlFor="exhibit-area"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Which area does your solution address?
                    </label>
                    <div className="relative">
                      <select
                        id="exhibit-area"
                        required
                        value={solutionArea}
                        onChange={(e) => setSolutionArea(e.target.value)}
                        className={`w-full appearance-none rounded-xl bg-white px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                          solutionArea ? "text-neutral-900" : "text-neutral-500"
                        }`}
                      >
                        <option value="" disabled>
                          Select...
                        </option>
                        {SHOWCASE_AREAS.map((area) => (
                          <option
                            key={area}
                            value={area}
                            className="text-neutral-900"
                          >
                            {area}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  {/* Row 8: Would you require a physical exhibition space? (YES / NO) */}
                  <div>
                    <p className="block text-sm font-medium text-white mb-2.5">
                      Would you require a physical exhibition space?
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setNeedsPhysicalSpace("YES")}
                        className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                          needsPhysicalSpace === "YES"
                            ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                            : "bg-white text-neutral-700 hover:bg-neutral-50"
                        }`}
                      >
                        YES
                      </button>
                      <button
                        type="button"
                        onClick={() => setNeedsPhysicalSpace("NO")}
                        className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                          needsPhysicalSpace === "NO"
                            ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                            : "bg-white text-neutral-700 hover:bg-neutral-50"
                        }`}
                      >
                        NO
                      </button>
                    </div>
                  </div>

                  {/* Row 9: Would you be interested in delivering a product demonstration? (YES / NO) */}
                  <div>
                    <p className="block text-sm font-medium text-white mb-2.5">
                      Would you be interested in delivering a product
                      demonstration?
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setInterestedInDemo("YES")}
                        className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                          interestedInDemo === "YES"
                            ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                            : "bg-white text-neutral-700 hover:bg-neutral-50"
                        }`}
                      >
                        YES
                      </button>
                      <button
                        type="button"
                        onClick={() => setInterestedInDemo("NO")}
                        className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                          interestedInDemo === "NO"
                            ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                            : "bg-white text-neutral-700 hover:bg-neutral-50"
                        }`}
                      >
                        NO
                      </button>
                    </div>
                  </div>
                </div>

                {/* Checkboxes with properly separated words & Deal Lab spacing */}
                <div className="space-y-4 pt-1">
                  <label className="flex items-start gap-3.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      required
                      checked={agreedTerms}
                      onChange={(e) => setAgreedTerms(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border border-white/60 bg-transparent accent-[#F5A623] shrink-0 cursor-pointer"
                    />
                    <span className="text-sm text-white/95 leading-relaxed">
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
                      . I understand how my information will be collected and
                      used to process this submission.
                    </span>
                  </label>

                  <label className="flex items-start gap-3.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={receiveUpdates}
                      onChange={(e) => setReceiveUpdates(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border border-white/60 bg-transparent accent-[#F5A623] shrink-0 cursor-pointer"
                    />
                    <span className="text-sm text-white/95 leading-relaxed">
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

                {/* Submit Button — disabled until Terms & Privacy checkbox is checked */}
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

            {/* Right Column: Semi-Transparent What We Look For Card */}
            <div className="lg:col-span-5 bg-white/20 backdrop-blur-md border border-white/25 rounded-[20px] p-7 sm:p-8 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                What we look for
              </h3>
              <ul className="space-y-4">
                {WHAT_WE_LOOK_FOR.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <Image
                      src="/images/program/tick.png"
                      alt=""
                      width={20}
                      height={20}
                      className="w-5 h-5 object-contain shrink-0 mt-0.5"
                    />
                    <span className="text-white/95 text-sm sm:text-[15px] leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Apply to Exhibit Confirmation Modal matching Apply to exhiit confirmation modal.png */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 z-50 bg-[#F7F7F5] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Exhibition application submitted"
        >
          {/* Top Full-Width Hero Background Image (heor1.png) */}
          <div className="relative w-full h-[270px] sm:h-[340px] lg:h-[380px] overflow-hidden">
            <Image
              src="/images/solutions/exhibit-modal-hero.png"
              alt="Workforce Deal Lab Africa Solutions Showcase"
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
                onClick={() => setShowSuccessModal(false)}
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
                Thank you for your interest in exhibiting at the{" "}
                <span className="block text-[#F5A623] mt-1">
                  Workforce Deal Lab Africa Solutions Showcase
                </span>
              </h2>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg mx-auto mt-4">
                Our team will review your submission and contact you with
                information about available exhibition opportunities,
                requirements and applicable fees.
              </p>

              {/* Bottom Two Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/"
                  onClick={() => setShowSuccessModal(false)}
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-mono font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg transition-colors shadow-sm"
                >
                  BACK TO HOMEPAGE
                </Link>
                <Link
                  href="/programme"
                  onClick={() => setShowSuccessModal(false)}
                  className="bg-white hover:bg-neutral-50 border border-neutral-700 text-neutral-900 font-mono font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg transition-colors"
                >
                  EXPLORE THE PROGRAMME
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
