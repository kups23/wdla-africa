"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { submitSiteForm } from "@/lib/submitForm";

export default function Footer({ speakerPage = false }: { speakerPage?: boolean }) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleNewsletterSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const sourcePath =
        typeof window !== "undefined" ? window.location.pathname : "/";
      await submitSiteForm({
        formType: "newsletter-subscribe",
        senderEmail: newsletterEmail.trim(),
        sourcePath,
        fields: [
          { label: "Email Address", value: newsletterEmail.trim() },
          {
            label: "Subscription Source",
            value: `Footer Newsletter (${sourcePath})`,
          },
        ],
      });

      setSubscribed(true);
      setNewsletterEmail("");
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
    <footer className="bg-[#0B1F33] text-white pt-20 pb-14">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        {/* Top 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 mb-16">
          {/* Column 1: Brand & Details */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/images/dla.svg"
                alt="Workforce Deal Lab Africa"
                width={266}
                height={29}
                className="h-7 sm:h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-[13px] text-neutral-400 mt-7 mb-7 leading-relaxed max-w-sm font-normal">
              WDLA is committed to advancing inclusive education-to-employment
              pathways and promoting equitable opportunities for women and men,
              girls and boys across Africa&apos;s changing workforce.
            </p>
            <p className="text-[13px] text-neutral-400 mb-3.5">
              An initiative convened by Nanaade
            </p>
            <div className="flex items-center gap-3">
              {/* LinkedIn */}
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Workforce Deal Lab Africa on LinkedIn"
                className="w-8 h-8 rounded-full border border-white/75 hover:border-[#F5A623] text-white hover:text-[#F5A623] flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M8.34 17.34V10.17H5.96V17.34H8.34M7.15 9.19A1.38 1.38 0 1 0 7.15 6.43A1.38 1.38 0 0 0 7.15 9.19M18.04 17.34V13.4C18.04 11.29 16.92 10.02 15.16 10.02C13.84 10.02 13.09 10.74 12.74 11.33V10.17H10.37C10.4 10.84 10.37 17.34 10.37 17.34H12.74V13.33C12.74 13.11 12.76 12.9 12.82 12.75C12.99 12.32 13.38 11.88 14.04 11.88C14.9 11.88 15.32 12.53 15.32 13.49V17.34H18.04Z" />
                </svg>
              </Link>

              {/* Facebook */}
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Workforce Deal Lab Africa on Facebook"
                className="w-8 h-8 rounded-full border border-white/75 hover:border-[#F5A623] text-white hover:text-[#F5A623] flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
                </svg>
              </Link>

              {/* X */}
              <Link
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Workforce Deal Lab Africa on X"
                className="w-8 h-8 rounded-full border border-white/75 hover:border-[#F5A623] text-white hover:text-[#F5A623] flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-3.5 h-3.5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </Link>

              {/* YouTube */}
              <Link
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Workforce Deal Lab Africa on YouTube"
                className="w-8 h-8 rounded-full border border-white/75 hover:border-[#F5A623] text-white hover:text-[#F5A623] flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M21.582 6.186A2.506 2.506 0 0 0 19.818 4.41C18.254 4 12 4 12 4S5.746 4 4.182 4.41A2.506 2.506 0 0 0 2.418 6.186C2 7.756 2 12 2 12S2 16.244 2.418 17.814A2.506 2.506 0 0 0 4.182 19.59C5.746 20 12 20 12 20S18.254 20 19.818 19.59A2.506 2.506 0 0 0 21.582 17.814C22 16.244 22 12 22 12S22 7.756 21.582 6.186ZM10 15.464V8.536L16 12L10 15.464Z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="md:col-span-2">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.15em] mb-5">
              EXPLORE
            </p>
            <ul className="space-y-3 text-[13px] text-neutral-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/programme"
                  className="hover:text-white transition-colors"
                >
                  Programme
                </Link>
              </li>
              <li>
                <Link
                  href="/speakers"
                  className="hover:text-white transition-colors"
                >
                  Speakers
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="hover:text-white transition-colors"
                >
                  Solutions Showcase
                </Link>
              </li>
              <li>
                <Link
                  href="/partnerships"
                  className="hover:text-white transition-colors"
                >
                  Partnerships
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="md:col-span-2">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.15em] mb-5">
              RESOURCES
            </p>
            <ul className="space-y-3 text-[13px] text-neutral-300">
              <li>
                <Link
                  href="/insights"
                  className="hover:text-white transition-colors"
                >
                  Insights & News
                </Link>
              </li>
              <li>
                <Link
                  href="#publications"
                  className="hover:text-white transition-colors"
                >
                  Publications
                </Link>
              </li>
              <li>
                <Link
                  href="#downloads"
                  className="hover:text-white transition-colors"
                >
                  Download Centre
                </Link>
              </li>
              <li>
                <Link
                  href="#media"
                  className="hover:text-white transition-colors"
                >
                  Media Resources
                </Link>
              </li>
              <li>
                <Link
                  href="#faqs"
                  className="hover:text-white transition-colors"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Get Involved */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold text-[#F5A623] uppercase tracking-[0.15em] mb-5">
              GET INVOLVED
            </p>
            <ul className="space-y-3 text-[13px] text-neutral-300">
              <li>
                <Link
                  href={speakerPage ? "/speakers#express-interest-speaker" : "/register-interest"}
                  className="hover:text-white transition-colors"
                >
                  Register Interest
                </Link>
                {speakerPage && <Link className="ml-3 underline" href="/speakers?mode=nominate#express-interest-speaker">Nominate a Speaker</Link>}
              </li>
              <li>
                <Link
                  href="/solutions/apply-to-exhibit"
                  className="hover:text-white transition-colors"
                >
                  Apply to Exhibit
                </Link>
              </li>
              <li>
                <Link
                  href="/partnerships"
                  className="hover:text-white transition-colors"
                >
                  Partner With Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Newsletter Bar */}
        <div className="py-12 border-t border-b border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-[11px] font-semibold text-[#F5A623] uppercase tracking-[0.16em] mb-2">
              STAY INFORMED
            </p>
            <p className="text-[13px] sm:text-sm text-neutral-400 font-normal leading-relaxed">
              Get summit news and new insights in your inbox.
            </p>
          </div>

          <div className="w-full sm:w-96">
            {subscribed ? (
              <div className="flex items-center gap-2.5 text-xs text-[#F5A623] font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>
                  Thank you for subscribing! Check your inbox for confirmation.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex items-center border-b border-white/50 pb-2 w-full"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-transparent text-white placeholder-neutral-500 text-xs w-full focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="text-xs font-bold uppercase tracking-[0.1em] text-white hover:text-[#F5A623] disabled:opacity-60 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap pl-3 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>SENDING</span>
                    </>
                  ) : (
                    <>
                      <span>SUBSCRIBE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
            {submitError && (
              <p role="alert" className="mt-2 text-[11px] text-red-300">
                {submitError}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="pt-10 flex flex-col md:flex-row items-start md:items-center justify-between text-xs text-neutral-400 gap-5">
          <p>© 2026 Workforce Deal Lab Africa. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-neutral-400">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-white transition-colors"
            >
              Terms and Conditions
            </Link>
            <Link
              href="#cookies"
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </Link>
            <Link
              href="#accessibility"
              className="hover:text-white transition-colors"
            >
              Accessibility Statement
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
