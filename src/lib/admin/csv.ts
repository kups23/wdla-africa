import type { Entry } from "./model";

export function csvText(rows: unknown[][]) {
  return (
    "\uFEFF" +
    rows
      .map((row) =>
        row
          .map((value) => {
            let text = String(value ?? "");
            if (/^\s*[=+@-]/.test(text)) text = "'" + text;
            return '"' + text.replaceAll('"', '""') + '"';
          })
          .join(","),
      )
      .join("\r\n")
  );
}

// Use the same field order and escaping for downloads and email attachments.
// Exclude private staff notes, ticket tokens and payment details.
export function directoryRows(records: Entry[]): unknown[][] {
  const fields = records.map(
    (r) => new Map((r.fields ?? []).map((f) => [f.label, f.value])),
  );
  const labels = Array.from(
    new Set(fields.flatMap((row) => Array.from(row.keys()))),
  );
  return [
    [
      "ID",
      "Name",
      "Email",
      "Form",
      "Submitted (UTC)",
      "Status",
      "Source",
      ...labels,
    ],
    ...records.map((r, i) => [
      String(r._id),
      r.senderName,
      r.senderEmail,
      r.formType,
      new Date(r.createdAt).toISOString(),
      r.status,
      r.createdBy ? "CMS" : "Website",
      ...labels.map((label) => fields[i].get(label)),
    ]),
  ];
}
