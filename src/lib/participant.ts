export const organisationTypes = [
  "University",
  "Business School",
  "University Hospital",
  "Company",
  "Agency",
  "Charity / Non Profit / Association",
  "Educational Body",
  "Government Body",
  "Private Individual",
  "Research Institute",
  "School",
  "College",
];

export const emptyParticipant = {
  firstName: "",
  lastName: "",
  organisation: "",
  organisationType: "",
  country: "",
};
export type Participant = typeof emptyParticipant;
export const displayName = (value: Participant) =>
  [value.firstName.trim(), value.lastName.trim()].join(" ").trim();

export function participantFields(value: Participant, prefix = "") {
  return [
    { label: prefix + "First Name", value: value.firstName.trim() },
    { label: prefix + "Last Name", value: value.lastName.trim() },
    { label: "Organisation Name", value: value.organisation.trim() },
    { label: "Organisation Type", value: value.organisationType },
    ...(value.country ? [{ label: "Country", value: value.country }] : []),
  ];
}
