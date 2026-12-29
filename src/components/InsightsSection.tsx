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
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitSiteForm } from "@/lib/submitForm";

export default function InsightsSection() {
  const [person, setPerson] = useState(emptyParticipant);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await submitSiteForm({
        senderName: displayName(person),
        formType: "insights-subscribe",
        senderEmail: email.trim(),
        sourcePath: "/",
        fields: [
          ...participantFields(person),
          updatesField(e.currentTarget),
          { label: "Email Address", value: email.trim() },
          {
            label: "Subscription Source",
            value: "Homepage — Ideas for What Comes Next",
          },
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
      id="insights"
      className="bg-white py-24 sm:py-28 border-t border-neutral-200"
    >
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Heading */}
        <div className="mb-12 sm:mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold text-neutral-950 tracking-tight">
            BE PART OF THE CONVERSATION.
            <br />
            <span className="text-[#F5A623]">HELP</span> SHAPE WHAT COMES NEXT.
          </h2>
        </div>

        {/* 2-Card Empty State matching ui/newupdates/Insights empty state.png */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 items-stretch">
          {/* Left Dark Navy Card: Be Part of the Conversation */}
          <div className="bg-[#0B1F33] text-white rounded-[24px] p-8 sm:p-10 lg:p-11 flex flex-col justify-between">
            <div>
              <p className="text-neutral-300 text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-lg mb-5">
                Join the people and institutions working to strengthen the
                relationship between education and employment across Africa.
              </p>
              <p className="text-neutral-300 text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-lg mb-8">
                Register your interest to receive programme announcements,
                participation opportunities and important summit updates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/register-interest"
                className="relative -top-6 bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 sm:px-7 py-4 rounded-xl inline-flex items-center gap-2.5 transition-all shadow-sm"
              >
                <span>Register Your Interest</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <p className="w-full text-sm sm:text-base font-bold">
                Workforce Deal Lab Africa | 19–21 May 2027 | Nairobi, Kenya
              </p>
            </div>
          </div>

          {/* Right White Outlined Card: Get the First Insights */}
          <div className="bg-white border border-[#0B1F33]/55 rounded-[24px] p-8 sm:p-10 lg:p-11 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#64748B] uppercase tracking-[0.14em] mb-4">
                GET THE FIRST INSIGHTS
              </p>
              <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0B1F33] leading-[1.18] tracking-tight mb-4">
                Summit News And New Insights <br className="hidden sm:inline" />
                In Your Inbox
              </h3>
              <p className="text-neutral-700 text-sm sm:text-base lg:text-[17px] leading-relaxed font-normal max-w-lg mb-8">
                Workforce Insights, Employer Perspectives And Summit
                Announcements, Sent When We Publish.
              </p>
            </div>

            <div>
              {subscribed ? (
                <div className="rounded-xl bg-[#ECFDF5] border border-[#10B981]/40 px-5 py-4 flex items-center gap-3 text-sm text-[#065F46]">
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                  <span>
                    Thank you for subscribing! Check your inbox for
                    confirmation.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-4 min-w-0">
                  <div className="text-neutral-900">
                    <ParticipantFields
                      withCountry
                      value={person}
                      onChange={setPerson}
                    />
                    <div className="mt-4">
                      <UpdatesPreference />
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email address *"
                      aria-label="Email address"
                      className="flex-1 bg-white border border-[#0B1F33]/65 text-neutral-900 placeholder:text-neutral-400 rounded-xl px-4 py-3.5 text-sm outline-none focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/30 transition-all"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#F5A623] hover:bg-[#e09419] disabled:opacity-60 text-white font-semibold text-xs uppercase tracking-[0.12em] px-7 py-4 rounded-xl inline-flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>SENDING…</span>
                        </>
                      ) : (
                        <span>SUBSCRIBE</span>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {submitError && (
                <p role="alert" className="mt-2.5 text-xs text-red-600">
                  {submitError}
                </p>
              )}

              <p className="text-xs text-neutral-500 mt-3.5">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
