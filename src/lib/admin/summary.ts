import { partnerTypes, reg, type Entry } from "./model";
export function summarize(rows: Entry[], targets: number[]) {
  const registrations = rows.filter((r) => r.formType === reg);
  const countries = new Set(
    registrations
      .map((r) =>
        r.fields
          .find((f) => f.label.toLowerCase() === "country")
          ?.value.trim()
          .toLowerCase(),
      )
      .filter(Boolean),
  );
  const forms: Record<string, number> = {};
  for (const r of rows) forms[r.formType] = (forms[r.formType] || 0) + 1;
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const from = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i - 5, 1);
    const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + i - 4, 1);
    return {
      month: new Date(from).toLocaleString("en", {
        month: "short",
        timeZone: "UTC",
      }),
      total: registrations.filter((r) => +new Date(r.createdAt) < end).length,
      confirmed: registrations.filter(
        (r) =>
          r.confirmedAt &&
          +new Date(r.confirmedAt) >= from &&
          +new Date(r.confirmedAt) < end,
      ).length,
    };
  });
  return {
    counts: [
      registrations.length,
      registrations.filter((r) => r.status === "confirmed").length,
      countries.size,
      registrations.filter((r) => r.checkedAt).length,
    ],
    targets,
    months,
    forms,
    review: registrations.filter((r) => r.status === "new").length,
    partners: rows.filter(
      (r) => partnerTypes.includes(r.formType) && r.status === "new",
    ).length,
    awaiting: registrations.filter(
      (r) =>
        !r.paidAt && !["confirmed", "closed", "withdrawn"].includes(r.status),
    ).length,
    paid: registrations.filter((r) => r.paidAt).length,
  };
}
