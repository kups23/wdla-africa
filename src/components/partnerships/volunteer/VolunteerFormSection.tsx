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

const AGE_RANGES = ["18–21", "22–25", "26–30", "31–40", "41+"];

const CURRENT_STATUSES = [
  "University student",
  "Recent graduate",
  "Young professional",
  "Mid-career professional",
  "Educator / Academic",
  "Independent / Other",
];

const VOLUNTEER_AREAS = [
  "Event Operations & Logistics",
  "Delegate Registration & Hospitality",
  "Programme & Session Support",
  "Solutions Showcase Support",
  "Media, Photography & Communications",
  "Speaker & VIP Liaison",
  "General Summit Support",
];

const AVAILABILITY_OPTIONS = [
  "Full summit (19–21 May 2027 + Pre-summit briefing)",
  "All three summit days (19–21 May 2027)",
  "Day 1 (Wed 19 May 2027)",
  "Day 2 (Thu 20 May 2027)",
  "Day 3 (Fri 21 May 2027)",
  "Flexible / Partial availability",
];

const GOOD_TO_KNOW_ITEMS = [
  "Volunteers receive certifications at the close of the event.",
  "Recognition reflects your agreed contribution.",
  "Only confirmed partners are listed on the site.",
];

export default function VolunteerFormSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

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

  const [age, setAge] = useState("");
  const [gender, setGender] = useState<GenderOption | "">("");
  const [currentStatus, setCurrentStatus] = useState("");
  const [institution, setInstitution] = useState("");
  const [areaOfInterest, setAreaOfInterest] = useState("");
  const [previousExperience, setPreviousExperience] = useState<
    "YES" | "NO" | null
  >(null);
  const [motivation, setMotivation] = useState("");
  const [availability, setAvailability] = useState("");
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
        formType: "volunteer",
        senderName: fullName.trim(),
        senderEmail: email.trim(),
        sourcePath: "/partnerships/volunteer",
        gender,
        agreedToTerms: agreedTerms,
        fields: [
          { label: "Full Name", value: fullName.trim() },
          { label: "Email", value: email.trim() },
          { label: "Gender", value: gender },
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
          { label: "Age Range", value: age },
          { label: "Current Status", value: currentStatus },
          { label: "Institution / Organisation", value: institution.trim() },
          { label: "Area of Interest", value: areaOfInterest },
          {
            label: "Previous Event Experience",
            value: previousExperience ?? "Not specified",
          },
          { label: "Motivation", value: motivation.trim() },
          { label: "Availability", value: availability },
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
          {/* Left Column: Frosted Glass Volunteer Application Form matching Volunteer with us.png */}
          <div className="lg:col-span-7 bg-[#2E3F50]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Full name & Email address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="volunteer-name"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Full name
                  </label>
                  <input
                    id="volunteer-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
                <div>
                  <label
                    htmlFor="volunteer-email"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Email address
                  </label>
                  <input
                    id="volunteer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                </div>
              </div>

              {/* Row 2: Phone number & Country */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div ref={phoneRef} className="relative">
                  <label
                    htmlFor="volunteer-phone"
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
                      id="volunteer-phone"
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
                          key={`vphone-${c.code}`}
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
                    htmlFor="volunteer-country"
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
                      id="volunteer-country"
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
                            key={`vcountry-${c.code}`}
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

              {/* Row 3: Age, Gender (Required) & Current Status */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="volunteer-age"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Age
                  </label>
                  <div className="relative">
                    <select
                      id="volunteer-age"
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                        age ? "text-neutral-900" : "text-neutral-500"
                      }`}
                    >
                      <option value="" disabled>
                        18–21
                      </option>
                      {AGE_RANGES.map((range) => (
                        <option
                          key={range}
                          value={range}
                          className="text-neutral-900"
                        >
                          {range}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="volunteer-gender"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Gender <span className="text-[#F5A623]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="volunteer-gender"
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

                <div>
                  <label
                    htmlFor="volunteer-status"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Current Status
                  </label>
                  <div className="relative">
                    <select
                      id="volunteer-status"
                      required
                      value={currentStatus}
                      onChange={(e) => setCurrentStatus(e.target.value)}
                      className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                        currentStatus ? "text-neutral-900" : "text-neutral-500"
                      }`}
                    >
                      <option value="" disabled>
                        University student
                      </option>
                      {CURRENT_STATUSES.map((status) => (
                        <option
                          key={status}
                          value={status}
                          className="text-neutral-900"
                        >
                          {status}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              {/* Row 4: Institution/Organization (Optional) */}
              <div>
                <label
                  htmlFor="volunteer-institution"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Institution/Organization{" "}
                  <span className="text-white/50 font-normal">(Optional)</span>
                </label>
                <input
                  id="volunteer-institution"
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                />
              </div>

              {/* Row 5: Area of interest */}
              <div>
                <label
                  htmlFor="volunteer-area"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Area of interest
                </label>
                <div className="relative">
                  <select
                    id="volunteer-area"
                    required
                    value={areaOfInterest}
                    onChange={(e) => setAreaOfInterest(e.target.value)}
                    className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                      areaOfInterest ? "text-neutral-900" : "text-neutral-500"
                    }`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {VOLUNTEER_AREAS.map((area) => (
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

              {/* Row 6: Previous volunteering or event experience (YES / NO) */}
              <div>
                <p className="block text-sm font-medium text-white mb-2.5">
                  Previous volunteering or event experience
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviousExperience("YES")}
                    className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      previousExperience === "YES"
                        ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                        : "bg-white text-neutral-700 hover:bg-neutral-50"
                    }`}
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviousExperience("NO")}
                    className={`rounded-xl py-3.5 px-4 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      previousExperience === "NO"
                        ? "bg-[#F5A623] text-white shadow-md ring-2 ring-white/40"
                        : "bg-white text-neutral-700 hover:bg-neutral-50"
                    }`}
                  >
                    NO
                  </button>
                </div>
              </div>

              {/* Row 7: Briefly tell us why you would like to volunteer */}
              <div>
                <label
                  htmlFor="volunteer-motivation"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Briefly tell us why you would like to volunteer
                </label>
                <textarea
                  id="volunteer-motivation"
                  rows={5}
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow resize-y"
                />
              </div>

              {/* Row 8: Availability */}
              <div>
                <label
                  htmlFor="volunteer-availability"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Availability
                </label>
                <div className="relative">
                  <select
                    id="volunteer-availability"
                    required
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                      availability ? "text-neutral-900" : "text-neutral-500"
                    }`}
                  >
                    <option value="" disabled>
                      Select...
                    </option>
                    {AVAILABILITY_OPTIONS.map((opt) => (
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
