import type { Summary } from "@/lib/admin/model";
export default function Scorecard({ data }: { data: Summary }) {
  const [total, confirmed, countries, attendance] = data.counts;
  const percent = (n: number) => (total ? +((100 * n) / total).toFixed(1) : 0);
  const waiting = data.awaiting;
  const values = [
    total,
    percent(confirmed),
    percent(waiting),
    countries,
    attendance,
  ];
  const goals = [data.targets[0], 50, 25, data.targets[2], data.targets[3]];
  const groups = [confirmed, waiting, total - confirmed - waiting];
  return (
    <>
      <section className="panel">
        <h2>KPI scorecard</h2>
        <p>
          Current readings against summit targets. Rate benchmarks use the
          design’s illustrative thresholds.
        </p>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {["Metric", "Current", "Target", "Gap to target", "Status"].map(
                  (h) => (
                    <th key={h}>{h}</th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {[
                "Total registrations",
                "Confirmation rate",
                "Awaiting payment rate",
                "Countries represented",
                "Attendance",
              ].map((label, i) => {
                const unit = i === 1 || i === 2 ? "%" : "",
                  delta = +(values[i] - goals[i]).toFixed(1),
                  met = i === 2 ? delta <= 0 : delta >= 0,
                  unset = !goals[i] || (!total && unit);
                return (
                  <tr key={label}>
                    <td>
                      <strong>{label}</strong>
                    </td>
                    <td>
                      {values[i]}
                      {unit}
                    </td>
                    <td>
                      {goals[i]
                        ? (i === 2 ? "≤ " : "≥ ") + goals[i] + unit
                        : "—"}
                    </td>
                    <td>
                      {unset
                        ? "—"
                        : !delta
                          ? "On target"
                          : Math.abs(delta) +
                            (unit ? " percentage points" : "") +
                            (delta > 0 ? " above" : " short")}
                    </td>
                    <td>
                      <i className={met && !unset ? "good" : ""}>
                        {unset
                          ? "No benchmark"
                          : met
                            ? "Target met"
                            : i === 2
                              ? "Above limit"
                              : "Below target"}
                      </i>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <div className="pair">
        <section className="panel">
          <h2>Registration Status</h2>
          <p>Confirmed, awaiting payment and other registrations.</p>
          <div className="distribution">
            <div
              className="ring"
              style={{
                background:
                  "conic-gradient(#087d68 " +
                  percent(confirmed) +
                  "%,#e1a735 0 " +
                  percent(confirmed + waiting) +
                  "%,#cbd5df 0)",
              }}
            >
              <div>
                <b>{total}</b>registrations
              </div>
            </div>
            <div>
              {["Confirmed", "Awaiting payment", "Other registrations"].map(
                (l, i) => (
                  <div className="row" key={l}>
                    {l}
                    <strong>{groups[i]}</strong>
                    {percent(groups[i])}%
                  </div>
                ),
              )}
            </div>
          </div>
        </section>
        <section className="panel">
          <h2>Monitoring watchlist</h2>
          <p>What to follow up on before and during the summit.</p>
          {[
            [
              "Payment backlog",
              waiting + " unconfirmed registrations without payment",
              waiting ? "Review" : "Clear",
            ],
            [
              "Confirmation rate",
              confirmed + " of " + total + " registrations confirmed",
              percent(confirmed) + "%",
            ],
            ["Summit-day check-in", "Attendance recorded", attendance],
          ].map(([l, v, n]) => (
            <div className="row" key={l}>
              <div>
                <strong>{l}</strong>
                <em>{v}</em>
              </div>
              <strong>{n}</strong>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
