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
  directory: "registrations" | "partnerships";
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
          {registration ? "Add registration" : "Add partner"}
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
        Only enter details with permission. Saving creates a new{" "}
        {registration ? "registration of interest" : "partnership enquiry"} and
        sends the usual emails to the contact and WDLA team.
      </p>
      <div className={registration ? "p-6 sm:p-9" : "bg-[#223b53] p-6 sm:p-9"}>
        {registration ? (
          <RegisterInterestFlow onStaffSubmit={submit} />
        ) : (
          <EnquiryFormSection onStaffSubmit={submit} />
        )}
      </div>
    </dialog>,
    document.body,
  );
}
