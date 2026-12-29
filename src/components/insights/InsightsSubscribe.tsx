"use client";

import UpdatesPreference, {
  updatesField,
} from "@/components/UpdatesPreference";
import ParticipantFields from "@/components/ParticipantFields";
import {
  emptyParticipant,
  displayName,
  participantFields,
} from "@/lib/participant";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitSiteForm } from "@/lib/submitForm";

export default function InsightsSubscribe() {
  const [person, setPerson] = useState(emptyParticipant);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitSiteForm({
        senderName: displayName(person),
        formType: "insights-subscribe",
        senderEmail: email.trim(),
        sourcePath: "/insights",
        fields: [
          ...participantFields(person),
          updatesField(e.currentTarget),
          { label: "Email Address", value: email.trim() },
          { label: "Subscription Source", value: "Insights & News Page" },
        ],
      });

      setSubscribed(true);
      setEmail("");
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to subscribe right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="subscribe-insights"
      className="bg-[#0B1F33] py-20 sm:py-24 scroll-mt-10 border-b border-white/15"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Stay Informed Heading */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.2em] mb-4">
              Stay informed
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.12] tracking-tight">
              Get new insights in{" "}
              <span className="text-[#F5A623]">
                your <br />
                inbox.
              </span>
            </h2>
          </div>

          {/* Right Column: Email Subscription Input & Gold Arrow Button */}
          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="bg-white/10 border border-[#F5A623]/50 rounded-2xl p-6 flex items-center gap-4">
                <CheckCircle2 className="w-6 h-6 text-[#F5A623] shrink-0" />
                <div>
                  <p className="text-white font-bold text-sm">
                    You’re subscribed!
                  </p>
                  <p className="text-neutral-300 text-xs mt-0.5">
                    We’ll send new Workforce Deal Lab Africa insights and summit
                    updates straight to your inbox.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full space-y-4">
                <div className="text-white">
                  <ParticipantFields
                    withCountry
                    value={person}
                    onChange={setPerson}
                  />
                  <div className="mt-4">
                    <UpdatesPreference />
                  </div>
                </div>
                <label
                  htmlFor="insights-email"
                  className="block text-sm font-medium text-white mb-2.5"
                >
                  Email Address *
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="insights-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white text-neutral-900 placeholder:text-neutral-400 rounded-xl px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-[#F5A623] transition-shadow"
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-label="Subscribe to insights"
                    className="w-14 h-[52px] bg-[#F5A623] hover:bg-[#e09419] disabled:opacity-65 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center shrink-0 transition-all shadow-md cursor-pointer"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <ArrowRight className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {submitError && (
                  <p role="alert" className="mt-2.5 text-xs text-red-300">
                    {submitError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
