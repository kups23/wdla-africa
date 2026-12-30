import { COUNTRIES } from "@/data/countries";
import { organisationTypes } from "@/lib/participant";
import { formDirectories, type EntryDirectory } from "@/lib/admin/model";
import { exportBatches } from "@/lib/admin/automaticExports";
import { submissions } from "@/lib/admin/store";
import { NextResponse } from "next/server";
import {
  ADMIN_RECIPIENT_EMAIL,
  buildUnsubscribeUrls,
  isValidEmail,
  normalizeEmail,
  removeUnsubscribe,
  resolveSiteBaseUrl,
} from "@/lib/email/config";
import { sendEmail } from "@/lib/email/mailer";
import {
  FORM_META,
  type FormFieldEntry,
  type FormSubmissionPayload,
  type FormType,
  renderAdminNotificationEmail,
  renderGeneralFormUserEmail,
  renderRegisterInterestUserEmail,
} from "@/lib/email/templates";

const requiredFields: Partial<Record<FormType, string[]>> = {
  "register-interest": ["Stakeholder Category", "Areas of Interest"],
  contact: ["Message"],
  "speaker-interest": [
    "Role",
    "Speaker Category",
    "Proposed Topic / Contribution",
  ],
  "speaker-nomination": [
    "Nominee's First Name",
    "Nominee's Last Name",
    "Speaker Category",
    "Proposed Topic or Contribution",
  ],
  "partnership-enquiry": [
    "Partnership Interest",
    "Proposed Contribution",
    "Discuss Opportunity with Team",
    "Contribution Type",
    "Summit Area",
    "Stakeholders",
  ],
  "sponsorship-enquiry": [
    "Sponsorship Type",
    "Area of Support",
  ],
  volunteer: [
    "Age Range",
    "Current Status",
    "Area of Interest",
    "Previous Event Experience",
    "Motivation",
    "Availability",
    "Relevant Skills",
    "Preparation Availability",
    "Days and Times",
  ],
  "apply-to-exhibit": [
    "Showcase Title",
    "Product / Solution Description",
    "Solution Area",
    "Requires Physical Exhibition Space",
    "Interested in Product Demonstration",
    "Problem Addressed",
    "Solution Stage",
    "Implementation",
    "Evidence",
    "Demonstration",
    "Technical Requirements",
    "Partnership Opportunities",
  ],
};
const MAX_FIELDS = 40;
const MAX_FIELD_VALUE_LENGTH = 5000;
const MAX_LABEL_LENGTH = 140;

const ALLOWED_GENDERS = new Set(["Male", "Female", "Rather not say"]);

const FORMS_REQUIRING_CONSENT = new Set<FormType>([
  "register-interest",
  "partnership-enquiry",
  "sponsorship-enquiry",
  "volunteer",
  "apply-to-exhibit",
  "speaker-interest",
  "speaker-nomination",
  "contact",
]);

const FORMS_REQUIRING_GENDER = new Set<FormType>([
  "register-interest",
  "partnership-enquiry",
  "sponsorship-enquiry",
  "volunteer",
  "apply-to-exhibit",
  "speaker-interest",
  "contact",
]);

function isKnownFormType(value: unknown): value is FormType {
  return (
    typeof value === "string" &&
    Object.prototype.hasOwnProperty.call(FORM_META, value)
  );
}

function sanitizeFields(rawFields: unknown): FormFieldEntry[] {
  if (!Array.isArray(rawFields)) return [];
  const cleaned: FormFieldEntry[] = [];

  for (const item of rawFields.slice(0, MAX_FIELDS)) {
    if (!item || typeof item !== "object") continue;
    const record = item as { label?: unknown; value?: unknown };
    const label = String(record.label ?? "")
      .trim()
      .slice(0, MAX_LABEL_LENGTH);
    const value = String(record.value ?? "")
      .trim()
      .slice(0, MAX_FIELD_VALUE_LENGTH);
    if (label && value) {
      cleaned.push({ label, value });
    }
  }
  return cleaned;
}

async function attemptEmail(options: Parameters<typeof sendEmail>[0]) {
  try {
    const result = await sendEmail(options);
    return {
      ...result,
      status: result.delivered ? "accepted" : "preview",
      attemptedAt: new Date(),
    };
  } catch {
    return {
      delivered: false,
      status: "failed",
      provider: undefined,
      attemptedAt: new Date(),
    };
  }
}

export async function processSubmission(
  request: Request,
  body: Record<string, unknown> | null,
  staff?: { email: string; directory: EntryDirectory },
) {
  try {
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 },
      );
    }

    if (staff) {
      const expected =
        staff.directory === "registrations"
          ? "register-interest"
          : staff.directory === "partnerships"
            ? "partnership-enquiry"
            : formDirectories.find(([slug]) => slug === staff.directory)?.[2];
      if (!expected || body.formType !== expected)
        return NextResponse.json(
          { ok: false, error: "Incorrect form for this directory." },
          { status: 400 },
        );
    }

    // Silent honeypot protection against automated form bots
    if (typeof body._gotcha === "string" && body._gotcha.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        adminDelivered: false,
        userDelivered: false,
      });
    }

    if (!isKnownFormType(body.formType)) {
      return NextResponse.json(
        { ok: false, error: "Unsupported form type." },
        { status: 400 },
      );
    }

    const rawEmail =
      typeof body.senderEmail === "string" ? body.senderEmail : "";
    if (!isValidEmail(rawEmail)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const senderEmail = normalizeEmail(rawEmail);

    // Enforce required Terms & Privacy Policy consent and Gender on backend
    if (FORMS_REQUIRING_CONSENT.has(body.formType)) {
      if (body.agreedToTerms !== true) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "You must agree to the Terms and Conditions and Privacy Policy before submitting.",
          },
          { status: 400 },
        );
      }
    }

    let validatedGender: string | undefined;
    if (FORMS_REQUIRING_GENDER.has(body.formType)) {
      const rawGender =
        typeof body.gender === "string" ? body.gender.trim() : "";
      if (!ALLOWED_GENDERS.has(rawGender)) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Please select your gender (Male, Female, or Rather not say).",
          },
          { status: 400 },
        );
      }
      validatedGender = rawGender;
    }

    const sourcePath =
      typeof body.sourcePath === "string" &&
      body.sourcePath.trim().startsWith("/")
        ? body.sourcePath.trim().slice(0, 200)
        : FORM_META[body.formType].defaultSourcePath;
    const stakeholderCategory =
      typeof body.stakeholderCategory === "string"
        ? body.stakeholderCategory.trim().slice(0, 160)
        : undefined;

    const fields = sanitizeFields(body.fields);
    const field = (label: string) =>
      fields.find((f) => f.label === label)?.value.trim() ?? "";
    const nomination = body.formType === "speaker-nomination";
    const prefix = nomination ? "Nominator's " : "";
    const firstName = field(prefix + "First Name"),
      lastName = field(prefix + "Last Name");
    const organisation = field("Organisation Name"),
      organisationType = field("Organisation Type");
    const emailOnlySignup =
      !staff &&
      (body.formType === "newsletter-subscribe" ||
        (body.formType === "insights-subscribe" &&
          sourcePath === "/" &&
          !field("Receive WDLA Updates")));
    const required = requiredFields[body.formType] ?? [];
    if (
      !emailOnlySignup &&
      (!firstName ||
        !lastName ||
        !organisation ||
        !organisationTypes.includes(organisationType) ||
        !COUNTRIES.some(
          (c) => c.name.toLowerCase() === field("Country").toLowerCase(),
        ) ||
        (nomination && !isValidEmail(field("Nominee's Email Address"))) ||
        required.some(
          (label) => !field(label) || field(label) === "Not specified",
        ) ||
        !["Yes", "No"].includes(field("Receive WDLA Updates")))
    ) {
      return NextResponse.json(
        { ok: false, error: "Complete all required fields." },
        { status: 400 },
      );
    }
    const senderName = emailOnlySignup
      ? undefined
      : (firstName + " " + lastName).slice(0, 200);
    if (
      validatedGender &&
      !fields.some((f) => f.label.toLowerCase() === "gender")
    ) {
      fields.push({ label: "Gender", value: validatedGender });
    }
    if (fields.length === 0) {
      fields.push({ label: "Email Address", value: senderEmail });
    }

    const payload: FormSubmissionPayload = {
      formType: body.formType,
      senderName,
      senderEmail,
      sourcePath,
      stakeholderCategory,
      fields,
    };

    if (staff) {
      const subscription =
        staff.directory === "newsletter" || staff.directory === "insights";
      if (subscription && body.agreedToTerms !== true) {
        return NextResponse.json(
          { ok: false, error: "Complete all required fields." },
          { status: 400 },
        );
      }
      payload.sourcePath = "/admin/" + staff.directory;
    }
    const baseUrl = resolveSiteBaseUrl(request);

    const { insertedId } = await submissions.insertOne({
      ...payload,
      firstName,
      lastName,
      organisation,
      organisationType,
      ...(staff ? { createdBy: staff.email } : {}),
      agreedToTerms: body.agreedToTerms === true,
      gender: validatedGender,
      createdAt: new Date(),
      status: "new",
      emails: { admin: { status: "pending" }, user: { status: "pending" } },
    });

    const report = exportBatches(payload.formType).catch(() =>
      console.error("CSV export pending for", payload.formType),
    );

    // Only explicit opt-in can reverse an earlier unsubscribe.
    if (
      (emailOnlySignup || field("Receive WDLA Updates") === "Yes") &&
      (payload.formType === "register-interest" ||
        payload.formType === "insights-subscribe" ||
        payload.formType === "newsletter-subscribe")
    ) {
      await removeUnsubscribe(senderEmail, payload.formType).catch(() => {
        console.error(
          "Could not update email preference for submission",
          insertedId,
        );
      });
    }

    // 1. Send internal branded notification to info@wdlafrica.org FIRST
    const adminEmail = renderAdminNotificationEmail(payload, baseUrl);
    const adminResult = await attemptEmail({
      to: ADMIN_RECIPIENT_EMAIL,
      subject: adminEmail.subject,
      html: adminEmail.html,
      text: adminEmail.text,
      replyTo: senderEmail,
    });

    // 2. Send branded confirmation email to the user
    const userEmail =
      payload.formType === "register-interest"
        ? renderRegisterInterestUserEmail(payload, baseUrl)
        : renderGeneralFormUserEmail(payload, baseUrl);

    const { oneClickApiUrl } = buildUnsubscribeUrls(baseUrl, senderEmail);

    const userResult = await attemptEmail({
      to: senderEmail,
      subject: userEmail.subject,
      html: userEmail.html,
      text: userEmail.text,
      replyTo: ADMIN_RECIPIENT_EMAIL,
      unsubscribeOneClickUrl: oneClickApiUrl,
      unsubscribeMailto: ADMIN_RECIPIENT_EMAIL,
    });

    await report;
    // Tracking failures should not prompt duplicate submissions.
    await submissions
      .updateOne(
        { _id: insertedId },
        { $set: { emails: { admin: adminResult, user: userResult } } },
      )
      .catch(() =>
        console.error(
          "Could not record email results for submission",
          insertedId,
        ),
      );

    return NextResponse.json({
      ok: true,
      adminDelivered: adminResult.delivered,
      userDelivered: userResult.delivered,
      provider: adminResult.provider,
    });
  } catch (err) {
    console.error(
      "[WDLA Form Submission Error]",
      err instanceof Error ? err.name : "Unknown error",
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not complete your submission right now. Please try again or email info@wdlafrica.org directly.",
      },
      { status: 500 },
    );
  }
}
