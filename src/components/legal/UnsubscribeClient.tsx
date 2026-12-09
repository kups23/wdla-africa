"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MailX, RotateCcw, AlertCircle, Loader2 } from "lucide-react";

type Status = "loading" | "unsubscribed" | "resubscribed" | "invalid" | "error";

export default function UnsubscribeClient() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  const [status, setStatus] = useState<Status>("loading");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!email || !token) {
      setStatus("invalid");
      return;
    }

    let cancelled = false;

    async function processUnsubscribe() {
      try {
        const res = await fetch("/api/unsubscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, token, action: "unsubscribe" }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
        };

        if (cancelled) return;

        if (!res.ok || !data.ok) {
          setStatus(res.status === 400 ? "invalid" : "error");
          setErrorMsg(data.error || "Unable to verify this unsubscribe link.");
          return;
        }

        setStatus("unsubscribed");
      } catch {
        if (!cancelled) {
          setStatus("error");
          setErrorMsg("A network error occurred. Please try again.");
        }
      }
    }

    processUnsubscribe();
    return () => {
      cancelled = true;
    };
  }, [email, token]);

  const handleToggle = async (action: "unsubscribe" | "resubscribe") => {
    setBusy(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token, action }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to update your preferences right now.");
      } else {
        setStatus(action === "resubscribe" ? "resubscribed" : "unsubscribed");
      }
    } catch {
      setErrorMsg("A network error occurred. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0B1F33] flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-[540px] bg-white rounded-[24px] overflow-hidden shadow-2xl border border-white/10">
        {/* Top Navy Brand Header */}
        <div className="bg-[#0B1F33] px-8 py-7 border-b-[3px] border-[#F5A623] flex items-center justify-between">
          <Link href="/" className="inline-block">
            <Image
              src="/images/dla.svg"
              alt="Workforce Deal Lab Africa"
              width={220}
              height={24}
              className="h-6 sm:h-7 w-auto object-contain"
              priority
            />
          </Link>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5A623]">
            EMAIL PREFERENCES
          </span>
        </div>

        {/* Body */}
        <div className="p-8 sm:p-10 text-center">
          {status === "loading" && (
            <div className="py-8 flex flex-col items-center">
              <Loader2 className="w-10 h-10 text-[#F5A623] animate-spin mb-4" />
              <h1 className="text-2xl font-bold text-[#0B1F33] mb-2">
                Updating your preferences…
              </h1>
              <p className="text-sm text-neutral-600">
                Please wait a moment while we process your unsubscribe request.
              </p>
            </div>
          )}

          {status === "unsubscribed" && (
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#FFF7E6] border border-[#F5A623]/30 flex items-center justify-center mb-5">
                <MailX className="w-7 h-7 text-[#D97706]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1F33] mb-3">
                You&apos;ve been unsubscribed.
              </h1>
              <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mb-4">
                <span className="font-semibold text-[#0B1F33]">{email}</span> has been
                removed from Workforce Deal Lab Africa email updates.
              </p>
              <p className="text-xs text-neutral-500 leading-relaxed mb-7">
                Changed your mind? You can re-subscribe in one click below, or contact us
                anytime at{" "}
                <a
                  href="mailto:info@wdlafrica.org"
                  className="text-[#0B1F33] underline font-medium"
                >
                  info@wdlafrica.org
                </a>
                .
              </p>

              {errorMsg && (
                <p className="text-xs text-red-600 mb-4">{errorMsg}</p>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                <Link
                  href="/"
                  className="w-full sm:w-auto bg-[#0B1F33] hover:bg-[#132f4c] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors"
                >
                  Back to Homepage
                </Link>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleToggle("resubscribe")}
                  className="w-full sm:w-auto border border-neutral-300 hover:border-[#0B1F33] text-[#0B1F33] font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{busy ? "Updating…" : "Re-subscribe"}</span>
                </button>
              </div>
            </div>
          )}

          {status === "resubscribed" && (
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#ECFDF5] border border-[#10B981]/30 flex items-center justify-center mb-5">
                <CheckCircle2 className="w-7 h-7 text-[#059669]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1F33] mb-3">
                You&apos;re subscribed again.
              </h1>
              <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed mb-7">
                <span className="font-semibold text-[#0B1F33]">{email}</span> will
                continue receiving programme updates, speaker announcements and insights
                from Workforce Deal Lab Africa.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                <Link
                  href="/"
                  className="w-full sm:w-auto bg-[#F5A623] hover:bg-[#e09419] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors"
                >
                  Back to Homepage
                </Link>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleToggle("unsubscribe")}
                  className="w-full sm:w-auto border border-neutral-300 hover:border-[#0B1F33] text-neutral-700 font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors cursor-pointer disabled:opacity-60"
                >
                  {busy ? "Updating…" : "Unsubscribe"}
                </button>
              </div>
            </div>
          )}

          {(status === "invalid" || status === "error") && (
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mb-5">
                <AlertCircle className="w-7 h-7 text-red-600" />
              </div>
              <h1 className="text-2xl font-bold text-[#0B1F33] mb-3">
                {status === "invalid"
                  ? "Invalid Unsubscribe Link"
                  : "Something Went Wrong"}
              </h1>
              <p className="text-sm text-neutral-600 leading-relaxed mb-7">
                {errorMsg ||
                  "This unsubscribe link is missing required verification details. To unsubscribe directly, please email info@wdlafrica.org."}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                <Link
                  href="/"
                  className="w-full sm:w-auto bg-[#0B1F33] hover:bg-[#132f4c] text-white font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors"
                >
                  Back to Homepage
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto border border-neutral-300 hover:border-[#0B1F33] text-[#0B1F33] font-semibold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-lg transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Footer links */}
        <div className="bg-[#F8F7F4] border-t border-neutral-200 px-8 py-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-neutral-500">
          <Link href="/privacy-policy" className="hover:text-[#0B1F33] underline">
            Privacy Notice
          </Link>
          <Link href="/terms-and-conditions" className="hover:text-[#0B1F33] underline">
            Terms of Use
          </Link>
          <Link href="/contact" className="hover:text-[#0B1F33] underline">
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
