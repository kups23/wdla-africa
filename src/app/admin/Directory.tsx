import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Download, ChevronRight, Plus } from "lucide-react";
import { directoryRows } from "@/lib/admin/csv";
import { formDirectories, reg, type Entry } from "@/lib/admin/model";
import { api, csv, type Run } from "./api";
const AddEntry = dynamic(() => import("./AddEntry"));

type Row = Entry & { issued?: boolean };
const statuses = [
  "new",
  "reviewing",
  "approved",
  "confirmed",
  "withdrawn",
  "closed",
];
export default function Directory({
  slug,
  title,
  write,
  run,
}: {
  slug: string;
  title: string;
  write: boolean;
  run: Run;
}) {
  const [adding, setAdding] = useState(false);
  const [rows, set] = useState<Row[]>([]),
    [error, fail] = useState(""),
    [query, search] = useState(""),
    [filter, select] = useState(""),
    [page, go] = useState(0),
    [current, open] = useState<Row>(),
    [qr, ticket] = useState<{ png: string; ticket: string }>(),
    [code, scan] = useState("");
  const pay = slug === "payments",
    gate = slug === "attendance";
  const reload = async () => set(await api<Row[]>(slug));
  useEffect(() => {
    api<Row[]>(slug)
      .then(set)
      .catch((e) => fail(e.message));
  }, [slug]);
  const status = (r: Row) =>
    pay
      ? r.paidAt
        ? "verified"
        : "pending"
      : gate
        ? r.checkedAt
          ? "checked in"
          : "waiting"
        : r.status;
  const filtered = rows.filter(
    (r) =>
      (!filter || status(r) === filter) &&
      [
        r.senderName,
        r.senderEmail,
        r._id,
        r.formType,
        r.reference,
        ...(r.fields || []).map((f) => f.value),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const close = () => {
    open(undefined);
    ticket(undefined);
  };
  const check = (value: string) =>
    run(async () => {
      await api("attendance/check-in", { ticket: value.trim() });
      scan("");
      await reload();
      return "Check-in recorded.";
    });
  const send = (r: Row) =>
    run(async () => {
      const result = await api<{ status: string }>("confirmations", {
        id: r._id,
        ticket: qr?.ticket,
      });
      await reload();
      open({ ...r, confirmation: result.status });
      return "Confirmation email · " + result.status;
    });
  const metrics = pay
    ? ["pending", "verified"]
    : gate
      ? ["waiting", "checked in"]
      : ["new", "confirmed"];
  return (
    <>
      <small>WDLA 2027 &nbsp; / &nbsp; Summit operations</small>
      <div className="line">
        <h1>{title}</h1>
        <button
          onClick={() =>
            csv(slug, formDirectories.some(([key]) => key === slug) ? directoryRows(filtered) : [
              [
                "ID",
                "Name",
                "Email",
                "Form",
                "Submitted",
                "Status",
                "Reference",
                "Amount",
                "Checked in",
              ],
              ...filtered.map((r) => [
                r._id,
                r.senderName,
                r.senderEmail,
                r.formType,
                r.createdAt,
                status(r),
                r.reference,
                r.amount,
                r.checkedAt,
              ]),
            ])
          }
        >
          <Download size={16} />
          Export CSV
        </button>
        {write && (slug === "registrations" || slug === "partnerships") && (
          <>
            <button className="dark" onClick={() => setAdding(true)}>
              <Plus size={16} />
              {slug === "registrations" ? "Add registration" : "Add partner"}
            </button>
            {adding && (
              <AddEntry
                directory={slug}
                close={() => setAdding(false)}
                saved={(result) => {
                  setAdding(false);
                  search("");
                  select("");
                  go(0);
                  run(async () => {
                    try {
                      await reload();
                    } catch {
                      return "Saved. Refresh the directory to see the new entry.";
                    }
                    return result.userDelivered && result.adminDelivered
                      ? "Saved. Both emails accepted."
                      : "Saved. Check the record for email delivery status.";
                  });
                }}
              />
            )}
          </>
        )}
      </div>
      <p>
        {pay
          ? "Verify transfers against your bank records before issuing tickets."
          : gate
            ? "Scan a paid participant’s ticket to record entry."
            : "Review submissions, manage follow-ups and track confirmations."}
      </p>
      <div className="stats">
        {["", ...metrics].map((m) => (
          <button
            key={m}
            className="panel"
            onClick={() => {
              select(m);
              go(0);
            }}
          >
            {m || "Total " + title.toLowerCase()}
            <b>
              {m ? rows.filter((r) => status(r) === m).length : rows.length}
            </b>
          </button>
        ))}
      </div>
      {gate && write && (
        <div className="panel">
          <h2>Check in a participant</h2>
          <div className="line">
            <input
              aria-label="Ticket code"
              placeholder="Paste ticket code"
              value={code}
              onChange={(e) => scan(e.target.value)}
            />
            <button
              className="dark"
              disabled={!code}
              onClick={() => check(code)}
            >
              Check in
            </button>
          </div>
          <label>
            Scan QR image or use camera
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                e.target.value = "";
                try {
                  const image = await createImageBitmap(file);
                  const canvas = document.createElement("canvas");
                  const scale = Math.min(
                    1,
                    1400 / Math.max(image.width, image.height),
                  );
                  canvas.width = image.width * scale;
                  canvas.height = image.height * scale;
                  const ctx = canvas.getContext("2d")!;
                  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
                  image.close();
                  const decode = (await import("jsqr")).default;
                  const result = decode(
                    ctx.getImageData(0, 0, canvas.width, canvas.height).data,
                    canvas.width,
                    canvas.height,
                  );
                  if (!result) throw Error();
                  check(result.data);
                } catch {
                  fail("Could not read this QR code. Try a clearer image.");
                }
              }}
            />
          </label>
        </div>
      )}
      {error && <p role="alert">{error}</p>}
      <section className="panel">
        <h2>
          {pay
            ? "Payment records"
            : gate
              ? "Attendance log"
              : "Application directory"}
        </h2>
        <div className="line">
          <input
            type="search"
            placeholder="Search name, email, form or ID"
            value={query}
            onChange={(e) => {
              search(e.target.value);
              go(0);
            }}
          />
          <select
            aria-label="Status"
            value={filter}
            onChange={(e) => {
              select(e.target.value);
              go(0);
            }}
          >
            <option value="">All statuses</option>
            {(pay || gate ? metrics : statuses).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Applicant",
                  pay ? "Amount" : "Type",
                  gate ? "Checked in" : "Submitted",
                  "Status",
                  "Action",
                ].map((l) => (
                  <th key={l}>{l}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.slice(page * 10, page * 10 + 10).map((r) => (
                <tr key={r._id}>
                  <td>
                    <strong>{r.senderName || "Subscriber"}</strong>
                    <em>{r.senderEmail}</em>
                  </td>
                  <td>
                    {pay
                      ? r.amount || "—"
                      : r.stakeholderCategory || r.formType}
                  </td>
                  <td>
                    {gate
                      ? r.checkedAt
                        ? new Date(r.checkedAt).toLocaleString()
                        : "—"
                      : new Date(r.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <i
                      className={
                        ["confirmed", "verified", "checked in"].includes(
                          status(r),
                        )
                          ? "good"
                          : ""
                      }
                    >
                      ● {status(r)}
                    </i>
                  </td>
                  <td>
                    <button onClick={() => open(r)}>
                      View <ChevronRight size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!filtered.length && <p>No matching records.</p>}
        <div className="line">
          <span>
            {filtered.length} records · Page {page + 1}
          </span>
          <button disabled={!page} onClick={() => go(page - 1)}>
            Previous
          </button>
          <button
            disabled={(page + 1) * 10 >= filtered.length}
            onClick={() => go(page + 1)}
          >
            Next
          </button>
        </div>
      </section>
      {current && (
        <div className="shade">
          <section
            className="panel drawer"
            role="dialog"
            aria-label="Record details"
          >
            <div className="line">
              <h2>{current.senderName || "Submission"}</h2>
              <button onClick={close}>Close ×</button>
            </div>
            <p>{current.senderEmail}</p>
            <em>{current._id}</em>
            {current.createdBy && <p>Added by {current.createdBy}</p>}
            {current.fields?.map((f, i) => (
              <div className="row" key={i}>
                <strong>{f.label}</strong>
                {f.value}
              </div>
            ))}
            {current.emails && (
              <p>
                Admin email · {current.emails.admin?.status} / Applicant ·{" "}
                {current.emails.user?.status}
              </p>
            )}
            {current.confirmation && (
              <p>Confirmation email · {current.confirmation}</p>
            )}
            {!gate && !pay && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  run(async () => {
                    await api(
                      "submissions/" + current._id,
                      { status: current.status, notes: current.notes },
                      "PATCH",
                    );
                    await reload();
                    close();
                    return "Record saved.";
                  });
                }}
              >
                <label>
                  Status
                  <select
                    disabled={!write}
                    value={current.status}
                    onChange={(e) =>
                      open({ ...current, status: e.target.value })
                    }
                  >
                    {statuses.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Internal notes
                  <textarea
                    disabled={!write}
                    value={current.notes || ""}
                    onChange={(e) =>
                      open({ ...current, notes: e.target.value })
                    }
                  />
                </label>
                {write && <button className="dark">Save record</button>}
              </form>
            )}
            {write &&
              !pay &&
              !gate &&
              current.formType === reg &&
              current.status === "confirmed" && (
                <button onClick={() => send(current)}>Send confirmation</button>
              )}
            {pay && (
              <>
                <p>Registration · {current.status}</p>
                {current.paidAt ? (
                  <>
                    <p>
                      {current.amount} · {current.reference}
                    </p>
                    {write && current.status === "confirmed" && (
                      <button
                        className="dark"
                        onClick={() =>
                          run(async () => {
                            if (
                              (current.issued || qr) &&
                              !confirm(
                                "Replace the existing ticket? It will stop working.",
                              )
                            )
                              return;
                            ticket(
                              await api("tickets/generate", {
                                id: current._id,
                              }),
                            );
                            await reload();
                          })
                        }
                      >
                        {current.issued || qr ? "Replace" : "Generate"} QR
                        ticket
                      </button>
                    )}
                  </>
                ) : (
                  write && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const data = Object.fromEntries(
                          new FormData(e.currentTarget),
                        );
                        if (
                          confirm(
                            "Have you verified this transfer with the bank?",
                          )
                        )
                          run(async () => {
                            await api(
                              "payments",
                              { id: current._id, ...data },
                              "PATCH",
                            );
                            await reload();
                            close();
                            return "Payment verified.";
                          });
                      }}
                    >
                      <label>
                        Bank reference
                        <input name="reference" required />
                      </label>
                      <label>
                        Currency and amount
                        <input placeholder="KES 2500" name="amount" required />
                      </label>
                      <button className="dark">Verify payment</button>
                    </form>
                  )
                )}
                {qr && (
                  <>
                    <a download="wdla-ticket.png" href={qr.png}>
                      <div
                        style={{
                          background:
                            "url(" + qr.png + ") center/contain no-repeat",
                          height: 240,
                        }}
                      />
                      Download QR ticket
                    </a>
                    <p>{qr.ticket}</p>
                    <button onClick={() => send(current)}>
                      Email confirmation with ticket
                    </button>
                  </>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}
