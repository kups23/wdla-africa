import type { FormFieldEntry, FormType } from "@/lib/email/templates";

export const GENDER_OPTIONS = ["Male", "Female", "Rather not say"] as const;
export type GenderOption = (typeof GENDER_OPTIONS)[number];

export interface SubmitSiteFormInput {
  formType: FormType;
  senderName?: string;
  senderEmail: string;
  sourcePath?: string;
  stakeholderCategory?: string;
  gender?: GenderOption;
  agreedToTerms?: boolean;
  fields: FormFieldEntry[];
}

export type StaffSubmit = (input: SubmitSiteFormInput) => Promise<void>;

export interface SubmitSiteFormResponse {
  ok: boolean;
  adminDelivered?: boolean;
  userDelivered?: boolean;
  provider?: string;
  error?: string;
}

export async function submitSiteForm(
  input: SubmitSiteFormInput
): Promise<SubmitSiteFormResponse> {
  const response = await fetch("/api/forms/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  const data = (await response.json().catch(() => ({}))) as SubmitSiteFormResponse;

  if (!response.ok || !data.ok) {
    throw new Error(
      data.error ||
        "We could not submit your form right now. Please try again or email info@wdlafrica.org."
    );
  }

  return data;
}
