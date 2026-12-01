"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { CheckCheck, ChevronDown, CheckCircle2 } from "lucide-react";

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
  { id: "research", label: "Research and Knowledge Partners" },
  { id: "education", label: "Education and Skills Partners" },
  { id: "technology", label: "Technology and Innovation Ecosystem Partners" },
  { id: "industry", label: "Industry and Employer Partners" },
  { id: "development", label: "Development, Foundation and Impact Partners" },
  { id: "government", label: "Public Policy and Government Partners" },
  { id: "hospitality", label: "Hospitality and Venue Partners" },
  { id: "solutions", label: "Solutions Showcase and Exhibition Partners" },
  { id: "media", label: "Media and Communications Partners" },
];

const AREAS_OF_INTEREST = [
  "Education-to-Employment Transitions",
  "Skills Development & Curriculum Alignment",
  "Technology, AI & the Future of Work",
  "Employer & Industry Collaboration",
  "Youth Employment & Inclusion",
  "Policy, Funding & Systems Alignment",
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
      (cat) => cat.id === categoryParam || cat.label === categoryParam
    )?.label ?? "";

  const [organisationName, setOrganisationName] = useState("");
  const [website, setWebsite] = useState("");
  const [country, setCountry] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [contactPosition, setContactPosition] = useState("");
  const [organisationType, setOrganisationType] = useState("");
  const [preferredCategory, setPreferredCategory] = useState(matchedInitialCategory);
  const [areaOfInterest, setAreaOfInterest] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (matchedInitialCategory) {
      setPreferredCategory(matchedInitialCategory);
    }
  }, [matchedInitialCategory]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setOrganisationName("");
    setWebsite("");
    setCountry("");
    setContactName("");
    setEmail("");
    setContactPosition("");
    setOrganisationType("");
    setPreferredCategory(matchedInitialCategory);
    setAreaOfInterest("");
    setAdditionalInfo("");
    setConsent(false);
    setSubmitted(false);
  };

  return (
    <section className="relative w-full py-16 sm:py-24 overflow-hidden">
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/partnerships/partnerenqiryimage.png"
          alt="Workforce DealLab Africa Conference Room"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0B1F33]/35" />
      </div>

      {/* Content Grid */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Almost-Transparent Frosted Glass Form Card */}
          <div className="lg:col-span-7 bg-[#2E3F50]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="py-12 px-4 text-center">
                <div className="w-16 h-16 rounded-full bg-[#F5A623]/20 border border-[#F5A623] flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-[#F5A623]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  Partnership enquiry received
                </h3>
                <p className="text-neutral-200 text-base sm:text-lg max-w-lg mx-auto mb-8 leading-relaxed">
                  Thank you, <span className="font-semibold text-white">{contactName}</span>. A
                  confirmation email has been sent to{" "}
                  <span className="font-semibold text-white">{email}</span> and our partnerships
                  team will follow up regarding{" "}
                  <span className="font-semibold text-[#F5A623]">
                    {preferredCategory || "your partnership enquiry"}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-bold text-xs uppercase tracking-[0.14em] px-8 py-4 rounded-lg transition-all shadow-md cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Row 1: Organisation Name & Website */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="organisationName"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Organisation Name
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

                {/* Row 2: Country & Contact Person's Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="country"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Country
                    </label>
                    <input
                      id="country"
                      type="text"
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Contact Person’s Name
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
                </div>

                {/* Row 3: Email Address & Contact Person's Position */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Email Address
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
                      htmlFor="contactPosition"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Contact Person’s Position
                    </label>
                    <input
                      id="contactPosition"
                      type="text"
                      required
                      value={contactPosition}
                      onChange={(e) => setContactPosition(e.target.value)}
                      className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                    />
                  </div>
                </div>

                {/* Row 4: Organisation Type */}
                <div>
                  <label
                    htmlFor="organisationType"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Organisation Type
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
                        <option key={type} value={type} className="text-neutral-900">
                          {type}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {/* Row 5: Preferred partnership category (auto-populated from ?category=) */}
                <div>
                  <label
                    htmlFor="preferredCategory"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Preferred partnership category
                  </label>
                  <div className="relative">
                    <select
                      id="preferredCategory"
                      required
                      value={preferredCategory}
                      onChange={(e) => setPreferredCategory(e.target.value)}
                      className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                        preferredCategory ? "text-neutral-900" : "text-neutral-500"
                      }`}
                    >
                      <option value="" disabled>
                        Select...
                      </option>
                      {PARTNERSHIP_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.label} className="text-neutral-900">
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {/* Row 6: Area of Interest (Optional) */}
                <div>
                  <label
                    htmlFor="areaOfInterest"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Area of Interest{" "}
                    <span className="text-white/45 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <select
                      id="areaOfInterest"
                      value={areaOfInterest}
                      onChange={(e) => setAreaOfInterest(e.target.value)}
                      className={`w-full appearance-none bg-white rounded-xl px-4 py-3.5 pr-11 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow cursor-pointer ${
                        areaOfInterest ? "text-neutral-900" : "text-neutral-500"
                      }`}
                    >
                      <option value="">Select...</option>
                      {AREAS_OF_INTEREST.map((area) => (
                        <option key={area} value={area} className="text-neutral-900">
                          {area}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-neutral-600 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {/* Row 7: Additional Information (Optional) */}
                <div>
                  <label
                    htmlFor="additionalInfo"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Additional Information{" "}
                    <span className="text-white/45 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="additionalInfo"
                    rows={5}
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow resize-y"
                  />
                </div>

                {/* Row 8: Consent Checkbox */}
                <label className="flex items-start gap-3.5 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border border-white/50 bg-transparent accent-[#F5A623] shrink-0 cursor-pointer"
                  />
                  <span className="text-sm text-white/85 leading-relaxed">
                    I consent to Nanaade using this information to respond to my enquiry, in line
                    with the privacy notice.
                  </span>
                </label>

                {/* Row 9: Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-bold text-xs uppercase tracking-[0.14em] px-8 py-4 rounded-lg transition-all shadow-md cursor-pointer"
                  >
                    Submit Partnership Enquiry
                  </button>
                </div>
              </form>
            )}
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
    </section>
  );
}
