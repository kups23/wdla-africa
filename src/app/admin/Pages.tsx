import { useState, useEffect } from "react";
import { FileText, PanelsTopLeft } from "lucide-react";
import { api, type Run } from "./api";
import { customPage } from "@/lib/admin/model";
type Info = { page: string; draft: boolean; updated?: string };
export function pageName(key: string) {
  return key === "home"
    ? "Home"
    : key
        .split("/")
        .pop()!
        .replaceAll("-", " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}
export default function Pages({
  choose,
  write,
  run,
}: {
  choose: (page: string) => void;
  write: boolean;
  run: Run;
}) {
  const [rows, set] = useState<Info[]>([]),
    [query, search] = useState(""),
    [tab, filter] = useState("All pages"),
    [add, toggle] = useState(false),
    [error, fail] = useState("");
  useEffect(() => {
    api<Info[]>("content/pages")
      .then(set)
      .catch((e) => fail(e.message));
  }, []);
  const drafts = rows.filter((r) => r.draft);
  function deletePage(page: string) {
    if (
      !confirm(
        `Delete “${pageName(page)}” (/${page})? This permanently removes the draft and any published version. This cannot be undone.`,
      )
    )
      return;
    run(async () => {
      await api("content/pages?page=" + encodeURIComponent(page), {}, "DELETE");
      set((current) => current.filter((r) => r.page !== page));
      return `${pageName(page)} deleted.`;
    });
  }
  const filtered = rows.filter(
    (r) =>
      (tab === "All pages" || (tab === "Drafts") === r.draft) &&
      pageName(r.page).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="line">
        <div>
          <h2>Website (CMS)</h2>
          <p>Manage what visitors see on the WDLA 2027 summit website.</p>
        </div>
        {write && (
          <button className="dark" onClick={() => toggle(!add)}>
            {add ? "Cancel" : "+ New page"}
          </button>
        )}
      </div>
      {error && <p role="alert">{error}</p>}
      {add && (
        <form
          className="panel line"
          onSubmit={(e) => {
            e.preventDefault();
            const name = String(
              new FormData(e.currentTarget).get("name"),
            ).trim();
            const key =
              "pages/" +
              name
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "");
            run(async () => {
              if (!customPage(key) || rows.some((r) => r.page === key))
                throw Error(
                  "Choose a unique page name with up to 64 letters and numbers.",
                );
              await api("content/pages?page=" + key, { name });
              choose(key);
            });
          }}
        >
          <input name="name" required placeholder="Page name" maxLength={64} />
          <button>Create draft</button>
        </form>
      )}
      <section className="panel siteTotals">
        <PanelsTopLeft size={30} />
        <div>
          <small>Public website</small>
          <h2>WDLA 2027 Summit</h2>
          <em>Workforce Deal Lab Africa</em>
        </div>
        {["Total pages", "Published", "Drafts"].map((l, i) => (
          <div key={l}>
            <b>
              {[rows.length, rows.length - drafts.length, drafts.length][i]}
            </b>
            <em>{l}</em>
          </div>
        ))}
      </section>
      <div className="pageList">
        <section className="panel">
          <h2>Website pages</h2>
          <p>Find, edit and review the pages on your summit website.</p>
          <div className="line">
            <div className="tabs">
              {["All pages", "Published", "Drafts"].map((t) => (
                <button
                  key={t}
                  aria-pressed={t === tab}
                  onClick={() => filter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              type="search"
              placeholder="Search pages"
              onChange={(e) => search(e.target.value)}
            />
          </div>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Page</th>
                  <th>Status</th>
                  <th>Last edited</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.page}>
                    <td>
                      <div
                        className="line"
                        style={{ justifyContent: "start", margin: 0 }}
                      >
                        <FileText style={{ margin: 0 }} size={17} />
                        <div>
                          <strong>{pageName(r.page)}</strong>
                          <em>/{r.page === "home" ? "" : r.page}</em>
                        </div>
                      </div>
                    </td>
                    <td>
                      <i className={r.draft ? "" : "good"}>
                        ● {r.draft ? "Draft" : "Published"}
                      </i>
                    </td>
                    <td>
                      {r.updated
                        ? new Date(r.updated).toLocaleDateString()
                        : "—"}
                    </td>
                    <td>
                      <button onClick={() => choose(r.page)}>
                        {write ? "Edit" : "View"}
                      </button>
                      {write && customPage(r.page) && (
                        <button
                          style={{
                            marginLeft: 8,
                            color: "#ad2929",
                            background: "#fff1f1",
                          }}
                          aria-label={"Delete " + pageName(r.page)}
                          onClick={() => deletePage(r.page)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <em>Showing {filtered.length} pages</em>
        </section>
        <div>
          <section className="panel">
            <h2>
              Draft queue <i>{drafts.length}</i>
            </h2>
            <p>Pick up where you left off.</p>
            {drafts.map((r) => (
              <div className="row" key={r.page}>
                <strong>{pageName(r.page)}</strong>
                <button onClick={() => choose(r.page)}>
                  {write ? "Edit" : "View"} draft
                </button>
              </div>
            ))}
          </section>
          <section className="panel">
            <h2>Before you publish</h2>
            <p>A quick review helps keep public pages accurate.</p>
            {[
              "Check dates, names and links.",
              "Review the page on desktop and mobile.",
              "Verify changes on the public site after publishing.",
            ].map((s) => (
              <p key={s}>✓ {s}</p>
            ))}
          </section>
        </div>
      </div>
    </>
  );
}
