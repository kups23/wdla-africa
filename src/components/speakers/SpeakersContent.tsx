"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const SPEAKERS = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  name: "Divine Festus",
  role: "CEO & Founder of MoneyLabs",
  image: "/images/meet.jpg",
}));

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

export default function SpeakersContent() {
  const [activeSpeakerId, setActiveSpeakerId] = useState<number | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orgRole, setOrgRole] = useState("");
  const [category, setCategory] = useState("");
  const [topic, setTopic] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !consent) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* 2. Intro + 3x3 Speaker Cards Grid with Hover Social Overlay */}
      <section className="relative bg-white py-20 sm:py-28 overflow-hidden">
        {/* Top-Right Decorative Ring */}
        <div className="absolute -right-24 sm:-right-32 lg:-right-36 -top-20 sm:-top-24 lg:-top-28 w-[420px] sm:w-[540px] lg:w-[620px] h-[300px] sm:h-[380px] lg:h-[430px] pointer-events-none select-none opacity-85 z-0 rotate-180">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Top Right"
            width={620}
            height={430}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Left Accent Ring behind Speaker Cards */}
        <div className="absolute -left-28 sm:-left-36 top-[460px] w-[420px] sm:w-[520px] h-[300px] sm:h-[380px] pointer-events-none select-none opacity-80 z-0">
          <Image
            src="/images/about/aboutring.png"
            alt="Decorative Ring Left"
            width={520}
            height={380}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12 relative z-10">
          {/* Centered Heading */}
          <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-16">
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold text-neutral-900 leading-[1.1] tracking-tight mb-5">
              Meet the voices shaping the <br />
              <span className="text-[#F5A623]">conversation.</span>
            </h2>
            <p className="text-base sm:text-lg text-neutral-700 leading-relaxed font-normal max-w-2xl mx-auto">
              Facilitated working sessions bringing together selected institutions to
              explore shared challenges, develop collaboration opportunities and advance
              practical follow-through.
            </p>
          </div>

          {/* 3x3 Speaker Cards Grid */}
          <div className="max-w-[1260px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9">
            {SPEAKERS.map((speaker) => {
              const isActive = activeSpeakerId === speaker.id;
              return (
                <div
                  key={speaker.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  aria-label={`Toggle social links for ${speaker.name}`}
                  onClick={() =>
                    setActiveSpeakerId((prev) =>
                      prev === speaker.id ? null : speaker.id
                    )
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveSpeakerId((prev) =>
                        prev === speaker.id ? null : speaker.id
                      );
                    }
                  }}
                  className="relative rounded-[20px] overflow-hidden aspect-[4/4.6] bg-neutral-200 shadow-md group cursor-pointer select-none"
                >
                  <Image
                    src={speaker.image}
                    alt={speaker.name}
                    fill
                    className={`object-cover object-top transition-all duration-300 group-hover:scale-105 group-hover:blur-[4px] ${
                      isActive ? "scale-105 blur-[4px]" : ""
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Hover (Desktop) & Tap-to-Toggle (Mobile) Blur Overlay with yi.png, yi2.png, yi3.png */}
                  <div
                    className={`absolute inset-0 bg-[#0B1F33]/55 transition-opacity duration-300 flex items-center justify-center gap-5 z-10 ${
                      isActive
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                    }`}
                  >
                    <Link
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${speaker.name} on LinkedIn`}
                      className="w-14 h-14 flex items-center justify-center transition-transform hover:scale-110"
                    >
                      <Image
                        src="/images/program/yi.png"
                        alt="LinkedIn"
                        width={56}
                        height={56}
                        className="w-13 h-13 object-contain"
                      />
                    </Link>
                    <Link
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${speaker.name} on Facebook`}
                      className="w-14 h-14 flex items-center justify-center transition-transform hover:scale-110"
                    >
                      <Image
                        src="/images/program/yi2.png"
                        alt="Facebook"
                        width={56}
                        height={56}
                        className="w-13 h-13 object-contain"
                      />
                    </Link>
                    <Link
                      href="https://x.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`${speaker.name} on X`}
                      className="w-14 h-14 flex items-center justify-center transition-transform hover:scale-110"
                    >
                      <Image
                        src="/images/program/yi3.png"
                        alt="X"
                        width={56}
                        height={56}
                        className="w-13 h-13 object-contain"
                      />
                    </Link>
                  </div>

                  {/* Bottom Gradient Nameplate */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1F33] via-[#0B1F33]/85 to-transparent pt-14 pb-6 px-5 text-center flex flex-col items-center justify-end z-20 pointer-events-none">
                    <h3 className="text-lg font-bold text-white mb-0.5">
                      {speaker.name}
                    </h3>
                    <p className="text-xs text-neutral-300 mb-3">{speaker.role}</p>
                    <div className="w-14 h-[2.5px] bg-[#F5A623] rounded-full" />
                  </div>
                </div>
              );
            })}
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
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.1] tracking-tight">
              Express interest <br />
              to <span className="text-[#F5A623]">speak</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Almost-Transparent Frosted Glass Form Card */}
            <div className="lg:col-span-7 bg-[#1A2B3C]/65 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-9 shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-[#F5A623] mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Expression of Interest Received
                  </h3>
                  <p className="text-neutral-200 text-sm sm:text-base max-w-md mb-6">
                    Thank you, {fullName}. Our programme team will review your proposed
                    contribution and follow up directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName("");
                      setEmail("");
                      setPhone("");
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
                <form onSubmit={handleSubmit} className="space-y-5">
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
                        <span className="text-white/60 font-normal">(Optional)</span>
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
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

                  <label className="flex items-center gap-3 text-xs sm:text-sm text-white/90 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="w-4 h-4 rounded border-white/60 accent-[#F5A623]"
                    />
                    <span>
                      I consent to registration and agree to the privacy terms.
                    </span>
                  </label>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-8 py-4 rounded-lg inline-flex items-center gap-2.5 transition-all shadow-md cursor-pointer"
                    >
                      <span>Submit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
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
            Register to attend, or tell us how you’d like to contribute.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register-interest"
              className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-3.5 rounded-lg inline-flex items-center transition-all shadow-md"
            >
              Register Interest
            </Link>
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
