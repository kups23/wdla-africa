import { NextResponse } from "next/server";
import {
  ADMIN_RECIPIENT_EMAIL,
  isUnsubscribed,
  isValidEmail,
  normalizeEmail,
  recordUnsubscribe,
  removeUnsubscribe,
  resolveSiteBaseUrl,
  verifyUnsubscribeToken,
} from "@/lib/email/config";
import { sendEmail } from "@/lib/email/mailer";
import { escapeHtml } from "@/lib/email/templates";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawEmail = searchParams.get("email") || "";
  const token = searchParams.get("token") || "";

  if (!isValidEmail(rawEmail) || !verifyUnsubscribeToken(rawEmail, token)) {
    return NextResponse.json(
      { ok: false, valid: false, error: "Invalid or expired unsubscribe link." },
      { status: 400 }
    );
  }

  const email = normalizeEmail(rawEmail);
  const unsubscribed = await isUnsubscribed(email);

  return NextResponse.json({
    ok: true,
    valid: true,
    email,
    unsubscribed,
  });
}

/**
 * Supports:
 * 1. RFC 8058 One-Click Unsubscribe POST from Gmail / Yahoo / Apple Mail
 *    (?email=...&token=... with body `List-Unsubscribe=One-Click`)
 * 2. Interactive JSON POST from `/unsubscribe` page ({ email, token, action })
 */
export async function POST(request: Request) {
  try {
    const url = new URL(request.url);
    let rawEmail = url.searchParams.get("email") || "";
    let token = url.searchParams.get("token") || "";
    let action: "unsubscribe" | "resubscribe" = "unsubscribe";
    let source = "one-click-header";

    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const body = (await request.json().catch(() => ({}))) as {
        email?: string;
        token?: string;
        action?: string;
      };
      if (body.email) rawEmail = body.email;
      if (body.token) token = body.token;
      if (body.action === "resubscribe") action = "resubscribe";
      source = "unsubscribe-page";
    } else {
      // Consume form-urlencoded RFC 8058 body (`List-Unsubscribe=One-Click`) safely
      await request.text().catch(() => "");
    }

    if (!isValidEmail(rawEmail) || !verifyUnsubscribeToken(rawEmail, token)) {
      return NextResponse.json(
        { ok: false, error: "Invalid or expired unsubscribe request." },
        { status: 400 }
      );
    }

    const email = normalizeEmail(rawEmail);

    if (action === "resubscribe") {
      await removeUnsubscribe(email);
      return NextResponse.json({
        ok: true,
        status: "resubscribed",
        email,
      });
    }

    await recordUnsubscribe(email, source);

    // Best-effort notification to info@wdlafrica.org so the team can update external mailing lists
    const baseUrl = resolveSiteBaseUrl(request);
    const safeEmail = escapeHtml(email);
    const safeSource = escapeHtml(source);
    await sendEmail({
      to: ADMIN_RECIPIENT_EMAIL,
      subject: `[WDLA Website] Unsubscribe Request — ${email}`,
      html: `<p style="font-family:Arial,sans-serif;font-size:14px;color:#0F172A;">
        <strong>${safeEmail}</strong> unsubscribed from Workforce Deal Lab Africa email updates via <code>${safeSource}</code>.<br />
        Timestamp: ${new Date().toUTCString()}<br />
        Site: <a href="${baseUrl}">${escapeHtml(baseUrl)}</a>
      </p>`,
      text: `${email} unsubscribed from Workforce Deal Lab Africa email updates via ${source} at ${new Date().toUTCString()}.`,
    }).catch(() => null);

    return NextResponse.json({
      ok: true,
      status: "unsubscribed",
      email,
    });
  } catch (err) {
    console.error("[WDLA Unsubscribe Error]", err);
    return NextResponse.json(
      { ok: false, error: "Could not process your request right now." },
      { status: 500 }
    );
  }
}
