import crypto from "crypto";
import { store } from "@/lib/admin/store";

export const CANONICAL_SITE_URL = "https://wdlafrica.org";
export const ADMIN_RECIPIENT_EMAIL =
  process.env.WDLA_ADMIN_EMAIL?.trim() || "info@wdlafrica.org";
export const EMAIL_FROM_ADDRESS =
  process.env.EMAIL_FROM?.trim() ||
  `Workforce Deal Lab Africa <${process.env.SMTP_USER?.trim() || "info@wdlafrica.org"}>`;

const TOKEN_SECRET =
  process.env.UNSUBSCRIBE_SECRET?.trim() ||
  process.env.SMTP_PASS?.trim() ||
  "wdla-africa-unsubscribe-hmac-secret-2026";

/**
 * Dynamically resolves the public website base URL so all email links
 * (Solutions Showcase, Partnerships, Insights, Privacy Notice, Contact,
 * Unsubscribe, and image URLs) automatically follow domain changes.
 */
export function resolveSiteBaseUrl(request?: Request): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }

  if (request) {
    const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
    const rawHost = forwardedHost || request.headers.get("host")?.trim();

    if (rawHost) {
      const hostname = rawHost.split(":")[0].toLowerCase();
      const isLocal =
        hostname === "localhost" ||
        hostname === "127.0.0.1" ||
        hostname === "0.0.0.0" ||
        hostname.startsWith("192.168.");

      if (!isLocal || process.env.USE_LOCAL_EMAIL_URLS === "true") {
        const forwardedProto = request.headers
          .get("x-forwarded-proto")
          ?.split(",")[0]
          ?.trim();
        const proto = forwardedProto || (isLocal ? "http" : "https");
        return `${proto}://${rawHost}`.replace(/\/+$/, "");
      }
    }
  }

  return CANONICAL_SITE_URL;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  const cleaned = normalizeEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned) && cleaned.length <= 254;
}

export function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function createUnsubscribeToken(email: string): string {
  const normalized = normalizeEmail(email);
  return crypto
    .createHmac("sha256", TOKEN_SECRET)
    .update(`wdla-unsub:${normalized}`)
    .digest("hex")
    .slice(0, 32);
}

export function verifyUnsubscribeToken(email: string, token: string): boolean {
  if (!email || !token) return false;
  const expected = createUnsubscribeToken(email);
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(token.trim(), "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function buildUnsubscribeUrls(baseUrl: string, email: string) {
  const normalized = normalizeEmail(email);
  const token = createUnsubscribeToken(normalized);
  const query = `email=${encodeURIComponent(normalized)}&token=${encodeURIComponent(token)}`;
  return {
    pageUrl: `${baseUrl}/unsubscribe?${query}`,
    oneClickApiUrl: `${baseUrl}/api/unsubscribe?${query}`,
  };
}

const preferences = store("email_preferences");

export async function isUnsubscribed(email: string): Promise<boolean> {
  const preference = await preferences.findOne({ _id: normalizeEmail(email) });
  return preference?.unsubscribed ?? false;
}

async function savePreference(email: string, unsubscribed: boolean, source: string) {
  await preferences.updateOne(
    { _id: normalizeEmail(email) },
    { $set: { unsubscribed, source, updatedAt: new Date() } },
    { upsert: true }
  );
}

export function recordUnsubscribe(email: string, source: string) {
  return savePreference(email, true, source);
}

export function removeUnsubscribe(email: string, source = "unsubscribe-page") {
  return savePreference(email, false, source);
}
