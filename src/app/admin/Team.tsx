import { useState, useEffect } from "react";
import { roles, areas, type Permissions, type Member } from "@/lib/admin/model";
import { api, type Run } from "./api";
export default function Team({ email, run }: { email: string; run: Run }) {
  const [query, search] = useState(""),
    [role, filter] = useState(""),
    [status, select] = useState(""),
    [link, share] = useState(""),
    [editing, manage] = useState("");
  const invite = (body: object) =>
    run(async () => {
      const { code } = await api<{ code: string }>("users", {
        ...body,
        invite: true,
      });
      share(location.origin + "/admin/login#invite=" + code);
      set(await api("users"));
      toggle(false);
    });
  const state = (m: Member) =>
    m.pending ? "Pending" : m.active ? "Active" : "Disabled";
  const [members, set] = useState<Member[]>([]),
    [levels, change] = useState<Permissions>(),
    [error, fail] = useState(""),
    [add, toggle] = useState(false);
  useEffect(() => {
    Promise.all([api<Member[]>("users"), api<Permissions>("roles")])
      .then(([m, l]) => {
        set(m);
        change(l);
      })
      .catch((e) => fail(e.message));
  }, []);
  return (
    <>
      <small>WDLA 2027 &nbsp; / &nbsp; Administration</small>
      <div className="line">
        <h1>Access & Roles</h1>
        <button className="dark" onClick={() => toggle(!add)}>
          {add ? "Cancel" : "+ Invite member"}
        </button>
      </div>
      <p>Manage team access and workspace permissions.</p>
      <div className="stats">
        {[
          [
            "Active members",
            members.filter((m) => m.active).length,
            "People with workspace access",
          ],
          [
            "Pending invitations",
            members.filter((m) => m.pending).length,
            "Waiting for acceptance",
          ],
          ["Workspace roles", roles.length, "Roles available to assign"],
        ].map(([l, n, d]) => (
          <section className="panel" key={l}>
            {l}
            <b>{n}</b>
            <p>{d}</p>
          </section>
        ))}
      </div>
      {link && (
        <div className="panel">
          <p>
            Share this one-time link privately with the invited member. It
            expires in 48 hours.
          </p>
          <input readOnly value={link} onFocus={(e) => e.target.select()} />
          <button
            onClick={() =>
              run(async () => {
                await navigator.clipboard.writeText(link);
                return "Link copied.";
              })
            }
          >
            Copy invitation
          </button>
          <button onClick={() => share("")}>Dismiss</button>
        </div>
      )}
      {error && <p>{error}</p>}
      {add && (
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            const body = Object.fromEntries(new FormData(e.currentTarget));
            invite(body);
          }}
        >
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Role
            <select name="role" defaultValue={roles[3]}>
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <button className="dark">Create invitation</button>
        </form>
      )}
      <section className="panel">
        <h2>Team members</h2>
        <p>Review roles and see who still needs to accept an invitation.</p>
        <div className="line">
          <input
            type="search"
            placeholder="Search by email"
            onChange={(e) => search(e.target.value)}
          />
          <select onChange={(e) => filter(e.target.value)}>
            <option value="">All roles</option>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select onChange={(e) => select(e.target.value)}>
            <option value="">All statuses</option>
            {["Active", "Pending", "Disabled"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {["Member", "Role", "Status", "Invited on", "Action"].map(
                  (l) => (
                    <th key={l}>{l}</th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {members.map((m, i) => {
                if (
                  !m.email?.includes(query.toLowerCase()) ||
                  (role && m.role !== role) ||
                  (status && state(m) !== status)
                )
                  return null;
                const update = (body: object) =>
                  run(async () => {
                    await api("users", { ...m, ...body }, "PATCH");
                    set(await api("users"));
                    manage("");
                    share("");
                    return "Member updated.";
                  });
                return (
                  <tr key={m.email}>
                    <td>
                      <strong>
                        {i ? m.email.split("@")[0] : "WDLA Admin"}
                      </strong>{" "}
                      {email === m.email && " (You)"}
                      <em>{m.email}</em>
                    </td>
                    <td>
                      {editing === m.email && !m.pending ? (
                        <select
                          aria-label="Role"
                          value={m.role}
                          onChange={(e) => update({ role: e.target.value })}
                        >
                          {roles.map((r) => (
                            <option key={r}>{r}</option>
                          ))}
                        </select>
                      ) : (
                        m.role
                      )}
                    </td>
                    <td>
                      <i className={m.active ? "good" : ""}>{state(m)}</i>
                    </td>
                    <td>
                      {m.invitedAt
                        ? new Date(m.invitedAt).toLocaleDateString()
                        : "-"}
                    </td>
                    <td>
                      {!i || m.email === email ? (
                        "Account owner"
                      ) : editing !== m.email ? (
                        <button onClick={() => manage(m.email)}>Manage</button>
                      ) : (
                        <>
                          {m.pending ? (
                            <>
                              <button onClick={() => invite(m)}>
                                Replace link
                              </button>
                              <button onClick={() => update({ revoke: true })}>
                                Revoke
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => update({ active: !m.active })}
                            >
                              {m.active ? "Disable" : "Enable"}
                            </button>
                          )}
                          <button onClick={() => manage("")}>Done</button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      {levels && (
        <section className="panel">
          <h2>Role permissions</h2>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Workspace area</th>
                  {roles.map((r) => (
                    <th key={r}>{r}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {areas.map((a) => (
                  <tr key={a}>
                    <td>{a}</td>
                    {roles.map((r, i) => (
                      <td key={r}>
                        <select
                          aria-label={r + " " + a}
                          disabled={!i || a === "users"}
                          value={levels[r][a]}
                          onChange={(e) =>
                            change({
                              ...levels,
                              [r]: {
                                ...levels[r],
                                [a]: Number(e.target.value),
                              },
                            })
                          }
                        >
                          {["No access", "View", "Full access"].map((v, j) => (
                            <option value={j} key={v}>
                              {v}
                            </option>
                          ))}
                        </select>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            className="dark"
            onClick={() =>
              run(async () => {
                await api("roles", { value: levels }, "PATCH");
                return "Permissions saved.";
              })
            }
          >
            Save permissions
          </button>
        </section>
      )}
    </>
  );
}
