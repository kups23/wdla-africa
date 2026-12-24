"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import {
  GENDER_OPTIONS,
  type StaffSubmit,
  submitSiteForm,
  type GenderOption,
} from "@/lib/submitForm";

const NOMINATE_DRAFT_KEY = "wdla_nominate_speaker_draft";

interface NominateDraft {
  nominatorFullName: string;
  nomineeFullName: string;
  nominatorEmail: string;
  nomineeEmail: string;
  nominatePhone: string;
  nominateCategory: string;
  nominateTopic: string;
  nominateAgreedTerms: boolean;
  nominateReceiveUpdates: boolean;
}

const EMPTY_NOMINATE_DRAFT: NominateDraft = {
  nominatorFullName: "",
  nomineeFullName: "",
  nominatorEmail: "",
  nomineeEmail: "",
  nominatePhone: "",
  nominateCategory: "",
  nominateTopic: "",
  nominateAgreedTerms: false,
  nominateReceiveUpdates: false,
};

function readNominateDraft(): NominateDraft {
  if (typeof window === "undefined") return EMPTY_NOMINATE_DRAFT;
  try {
    const raw = sessionStorage.getItem(NOMINATE_DRAFT_KEY);
    if (!raw) return EMPTY_NOMINATE_DRAFT;
    const parsed = JSON.parse(raw) as Partial<NominateDraft>;
    return {
      nominatorFullName:
        typeof parsed.nominatorFullName === "string"
          ? parsed.nominatorFullName
          : "",
      nomineeFullName:
        typeof parsed.nomineeFullName === "string" ? parsed.nomineeFullName : "",
      nominatorEmail:
        typeof parsed.nominatorEmail === "string" ? parsed.nominatorEmail : "",
      nomineeEmail:
        typeof parsed.nomineeEmail === "string" ? parsed.nomineeEmail : "",
      nominatePhone:
        typeof parsed.nominatePhone === "string" ? parsed.nominatePhone : "",
      nominateCategory:
        typeof parsed.nominateCategory === "string"
          ? parsed.nominateCategory
          : "",
      nominateTopic:
        typeof parsed.nominateTopic === "string" ? parsed.nominateTopic : "",
      nominateAgreedTerms:
        typeof parsed.nominateAgreedTerms === "boolean"
          ? parsed.nominateAgreedTerms
          : false,
      nominateReceiveUpdates:
        typeof parsed.nominateReceiveUpdates === "boolean"
          ? parsed.nominateReceiveUpdates
          : false,
    };
  } catch {
    return EMPTY_NOMINATE_DRAFT;
  }
}

const SPEAKER_PLACEHOLDERS = [
  {
    title: "Practitioners",
    description:
      "People working directly on the move from education to employment.",
  },
  {
    title: "Researchers",
    description:
      "People studying education-to-employment challenges, with practical experience of them.",
  },
  {
    title: "Institutional Leaders",
    description:
      "Leaders of institutions with first-hand experience of these challenges.",
  },
];

const WHAT_WE_LOOK_FOR = [
  "Practical experience of education-to-employment challenges",
  "Evidence, data or results you can share",
  "Insight that is useful to other institutions",
  "A perspective that adds to the six themes",
];

const SPEAKER_CATEGORIES = [
  "Keynote Speaker",
  "Panelist",
  "Roundtable Contributor",
  "Partner Lab Facilitator",
  "Solutions Showcase Presenter",
];

export default function SpeakersContent({onStaffSubmit, nomination}: {onStaffSubmit?: StaffSubmit; nomination?: boolean} = {}) {
  const searchParams = useSearchParams();
  const isNominateMode = nomination ?? (searchParams.get("mode") === "nominate");

  // Express Interest to Speak State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<GenderOption | "">("");
  const [orgRole, setOrgRole] = useState("");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => {
    if (!onStaffSubmit && window.location.hash === "#express-interest-speaker") {
      document.getElementById("express-interest-speaker")?.scrollIntoView();
    }
  }, [isNominateMode, onStaffSubmit]);

  const [submitError, setSubmitError] = useState<string | null>(null);

  // Nominate a Speaker State (lazily restored from sessionStorage when returning via Back)
  const [initialDraft] = useState<NominateDraft>(() => onStaffSubmit ? EMPTY_NOMINATE_DRAFT : readNominateDraft());
  const [nominatorFullName, setNominatorFullName] = useState(
    initialDraft.nominatorFullName,
  );
  const [nomineeFullName, setNomineeFullName] = useState(
    initialDraft.nomineeFullName,
  );
  const [nominatorEmail, setNominatorEmail] = useState(
    initialDraft.nominatorEmail,
  );
  const [nomineeEmail, setNomineeEmail] = useState(initialDraft.nomineeEmail);
  const [nominatePhone, setNominatePhone] = useState(
    initialDraft.nominatePhone,
  );
  const [nominateCategory, setNominateCategory] = useState(
    initialDraft.nominateCategory,
  );
  const [nominateTopic, setNominateTopic] = useState(
    initialDraft.nominateTopic,
  );
  const [nominateAgreedTerms, setNominateAgreedTerms] = useState(
    initialDraft.nominateAgreedTerms,
  );
  const [nominateReceiveUpdates, setNominateReceiveUpdates] = useState(
    initialDraft.nominateReceiveUpdates,
  );
  const [nominateSubmitted, setNominateSubmitted] = useState(false);
  const [nominateSubmitting, setNominateSubmitting] = useState(false);
  const [nominateError, setNominateError] = useState<string | null>(null);

  // Sync Nominate a Speaker draft -> external sessionStorage so navigating to Privacy Policy / Terms & hitting Back keeps form inputs
  useEffect(() => {
    if (onStaffSubmit || !isNominateMode || nominateSubmitted) return;
    try {
      sessionStorage.setItem(
        NOMINATE_DRAFT_KEY,
        JSON.stringify({
          nominatorFullName,
          nomineeFullName,
          nominatorEmail,
          nomineeEmail,
          nominatePhone,
          nominateCategory,
          nominateTopic,
          nominateAgreedTerms,
          nominateReceiveUpdates,
        }),
      );
    } catch {
      // Ignore storage errors
    }
  }, [
    onStaffSubmit,
    isNominateMode,
    nominateSubmitted,
    nominatorFullName,
    nomineeFullName,
    nominatorEmail,
    nomineeEmail,
    nominatePhone,
    nominateCategory,
    nominateTopic,
    nominateAgreedTerms,
    nominateReceiveUpdates,
  ]);

  const handleNominateSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !nominatorFullName.trim() ||
      !nomineeFullName.trim() ||
      !nominatorEmail.trim() ||
      !nomineeEmail.trim() ||
      !nominateAgreedTerms ||
      nominateSubmitting
    )
      return;

    setNominateSubmitting(true);
    setNominateError(null);

    try {
      await (onStaffSubmit ?? submitSiteForm)({
        formType: "speaker-nomination",
        senderName: nominatorFullName.trim(),
        senderEmail: nominatorEmail.trim(),
        sourcePath: "/speakers?mode=nominate",
        agreedToTerms: nominateAgreedTerms,
        fields: [
          { label: "Nominator's Full Name", value: nominatorFullName.trim() },
          { label: "Nominator's Email Address", value: nominatorEmail.trim() },
          { label: "Nominee's Full Name", value: nomineeFullName.trim() },
          { label: "Nominee's Email Address", value: nomineeEmail.trim() },
          { label: "Phone Number", value: nominatePhone.trim() },
          {
            label: "Speaker Category",
            value: nominateCategory || "Not specified",
          },
          {
            label: "Proposed Topic or Contribution",
            value: nominateTopic.trim(),
          },
          {
            label: "Privacy Policy & Terms of Use Consent",
            value: "Agreed to Privacy Policy and Terms of Use",
          },
          {
            label: "Receive WDLA Updates",
            value: nominateReceiveUpdates ? "Yes" : "No",
          },
        ],
      });

      try {
        if (!onStaffSubmit) sessionStorage.removeItem(NOMINATE_DRAFT_KEY);
      } catch {
        // Ignore storage errors
      }
      setNominateSubmitted(true);
    } catch (err) {
      setNominateError(
        err instanceof Error
          ? err.message
          : "Unable to submit your nomination right now. Please try again."
      );
    } finally {
      setNominateSubmitting(false);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !gender || !consent || isSubmitting)
      return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await (onStaffSubmit ?? submitSiteForm)({
        formType: "speaker-interest",
        senderName: fullName.trim(),
        senderEmail: email.trim(),
        sourcePath: "/speakers",
        gender,
        agreedToTerms: consent,
        fields: [
          { label: "Full Name", value: fullName.trim() },
          { label: "Email Address", value: email.trim() },
          { label: "Gender", value: gender },
          { label: "Phone Number", value: phone.trim() },
          { label: "Organisation and Role", value: orgRole.trim() },
          { label: "Speaker Category", value: category || "Not specified" },
          { label: "Proposed Topic / Contribution", value: topic.trim() },
          {
            label: "Terms and Privacy Policy Consent",
            value: "Agreed to Terms and Conditions and Privacy Policy",
          },
        ],
      });

      setSubmitted(true);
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

  const nominationForm = (<form onSubmit={handleNominateSubmit} className="space-y-5">
                    {/* Row 1: Nominator's Full Name + Nominee's Full Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="nominator-full-name"
                          className="block text-sm font-medium text-white mb-2"
                        >
                          Nominator&apos;s Full Name
                        </label>
                        <input
                          id="nominator-full-name"
                          type="text"
                          required
                          value={nominatorFullName}
                          onChange={(e) => setNominatorFullName(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nominee-full-name"
                          className="block text-sm font-medium text-white mb-2"
                        >
                          Nominee&apos;s Full Name
                        </label>
                        <input
                          id="nominee-full-name"
                          type="text"
                          required
                          value={nomineeFullName}
                          onChange={(e) => setNomineeFullName(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                    </div>

                    {/* Row 2: Nominator's Email Address + Nominee's Email Address */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="nominator-email"
                          className="block text-sm font-medium text-white mb-2"
                        >
                          Nominator&apos;s Email Address
                        </label>
                        <input
                          id="nominator-email"
                          type="email"
                          required
                          value={nominatorEmail}
                          onChange={(e) => setNominatorEmail(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="nominee-email"
                          className="block text-sm font-medium text-white mb-2"
                        >
                          Nominee&apos;s Email Address
                        </label>
                        <input
                          id="nominee-email"
                          type="email"
                          required
                          value={nomineeEmail}
                          onChange={(e) => setNomineeEmail(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                    </div>

                    {/* Row 3: Phone number (Optional) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="nominate-phone"
                          className="block text-sm font-medium text-white mb-2"
                        >
                          Phone number{" "}
                          <span className="text-white/60 font-normal">
                            (Optional)
                          </span>
                        </label>
                        <input
                          id="nominate-phone"
                          type="tel"
                          value={nominatePhone}
                          onChange={(e) => setNominatePhone(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                    </div>

                    {/* Row 4: Speaker Category */}
                    <div>
                      <label
                        htmlFor="nominate-category"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Speaker Category
                      </label>
                      <div className="relative">
                        <select
                          id="nominate-category"
                          value={nominateCategory}
                          onChange={(e) => setNominateCategory(e.target.value)}
                          className={`w-full appearance-none rounded-lg bg-white px-4 py-3.5 pr-10 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] cursor-pointer ${
                            nominateCategory
                              ? "text-neutral-900"
                              : "text-neutral-500"
                          }`}
                        >
                          <option value="">Select...</option>
                          {SPEAKER_CATEGORIES.map((cat) => (
                            <option
                              key={cat}
                              value={cat}
                              className="text-neutral-900"
                            >
                              {cat}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>

                    {/* Row 5: Proposed topic or contribution */}
                    <div>
                      <label
                        htmlFor="nominate-topic"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Proposed topic or contribution
                      </label>
                      <textarea
                        id="nominate-topic"
                        rows={5}
                        value={nominateTopic}
                        onChange={(e) => setNominateTopic(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>

                    {/* Required Policy & Terms of Use Checkbox + Optional Updates Checkbox */}
                    <div className="space-y-3.5 pt-1">
                      <label className="flex items-start gap-3 text-xs sm:text-sm text-white/95 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          required
                          checked={nominateAgreedTerms}
                          onChange={(e) =>
                            setNominateAgreedTerms(e.target.checked)
                          }
                          className="mt-0.5 w-4 h-4 rounded border-white/60 accent-[#F5A623] shrink-0 cursor-pointer"
                        />
                        <span className="leading-relaxed">
                          I have read and agree to the{" "}
                          <Link
                            href="/privacy-policy"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[#4F8BFF] hover:text-[#7AA8FF] underline font-medium"
                          >
                            Privacy Policy
                          </Link>{" "}
                          and{" "}
                          <Link
                            href="/terms-and-conditions"
                            onClick={(e) => e.stopPropagation()}
                            className="text-[#4F8BFF] hover:text-[#7AA8FF] underline font-medium"
                          >
                            Terms of Use
                          </Link>
                          . I understand how my information will be collected
                          and used to process this submission.
                        </span>
                      </label>

                      <label className="flex items-start gap-3 text-xs sm:text-sm text-white/90 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={nominateReceiveUpdates}
                          onChange={(e) =>
                            setNominateReceiveUpdates(e.target.checked)
                          }
                          className="mt-0.5 w-4 h-4 rounded border-white/60 accent-[#F5A623] shrink-0 cursor-pointer"
                        />
                        <span className="leading-relaxed">
                          I will also like to receive updates, news and future
                          opportunities from Workforce Deal Lab Africa.
                          (Optional)
                        </span>
                      </label>
                    </div>

                    {nominateError && (
                      <p
                        role="alert"
                        className="rounded-xl bg-red-500/20 border border-red-300/50 px-4 py-3 text-sm text-white"
                      >
                        {nominateError}
                      </p>
                    )}

                    {/* Submit Button — disabled until first checkbox is checked */}
                    <div className="pt-3">
                      <button
                        type="submit"
                        disabled={!nominateAgreedTerms || nominateSubmitting}
                        className="bg-[#F5A623] hover:bg-[#e09419] disabled:opacity-45 disabled:hover:bg-[#F5A623] disabled:cursor-not-allowed text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md cursor-pointer"
                      >
                        {nominateSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>SUBMITTING…</span>
                          </>
                        ) : (
                          <>
                            <span>SUBMIT</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>);
  const entryForm = (<form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Phone number{" "}
                        <span className="text-white/60 font-normal">
                          (Optional)
                        </span>
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="speaker-gender"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Gender <span className="text-[#F5A623]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="speaker-gender"
                          required
                          value={gender}
                          onChange={(e) =>
                            setGender(e.target.value as GenderOption | "")
                          }
                          className={`w-full appearance-none rounded-lg bg-white px-4 py-3.5 pr-10 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] cursor-pointer ${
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
                        <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Organisation and Role
                    </label>
                    <input
                      type="text"
                      required
                      value={orgRole}
                      onChange={(e) => setOrgRole(e.target.value)}
                      className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Speaker Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-800 outline-none focus:ring-2 focus:ring-[#F5A623]"
                    >
                      <option value="">Select...</option>
                      {SPEAKER_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Proposed topic or contribution
                    </label>
                    <textarea
                      rows={5}
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-lg bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                    />
                  </div>

                  <label className="flex items-start gap-3 text-xs sm:text-sm text-white/90 cursor-pointer pt-1 select-none">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-white/60 accent-[#F5A623] shrink-0 cursor-pointer"
                    />
                    <span className="leading-relaxed">
                      I consent to registration and agree to the{" "}
                      <Link
                        href="/terms-and-conditions"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[#4F8BFF] hover:text-[#7AA8FF] underline font-medium"
                      >
                        Terms and Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-[#4F8BFF] hover:text-[#7AA8FF] underline font-medium"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </span>
                  </label>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-xl bg-red-500/20 border border-red-300/50 px-4 py-3 text-sm text-white"
                    >
                      {submitError}
                    </p>
                  )}

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={!consent || isSubmitting}
                      className="bg-[#F5A623] hover:bg-[#e09419] disabled:opacity-45 disabled:hover:bg-[#F5A623] disabled:cursor-not-allowed text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting…</span>
                        </>
                      ) : (
                        <>
                          <span>Submit</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>);
  if (onStaffSubmit) return isNominateMode ? nominationForm : entryForm;
  return (
    <>
      {/* 2. Speakers Coming Soon Empty State matching Speakers - Empty state.png */}
      <section className="relative bg-white pt-20 sm:pt-28 pb-0 overflow-hidden">
        {/* Left Decorative Ring behind Speaker Cards */}
        <div className="absolute -left-24 sm:-left-28 top-[320px] sm:top-[360px] w-[360px] sm:w-[460px] h-[320px] sm:h-[400px] pointer-events-none select-none opacity-85 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Left"
            width={460}
            height={400}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10 pb-20 sm:pb-24">
          {/* Centered Heading & Gender Representation Lead */}
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-14">
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-neutral-950 leading-[1.1] tracking-tight mb-5">
              Speakers <br />
              <span className="text-[#F5A623]">Coming Soon</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed font-normal max-w-3xl mx-auto mb-7">
              Workforce Deal Lab Africa promotes meaningful gender
              representation, ensuring women&apos;s leadership, expertise and
              perspectives are reflected across all sessions and programme
              activities. We&apos;re putting the lineup together. Register your interest to speak or nominate a speaker.
            </p>
            <a
              href="/speakers#express-interest-speaker"
              className="text-base sm:text-lg font-mono font-medium text-[#F5A623] hover:text-[#e09419] inline-flex items-center gap-2 underline underline-offset-4 transition-colors"
            >
              Register Interest
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="/speakers?mode=nominate#express-interest-speaker" className="inline-flex ml-4 text-[#F5A623] underline underline-offset-4 font-medium">Nominate a Speaker</a>
          </div>

          {/* 3 Centered Stacked Coming Soon Cards */}
          <div className="max-w-[740px] mx-auto space-y-5">
            {SPEAKER_PLACEHOLDERS.map((item) => (
              <article
                key={item.title}
                className="bg-[#F7F6F1] rounded-2xl px-7 sm:px-10 py-8 sm:py-9 text-left"
              >
                <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0B1F33] mb-3">
                  TO BE ANNOUNCED
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F33] tracking-tight mb-2.5">
                  {item.title}
                </h3>
                <p className="text-neutral-600 text-sm sm:text-[15px] leading-relaxed font-normal">
                  {item.description}
                </p>
                <div className="w-14 h-[2.5px] bg-[#F5A623] rounded-full mt-5" />
              </article>
            ))}
          </div>
        </div>

        {/* Full-Width Dark Callout Banner */}
        <div className="w-full bg-[#0B1F33] text-white">
          <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 py-10 sm:py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2.5 tracking-tight">
                Speak at Workforce Deal Lab Africa
              </h3>
              <p className="text-neutral-300 text-[15px] max-w-3xl leading-relaxed font-normal">
                Practitioners, researchers and institutional leaders with
                practical experience of education-to-employment challenges are
                invited to express interest.
              </p>
            </div>
            <a
              href="/speakers#express-interest-speaker"
              className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.08em] px-8 py-5 whitespace-nowrap inline-flex items-center gap-2.5 transition-all shadow-md self-start md:self-auto rounded-md"
            >
              Express Interest to Speak
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Express Interest to Speak Section (di.png background + glass form + What we look for) */}
      <section
        id="express-interest-speaker"
        className="relative w-full py-20 sm:py-28 overflow-hidden scroll-mt-10"
      >
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/program/di.png"
            alt="Express interest to speak background"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0B1F33]/45" />
        </div>

        <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="mb-10 sm:mb-12">
            {isNominateMode ? (
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
                <span className="text-[#F5A623]">Nominate</span> a <br />
                Speaker
              </h2>
            ) : (
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
                Express interest <br />
                to <span className="text-[#F5A623]">speak</span>
              </h2>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Almost-Transparent Frosted Glass Form Card */}
            <div className="lg:col-span-7 bg-[#1A2B3C]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-9 shadow-2xl">
              {isNominateMode ? (
                nominateSubmitted ? (
                  <div className="py-12 text-center flex flex-col items-center">
                    <CheckCircle2 className="w-12 h-12 text-[#F5A623] mb-4" />
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Speaker Nomination Received
                    </h3>
                    <p className="text-neutral-200 text-sm sm:text-base max-w-md mb-6">
                      Thank you, {nominatorFullName}. We have received your
                      nomination of {nomineeFullName} and sent a confirmation to
                      your email.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setNominateSubmitted(false);
                        setNominatorFullName("");
                        setNomineeFullName("");
                        setNominatorEmail("");
                        setNomineeEmail("");
                        setNominatePhone("");
                        setNominateCategory("");
                        setNominateTopic("");
                        setNominateAgreedTerms(false);
                        setNominateReceiveUpdates(false);
                      }}
                      className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-6 py-3 rounded-lg cursor-pointer"
                    >
                      Nominate Another Speaker
                    </button>
                  </div>
                ) : (
                  nominationForm
                )
              ) : submitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-[#F5A623] mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Expression of Interest Received
                  </h3>
                  <p className="text-neutral-200 text-sm sm:text-base max-w-md mb-6">
                    Thank you, {fullName}. Our programme team will review your
                    proposed contribution and follow up directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setGender("");
                      setOrgRole("");
                      setCategory("");
                      setTopic("");
                      setConsent(false);
                    }}
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-6 py-3 rounded-lg cursor-pointer"
                  >
                    Submit Another Proposal
                  </button>
                </div>
              ) : (
                entryForm
              )}
            </div>

            {/* Right Column: Semi-Transparent What We Look For Card with tick.png */}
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

      {/* 4. Help Shape the Conversation CTA (Black band above Navy Footer) */}
      <section className="bg-black text-white py-20 sm:py-24 text-center">
        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight mb-4">
            Help shape the <span className="text-[#F5A623]">conversation.</span>
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-xl mx-auto mb-9 font-normal">
            Tell us how you’d like to contribute.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/speakers#express-interest-speaker"
              className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all shadow-md"
            >
              Register Interest
            </a>
            <a href="/speakers?mode=nominate#express-interest-speaker" className="inline-flex ml-4 text-[#F5A623] underline underline-offset-4 font-medium">Nominate a Speaker</a>
            <Link
              href="/partnerships"
              className="bg-transparent border border-white/80 text-white hover:bg-white/10 font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
