import Scorecard from "./Scorecard";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Download,
  Users,
  CalendarCheck,
  Globe,
  ScanLine,
  ArrowRight,
} from "lucide-react";
import { labels, type Summary, type Area } from "@/lib/admin/model";
import { api, csv, type Run } from "./api";
export default function SummaryView({
  slug,
  title,
  write,
  run,
  access,
}: {
  slug: string;
  title: string;
  write: boolean;
  run: Run;
  access: Record<Area, number>;
}) {
  const [now] = useState(Date.now);
  const [data, set] = useState<Summary>(),
    [error, fail] = useState(""),
    [show, toggle] = useState(false);
  useEffect(() => {
    api<Summary>(slug === "reports" ? "reports" : "dashboard")
      .then(set)
      .catch((e) => fail(e.message));
  }, [slug]);
  if (!data) return <p>{error || "Loading totals…"}</p>;
  const { counts, targets, forms, months } = data;
  const max = Math.max(1, ...months.map((m) => m.total)),
    peak = Math.max(1, ...months.map((m) => m.confirmed));
  const days = Math.max(
    0,
    Math.ceil((Date.parse("2027-05-19T04:00Z") - now) / 86400000),
  );
  let cumulative = 0;
  return (
    <>
      {slug !== "kpi" && (
        <div className="summit">
          <div>
            <small>WDLA 2027 &nbsp; / &nbsp; SUMMIT OPERATIONS</small>
            <h1>{title}</h1>
            <p>
              Track summit registrations, confirmations, and website updates.
            </p>
          </div>
          <section>
            <small>Summit countdown</small>
            <b>{days}</b> days to summit<p>19 May 2027 · Nairobi</p>
          </section>
        </div>
      )}
      <div className="line">
        {slug === "kpi" ? (
          <div>
            <h2>KPI Monitor</h2>
            <p>
              Compare summit KPIs with targets and see what needs follow-up.
            </p>
          </div>
        ) : (
          <h2>Summit performance</h2>
        )}
        {!slug && (
          <label className="btn">
            <input
              style={{ width: "auto", margin: 0 }}
              type="checkbox"
              checked={show}
              onChange={() => toggle(!show)}
            />{" "}
            Show Targets
          </label>
        )}
        <button
          className="dark"
          onClick={() =>
            csv("summit-report", [
              ["Metric", "Total"],
              ...labels.map((l, i) => [l, counts[i]]),
              ...Object.entries(forms),
              ["Verified payments", data.paid],
            ])
          }
        >
          <Download size={16} />
          Export report
        </button>
      </div>
      <div className="stats">
        {labels.map((label, i) => {
          const Icon = [Users, CalendarCheck, Globe, ScanLine][i];
          return (
            <section key={label} className="panel">
              <Icon size={31} />
              {label}
              <b>{counts[i].toLocaleString()}</b>
              <p>
                {show || slug === "kpi"
                  ? "Target · " + (targets[i] || "Unset")
                  : [
                      "All registration forms",
                      "Current confirmations",
                      "Distinct countries",
                      "Checked in",
                    ][i]}
              </p>
            </section>
          );
        })}
      </div>
      {slug === "kpi" ? (
        <>
          <Scorecard data={data} />
          {write && (
            <details>
              <summary className="btn">Edit count targets</summary>
              <form
                className="panel"
                onSubmit={(e) => {
                  e.preventDefault();
                  run(async () => {
                    await api("dashboard", { targets }, "PATCH");
                    return "Targets saved.";
                  });
                }}
              >
                <h2>Summit targets</h2>
                {labels.map((l, i) => (
                  <label key={l}>
                    {l}
                    <progress value={counts[i]} max={targets[i] || 1} />
                    <input
                      aria-label={l}
                      type="number"
                      min="0"
                      value={targets[i]}
                      disabled={!write}
                      onChange={(e) =>
                        set({
                          ...data,
                          targets: targets.map((n, j) =>
                            i === j ? Number(e.target.value) : n,
                          ),
                        })
                      }
                    />
                  </label>
                ))}
                {write && <button className="dark">Save targets</button>}
              </form>
            </details>
          )}
        </>
      ) : (
        <>
          <div className="charts">
            <section className="panel">
              <h2>Registration Growth</h2>
              <p>
                ● Total registrations &nbsp; · &nbsp; ● Confirmations since{" "}
                {months[0].month}
              </p>
              <svg
                viewBox="0 0 500 165"
                role="img"
                aria-label="Cumulative registrations and confirmations"
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i}>
                    <path
                      d={"M40 " + (135 - i * 30) + "h445"}
                      stroke="#e5eaf2"
                    />
                    <text x="0" y={139 - i * 30}>
                      {+((max * i) / 4).toFixed(1)}
                    </text>
                  </g>
                ))}
                {[false, true].map((line) => (
                  <polyline
                    key={String(line)}
                    fill="none"
                    stroke={line ? "#00836f" : "#175bc0"}
                    strokeWidth="2.5"
                    points={months
                      .map((m, i) =>
                        [
                          45 + i * 87,
                          135 -
                            (120 *
                              (line ? (cumulative += m.confirmed) : m.total)) /
                              max,
                        ].join(","),
                      )
                      .join(" ")}
                  />
                ))}
                {months.map((m, i) => (
                  <text key={m.month} x={38 + i * 87} y={159}>
                    {m.month}
                  </text>
                ))}
              </svg>
            </section>
            <section className="panel">
              <h2>New Confirmations</h2>
              <p>Participants confirmed each month</p>
              <div className="bars">
                {months.map((m) => (
                  <div key={m.month}>
                    {m.confirmed}
                    <span style={{ height: (m.confirmed / peak) * 75 + "%" }} />
                    {m.month}
                  </div>
                ))}
              </div>
            </section>
          </div>
          <div className="pair">
            <section className="panel">
              <h2>Needs Attention</h2>
              <p>Items awaiting the Secretariat</p>
              {!!access.submissions && (
                <>
                  <Link className="row" href="/admin/registrations">
                    {data.review} registrations to review{" "}
                    <ArrowRight size={15} />
                  </Link>
                  <Link className="row" href="/admin/partnerships">
                    {data.partners} new partner enquiries{" "}
                    <ArrowRight size={15} />
                  </Link>
                </>
              )}
              {!!access.content && (
                <Link className="row" href="/admin/website">
                  Website CMS <ArrowRight size={15} />
                </Link>
              )}
              <div className="row">
                Verified payments <strong>{data.paid}</strong>
              </div>
            </section>
            {!slug && !!access.content ? (
              <section className="panel">
                <div className="line" style={{ margin: 0 }}>
                  <h2>Website CMS</h2>
                  <Link className="btn" href="/admin/website">
                    Open CMS <ArrowRight size={15} />
                  </Link>
                </div>
                <p>Manage what visitors see on the WDLA website.</p>
                {[
                  ["Homepage", "Edit the hero and featured content.", "home"],
                  [
                    "Summit information",
                    "Update the agenda and event details.",
                    "programme",
                  ],
                  [
                    "Partner listings",
                    "Manage the partnership page.",
                    "partnerships",
                  ],
                ].map(([l, desc, key]) => (
                  <Link
                    className="row"
                    href={"/admin/website?page=" + key}
                    key={key}
                  >
                    <div>
                      {l}
                      <em>{desc}</em>
                    </div>
                    <ArrowRight size={15} />
                  </Link>
                ))}
              </section>
            ) : (
              <section className="panel">
                <h2>Submission totals</h2>
                <p>Requests by form type</p>
                {Object.entries(forms).map(([k, n]) => (
                  <div className="row" key={k}>
                    {k.replaceAll("-", " ")}
                    <strong>{n}</strong>
                  </div>
                ))}
                {!Object.keys(forms).length && <p>No submissions yet.</p>}
              </section>
            )}
          </div>
        </>
      )}
    </>
  );
}
