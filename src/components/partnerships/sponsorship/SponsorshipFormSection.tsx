"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCheck, ChevronDown, Loader2 } from "lucide-react";
import { COUNTRIES, type CountryOption } from "@/data/countries";
import PartnershipSuccessModal from "@/components/partnerships/enquiry/PartnershipSuccessModal";
import {
  GENDER_OPTIONS,
  submitSiteForm,
  type GenderOption,
} from "@/lib/submitForm";

const SPONSORSHIP_TYPES = [
  "Headline / Lead Sponsorship",
  "Financial Sponsorship",
  "Programme / Track Sponsorship",
  "Technology & Digital Support",
  "In-Kind Contribution",
  "Youth & Delegate Scholarship Sponsorship",
  "Custom Sponsorship Package",
];

const SUPPORT_AREAS = [
  "Main Conference Plenary",
  "Partner Labs",
  "Solutions Showcase",
  "Delegate & Youth Participation",
  "Networking & Hospitality",
  "Research & Post-Summit Publications",
  "Overall Summit Delivery",
];

const GOOD_TO_KNOW_ITEMS = [
  "Sponsorship includes financial, technology and in-kind contributions.",
  "Recognition reflects your agreed contribution.",
  "Only confirmed partners are listed on the site.",
];

export default function SponsorshipFormSection() {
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

  const [sponsorshipType, setSponsorshipType] = useState("");
  const [supportArea, setSupportArea] = useState("");
  const [interestSummary, setInterestSummary] = useState("");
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
        formType: "sponsorship-enquiry",
        senderName: contactName.trim(),
        senderEmail: email.trim(),
        sourcePath: "/partnerships/sponsorship-enquiry",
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
          { label: "Sponsorship Type", value: sponsorshipType },
          { label: "Area of Support", value: supportArea },
          { label: "Sponsorship Summary", value: interestSummary.trim() },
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
          {/* Left Column: Frosted Glass Sponsorship Enquiry Form matching Sponsorship Enquir.png */}
          <div className="lg:col-span-7 bg-[#2E3F50]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Organisation name & Website */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="sponsorship-org"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Organisation name
                  </label>
                  <input
                    id="sponsorship-org"
                    type="text"
                    required
                    value={organisationName}
                    onChange={(e) => setOrganisationName(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sponsorship-website"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Website
                  </label>
                  <input
                    id="sponsorship-website"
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
                    htmlFor="sponsorship-contact"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Contact person’s name
                  </label>
                  <input
                    id="sponsorship-contact"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sponsorship-job"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Job title
                  </label>
                  <input
                    id="sponsorship-job"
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
                    htmlFor="sponsorship-email"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Email address
                  </label>
                  <input
                    id="sponsorship-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sponsorship-gender"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Gender <span className="text-[#F5A623]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="sponsorship-gender"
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

              {/* Row 4: Phone number & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div ref={phoneRef} className="relative">
                  <label
                    htmlFor="sponsorship-phone"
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
                      id="sponsorship-phone"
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
                          key={`sphone-${c.code}`}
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
                    htmlFor="sponsorship-country"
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
                      id="sponsorship-country"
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
                            key={`scountry-${c.code}`}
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

              {/* Row 5: What type of sponsorship are you interested in? */}
              <div>
                <label
                  htmlFor="sponsorship-type"
                  className="block text-sm font-medium text-white mb-2"
                >
                  What type of sponsorship are you interested in?
                </label>
                <div className="relative">
                  <select
                    id="sponsorship-type"
                    required
                    value={sponsorshipType}
                    onChange={(e) => setSponsorshipType(e.target.value)}
                    className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                      sponsorshipType ? "text-neutral-900" : "text-neutral-500"
                    }`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {SPONSORSHIP_TYPES.map((type) => (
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

              {/* Row 6: Which areas would you like to support? */}
              <div>
                <label
                  htmlFor="sponsorship-area"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Which areas would you like to support?
                </label>
                <div className="relative">
                  <select
                    id="sponsorship-area"
                    required
                    value={supportArea}
                    onChange={(e) => setSupportArea(e.target.value)}
                    className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                      supportArea ? "text-neutral-900" : "text-neutral-500"
                    }`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {SUPPORT_AREAS.map((area) => (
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

              {/* Row 7: Briefly tell us about your interest */}
              <div>
                <label
                  htmlFor="sponsorship-interest"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Briefly tell us about your interest
                </label>
                <textarea
                  id="sponsorship-interest"
                  rows={5}
                  value={interestSummary}
                  onChange={(e) => setInterestSummary(e.target.value)}
                  className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow resize-y"
                />
              </div>

              {/* Checkboxes */}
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

          {/* Right Column: Good to Know Card */}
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

      {/* Shared Partnership Confirmation Modal */}
      <PartnershipSuccessModal
        open={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
      />
    </section>
  );
}
