export function updatesField(form: HTMLFormElement) {
  return {
    label: "Receive WDLA Updates",
    value: String(new FormData(form).get("receiveUpdates") ?? ""),
  };
}
export default function UpdatesPreference({
  staff = false,
  value,
  onChange,
}: {
  staff?: boolean;
  value?: string;
  onChange?: (answer: string) => void;
}) {
  return (
    <label className="block text-left text-sm font-medium">
      {staff
        ? "Has the applicant opted in to WDLA updates?"
        : "Would you like to receive WDLA news and updates?"}{" "}
      *
      <select
        name="receiveUpdates"
        required
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="mt-2 block w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-neutral-900 focus:ring-2 focus:ring-[#F5A623]"
      >
        <option value="">Choose an option</option>
        <option>Yes</option>
        <option>No</option>
      </select>
    </label>
  );
}
