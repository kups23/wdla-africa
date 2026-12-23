import nodemailer from "nodemailer";
import {
  EMAIL_FROM_ADDRESS,
  sanitizeHeaderValue,
} from "@/lib/email/config";

export interface SendEmailOptions {
  ticket?: Buffer;
  csv?: { filename: string; content: Buffer };
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  /** RFC 8058 One-Click Unsubscribe HTTPS POST URL */
  unsubscribeOneClickUrl?: string;
  /** Fallback mailto unsubscribe address */
  unsubscribeMailto?: string;
}

export interface SendEmailResult {
  delivered: boolean;
  provider: "smtp" | "resend" | "preview";
  messageId?: string;
}

function getSmtpTransporter() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || "587");
  const secure =
    process.env.SMTP_SECURE === "true" || port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    auth: { user, pass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
    tls: {
      minVersion: "TLSv1.2",
      rejectUnauthorized: process.env.SMTP_ALLOW_SELF_SIGNED !== "true",
    },
  });
}

export async function sendEmail(
  options: SendEmailOptions
): Promise<SendEmailResult> {
  const from = sanitizeHeaderValue(EMAIL_FROM_ADDRESS);
  const to = sanitizeHeaderValue(options.to);
  const subject = sanitizeHeaderValue(options.subject);
  const replyTo = options.replyTo
    ? sanitizeHeaderValue(options.replyTo)
    : undefined;

  // Build RFC 8058 One-Click Unsubscribe headers for Gmail, Yahoo, Outlook compliance
  const customHeaders: Record<string, string> = {};
  if (options.unsubscribeOneClickUrl) {
    const listParts = [`<${options.unsubscribeOneClickUrl}>`];
    if (options.unsubscribeMailto) {
      listParts.push(
        `<mailto:${sanitizeHeaderValue(options.unsubscribeMailto)}?subject=Unsubscribe>`
      );
    }
    customHeaders["List-Unsubscribe"] = listParts.join(", ");
    customHeaders["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
  }

  // 1. Primary Transport: Standard SMTP with TLS (Google Workspace, Zoho, Brevo, SES, Postmark, custom domain SMTP)
  if (process.env.NODE_ENV === "development" && process.env.WDLA_LOCAL_PREVIEW === "true") return {delivered:false,provider:"preview"};
  const transporter = getSmtpTransporter();
  if (transporter) {
    const info = await transporter.sendMail({
      from,
      to,
      subject,
      html: options.html,
      text: options.text,
      replyTo,
      headers: customHeaders,
      attachments: options.csv ? [{ ...options.csv, contentType: "text/csv; charset=utf-8" }] : options.ticket ? [{filename:'ticket.png',content:options.ticket,cid:'ticket'}] : undefined,
    });
    return {
      delivered: true,
      provider: "smtp",
      messageId: info.messageId,
    };
  }

  // 2. Secondary Transport: Resend HTTPS API (if RESEND_API_KEY is configured)
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html: options.html,
        text: options.text,
        reply_to: replyTo,
        headers: customHeaders,
        attachments: options.csv ? [{ filename: options.csv.filename, content: options.csv.content.toString("base64") }] : options.ticket ? [{filename:'ticket.png',content:options.ticket.toString('base64'),content_id:'ticket'}] : undefined,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`Resend API error (${res.status}): ${errBody}`);
    }

    const data = (await res.json()) as { id?: string };
    return {
      delivered: true,
      provider: "resend",
      messageId: data.id,
    };
  }

  // 3. Safe fallback when email credentials aren't configured yet (e.g. local dev / preview)
  if (process.env.EMAIL_REQUIRE_LIVE === "true") {
    throw new Error(
      "Email delivery is not configured. Set SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY."
    );
  }

  console.info("[WDLA Email Preview — SMTP/Resend not configured]", {
    to,
    from,
    replyTo,
    subject,
    headers: customHeaders,
  });

  return {
    delivered: false,
    provider: "preview",
  };
}
