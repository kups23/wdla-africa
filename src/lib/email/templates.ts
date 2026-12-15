import { buildUnsubscribeUrls } from "@/lib/email/config";

export type FormType =
  | "register-interest"
  | "partnership-enquiry"
  | "sponsorship-enquiry"
  | "volunteer"
  | "apply-to-exhibit"
  | "speaker-interest"
  | "speaker-nomination"
  | "contact"
  | "insights-subscribe"
  | "newsletter-subscribe";

export interface FormFieldEntry {
  label: string;
  value: string;
}

export interface FormSubmissionPayload {
  formType: FormType;
  senderName?: string;
  senderEmail: string;
  sourcePath?: string;
  stakeholderCategory?: string;
  fields: FormFieldEntry[];
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

interface FormMetaInfo {
  formName: string;
  badgeLabel: string;
  defaultSourcePath: string;
  adminPurpose: string;
  userSubject: string;
  userHeadline: string;
  userAccentWord: string;
  userIntro: string;
  userNextStep: string;
}

export const FORM_META: Record<FormType, FormMetaInfo> = {
  "register-interest": {
    formName: "Register Interest (Pre-Registration)",
    badgeLabel: "REGISTRATION OF INTEREST",
    defaultSourcePath: "/register-interest",
    adminPurpose:
      "A visitor pre-registered their interest in attending Workforce Deal Lab Africa 2027.",
    userSubject: "You’re on the list — Workforce Deal Lab Africa 2027",
    userHeadline: "You’re on the",
    userAccentWord: "list.",
    userIntro:
      "Thank you for registering your interest in Workforce Deal Lab Africa.",
    userNextStep:
      "We will keep you updated as the programme, speakers and formal registration open.",
  },
  "partnership-enquiry": {
    formName: "Partnership Enquiry",
    badgeLabel: "PARTNERSHIP ENQUIRY",
    defaultSourcePath: "/partnerships/enquiry",
    adminPurpose:
      "An organisation submitted a Partnership Enquiry to explore collaborating with Workforce Deal Lab Africa.",
    userSubject: "We received your Partnership Enquiry — Workforce Deal Lab Africa",
    userHeadline: "Thank you for your",
    userAccentWord: "enquiry.",
    userIntro:
      "We have received your partnership enquiry for Workforce Deal Lab Africa 2027. We look forward to exploring how your organisation’s expertise, networks and resources can contribute to the summit.",
    userNextStep:
      "Our partnerships team will review your submission and follow up directly via email.",
  },
  "sponsorship-enquiry": {
    formName: "Sponsorship Enquiry",
    badgeLabel: "SPONSORSHIP ENQUIRY",
    defaultSourcePath: "/partnerships/sponsorship-enquiry",
    adminPurpose:
      "An organisation submitted a Sponsorship Enquiry to support Workforce Deal Lab Africa 2027.",
    userSubject: "We received your Sponsorship Enquiry — Workforce Deal Lab Africa",
    userHeadline: "Thank you for your",
    userAccentWord: "sponsorship enquiry.",
    userIntro:
      "We have received your sponsorship enquiry for Workforce Deal Lab Africa 2027. Thank you for your interest in supporting a continental platform bridging higher education, industry and the future workforce.",
    userNextStep:
      "Our partnerships and sponsorship team will review your submission and contact you with tailored opportunities.",
  },
  volunteer: {
    formName: "Volunteer with Us Application",
    badgeLabel: "VOLUNTEER APPLICATION",
    defaultSourcePath: "/partnerships/volunteer",
    adminPurpose:
      "An individual applied to volunteer at Workforce Deal Lab Africa 2027.",
    userSubject: "We received your Volunteer Application — Workforce Deal Lab Africa",
    userHeadline: "Thank you for",
    userAccentWord: "volunteering.",
    userIntro:
      "We have received your application to volunteer with Workforce Deal Lab Africa 2027. Thank you for offering your time, energy and skills to help bring the summit to life.",
    userNextStep:
      "Our volunteer coordination team will review your application and follow up with next steps and orientation details.",
  },
  "apply-to-exhibit": {
    formName: "Apply to Exhibit (Solutions Showcase)",
    badgeLabel: "SOLUTIONS SHOWCASE APPLICATION",
    defaultSourcePath: "/solutions/apply-to-exhibit",
    adminPurpose:
      "An organisation applied to exhibit at the Workforce Deal Lab Africa Solutions Showcase.",
    userSubject: "We received your Solutions Showcase Application — Workforce Deal Lab Africa",
    userHeadline: "Thank you for",
    userAccentWord: "applying to exhibit.",
    userIntro:
      "We have received your application to exhibit at the Workforce Deal Lab Africa Solutions Showcase.",
    userNextStep:
      "Our team will review your submission against the five Showcase areas and contact you with information about available exhibition opportunities, requirements and applicable fees.",
  },
  "speaker-interest": {
    formName: "Express Interest to Speak",
    badgeLabel: "SPEAKER EXPRESSION OF INTEREST",
    defaultSourcePath: "/speakers",
    adminPurpose:
      "A practitioner, researcher or institutional leader expressed interest in speaking at Workforce Deal Lab Africa.",
    userSubject: "We received your Speaker Interest — Workforce Deal Lab Africa",
    userHeadline: "Thank you for your",
    userAccentWord: "speaker proposal.",
    userIntro:
      "We have received your expression of interest to speak at Workforce Deal Lab Africa 2027.",
    userNextStep:
      "Our programme curation team will review your proposed contribution against the summit’s themes and follow up directly.",
  },
  "speaker-nomination": {
    formName: "Nominate a Speaker",
    badgeLabel: "SPEAKER NOMINATION",
    defaultSourcePath: "/speakers?mode=nominate",
    adminPurpose:
      "A visitor submitted a speaker nomination recommending a contributor for Workforce Deal Lab Africa 2027.",
    userSubject: "We received your Speaker Nomination — Workforce Deal Lab Africa",
    userHeadline: "Thank you for your",
    userAccentWord: "speaker nomination.",
    userIntro:
      "We have received your nomination of a speaker for Workforce Deal Lab Africa 2027. Thank you for helping us surface practical, high-impact voices across Africa’s education-to-employment ecosystem.",
    userNextStep:
      "Our programme curation team will review your nomination against the summit’s six themes and follow up as the speaker lineup is finalised.",
  },
  contact: {
    formName: "General Contact Message",
    badgeLabel: "CONTACT ENQUIRY",
    defaultSourcePath: "/contact",
    adminPurpose:
      "A visitor sent a message through the Workforce Deal Lab Africa Contact page.",
    userSubject: "We received your message — Workforce Deal Lab Africa",
    userHeadline: "Thank you for",
    userAccentWord: "reaching out.",
    userIntro:
      "We have received your message submitted via the Workforce Deal Lab Africa Contact page.",
    userNextStep:
      "The relevant member of our team will review your enquiry and get back to you as soon as possible.",
  },
  "insights-subscribe": {
    formName: "Insights & News Subscription",
    badgeLabel: "INSIGHTS SUBSCRIPTION",
    defaultSourcePath: "/insights",
    adminPurpose:
      "A visitor subscribed to receive new Workforce Deal Lab Africa Insights and summit updates.",
    userSubject: "You’re subscribed to Insights — Workforce Deal Lab Africa",
    userHeadline: "Welcome to",
    userAccentWord: "WDLA Insights.",
    userIntro:
      "Thank you for subscribing to Workforce Deal Lab Africa Insights and News.",
    userNextStep:
      "We’ll send new articles, evidence briefs and summit announcements directly to your inbox as they are published.",
  },
  "newsletter-subscribe": {
    formName: "Footer Newsletter Subscription",
    badgeLabel: "NEWSLETTER SUBSCRIPTION",
    defaultSourcePath: "/",
    adminPurpose:
      "A visitor subscribed to summit updates via the global footer Stay Informed bar.",
    userSubject: "You’re subscribed for updates — Workforce Deal Lab Africa",
    userHeadline: "Thank you for",
    userAccentWord: "subscribing.",
    userIntro:
      "Thank you for subscribing to stay informed about Workforce Deal Lab Africa 2027.",
    userNextStep:
      "You will receive summit news, programme announcements and new insights straight to your inbox.",
  },
};

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMultilineHtml(input: string): string {
  return escapeHtml(input).replace(/\r?\n/g, "<br />");
}

function extractFirstName(fullName?: string): string {
  const trimmed = (fullName || "").trim();
  if (!trimmed) return "there";
  return trimmed.split(/\s+/)[0];
}

const FONT_HEADING =
  "'Syne', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const FONT_BODY =
  "'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const FONT_MONO =
  "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace";

function renderEmailHead(title: string): string {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="x-apple-disable-message-reformatting" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>${escapeHtml(title)}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style type="text/css">
    @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Syne:wght@600;700&display=swap');
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; }
    body { margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #071320; }
    @media only screen and (max-width: 620px) {
      .email-container { width: 100% !important; max-width: 100% !important; }
      .stack-col { display: block !important; width: 100% !important; padding-left: 0 !important; padding-right: 0 !important; padding-bottom: 12px !important; }
      .mobile-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .hero-date { text-align: left !important; padding-top: 10px !important; }
    }
  </style>
</head>`;
}

/**
 * 1. Register Interest User Confirmation Email — Matches ui/updated-ui/Email Template.png verbatim
 */
export function renderRegisterInterestUserEmail(
  payload: FormSubmissionPayload,
  baseUrl: string
): RenderedEmail {
  const firstName = extractFirstName(payload.senderName);
  const rawCategory = (payload.stakeholderCategory || "general delegate").trim();
  const stakeholderLabel = rawCategory.toLowerCase();
  const { pageUrl: unsubscribeUrl } = buildUnsubscribeUrls(
    baseUrl,
    payload.senderEmail
  );

  const heroImgUrl = `${baseUrl}/images/email-hero.png`;
  const logoImgUrl = `${baseUrl}/images/email-logo.png`;
  const solutionsUrl = `${baseUrl}/solutions`;
  const partnershipsUrl = `${baseUrl}/partnerships`;
  const privacyUrl = `${baseUrl}/privacy-policy`;
  const contactUrl = `${baseUrl}/contact`;
  const nanaadeUrl = "https://nanaade.ai";

  const subject = FORM_META["register-interest"].userSubject;
  const preheader =
    "You’re on the list for Workforce Deal Lab Africa (19–21 May 2027, Nairobi). We’ll make sure you hear first.";

  const html = `${renderEmailHead(subject)}
<body style="margin:0;padding:0;background-color:#071320;font-family:${FONT_BODY};color:#E2E8F0;">
  <!-- Preheader Preview Text -->
  <div style="display:none;font-size:1px;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
    ${escapeHtml(preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#071320;">
    <tr>
      <td align="center" style="padding:20px 10px;">
        <table role="presentation" class="email-container" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:600px;background-color:#0B1F33;border-collapse:collapse;">

          <!-- 1. Top Hero Banner with hero.png Background -->
          <tr>
            <td background="${heroImgUrl}" bgcolor="#0B1F33" width="600" height="168" valign="top" style="background-image:url('${heroImgUrl}');background-size:cover;background-position:center center;background-repeat:no-repeat;background-color:#0B1F33;">
              <!--[if gte mso 9]>
              <v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:600px;height:168px;">
                <v:fill type="frame" src="${heroImgUrl}" color="#0B1F33" />
                <v:textbox inset="0,0,0,0">
              <![endif]-->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td class="mobile-pad" style="padding:28px 32px 24px 32px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td class="stack-col" align="left" valign="middle">
                          <a href="${baseUrl}" target="_blank" style="text-decoration:none;">
                            <img src="${logoImgUrl}" alt="Workforce Deal Lab Africa" width="210" height="23" style="display:block;border:0;height:auto;max-width:210px;" />
                          </a>
                        </td>
                        <td class="stack-col hero-date" align="right" valign="middle" style="font-family:${FONT_MONO};font-size:11px;font-weight:600;letter-spacing:1.2px;color:#F5A623;text-transform:uppercase;white-space:nowrap;">
                          19&ndash;21 MAY 2027 &middot; NAIROBI
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              <!--[if gte mso 9]>
                </v:textbox>
              </v:rect>
              <![endif]-->
            </td>
          </tr>

          <!-- 2. Intro Heading Block -->
          <tr>
            <td class="mobile-pad" style="background-color:#0B1F33;padding:34px 32px 28px 32px;">
              <p style="margin:0 0 12px 0;font-family:${FONT_MONO};font-size:12px;font-weight:600;letter-spacing:1.8px;color:#F5A623;text-transform:uppercase;">
                REGISTRATION OF INTEREST
              </p>
              <h1 style="margin:0 0 16px 0;font-family:${FONT_HEADING};font-size:38px;line-height:1.12;font-weight:700;color:#FFFFFF;letter-spacing:-0.4px;">
                You&rsquo;re on the <span style="color:#F5A623;">list.</span>
              </h1>
              <p style="margin:0;font-family:${FONT_BODY};font-size:18px;line-height:1.5;color:#CBD5E1;font-weight:400;">
                Africa&rsquo;s Education-to-Employment Solutions Summit. We&rsquo;ll make sure you hear first.
              </p>
            </td>
          </tr>

          <!-- 3. Gold Horizontal Rule -->
          <tr>
            <td style="background-color:#F5A623;height:2px;font-size:2px;line-height:2px;">&nbsp;</td>
          </tr>

          <!-- 4. Greeting, Summary, 3 Pastel Cards & What Happens Next -->
          <tr>
            <td class="mobile-pad" style="background-color:#0B1F33;padding:34px 32px 34px 32px;">
              <p style="margin:0 0 22px 0;font-family:${FONT_BODY};font-size:18px;line-height:1.5;color:#E2E8F0;">
                Hi ${escapeHtml(firstName)},
              </p>
              <p style="margin:0 0 28px 0;font-family:${FONT_BODY};font-size:18px;line-height:1.55;color:#CBD5E1;">
                Thank you for registering your interest in <a href="${baseUrl}" target="_blank" style="color:#F5A623;font-weight:700;text-decoration:underline;">Workforce Deal Lab Africa</a>. We&rsquo;ve noted that you&rsquo;re joining us as a ${escapeHtml(stakeholderLabel)}.
              </p>

              <!-- 3 Pastel Event Detail Cards -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:32px;">
                <tr>
                  <td class="stack-col" width="33.33%" valign="top" style="padding-right:8px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#DCF1E8;border-radius:12px;">
                      <tr>
                        <td style="padding:16px 16px;">
                          <p style="margin:0 0 6px 0;font-family:${FONT_MONO};font-size:11px;font-weight:700;letter-spacing:1px;color:#2E7D5B;text-transform:uppercase;">
                            WHEN
                          </p>
                          <p style="margin:0;font-family:${FONT_BODY};font-size:15px;line-height:1.35;font-weight:700;color:#0B1F33;">
                            19&ndash;21 May<br />2027
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td class="stack-col" width="33.33%" valign="top" style="padding-left:4px;padding-right:4px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#EEDBB9;border-radius:12px;">
                      <tr>
                        <td style="padding:16px 16px;">
                          <p style="margin:0 0 6px 0;font-family:${FONT_MONO};font-size:11px;font-weight:700;letter-spacing:1px;color:#B7791F;text-transform:uppercase;">
                            WHERE
                          </p>
                          <p style="margin:0;font-family:${FONT_BODY};font-size:15px;line-height:1.35;font-weight:700;color:#0B1F33;">
                            Nairobi,<br />Kenya
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td class="stack-col" width="33.33%" valign="top" style="padding-left:8px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#D8E0F8;border-radius:12px;">
                      <tr>
                        <td style="padding:16px 16px;">
                          <p style="margin:0 0 6px 0;font-family:${FONT_MONO};font-size:11px;font-weight:700;letter-spacing:1px;color:#2B59C3;text-transform:uppercase;">
                            FORMAT
                          </p>
                          <p style="margin:0;font-family:${FONT_BODY};font-size:15px;line-height:1.35;font-weight:700;color:#0B1F33;">
                            Three days,<br />one hall
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- What happens next -->
              <h2 style="margin:0 0 22px 0;font-family:${FONT_HEADING};font-size:28px;line-height:1.2;font-weight:700;color:#FFFFFF;letter-spacing:-0.3px;">
                What happens <span style="color:#F5A623;">next</span>
              </h2>

              <!-- Step 1 -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:18px;">
                <tr>
                  <td width="46" valign="top" style="padding-top:2px;">
                    <table role="presentation" width="34" height="34" cellspacing="0" cellpadding="0" border="0" style="width:34px;height:34px;background-color:#F5A623;border-radius:50%;">
                      <tr>
                        <td align="center" valign="middle" style="font-family:${FONT_BODY};font-size:14px;font-weight:700;color:#0B1F33;">
                          1
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign="top" style="font-family:${FONT_BODY};font-size:15px;line-height:1.55;color:#E2E8F0;">
                    <strong style="color:#FFFFFF;font-weight:700;">Announcements.</strong> We&rsquo;ll send programme and speaker news as it is confirmed.
                  </td>
                </tr>
              </table>

              <!-- Step 2 -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:18px;">
                <tr>
                  <td width="46" valign="top" style="padding-top:2px;">
                    <table role="presentation" width="34" height="34" cellspacing="0" cellpadding="0" border="0" style="width:34px;height:34px;background-color:#F5A623;border-radius:50%;">
                      <tr>
                        <td align="center" valign="middle" style="font-family:${FONT_BODY};font-size:14px;font-weight:700;color:#0B1F33;">
                          2
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign="top" style="font-family:${FONT_BODY};font-size:15px;line-height:1.55;color:#E2E8F0;">
                    <strong style="color:#FFFFFF;font-weight:700;">Registration.</strong> We&rsquo;ll tell you before it opens, so you can secure your place.
                  </td>
                </tr>
              </table>

              <!-- Step 3 -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:26px;">
                <tr>
                  <td width="46" valign="top" style="padding-top:2px;">
                    <table role="presentation" width="34" height="34" cellspacing="0" cellpadding="0" border="0" style="width:34px;height:34px;background-color:#F5A623;border-radius:50%;">
                      <tr>
                        <td align="center" valign="middle" style="font-family:${FONT_BODY};font-size:14px;font-weight:700;color:#0B1F33;">
                          3
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td valign="top" style="font-family:${FONT_BODY};font-size:15px;line-height:1.55;color:#E2E8F0;">
                    <strong style="color:#FFFFFF;font-weight:700;">Changes.</strong> If your plans or details change, reply to this email and we&rsquo;ll update them.
                  </td>
                </tr>
              </table>

              <p style="margin:0;font-family:${FONT_BODY};font-size:14px;line-height:1.55;color:#CBD5E1;font-weight:600;">
                Registering interest is not a ticket or a booking. It simply makes sure you hear first.
              </p>
            </td>
          </tr>

          <!-- 5. WHILE YOU WAIT Band -->
          <tr>
            <td class="mobile-pad" style="background-color:#142F4B;padding:30px 32px 32px 32px;">
              <p style="margin:0 0 18px 0;font-family:${FONT_MONO};font-size:12px;font-weight:600;letter-spacing:1.6px;color:#F5A623;text-transform:uppercase;">
                WHILE YOU WAIT
              </p>

              <!-- Pill 1: Solutions Showcase -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:10px;background-color:#EEDEF1;border-radius:10px;">
                <tr>
                  <td style="padding:14px 18px;">
                    <a href="${solutionsUrl}" target="_blank" style="display:block;text-decoration:none;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;text-transform:uppercase;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td align="left" style="font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;">
                            EXPLORE THE SOLUTIONS SHOWCASE
                          </td>
                          <td align="right" style="font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#0B1F33;">
                            &rarr;
                          </td>
                        </tr>
                      </table>
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Pill 2: Partner With Us -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:10px;background-color:#DCEFE2;border-radius:10px;">
                <tr>
                  <td style="padding:14px 18px;">
                    <a href="${partnershipsUrl}" target="_blank" style="display:block;text-decoration:none;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;text-transform:uppercase;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td align="left" style="font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;">
                            PARTNER WITH US
                          </td>
                          <td align="right" style="font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#0B1F33;">
                            &rarr;
                          </td>
                        </tr>
                      </table>
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Pill 3: Our Partnerships -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:26px;background-color:#FFFFFF;border-radius:10px;">
                <tr>
                  <td style="padding:14px 18px;">
                    <a href="${partnershipsUrl}" target="_blank" style="display:block;text-decoration:none;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;text-transform:uppercase;">
                      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                        <tr>
                          <td align="left" style="font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;">
                            OUR PARTNERSHIPS
                          </td>
                          <td align="right" style="font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#0B1F33;">
                            &rarr;
                          </td>
                        </tr>
                      </table>
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin:0 0 6px 0;font-family:${FONT_BODY};font-size:15px;line-height:1.5;color:#CBD5E1;">
                We look forward to seeing you in Nairobi.
              </p>
              <p style="margin:0;font-family:${FONT_BODY};font-size:15px;line-height:1.5;font-weight:700;color:#FFFFFF;">
                The Workforce Deal Lab Africa team
              </p>
            </td>
          </tr>

          <!-- 6. Footer Band -->
          <tr>
            <td class="mobile-pad" style="background-color:#081726;padding:30px 32px 34px 32px;">
              <a href="${baseUrl}" target="_blank" style="text-decoration:none;">
                <img src="${logoImgUrl}" alt="Workforce Deal Lab Africa" width="220" height="24" style="display:block;border:0;height:auto;max-width:220px;margin-bottom:18px;" />
              </a>
              <p style="margin:0 0 6px 0;font-family:${FONT_BODY};font-size:14px;line-height:1.5;color:#94A3B8;">
                The Education-to-Employment Solutions Summit
              </p>
              <p style="margin:0 0 22px 0;font-family:${FONT_BODY};font-size:14px;line-height:1.5;color:#94A3B8;">
                Convened by <a href="${nanaadeUrl}" target="_blank" style="color:#F5A623;font-weight:600;text-decoration:underline;">Nanaade</a>
              </p>
              <p style="margin:0 0 18px 0;font-family:${FONT_BODY};font-size:13px;line-height:1.5;color:#94A3B8;">
                You&rsquo;re receiving this email because you submitted a form on our website.
              </p>
              <p style="margin:0;font-family:${FONT_BODY};font-size:13px;line-height:1.6;color:#CBD5E1;">
                <a href="${privacyUrl}" target="_blank" style="color:#CBD5E1;text-decoration:underline;">Privacy notice</a>
                &nbsp;&middot;&nbsp;
                <a href="${contactUrl}" target="_blank" style="color:#CBD5E1;text-decoration:underline;">Contact us</a>
                &nbsp;&middot;&nbsp;
                <a href="${unsubscribeUrl}" target="_blank" style="color:#CBD5E1;text-decoration:underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    "WORKFORCE DEAL LAB AFRICA — 19–21 MAY 2027 · NAIROBI",
    "REGISTRATION OF INTEREST",
    "",
    "You're on the list.",
    "Africa's Education-to-Employment Solutions Summit. We'll make sure you hear first.",
    "",
    `Hi ${firstName},`,
    "",
    `Thank you for registering your interest in Workforce Deal Lab Africa (${baseUrl}). We've noted that you're joining us as a ${stakeholderLabel}.`,
    "",
    "WHEN: 19–21 May 2027",
    "WHERE: Nairobi, Kenya",
    "FORMAT: Three days, one hall",
    "",
    "WHAT HAPPENS NEXT",
    "1. Announcements. We'll send programme and speaker news as it is confirmed.",
    "2. Registration. We'll tell you before it opens, so you can secure your place.",
    "3. Changes. If your plans or details change, reply to this email and we'll update them.",
    "",
    "Registering interest is not a ticket or a booking. It simply makes sure you hear first.",
    "",
    "WHILE YOU WAIT",
    `- Explore the Solutions Showcase: ${solutionsUrl}`,
    `- Partner With Us: ${partnershipsUrl}`,
    `- Our Partnerships: ${partnershipsUrl}`,
    "",
    "We look forward to seeing you in Nairobi.",
    "The Workforce Deal Lab Africa team",
    "",
    "---",
    `Workforce Deal Lab Africa (${baseUrl}) | The Education-to-Employment Solutions Summit | Convened by Nanaade (${nanaadeUrl})`,
    "You're receiving this email because you submitted a form on our website.",
    `Privacy notice: ${privacyUrl}`,
    `Contact us: ${contactUrl}`,
    `Unsubscribe: ${unsubscribeUrl}`,
  ].join("\n");

  return { subject, html, text };
}

/**
 * 2. Branded User Confirmation Email for All Other Forms (Partnerships, Sponsorship, Volunteer,
 *    Apply to Exhibit, Speakers, Contact, Insights Subscribe, Footer Newsletter)
 */
export function renderGeneralFormUserEmail(
  payload: FormSubmissionPayload,
  baseUrl: string
): RenderedEmail {
  const meta = FORM_META[payload.formType];
  const firstName = extractFirstName(payload.senderName);
  const { pageUrl: unsubscribeUrl } = buildUnsubscribeUrls(
    baseUrl,
    payload.senderEmail
  );

  const logoImgUrl = `${baseUrl}/images/email-logo.png`;
  const solutionsUrl = `${baseUrl}/solutions`;
  const partnershipsUrl = `${baseUrl}/partnerships`;
  const privacyUrl = `${baseUrl}/privacy-policy`;
  const contactUrl = `${baseUrl}/contact`;
  const nanaadeUrl = "https://nanaade.ai";

  const visibleSummaryFields = payload.fields
    .filter((f) => f.value && f.value.trim().length > 0)
    .slice(0, 6);

  const summaryRowsHtml = visibleSummaryFields
    .map(
      (field) => `<tr>
        <td style="padding:10px 14px;border-bottom:1px solid #1E3A56;font-family:${FONT_BODY};font-size:11px;font-weight:700;letter-spacing:0.5px;color:#94A3B8;text-transform:uppercase;width:38%;vertical-align:top;">
          ${escapeHtml(field.label)}
        </td>
        <td style="padding:10px 14px;border-bottom:1px solid #1E3A56;font-family:${FONT_BODY};font-size:13px;line-height:1.5;color:#F8FAFC;vertical-align:top;">
          ${formatMultilineHtml(field.value)}
        </td>
      </tr>`
    )
    .join("");

  const html = `${renderEmailHead(meta.userSubject)}
<body style="margin:0;padding:0;background-color:#071320;font-family:${FONT_BODY};color:#E2E8F0;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
    ${escapeHtml(meta.userIntro)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#071320;">
    <tr>
      <td align="center" style="padding:20px 10px;">
        <table role="presentation" class="email-container" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:600px;background-color:#0B1F33;border-collapse:collapse;">

          <!-- Header Bar -->
          <tr>
            <td class="mobile-pad" style="background-color:#081726;padding:26px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td class="stack-col" align="left" valign="middle">
                    <a href="${baseUrl}" target="_blank" style="text-decoration:none;">
                      <img src="${logoImgUrl}" alt="Workforce Deal Lab Africa" width="210" height="23" style="display:block;border:0;height:auto;max-width:210px;" />
                    </a>
                  </td>
                  <td class="stack-col hero-date" align="right" valign="middle" style="font-family:${FONT_MONO};font-size:11px;font-weight:600;letter-spacing:1.2px;color:#F5A623;text-transform:uppercase;white-space:nowrap;">
                    19&ndash;21 MAY 2027 &middot; NAIROBI
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Gold Accent Rule -->
          <tr>
            <td style="background-color:#F5A623;height:2px;font-size:2px;line-height:2px;">&nbsp;</td>
          </tr>

          <!-- Main Body -->
          <tr>
            <td class="mobile-pad" style="background-color:#0B1F33;padding:34px 32px 32px 32px;">
              <p style="margin:0 0 12px 0;font-family:${FONT_MONO};font-size:11px;font-weight:600;letter-spacing:1.6px;color:#F5A623;text-transform:uppercase;">
                ${escapeHtml(meta.badgeLabel)}
              </p>
              <h1 style="margin:0 0 22px 0;font-family:${FONT_HEADING};font-size:32px;line-height:1.15;font-weight:700;color:#FFFFFF;letter-spacing:-0.3px;">
                ${escapeHtml(meta.userHeadline)} <span style="color:#F5A623;">${escapeHtml(meta.userAccentWord)}</span>
              </h1>

              <p style="margin:0 0 16px 0;font-family:${FONT_BODY};font-size:16px;line-height:1.6;color:#E2E8F0;">
                Hi ${escapeHtml(firstName)},
              </p>
              <p style="margin:0 0 16px 0;font-family:${FONT_BODY};font-size:16px;line-height:1.6;color:#CBD5E1;">
                ${escapeHtml(meta.userIntro)}
              </p>
              <p style="margin:0 0 26px 0;font-family:${FONT_BODY};font-size:15px;line-height:1.6;color:#CBD5E1;">
                ${escapeHtml(meta.userNextStep)}
              </p>

              ${
                visibleSummaryFields.length > 0
                  ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#122B44;border:1px solid #1E3A56;border-radius:12px;margin-bottom:26px;">
                      <tr>
                        <td colspan="2" style="padding:14px 14px 10px 14px;font-family:${FONT_MONO};font-size:11px;font-weight:700;letter-spacing:1.2px;color:#F5A623;text-transform:uppercase;border-bottom:1px solid #1E3A56;">
                          YOUR SUBMISSION SUMMARY &mdash; ${escapeHtml(meta.formName)}
                        </td>
                      </tr>
                      ${summaryRowsHtml}
                    </table>`
                  : ""
              }

              <p style="margin:0 0 6px 0;font-family:${FONT_BODY};font-size:15px;line-height:1.5;color:#CBD5E1;">
                If you have any additional details to share, simply reply to this email.
              </p>
              <p style="margin:14px 0 0 0;font-family:${FONT_BODY};font-size:15px;line-height:1.5;font-weight:700;color:#FFFFFF;">
                The Workforce Deal Lab Africa team
              </p>
            </td>
          </tr>

          <!-- Explore Links Band -->
          <tr>
            <td class="mobile-pad" style="background-color:#142F4B;padding:24px 32px;">
              <p style="margin:0 0 14px 0;font-family:${FONT_MONO};font-size:11px;font-weight:600;letter-spacing:1.6px;color:#F5A623;text-transform:uppercase;">
                EXPLORE MORE
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="padding-bottom:8px;">
                    <a href="${solutionsUrl}" target="_blank" style="display:block;background-color:#EEDEF1;border-radius:8px;padding:12px 16px;text-decoration:none;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;">
                      EXPLORE THE SOLUTIONS SHOWCASE &rarr;
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding-bottom:8px;">
                    <a href="${partnershipsUrl}" target="_blank" style="display:block;background-color:#DCEFE2;border-radius:8px;padding:12px 16px;text-decoration:none;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;">
                      PARTNER WITH US &rarr;
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>
                    <a href="${partnershipsUrl}" target="_blank" style="display:block;background-color:#FFFFFF;border-radius:8px;padding:12px 16px;text-decoration:none;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#0B1F33;">
                      OUR PARTNERSHIPS &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer Band -->
          <tr>
            <td class="mobile-pad" style="background-color:#081726;padding:28px 32px 32px 32px;">
              <a href="${baseUrl}" target="_blank" style="text-decoration:none;">
                <img src="${logoImgUrl}" alt="Workforce Deal Lab Africa" width="210" height="23" style="display:block;border:0;height:auto;max-width:210px;margin-bottom:16px;" />
              </a>
              <p style="margin:0 0 6px 0;font-family:${FONT_BODY};font-size:13px;line-height:1.5;color:#94A3B8;">
                The Education-to-Employment Solutions Summit &middot; Convened by <a href="${nanaadeUrl}" target="_blank" style="color:#F5A623;font-weight:600;text-decoration:underline;">Nanaade</a>
              </p>
              <p style="margin:0 0 16px 0;font-family:${FONT_BODY};font-size:12px;line-height:1.5;color:#94A3B8;">
                You&rsquo;re receiving this email because you submitted the ${escapeHtml(meta.formName)} on our website.
              </p>
              <p style="margin:0;font-family:${FONT_BODY};font-size:12px;line-height:1.6;color:#CBD5E1;">
                <a href="${privacyUrl}" target="_blank" style="color:#CBD5E1;text-decoration:underline;">Privacy notice</a>
                &nbsp;&middot;&nbsp;
                <a href="${contactUrl}" target="_blank" style="color:#CBD5E1;text-decoration:underline;">Contact us</a>
                &nbsp;&middot;&nbsp;
                <a href="${unsubscribeUrl}" target="_blank" style="color:#CBD5E1;text-decoration:underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textSummary = visibleSummaryFields
    .map((f) => `- ${f.label}: ${f.value}`)
    .join("\n");

  const text = [
    "WORKFORCE DEAL LAB AFRICA — 19–21 MAY 2027 · NAIROBI",
    meta.badgeLabel,
    "",
    `Hi ${firstName},`,
    "",
    meta.userIntro,
    meta.userNextStep,
    "",
    textSummary ? `YOUR SUBMISSION SUMMARY (${meta.formName}):\n${textSummary}\n` : "",
    "If you have any additional details to share, simply reply to this email.",
    "The Workforce Deal Lab Africa team",
    "",
    `Solutions Showcase: ${solutionsUrl}`,
    `Partner With Us: ${partnershipsUrl}`,
    `Our Partnerships: ${partnershipsUrl}`,
    "",
    "---",
    `Workforce Deal Lab Africa (${baseUrl}) | Convened by Nanaade (${nanaadeUrl})`,
    `Privacy notice: ${privacyUrl}`,
    `Contact us: ${contactUrl}`,
    `Unsubscribe: ${unsubscribeUrl}`,
  ]
    .filter(Boolean)
    .join("\n");

  return { subject: meta.userSubject, html, text };
}

/**
 * 3. Internal Admin Notification Email sent to info@wdlafrica.org for EVERY form submission
 */
export function renderAdminNotificationEmail(
  payload: FormSubmissionPayload,
  baseUrl: string
): RenderedEmail {
  const meta = FORM_META[payload.formType];
  const sourcePath = payload.sourcePath || meta.defaultSourcePath;
  const fullSourceUrl = `${baseUrl}${sourcePath.startsWith("/") ? sourcePath : `/${sourcePath}`}`;
  const logoImgUrl = `${baseUrl}/images/email-logo.png`;
  const submittedAt = new Date().toUTCString();
  const displayName = payload.senderName?.trim() || payload.senderEmail;

  const subject = `[WDLA Website] ${meta.formName} — ${displayName}`;

  const allFields = payload.fields.filter(
    (f) => f.value !== undefined && String(f.value).trim().length > 0
  );

  const tableRowsHtml = allFields
    .map(
      (field, idx) => `<tr style="background-color:${idx % 2 === 0 ? "#FFFFFF" : "#F8FAFC"};">
        <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.5px;color:#475569;text-transform:uppercase;width:36%;vertical-align:top;">
          ${escapeHtml(field.label)}
        </td>
        <td style="padding:12px 16px;border-bottom:1px solid #E2E8F0;font-family:${FONT_BODY};font-size:14px;line-height:1.55;color:#0F172A;vertical-align:top;word-break:break-word;">
          ${formatMultilineHtml(String(field.value))}
        </td>
      </tr>`
    )
    .join("");

  const html = `${renderEmailHead(subject)}
<body style="margin:0;padding:0;background-color:#F1F5F9;font-family:${FONT_BODY};color:#0F172A;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;mso-hide:all;">
    New ${escapeHtml(meta.formName)} submission from ${escapeHtml(displayName)} (${escapeHtml(payload.senderEmail)}).
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F1F5F9;">
    <tr>
      <td align="center" style="padding:24px 10px;">
        <table role="presentation" class="email-container" width="600" cellspacing="0" cellpadding="0" border="0" style="width:600px;max-width:600px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #E2E8F0;">

          <!-- Dark Navy Branded Header -->
          <tr>
            <td class="mobile-pad" style="background-color:#0B1F33;padding:26px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="left" valign="middle">
                    <a href="${baseUrl}" target="_blank" style="text-decoration:none;">
                      <img src="${logoImgUrl}" alt="Workforce Deal Lab Africa" width="210" height="23" style="display:block;border:0;height:auto;max-width:210px;" />
                    </a>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;background-color:#173B5E;border:1px solid #F5A623;border-radius:999px;padding:5px 12px;font-family:${FONT_BODY};font-size:11px;font-weight:700;letter-spacing:0.8px;color:#F5A623;text-transform:uppercase;">
                      NEW SUBMISSION
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Gold Divider -->
          <tr>
            <td style="background-color:#F5A623;height:3px;font-size:3px;line-height:3px;">&nbsp;</td>
          </tr>

          <!-- Purpose & Source Context Banner -->
          <tr>
            <td class="mobile-pad" style="padding:28px 32px 20px 32px;background-color:#FFFFFF;">
              <p style="margin:0 0 8px 0;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:1.2px;color:#D97706;text-transform:uppercase;">
                ${escapeHtml(meta.badgeLabel)}
              </p>
              <h1 style="margin:0 0 12px 0;font-family:${FONT_BODY};font-size:26px;line-height:1.22;font-weight:700;color:#0B1F33;letter-spacing:-0.3px;">
                ${escapeHtml(meta.formName)}
              </h1>
              <p style="margin:0 0 20px 0;font-family:${FONT_BODY};font-size:15px;line-height:1.6;color:#334155;">
                ${escapeHtml(meta.adminPurpose)}
              </p>

              <!-- Source Metadata Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8F7F4;border:1px solid #E5E7EB;border-left:4px solid #F5A623;border-radius:8px;margin-bottom:24px;">
                <tr>
                  <td style="padding:14px 16px;font-family:${FONT_BODY};font-size:13px;line-height:1.65;color:#334155;">
                    <strong style="color:#0B1F33;">Submitted by:</strong> ${escapeHtml(displayName)} (<a href="mailto:${escapeHtml(payload.senderEmail)}" style="color:#1D4ED8;text-decoration:underline;">${escapeHtml(payload.senderEmail)}</a>)<br />
                    <strong style="color:#0B1F33;">Form page:</strong> <a href="${fullSourceUrl}" target="_blank" style="color:#1D4ED8;text-decoration:underline;">${escapeHtml(fullSourceUrl)}</a><br />
                    <strong style="color:#0B1F33;">Received:</strong> ${escapeHtml(submittedAt)}
                  </td>
                </tr>
              </table>

              <!-- Submitted Fields Table -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border:1px solid #E2E8F0;border-radius:10px;overflow:hidden;margin-bottom:26px;">
                <tr>
                  <td colspan="2" style="background-color:#0B1F33;padding:12px 16px;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:1px;color:#F5A623;text-transform:uppercase;">
                    SUBMITTED FORM DETAILS
                  </td>
                </tr>
                ${tableRowsHtml}
              </table>

              <!-- Reply CTA -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="background-color:#F5A623;border-radius:8px;">
                    <a href="mailto:${escapeHtml(payload.senderEmail)}?subject=${encodeURIComponent(`Re: ${meta.formName} — Workforce Deal Lab Africa`)}" style="display:inline-block;padding:13px 24px;font-family:${FONT_BODY};font-size:12px;font-weight:700;letter-spacing:0.8px;color:#FFFFFF;text-decoration:none;text-transform:uppercase;">
                      REPLY TO ${escapeHtml(extractFirstName(displayName).toUpperCase())} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="mobile-pad" style="background-color:#0B1F33;padding:20px 32px;font-family:${FONT_BODY};font-size:12px;line-height:1.5;color:#94A3B8;">
              Sent automatically from <a href="${baseUrl}" style="color:#F5A623;text-decoration:none;">${escapeHtml(baseUrl)}</a> &middot; Workforce Deal Lab Africa
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textRows = allFields.map((f) => `${f.label}: ${f.value}`).join("\n");
  const text = [
    `NEW WEBSITE FORM SUBMISSION — ${meta.formName}`,
    `Purpose: ${meta.adminPurpose}`,
    `Submitted by: ${displayName} <${payload.senderEmail}>`,
    `Source page: ${fullSourceUrl}`,
    `Received: ${submittedAt}`,
    "",
    "SUBMITTED DETAILS:",
    textRows,
  ].join("\n");

  return { subject, html, text };
}
