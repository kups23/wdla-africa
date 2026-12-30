import Link from "next/link";
import Pages from "./Pages";
import { useSearchParams, useRouter } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { GripVertical, Eye, EyeOff } from "lucide-react";
import { pages, type Block } from "@/lib/admin/model";
import { api, type Run } from "./api";
export default function Editor({ write, run }: { write: boolean; run: Run }) {
  const page = useSearchParams().get("page");
  const router = useRouter();
  return page ? (
    <>
      <button onClick={() => router.push("/admin/website")}>
        Back to pages
      </button>
      <PageEditor key={page} page={page} run={run} write={write} />
    </>
  ) : (
    <Pages
      run={run}
      write={write}
      choose={(key) =>
        router.push("/admin/website?page=" + encodeURIComponent(key))
      }
    />
  );
}
function PageEditor({
  page,
  run,
  write,
}: {
  page: string;
  run: Run;
  write: boolean;
}) {
  const sectionNames = pages[page] ?? ["Hero"];
  const [blocks, set] = useState<Block[]>([]),
    [id, select] = useState(0),
    [mobile, mode] = useState(false),
    [full, preview] = useState(false),
    [error, fail] = useState("");
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    api<Block[]>("content?page=" + page)
      .then(set)
      .catch((e) => fail(e.message));
  }, [page]);
  useEffect(() => {
    const send = () =>
      frame.current?.contentWindow?.postMessage({ blocks }, location.origin);
    const ready = (e: MessageEvent) => {
      if (e.data === "wdla-ready" && e.source === frame.current?.contentWindow)
        send();
    };
    window.addEventListener("message", ready);
    send();
    return () => window.removeEventListener("message", ready);
  }, [blocks]);
  const active = blocks.find((b) => b.id === id);
  if (!active) return <p>{error || "Loading editor…"}</p>;
  function update(patch: Partial<Block>, key = id) {
    set(blocks.map((b) => (b.id === key ? { ...b, ...patch } : b)));
  }
  function move(key: number, index: number) {
    const from = blocks.findIndex((b) => b.id === key);
    if (!write || from < 1 || index < 1) return;
    const next = [...blocks];
    next.splice(index, 0, ...next.splice(from, 1));
    set(next);
  }
  function save(publish = false) {
    if (publish && !confirm("Publish this page to the current site?")) return;
    run(async () => {
      await api(
        (publish ? "content/publish" : "content") + "?page=" + page,
        { value: blocks },
        publish ? "POST" : "PATCH",
      );
      return publish ? "Page published." : "Draft saved.";
    });
  }
  return (
    <>
      <div className="line">
        <h1>
          {page === "home"
            ? "Home"
            : page.split("/").pop()?.replaceAll("-", " ")}
        </h1>
        <button onClick={() => mode(!mobile)}>
          {mobile ? "Desktop" : "Mobile"}
        </button>
        <button onClick={() => preview(!full)}>
          {full ? "Edit" : "Preview"}
        </button>
        {write && (
          <>
            <button onClick={() => save()}>Save draft</button>
            <button className="dark" onClick={() => save(true)}>
              Publish
            </button>
          </>
        )}
      </div>
      <div className={full ? "" : "editor"}>
        <section hidden={full} className="panel">
          <h2>Page sections</h2>
          <p>Drag to reorder or use the arrows.</p>
          {blocks.map((b, i) => (
            <div
              className={"section " + (id === b.id ? "selected" : "")}
              key={b.id}
              draggable={write && i > 0}
              onDragStart={(e) =>
                e.dataTransfer.setData("text/plain", String(b.id))
              }
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                move(Number(e.dataTransfer.getData("text/plain")), i);
              }}
            >
              <button onClick={() => select(b.id)}>
                <GripVertical size={14} />
                {sectionNames[b.id] || b.title || "Custom"}
              </button>
              {write && i > 0 && (
                <button
                  aria-label="Toggle visibility"
                  onClick={() => update({ hidden: !b.hidden }, b.id)}
                >
                  {b.hidden ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              )}
            </div>
          ))}
          {write && (
            <button
              onClick={() => {
                const key = Math.max(
                  sectionNames.length,
                  ...blocks.map((b) => b.id + 1),
                );
                set([...blocks, { id: key }]);
                select(key);
              }}
            >
              + Add section
            </button>
          )}
        </section>
        <div className={"frame " + (mobile ? "mobile" : "")}>
          <iframe
            title="Homepage preview"
            ref={frame}
            src={"/" + (page === "home" ? "" : page) + "?cms-preview"}
            sandbox="allow-scripts allow-same-origin"
          />
        </div>
        <section hidden={full} className="panel">
          <h2>{sectionNames[id] || "Custom section"}</h2>
          {((page === "home" && id === 6) || page === "programme") && (
            <Link className="btn" href="/admin/agenda" target="_blank">
              Open summit agenda editor
            </Link>
          )}
          {id > 0 && id < sectionNames.length && (
            <p>These fields add an introduction above the existing section.</p>
          )}
          <fieldset disabled={!write}>
            {(
              [
                ["title", "Heading"],
                ["description", "Description"],
                ["button", "Button label"],
                ["href", "Button opens"],
                ["image", "Image path"],
              ] as const
            ).map(([key, label]) => (
              <label key={key}>
                {label}
                <textarea
                  rows={key === "description" ? 4 : 2}
                  placeholder={
                    key === "href"
                      ? "/register-interest"
                      : key === "image"
                        ? "/images/connected-africa.png"
                        : "Use original"
                  }
                  value={active[key] || ""}
                  onChange={(e) => update({ [key]: e.target.value })}
                />
              </label>
            ))}
            {id > 0 && (
              <>
                <button onClick={() => move(id, blocks.indexOf(active) - 1)}>
                  ↑ Up
                </button>
                <button onClick={() => move(id, blocks.indexOf(active) + 1)}>
                  ↓ Down
                </button>
              </>
            )}
            {id >= sectionNames.length && (
              <button
                onClick={() => {
                  set(blocks.filter((b) => b.id !== id));
                  select(0);
                }}
              >
                Remove section
              </button>
            )}
          </fieldset>
        </section>
      </div>
    </>
  );
}
