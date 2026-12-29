const questions = {
  "Job Title": "Job title",
  "Problem Addressed": "Briefly describe the problem your solution addresses.",
  "Solution Stage": "What stage is the solution at?",
  Implementation: "Is it currently being used or implemented? If yes, where?",
  Evidence: "What evidence, results or examples can you share?",
  Demonstration: "What would you like to demonstrate at WDLA?",
  "Technical Requirements":
    "Do you have any specific technical or display requirements?",
  "Partnership Opportunities":
    "Would you be interested in exploring university or employer partnerships?",
  "Contribution Type":
    "What type of contribution would your organisation like to explore?",
  "Summit Area":
    "Is your interest related to the Main Conference, Solutions Showcase, Partner Labs, delegate participation, knowledge sharing or wider collaboration?",
  Stakeholders:
    "Are there particular WDLA stakeholders or organisations you would like to engage?",
  "Additional Information":
    "Please share any relevant programmes, initiatives, resources or partnership opportunities that may help us understand your proposal.",
  "Relevant Skills": "What relevant skills or experience would you bring?",
  "Preparation Availability":
    "Are you available for any pre-event preparation or orientation?",
  "Days and Times": "What days and times can you commit to?",
} as const;
type Question = keyof typeof questions;
export function ApplicationQuestion({
  name,
  options,
  initial = "",
  required = true,
}: {
  name: Question;
  options?: string[];
  initial?: string;
  required?: boolean;
}) {
  const classes =
    "mt-2 block w-full rounded-lg bg-white px-4 py-3 text-sm text-neutral-900 focus:ring-2 focus:ring-[#F5A623]";
  const props = {
    name,
    required,
    className: classes,
    defaultValue: initial,
    "data-question": true,
  };
  return (
    <label className="block text-sm font-medium text-white">
      {questions[name]} {required ? "*" : "(optional)"}
      {options ? (
        <select {...props}>
          <option value="">Select...</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : name === "Job Title" ? (
        <input {...props} maxLength={150} />
      ) : (
        <textarea {...props} rows={3} maxLength={5000} />
      )}
    </label>
  );
}
export function collectAnswers(form: HTMLFormElement) {
  return Array.from(
    form.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("[data-question]"),
    (el) => ({ label: el.name, value: el.value.trim() }),
  );
}
