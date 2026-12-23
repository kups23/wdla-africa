import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Eye, Save, CalendarDays } from "lucide-react";
import { api, type Run } from "./api";
import type { Agenda } from "@/lib/agenda";
import AgendaSection from "@/components/AgendaSection";

const names: Record<string, string> = {
  heading: "First line",
  accent: "Highlighted word",
  ending: "Rest of heading",
  intro: "Introduction",
  arrival: "Arrival banner",
  mainRoom: "Main room legend",
  breakout: "Breakout legend",
  label: "Label",
  date: "Tab date",
  fullDate: "Full date",
  themeTitle: "Day theme",
  themeDesc: "Theme description",
  timeRange: "Time range",
  title: "Title",
  sliderTimeLabel: "Parallel session time",
  time: "Time",
  speakers: "Speakers",
  format: "Format",
  category: "Category",
  description: "Description",
  venue: "Venue",
  track: "Track",
};
export default function AgendaEditor({
  write,
  run,
}: {
  write: boolean;
  run: Run;
}) {
  const [value, set] = useState<Agenda>(),
    [index, day] = useState(0),
    [preview, show] = useState(false),
    [dirty, mark] = useState(false),
    [error, fail] = useState("");
  useEffect(() => {
    api<Agenda>("agenda")
      .then(set)
      .catch((e) => fail(e.message));
  }, []);
  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = true;
    };
    if (dirty) window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  if (!value) return <p role="status">{error || "Loading agenda…"}</p>;
  const active = value.days[index];
  function fields(record: object) {
    return (
      <div className="agendaFields">
        {Object.entries(record).map(([key, text]) => {
          if (typeof text !== "string" || !names[key]) return null;
          const large = ["description", "intro", "themeDesc", "title"].includes(
            key,
          );
          const change = (next: string) => {
            if (!value) return;
            const replace = (node: unknown): unknown => {
              if (node === record) return { ...record, [key]: next };
              if (Array.isArray(node)) return node.map(replace);
              if (node && typeof node === "object")
                return Object.fromEntries(
                  Object.entries(node).map(([k, v]) => [k, replace(v)]),
                );
              return node;
            };
            set(replace(value) as Agenda);
            mark(true);
          };
          return (
            <label key={key} className={large ? "wide" : ""}>
              {names[key]}
              {large ? (
                <textarea
                  rows={key === "description" ? 4 : 2}
                  maxLength={5000}
                  value={text}
                  onChange={(e) => change(e.target.value)}
                />
              ) : (
                <input
                  maxLength={5000}
                  value={text}
                  onChange={(e) => change(e.target.value)}
                />
              )}
            </label>
          );
        })}
      </div>
    );
  }
  function save(publish: boolean) {
    if (
      publish &&
      !confirm("Publish all three days to the homepage and Programme page?")
    )
      return;
    run(async () => {
      await api(
        publish ? "agenda/publish" : "agenda",
        { value },
        publish ? "POST" : "PATCH",
      );
      mark(false);
      return publish ? "Published to both pages." : "Agenda draft saved.";
    });
  }
  return (
    <>
      <small>WDLA 2027 / CMS</small>
      <div className="line agendaTools">
        <h1>Summit Agenda</h1>
        {dirty && <i>Unsaved</i>}
        <button onClick={() => show(true)}>
          <Eye size={16} />
          Preview
        </button>
        {write && (
          <>
            <button onClick={() => save(false)}>
              <Save size={16} />
              Save draft
            </button>
            <button className="dark" onClick={() => save(true)}>
              Publish
            </button>
          </>
        )}
      </div>
      <p>
        One schedule for Home and Programme. Draft changes stay private until
        published.
      </p>
      <fieldset disabled={!write}>
        <details className="panel">
          <summary>Heading, introduction and room labels</summary>
          {fields(value)}
        </details>
      </fieldset>
      <div className="line">
        {value.days.map((d, i) => (
          <button
            key={d.day}
            className={i === index ? "dark" : ""}
            onClick={() => day(i)}
          >
            <CalendarDays size={16} />
            {d.label} · {d.date}
          </button>
        ))}
      </div>
      <fieldset disabled={!write} key={index}>
        <section className="panel">
          <h2>Day details</h2>
          {fields(active)}
        </section>
        {active.groups.map((g) => (
          <details className="panel" key={g.number}>
            <summary>
              {g.number}. {g.title} · {g.timeRange}
            </summary>
            {fields(g)}
            {g.slots.map((slot) => (
              <div key={slot.id}>
                {fields(slot)}
                {slot.sessions.map((session) => (
                  <details key={session.id}>
                    <summary>
                      {session.time} · {session.title}
                    </summary>
                    {fields(session)}
                  </details>
                ))}
              </div>
            ))}
            {g.breakAfter && (
              <>
                <h3>Break after this group</h3>
                {fields(g.breakAfter)}
              </>
            )}
          </details>
        ))}
      </fieldset>
      {preview &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] overflow-auto bg-white"
            role="dialog"
            aria-label="Agenda preview"
          >
            <button
              className="sticky top-2 left-4 z-40 bg-white text-black px-6 py-3 rounded-full shadow cursor-pointer"
              onClick={() => show(false)}
            >
              Close preview ×
            </button>
            <AgendaSection previewAgenda={value} previewDay={active.day} />
          </div>,
          document.body,
        )}
    </>
  );
}
