import { organisationTypes, type Participant } from "@/lib/participant";

export default function ParticipantFields({
  value,
  onChange,
  nomination = false,
  compact = false,
  requireOrganisation = false,
}: {
  value: Participant;
  onChange: (person: Participant) => void;
  nomination?: boolean;
  compact?: boolean;
  requireOrganisation?: boolean;
}) {
  const individual = !requireOrganisation && value.organisationType === "Private Individual";
  const control =
    "mt-2 w-full min-w-0 rounded-xl border border-neutral-300 bg-white px-3 py-3 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#F5A623]";
  return (
    <div
      className={
        compact
          ? "grid gap-3 text-left text-sm font-medium"
          : "grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-sm font-medium"
      }
    >
      {(["firstName", "lastName"] as const).map((key) => (
        <label key={key} className="min-w-0">
          {nomination ? "Nominator's " : ""}
          {key === "firstName" ? "First Name" : "Last Name"} *
          <input
            type="text"
            name={key}
            autoComplete={key === "firstName" ? "given-name" : "family-name"}
            required
            maxLength={95}
            pattern=".*\S.*"
            value={value[key]}
            onChange={(e) => onChange({ ...value, [key]: e.target.value })}
            className={control}
          />
        </label>
      ))}
      <label className="min-w-0">
        Organisation{individual ? " (optional)" : " *"}
        <input
          type="text"
          name="organisation"
          autoComplete="organization"
          required={!individual}
          pattern=".*\S.*"
          value={value.organisation}
          onChange={(e) => onChange({ ...value, organisation: e.target.value })}
          className={control}
        />
      </label>
      <label className="min-w-0">
        Organisation Type *
        <select
          name="organisationType"
          required
          className={control}
          value={value.organisationType}
          onChange={(e) =>
            onChange({ ...value, organisationType: e.target.value })
          }
        >
          <option value="" disabled>
            Choose an option
          </option>
          {organisationTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
