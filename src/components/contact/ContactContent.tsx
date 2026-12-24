"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import {
  GENDER_OPTIONS,
  type StaffSubmit,
  submitSiteForm,
  type GenderOption,
} from "@/lib/submitForm";

const SOCIAL_LINKS = [
  { icon: "/images/program/s1.png", label: "X", href: "https://x.com" },
  {
    icon: "/images/program/s2.png",
    label: "Facebook",
    href: "https://facebook.com",
  },
  {
    icon: "/images/program/s3.png",
    label: "Instagram",
    href: "https://instagram.com",
  },
  {
    icon: "/images/program/s4.png",
    label: "LinkedIn",
    href: "https://linkedin.com",
  },
  {
    icon: "/images/program/s5.png",
    label: "WhatsApp",
    href: "https://whatsapp.com",
  },
];

export default function ContactContent({onStaffSubmit}: {onStaffSubmit?: StaffSubmit; nomination?: boolean} = {}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<GenderOption | "">("");
  const [website, setWebsite] = useState("");
  const [message, setMessage] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !gender ||
      !message.trim() ||
      !agreedTerms ||
      isSubmitting
    )
      return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await (onStaffSubmit ?? submitSiteForm)({
        formType: "contact",
        senderName: fullName.trim(),
        senderEmail: email.trim(),
        sourcePath: "/contact",
        gender,
        agreedToTerms: agreedTerms,
        fields: [
          { label: "Full Name", value: fullName.trim() },
          { label: "Email Address", value: email.trim() },
          { label: "Gender", value: gender },
          { label: "Phone Number", value: phone.trim() },
          { label: "Website", value: website.trim() },
          { label: "Message", value: message.trim() },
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
          : "Unable to send your message right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const entryForm = (<form onSubmit={handleSubmit} className="space-y-6">
                  <p className="text-xs font-bold text-[#F5A623] tracking-wide">
                    Your Organization
                  </p>

                  {/* 3-Column Row */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                  </div>

                  {/* Gender (Required) & Website (Optional) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="contact-gender"
                        className="block text-sm font-medium text-white mb-2"
                      >
                        Gender <span className="text-[#F5A623]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="contact-gender"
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

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Website{" "}
                        <span className="text-white/60 font-normal">
                          (Optional)
                        </span>
                      </label>
                      <input
                        type="text"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Message
                    </label>
                    <textarea
                      rows={6}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-lg bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                    />
                  </div>

                  {/* Required Terms & Privacy Checkbox */}
                  <label className="flex items-start gap-3.5 cursor-pointer select-none pt-1">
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

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={!agreedTerms || isSubmitting}
                      className="bg-[#F5A623] hover:bg-[#e09419] disabled:opacity-45 disabled:hover:bg-[#F5A623] disabled:cursor-not-allowed text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending…</span>
                        </>
                      ) : (
                        <span>Submit Your Message</span>
                      )}
                    </button>
                  </div>
                </form>);
  if (onStaffSubmit) return entryForm;
  return (
    <>
      {/* 2. Map + Contact Details Section with bottom-left & top-right decorative rings */}
      <section className="relative bg-white py-20 sm:py-28 overflow-hidden">
        {/* Bottom-Left Decorative Ring */}
        <div className="absolute -left-24 sm:-left-32 -bottom-24 sm:-bottom-28 w-[420px] sm:w-[540px] h-[300px] sm:h-[380px] pointer-events-none select-none opacity-85 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Bottom Left"
            width={540}
            height={380}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Top-Right Decorative Ring */}
        <div className="absolute -right-24 sm:-right-32 -top-20 sm:-top-24 w-[420px] sm:w-[540px] h-[300px] sm:h-[380px] pointer-events-none select-none opacity-85 z-0 rotate-180">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Top Right"
            width={540}
            height={380}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
          <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Nairobi, Kenya Map with Floating Location Card */}
            <div className="lg:col-span-6 relative rounded-[20px] overflow-hidden min-h-[460px] sm:min-h-[540px] border border-neutral-200 shadow-md bg-neutral-100">
              <iframe
                title="Nairobi, Kenya Map"
                src="https://maps.google.com/maps?q=Nairobi,Kenya&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[460px] sm:min-h-[540px] border-0 grayscale-[20%] contrast-[1.03]"
              />

              {/* Floating Top-Left White Nairobi Card matching Contact.png */}
              <div className="absolute top-5 left-5 bg-white rounded-2xl p-5 shadow-lg border border-neutral-100 w-[230px] z-10">
                <p className="text-sm font-bold text-neutral-950">Nairobi</p>
                <p className="text-xs text-neutral-600 mt-0.5 mb-3.5">
                  Nairobi, Kenya
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nairobi,+Kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#3378FF] hover:bg-[#2363E3] text-white text-xs font-semibold px-4 py-2 rounded-full inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Open in Maps</span>
                </a>
              </div>
            </div>

            {/* Right Column: Contact Details Card */}
            <div className="lg:col-span-6 bg-[#EBECEE] rounded-[20px] p-8 sm:p-10 lg:p-12 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-neutral-950 tracking-tight mb-5">
                  Contact Details
                </h2>

                <p className="text-neutral-700 text-base sm:text-[17px] leading-[1.6] font-normal mb-10">
                  Have a question about attending, exhibiting, partnering or
                  speaking? Send us a message and the right team will get back
                  to you. Whether you represent a government, an employer, a
                  university or a startup, we’d like to hear how you want to be
                  part of Workforce Deal Lab Africa.
                </p>

                {/* Address, Phone, E-mail */}
                <div className="space-y-6 mb-12">
                  <div className="flex items-start gap-4">
                    <Image
                      src="/images/program/adress.png"
                      alt="Address"
                      width={26}
                      height={26}
                      className="w-6 h-6 object-contain shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-bold text-neutral-950">
                        Address
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-700 mt-0.5">
                        123, Coastal road, Rwanda
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Image
                      src="/images/program/phone.png"
                      alt="Phone"
                      width={26}
                      height={26}
                      className="w-6 h-6 object-contain shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-bold text-neutral-950">
                        Phone
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-700 mt-0.5">
                        +123 456 7890
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Image
                      src="/images/program/email.png"
                      alt="E-mail"
                      width={26}
                      height={26}
                      className="w-6 h-6 object-contain shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="text-sm font-bold text-neutral-950">
                        E-mail
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-700 mt-0.5">
                        info@gmail.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Icons Row: s1.png to s5.png */}
              <div className="flex items-center gap-6 pt-2">
                {SOCIAL_LINKS.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    aria-label={social.label}
                    className="w-7 h-7 flex items-center justify-center hover:opacity-75 transition-opacity"
                  >
                    <Image
                      src={social.icon}
                      alt={social.label}
                      width={28}
                      height={28}
                      className="w-6 h-6 object-contain"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Send Us a Message Section (ui.png background + full-width almost-transparent glass form) */}
      <section className="relative w-full py-20 sm:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/program/ui.png"
            alt="Send us a message background"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#0B1F33]/40" />
        </div>

        <div className="relative z-10 w-full px-6 sm:px-8 md:px-10 lg:px-12">
          <div className="max-w-[1260px] mx-auto">
            <div className="mb-10">
              <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
                Send Us a <br />
                <span className="text-[#F5A623]">Message</span>
              </h2>
            </div>

            <div className="bg-[#1A2B3C]/60 backdrop-blur-md border border-white/20 rounded-[24px] p-6 sm:p-10 shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-[#F5A623] mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Message Sent
                  </h3>
                  <p className="text-neutral-200 text-sm sm:text-base max-w-md mb-6">
                    Thank you, {fullName}. The right team at Workforce Deal Lab
                    Africa will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
                      setGender("");
                      setWebsite("");
                      setMessage("");
                      setAgreedTerms(false);
                    }}
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                entryForm
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
