import UpdatesPreference, {
  updatesField,
} from "@/components/UpdatesPreference";
import ParticipantFields from "@/components/ParticipantFields";
import {
  emptyParticipant,
  displayName,
  participantFields,
} from "@/lib/participant";
import { addLabels, type EntryDirectory } from "@/lib/admin/model";
import SpeakersContent from "@/components/speakers/SpeakersContent";
import ApplyToExhibitContent from "@/components/solutions/ApplyToExhibitContent";
import VolunteerFormSection from "@/components/partnerships/volunteer/VolunteerFormSection";
import SponsorshipFormSection from "@/components/partnerships/sponsorship/SponsorshipFormSection";
import ContactContent from "@/components/contact/ContactContent";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import RegisterInterestFlow from "@/components/register/RegisterInterestFlow";
import EnquiryFormSection from "@/components/partnerships/enquiry/EnquiryFormSection";
import type { StaffSubmit, SubmitSiteFormResponse } from "@/lib/submitForm";
import { api } from "./api";

export default function AddEntry({
  directory,
  close,
  saved,
}: {
  directory: EntryDirectory;
  close: () => void;
  saved: (result: SubmitSiteFormResponse) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  const [saving, setSaving] = useState(false);
  const registration = directory === "registrations";
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  const submit: StaffSubmit = async (input) => {
    setSaving(true);
    try {
      const response = await api<SubmitSiteFormResponse>(directory, input);
      saved(response);
    } finally {
      setSaving(false);
    }
  };
  return createPortal(
    <dialog
      ref={dialog}
      aria-labelledby="entry-heading"
      className="m-auto w-[min(94vw,760px)] max-h-[92dvh] rounded-2xl bg-white text-[#0B1F33] backdrop:bg-slate-950/60 overscroll-contain"
      onCancel={(e) => {
        e.preventDefault();
        if (!saving) close();
      }}
    >
      <div className="sticky top-0 z-50 bg-white flex justify-between items-center border-b border-slate-200 px-6 py-4">
        <h2 id="entry-heading" className="text-2xl font-bold">
          {addLabels[directory]}
        </h2>
        <button
          type="button"
          disabled={saving}
          aria-label="Close form"
          onClick={close}
          className="p-2 cursor-pointer"
        >
          <X size={20} />
        </button>
      </div>
      <p className="text-sm px-6 py-4 bg-slate-50">
        Only enter details with permission. Saving sends the usual emails to the
        contact and WDLA team.
      </p>
      <div className={registration ? "p-6 sm:p-9" : "bg-[#223b53] p-6 sm:p-9"}>
        {directory === "registrations" && (
          <RegisterInterestFlow onStaffSubmit={submit} />
        )}
        {directory === "partnerships" && (
          <EnquiryFormSection onStaffSubmit={submit} />
        )}
        {(directory === "speakers" || directory === "speaker-nominations") && (
          <SpeakersContent
            nomination={directory === "speaker-nominations"}
            onStaffSubmit={submit}
          />
        )}
        {directory === "exhibitors" && (
          <ApplyToExhibitContent onStaffSubmit={submit} />
        )}
        {directory === "volunteers" && (
          <VolunteerFormSection onStaffSubmit={submit} />
        )}
        {directory === "sponsorships" && (
          <SponsorshipFormSection onStaffSubmit={submit} />
        )}
        {directory === "contact" && <ContactContent onStaffSubmit={submit} />}
        {(directory === "newsletter" || directory === "insights") && (
          <Subscription directory={directory} submit={submit} saving={saving} />
        )}
      </div>
    </dialog>,
    document.body,
  );
}

function Subscription({
  directory,
  submit,
  saving,
}: {
  directory: "newsletter" | "insights";
  submit: StaffSubmit;
  saving: boolean;
}) {
  const [person, setPerson] = useState(emptyParticipant);
  const [error, setError] = useState("");
  return (
    <form
      className="space-y-5 text-white"
      onSubmit={async (e) => {
        e.preventDefault();
        if (saving) return;
        const senderEmail = String(
          new FormData(e.currentTarget).get("email"),
        ).trim();
        try {
          await submit({
            senderName: displayName(person),
            formType:
              directory === "newsletter"
                ? "newsletter-subscribe"
                : "insights-subscribe",
            senderEmail,
            agreedToTerms: true,
            fields: [
              ...participantFields(person),
              updatesField(e.currentTarget),
              { label: "Email Address", value: senderEmail },
              {
                label: "Subscription Source",
                value: "CMS with subscriber permission",
              },
            ],
          });
        } catch (err) {
          setError(err instanceof Error ? err.message : "Unable to save.");
        }
      }}
    >
      <ParticipantFields withCountry value={person} onChange={setPerson} />
      <div className="mt-4">
        <UpdatesPreference staff />
      </div>
      <label className="block">
        Email address *
        <input
          className="block w-full bg-white text-black rounded-lg p-3 mt-2"
          type="email"
          name="email"
          required
        />
      </label>
      <label className="block">
        <input type="checkbox" required /> This person explicitly requested this
        subscription, including resubscription if previously unsubscribed. *
      </label>
      {error && <p role="alert">{error}</p>}
      <button
        disabled={saving}
        className="rounded-lg bg-[#F5A623] text-black px-6 py-3"
      >
        {saving ? "Saving?" : "Add subscriber"}
      </button>
    </form>
  );
}
