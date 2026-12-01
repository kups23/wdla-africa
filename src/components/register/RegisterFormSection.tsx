"use client";

import { useState, useEffect, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, ChevronDown, CheckCircle2 } from "lucide-react";

const ORGANISATION_TYPES = [
  "General Delegate",
  "Government and Public Sector",
  "Employer and Industry",
  "Education and Research",
  "Development Partner",
  "Youth and Emerging Professional",
  "Media",
  "Technology and Innovation",
  "Other",
];

const INFO_CARDS = [
  {
    icon: "/images/register/reg1.png",
    title: "Venue",
    description:
      "Nairobi, Kenya (proposed). Venue details will be published once confirmed.",
  },
  {
    icon: "/images/register/reg2.png",
    title: "Travel",
    description:
      "Travel guidance and visa information will be shared with registered delegates.",
  },
  {
    icon: "/images/register/reg3.png",
    title: "Accommodation",
    description: "Accommodation options will be listed once confirmed.",
  },
];

interface RegisterFormSectionProps {
  selectedCategory?: string;
}

export default function RegisterFormSection({ selectedCategory = "" }: RegisterFormSectionProps) {
  const [fullName, setFullName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [contactName, setContactName] = useState("");
  const [secondaryEmail, setSecondaryEmail] = useState("");
  const [contactPosition, setContactPosition] = useState("");
  const [organisationType, setOrganisationType] = useState(selectedCategory);
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedCategory) {
      setOrganisationType(selectedCategory);
    }
  }, [selectedCategory]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName("");
    setEmailAddress("");
    setPhoneNumber("");
    setContactName("");
    setSecondaryEmail("");
    setContactPosition("");
    setOrganisationType("");
    setAdditionalInfo("");
    setConsent(false);
    setSubmitted(false);
  };

  return (
    <section
      id="register-form"
      className="relative w-full py-20 sm:py-28 overflow-hidden scroll-mt-10"
    >
      {/* Full-bleed Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/register/register-interestimage2.png"
          alt="Register Interest Notebook Background"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0B1F33]/25" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Top Heading above left column */}
        <div className="mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
            Tell Us About <br />
            <span className="text-[#F5A623]">Yourself</span>
          </h2>
        </div>

        {/* 2-Column Layout: Form Card (Left) + Stacked Info Cards (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Almost-Transparent Dark Frosted Card with Form */}
          <div className="lg:col-span-7 bg-[#2E3C4B]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-10 shadow-2xl">
            {submitted ? (
              <div className="py-12 px-4 text-center">
                <div className="w-16 h-16 rounded-full bg-[#F5A623]/20 border border-[#F5A623] flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-[#F5A623]" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  Interest registered
                </h3>
                <p className="text-neutral-200 text-base sm:text-lg max-w-lg mx-auto mb-8 leading-relaxed">
                  Thank you, <span className="font-semibold text-white">{fullName}</span>. Your
                  interest has been noted for{" "}
                  <span className="font-semibold text-[#F5A623]">
                    {organisationType || "Workforce DealLab Africa 2027"}
                  </span>
                  . Updates will be shared to{" "}
                  <span className="font-semibold text-white">{emailAddress}</span>.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-[#F5A623] hover:bg-[#e09419] text-white font-bold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md cursor-pointer"
                >
                  Register Another Delegate
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Row 1: Full Name & Email Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="emailAddress"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="emailAddress"
                      type="email"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                    />
                  </div>
                </div>

                {/* Row 2: Phone number (Optional) & Contact Person's Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phoneNumber"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Phone number{" "}
                      <span className="text-white/55 font-normal">(Optional)</span>
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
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
                      htmlFor="secondaryEmail"
                      className="block text-sm font-medium text-white mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="secondaryEmail"
                      type="email"
                      value={secondaryEmail}
                      onChange={(e) => setSecondaryEmail(e.target.value)}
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

                {/* Row 5: Additional Information (Optional) */}
                <div>
                  <label
                    htmlFor="additionalInfo"
                    className="block text-sm font-medium text-white mb-2"
                  >
                    Additional Information{" "}
                    <span className="text-white/55 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="additionalInfo"
                    rows={5}
                    value={additionalInfo}
                    onChange={(e) => setAdditionalInfo(e.target.value)}
                    className="w-full bg-white text-neutral-900 rounded-xl px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow resize-y"
                  />
                </div>

                {/* Row 6: Consent Checkbox */}
                <label className="flex items-start gap-3.5 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border border-white/60 bg-transparent accent-[#F5A623] shrink-0 cursor-pointer"
                  />
                  <span className="text-sm text-white/95 leading-relaxed">
                    I consent to registration and agree to the privacy terms.
                  </span>
                </label>

                {/* Row 7: Submit CTA Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-bold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md cursor-pointer"
                  >
                    Register Interest
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: 3 Stacked Semi-Transparent Frosted Cards (Venue, Travel, Accommodation) */}
          <div className="lg:col-span-5 space-y-6">
            {INFO_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white/65 backdrop-blur-md border border-white/40 rounded-[24px] p-7 sm:p-8 shadow-xl"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 relative mb-5">
                  <Image
                    src={card.icon}
                    alt={card.title}
                    width={56}
                    height={56}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F33] tracking-tight mb-2">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed font-normal">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
