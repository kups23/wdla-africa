"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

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
];

const SOLUTION_CATEGORIES = [
  "Education and Skills",
  "Jobs and Talent",
  "AI and Technology",
  "University–industry Collaboration",
  "Enterprise and Innovation",
];

const PARTICIPATION_TYPES = [
  "Showcase Exhibitor",
  "Showcase Mobilization Partner",
  "Showcase Infrastructure Partner",
];

export default function ApplyToExhibitContent() {
  const [orgName, setOrgName] = useState("");
  const [website, setWebsite] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [orgType, setOrgType] = useState("");
  const [country, setCountry] = useState("");
  const [orgRole, setOrgRole] = useState("");
  const [solutionTitle, setSolutionTitle] = useState("");
  const [solutionCategory, setSolutionCategory] = useState("");
  const [problemAddressed, setProblemAddressed] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [targetUsers, setTargetUsers] = useState("");
  const [demoReqs, setDemoReqs] = useState("");
  const [participationType, setParticipationType] = useState("");
  const [infraSupport, setInfraSupport] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!orgName.trim() || !email.trim() || !consent) return;
    setSubmitted(true);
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
                Tell us about your organisation and your solution. The team reviews every
                application against the five Showcase areas.
              </p>
            </div>

            {/* Right Column: la.png + Floating White Card WHAT HAPPENS NEXT */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[560px] pb-4 sm:pb-8">
                <div className="relative w-[300px] sm:w-[355px] lg:w-[375px] aspect-[395/593] mx-auto sm:mr-0 sm:ml-auto rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/program/la.png"
                    alt="Apply to Exhibit"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 300px, 375px"
                  />
                </div>

                {/* Overlapping White Card */}
                <div className="relative sm:absolute sm:left-0 sm:bottom-0 -mt-12 sm:mt-0 mx-auto sm:mx-0 w-full max-w-[380px] bg-white rounded-[20px] p-6 sm:p-7 shadow-[0_14px_38px_rgba(11,31,51,0.14)] border border-neutral-200/90 z-20">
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
                        <p className="text-xs text-neutral-500 mt-0.5">About 10 minutes</p>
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
                        <p className="text-xs text-neutral-500 mt-0.5">Sent straight away</p>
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

      {/* 3. Application Form Section (di.png background + almost-transparent form + What we look for) */}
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
              Express interest <br />
              to <span className="text-[#F5A623]">speak</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Almost-Transparent Frosted Glass Form Card */}
            <div className="lg:col-span-7 bg-[#1A2B3C]/60 backdrop-blur-md border border-white/15 rounded-[24px] p-6 sm:p-9 shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <CheckCircle2 className="w-12 h-12 text-[#F5A623] mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Application Submitted
                  </h3>
                  <p className="text-neutral-200 text-sm sm:text-base max-w-md mb-6">
                    Thank you for applying on behalf of {orgName}. Our team will review your
                    solution against the five Showcase areas and send a confirmation email.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setOrgName("");
                      setWebsite("");
                      setContactName("");
                      setEmail("");
                      setOrgType("");
                      setCountry("");
                      setOrgRole("");
                      setSolutionTitle("");
                      setSolutionCategory("");
                      setProblemAddressed("");
                      setShortDesc("");
                      setTargetUsers("");
                      setDemoReqs("");
                      setParticipationType("");
                      setInfraSupport("");
                      setConsent(false);
                    }}
                    className="bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.1em] px-6 py-3 rounded-lg cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Part 1: Your Organization */}
                  <div className="space-y-5">
                    <p className="text-xs font-bold text-[#F5A623] tracking-wide">
                      Your Organization
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Organization Name
                        </label>
                        <input
                          type="text"
                          required
                          value={orgName}
                          onChange={(e) => setOrgName(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Website
                        </label>
                        <input
                          type="text"
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Contact person’s name
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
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
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Organization type
                        </label>
                        <select
                          value={orgType}
                          onChange={(e) => setOrgType(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-800 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        >
                          <option value="">Select...</option>
                          {ORGANIZATION_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Country
                        </label>
                        <input
                          type="text"
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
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
                        value={orgRole}
                        onChange={(e) => setOrgRole(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                  </div>

                  {/* Part 2: Your Solution */}
                  <div className="space-y-5 pt-2">
                    <p className="text-xs font-bold text-[#F5A623] tracking-wide">
                      Your Solution
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Solution Title
                        </label>
                        <input
                          type="text"
                          required
                          value={solutionTitle}
                          onChange={(e) => setSolutionTitle(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-white mb-2">
                          Solution Category
                        </label>
                        <select
                          value={solutionCategory}
                          onChange={(e) => setSolutionCategory(e.target.value)}
                          className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-800 outline-none focus:ring-2 focus:ring-[#F5A623]"
                        >
                          <option value="">Select...</option>
                          {SOLUTION_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Problem being addressed
                      </label>
                      <textarea
                        rows={5}
                        value={problemAddressed}
                        onChange={(e) => setProblemAddressed(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Short description of the problem
                      </label>
                      <textarea
                        rows={5}
                        value={shortDesc}
                        onChange={(e) => setShortDesc(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Target Users
                      </label>
                      <input
                        type="text"
                        value={targetUsers}
                        onChange={(e) => setTargetUsers(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
                  </div>

                  {/* Part 3: Your Solution - Demonstration & Participation */}
                  <div className="space-y-5 pt-2">
                    <p className="text-xs font-bold text-[#F5A623] tracking-wide">
                      Your Solution
                    </p>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Demonstration Requirements{" "}
                        <span className="text-white/60 font-normal">(Optional)</span>
                      </label>
                      <textarea
                        rows={5}
                        value={demoReqs}
                        onChange={(e) => setDemoReqs(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Preferred Participation Type
                      </label>
                      <select
                        value={participationType}
                        onChange={(e) => setParticipationType(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-800 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      >
                        <option value="">Select...</option>
                        {PARTICIPATION_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-white mb-2">
                        Interested in exhibition infrastructure or support?{" "}
                        <span className="text-white/60 font-normal">(optional)</span>
                      </label>
                      <input
                        type="text"
                        value={infraSupport}
                        onChange={(e) => setInfraSupport(e.target.value)}
                        className="w-full rounded-lg bg-white px-4 py-3.5 text-sm text-neutral-900 outline-none focus:ring-2 focus:ring-[#F5A623]"
                      />
                    </div>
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

                  <div className="pt-2">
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
    </>
  );
}
