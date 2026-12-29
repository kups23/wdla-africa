"use client";

import {
  ApplicationQuestion,
  collectAnswers,
} from "@/components/ApplicationQuestion";
import { Feature, Highlights } from "@/components/SummitFeatures";
import UpdatesPreference from "@/components/UpdatesPreference";
import ParticipantFields from "@/components/ParticipantFields";
import {
  emptyParticipant,
  displayName,
  participantFields,
} from "@/lib/participant";
import { useState, useEffect, useRef, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Loader2, X } from "lucide-react";
import CountryDropdownList from "@/components/CountryDropdownList";
import { COUNTRIES, type CountryOption } from "@/data/countries";
import {
  GENDER_OPTIONS,
  type StaffSubmit,
  submitSiteForm,
  type GenderOption,
} from "@/lib/submitForm";

const WHAT_WE_LOOK_FOR = [
  "Relevance to one or more of the five Showcase areas.",
  "A clearly identified education, skills, employment or enterprise challenge.",
  "Practical value for universities, employers, learners or other stakeholders.",
  "Evidence of implementation, results or potential for application, where available.",
  "Readiness to present or demonstrate the solution.",
  "We welcome early-stage innovations as well as established solutions. Applicants should be able to explain what they are developing and the problem they are working to address.",
];

const SHOWCASE_AREAS = [
  "Education and Skills",
  "Jobs and Talent",
  "AI and Technology",
  "University–Industry Collaboration",
  "Enterprise and Innovation",
];

export default function ApplyToExhibitContent({
  onStaffSubmit,
}: { onStaffSubmit?: StaffSubmit; nomination?: boolean } = {}) {
  const [person, setPerson] = useState(emptyParticipant);
  const [website, setWebsite] = useState("");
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
  const [countryQuery, setCountryQuery] = useState("");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countryOpenedViaFlag, setCountryOpenedViaFlag] = useState(false);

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
  const [receiveUpdates, setReceiveUpdates] = useState("");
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

  const handleSelectCountry = (country: CountryOption) => {
    setSelectedCountry(country);
    setCountryQuery(country.name);
    setCountryDropdownOpen(false);
    setCountryOpenedViaFlag(false);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !gender || !agreedTerms || isSubmitting) return;

    if (
      !COUNTRIES.some(
        (c) => c.name.toLowerCase() === countryQuery.trim().toLowerCase(),
      )
    ) {
      setSubmitError("Choose a country from the list.");
      return;
    }
    if (!needsPhysicalSpace || !interestedInDemo) {
      setSubmitError("Please answer all Yes/No questions.");
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await (onStaffSubmit ?? submitSiteForm)({
        formType: "apply-to-exhibit",
        senderName: displayName(person),
        senderEmail: email.trim(),
        sourcePath: "/solutions/apply-to-exhibit",
        gender,
        agreedToTerms: agreedTerms,
        fields: [
          ...collectAnswers(e.currentTarget),
          ...participantFields(person),
          { label: "Website", value: website.trim() },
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
            value: countryQuery.trim(),
          },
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
            value: receiveUpdates,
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

  const entryForm = (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-xl font-bold text-[#F5A623]">
        About Your Organisation
      </h3>
      <div className="text-white">
        <ParticipantFields value={person} onChange={setPerson} />
      </div>
      {/* Part 1: Your Organization */}
      <div className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="exhibit-website"
              className="block text-sm font-medium text-white mb-2"
            >
              Website (optional)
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="exhibit-email"
              className="block text-sm font-medium text-white mb-2"
            >
              Email address *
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
              onChange={(e) => setGender(e.target.value as GenderOption | "")}
              className={`w-full appearance-none rounded-xl bg-white px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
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
                placeholder="800-0000-000"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full bg-transparent text-neutral-900 placeholder:text-neutral-400 pr-4 py-3.5 text-sm outline-none"
              />
            </div>

            {phoneDropdownOpen && (
              <CountryDropdownList
                selectedCode={phoneCountry.code}
                onSelect={(c) => {
                  setPhoneCountry(c);
                  setPhoneDropdownOpen(false);
                }}
                autoFocusSearch
                zIndexClass="z-30"
              />
            )}
          </div>

          <div ref={countryRef} className="relative">
            <label
              htmlFor="exhibit-country"
              className="block text-sm font-medium text-white mb-2"
            >
              Country *
            </label>
            <div className="flex items-center bg-white rounded-xl focus-within:ring-2 focus-within:ring-[#F5A623] transition-shadow">
              <button
                type="button"
                onClick={() => {
                  setCountryOpenedViaFlag(true);
                  setCountryDropdownOpen((prev) => !prev);
                }}
                className="pl-3.5 pr-2 py-3.5 inline-flex items-center gap-1.5 text-neutral-700 hover:text-neutral-950 shrink-0 cursor-pointer"
                aria-label="Toggle country list"
              >
                <span className="text-base leading-none">
                  {countryQuery ? selectedCountry.flag : "🌐"}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-500" />
              </button>
              <input
                id="exhibit-country"
                type="text"
                required
                value={countryQuery}
                onFocus={() => {
                  setCountryOpenedViaFlag(false);
                  setCountryDropdownOpen(true);
                }}
                onChange={(e) => {
                  const val = e.target.value;
                  setCountryOpenedViaFlag(false);
                  setCountryQuery(val);
                  setCountryDropdownOpen(true);
                  const exact = COUNTRIES.find(
                    (c) => c.name.toLowerCase() === val.trim().toLowerCase(),
                  );
                  if (exact) setSelectedCountry(exact);
                }}
                className="w-full bg-transparent text-neutral-900 placeholder:text-neutral-400 pr-4 py-3.5 text-sm outline-none"
              />
            </div>

            {countryDropdownOpen && (
              <CountryDropdownList
                selectedCode={selectedCountry.code}
                externalQuery={countryQuery}
                currentCountryName={selectedCountry.name}
                onSelect={handleSelectCountry}
                autoFocusSearch={countryOpenedViaFlag}
                zIndexClass="z-30"
              />
            )}
          </div>
        </div>
      </div>

      <ApplicationQuestion name="Job Title" required={false} />
      {/* Part 2: About Your Solution */}
      <div className="space-y-5 pt-2">
        <h3 className="text-xl font-bold text-[#F5A623]">
          About Your Solution
        </h3>

        {/* Row 5: Name of product, programme or solution */}
        <div>
          <label
            htmlFor="exhibit-showcase-title"
            className="block text-sm font-medium text-white mb-2"
          >
            Name of product, programme or solution *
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

        <ApplicationQuestion name="Problem Addressed" />
        {/* Row 6: How does the solution work, and who does it serve? */}
        <div>
          <label
            htmlFor="exhibit-product-desc"
            className="block text-sm font-medium text-white mb-2"
          >
            How does the solution work, and who does it serve? *
          </label>
          <textarea
            id="exhibit-product-desc"
            rows={5}
            required
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            className="w-full rounded-xl bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow resize-y"
          />
        </div>

        {/* Row 7: Which of the five Showcase areas does it address? */}
        <div>
          <label
            htmlFor="exhibit-area"
            className="block text-sm font-medium text-white mb-2"
          >
            Which of the five Showcase areas does it address? *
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
                <option key={area} value={area} className="text-neutral-900">
                  {area}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <ApplicationQuestion name="Solution Stage" />
        <ApplicationQuestion name="Implementation" />
        <ApplicationQuestion name="Evidence" />
        <ApplicationQuestion name="Demonstration" />
        <h3 className="text-xl font-bold text-[#F5A623]">
          Exhibition Requirements
        </h3>
        {/* Row 8: Would you require a physical exhibition space? (YES / NO) */}
        <div>
          <p className="block text-sm font-medium text-white mb-2.5">
            Would you require a physical exhibition space? *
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

        {/* Row 9: Would you be interested in delivering a demonstration? (YES / NO) */}
        <div>
          <p className="block text-sm font-medium text-white mb-2.5">
            Would you be interested in delivering a demonstration? *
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

      <ApplicationQuestion name="Technical Requirements" />
      <ApplicationQuestion
        name="Partnership Opportunities"
        options={["Yes", "No", "Unsure"]}
      />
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
            . I understand how my information will be collected and used to
            process this submission.
          </span>
          *
        </label>

        <div className="text-white">
          <UpdatesPreference
            staff={!!onStaffSubmit}
            value={receiveUpdates}
            onChange={setReceiveUpdates}
          />
        </div>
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
              <span>Submit Application</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
  if (onStaffSubmit) return entryForm;
  return (
    <>
      {/* 2. Intro Section with rings + la.png + WHAT HAPPENS NEXT card */}
      <Feature
        label={"Apply to Exhibit"}
        title={"Have a solution to share? Bring it to WDLA 2027."}
      >
        <p className="mt-5 text-lg leading-relaxed opacity-90">
          Are you developing a product, programme, platform, service or
          practical approach that can improve education, skills development,
          employment or enterprise?
        </p>
        <p className="mt-5 text-lg leading-relaxed opacity-90">
          Workforce Deal Lab Africa invites startups, technology companies,
          education institutions, training providers, employers and innovators
          from across Africa to apply to exhibit at the Solutions Showcase in
          Nairobi, 19–21 May 2027.
        </p>
        <p className="mt-5 text-lg leading-relaxed opacity-90">
          We aim to feature 20+ organisations presenting practical solutions for
          universities, employers, learners and the wider workforce ecosystem.
        </p>
        <p className="mt-5 text-lg leading-relaxed opacity-90">
          Show what you are building, meet potential institutional and business
          partners, and explore opportunities for collaboration.
        </p>
        <h3 className="mt-12 text-2xl font-bold">What Happens Next</h3>
        <Highlights
          items={[
            {
              title: "Submit Your Application",
              description:
                "Tell us about your organisation and the solution you would like to present.",
            },
            {
              title: "Application Confirmation",
              description:
                "You will receive confirmation that your application has been submitted.",
            },
            {
              title: "Review and Selection",
              description:
                "The WDLA team will assess applications based on relevance to the five Showcase areas, the value of the solution and its potential contribution to the summit.",
            },
            {
              title: "Participation Details",
              description:
                "Selected organisations will receive information about exhibition arrangements, demonstrations and participation requirements.",
            },
          ]}
        />
        <p className="mt-5 text-lg leading-relaxed opacity-90">
          Submitting an application does not guarantee selection or exhibition
          space.
        </p>
      </Feature>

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
              {entryForm}
            </div>

            {/* Right Column: Semi-Transparent What We Look For Card */}
            <div className="lg:col-span-5 bg-white/20 backdrop-blur-md border border-white/25 rounded-[20px] p-7 sm:p-8 shadow-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                What we look for
              </h3>
              <p className="mb-4 text-white">
                Applications will be assessed on:
              </p>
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
