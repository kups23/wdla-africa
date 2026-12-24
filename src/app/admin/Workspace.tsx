"use client";
import { formDirectories } from "@/lib/admin/model";
import Login from "./Login";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarDays,
  LayoutDashboard,
  Goal,
  PanelsTopLeft,
  Users,
  Handshake,
  Banknote,
  ScanLine,
  ChartColumn,
  KeyRound,
  Inbox,
  ArrowUpRight,
  LogOut,
  Menu,
  ChevronRight,
} from "lucide-react";
import type { Area, Role } from "@/lib/admin/model";
import { api, type Run } from "./api";
import SummaryView from "./Summary";
import Directory from "./Directory";
import AgendaEditor from "./AgendaEditor";
import Editor from "./Editor";
import Team from "./Team";

const nav = [
  ["", "Overview", LayoutDashboard, "dashboard", "Analytics"],
  ["kpi", "KPI Monitor", Goal, "dashboard", ""],
  ["website", "Website (CMS)", PanelsTopLeft, "content", "CMS"],
  ["agenda", "Summit Agenda", CalendarDays, "content", ""],
  ["registrations", "Registrations", Users, "submissions", "Operations"],
  ["partnerships", "Partnerships", Handshake, "submissions", ""],
  ...formDirectories.map(([slug, title]) => [slug, title, Inbox, "submissions", ""] as const),
  ["submissions", "All submissions", Inbox, "submissions", ""],
  ["payments", "Payments", Banknote, "payments", ""],
  ["attendance", "Attendance", ScanLine, "attendance", ""],
  ["reports", "Reports", ChartColumn, "reports", ""],
  ["access-roles", "Access & Roles", KeyRound, "users", "Admin"],
] as const;
type Me = {
  email: string;
  role: Role;
  access: Record<Area, number>;
  preview: boolean;
};
export default function Workspace() {
  const router = useRouter();
  const slug = usePathname().split("/")[2] || "";
  const [me, setMe] = useState<Me | null>(),
    [open, toggle] = useState(false),
    [notice, notify] = useState(""),
    [busy, wait] = useState(false);
  const run: Run = async (action) => {
    if (busy) return;
    wait(true);
    notify("");
    try {
      notify((await action()) || "");
    } catch (e) {
      notify((e as Error).message);
    } finally {
      wait(false);
    }
  };
  useEffect(() => {
    api<Me>("auth/me")
      .then(setMe)
      .catch((e) => {
        setMe(null);
        if (e.message !== "Please sign in.") notify(e.message);
      });
  }, []);
  const item = nav.find((n) => n[0] === slug);
  const allowed = me && nav.filter((n) => me.access[n[3]]);
  const props = {
    slug,
    run,
    write: !!(me && item && me.access[item[3]] === 2),
  };
  const toast = notice && (
    <button className="toast" role="status" onClick={() => notify("")}>
      {notice} ×
    </button>
  );
  if (!me)
    return (
      <div className="wa">
        {toast}
        {me === undefined ? (
          <p>Opening workspace...</p>
        ) : (
          <Login
            busy={busy}
            submit={(form) => {
              const data = Object.fromEntries(form);
              run(async () => {
                if (location.hash.startsWith("#invite=")) {
                  await api("auth/accept", {
                    ...data,
                    invite: location.hash.slice(8),
                  });
                  history.replaceState(null, "", location.pathname);
                }
                await api("auth/login", data);
                const user = await api<Me>("auth/me");
                setMe(user);
                if (!item || !user.access[item[3]])
                  router.replace(
                    "/admin/" + (nav.find((n) => user.access[n[3]])?.[0] || ""),
                  );
              });
            }}
          />
        )}
      </div>
    );
  return (
    <div className="wa">
      {toast}
      {busy && <div className="busy" />}
      <aside className={open ? "shown" : ""}>
        <Link className="brand" href="/admin">
          <span />
          Workforce Deal Lab Africa
        </Link>
        <nav>
          {allowed?.map(([key, label, Icon, , group]) => (
            <div key={key}>
              {group && <small>{group}</small>}
              <a
                href={"/admin/" + key}
                className={slug === key ? "current" : ""}
              >
                <Icon size={18} />
                {label}
                {slug === key && <ChevronRight size={16} />}
              </a>
            </div>
          ))}
        </nav>
        <button
          className="account"
          title="Sign out"
          onClick={() =>
            run(async () => {
              await api("auth/logout", {});
              setMe(null);
              router.replace("/admin/login");
            })
          }
        >
          <b>{me.email[0].toUpperCase()}</b>
          <span>
            {me.email}
            <em>{me.role}</em>
          </span>
          <LogOut size={16} />
        </button>
      </aside>
      <div className="desk">
        <header>
          <button className="menu" onClick={() => toggle(!open)}>
            <Menu size={18} />
          </button>
          <span>Admin workspace</span>
          <ChevronRight size={14} />
          <strong>{item?.[1] || "Workspace"}</strong>
          <i className={me.role === "Super Admin" ? "good" : ""}>{me.role}</i>
          {me.preview && <i>Local preview</i>}
          <a className="btn" href="/" target="_blank" rel="noreferrer">
            View website <ArrowUpRight size={15} />
          </a>
        </header>
        <main>
          {!item || !me.access[item[3]] ? (
            <div className="panel">Select an available area from the menu.</div>
          ) : slug === "agenda" ? (
            <AgendaEditor {...props} />
          ) : item[3] === "content" ? (
            <Editor {...props} />
          ) : item[3] === "users" ? (
            <Team {...props} email={me.email} />
          ) : ["dashboard", "reports"].includes(item[3]) ? (
            <SummaryView {...props} title={item[1]} access={me.access} />
          ) : (
            <Directory key={slug} {...props} title={item[1]} />
          )}
          <footer>
            WDLA 2027 &nbsp; / &nbsp; Admin workspace{" "}
            <span>
              {me.preview ? "Local data · Email disabled" : "Summit operations"}
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}
