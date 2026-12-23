"use client";
import {
  createContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { initialFor, type Block } from "@/lib/admin/model";
import Hero from "./Hero";
export const HeroContent = createContext<Block | undefined>(undefined);
export function SiteSections({
  page,
  children,
}: {
  page: string;
  children: ReactNode;
}) {
  // One page component can render several siblings. Keep those together
  // so the CMS block indices match the direct children declared by the page.
  const sections = Array.isArray(children) ? children : [children];
  return <HomeSections key={page} page={page} sections={sections} />;
}
export default function HomeSections({
  sections,
  page = "home",
}: {
  sections: ReactNode[];
  page?: string;
}) {
  const [initial] = useState(() => initialFor(page));
  const [blocks, set] = useState(initial);
  useEffect(() => {
    if (window.parent !== window && location.search === "?cms-preview") {
      const listener = (e: MessageEvent) => {
        if (
          e.source === window.parent &&
          e.origin === location.origin &&
          Array.isArray(e.data?.blocks)
        )
          set(e.data.blocks);
      };
      window.addEventListener("message", listener);
      window.parent.postMessage("wdla-ready", location.origin);
      return () => window.removeEventListener("message", listener);
    }
    fetch("/api/content?page=" + page, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : initial))
      .then(set)
      .catch(() => {});
  }, [initial, page]);
  return blocks.map((b) =>
    b.hidden ? null : page !== "home" && b.id === 0 ? (
      <HeroContent.Provider value={b} key={0}>
        {sections[0]}
      </HeroContent.Provider>
    ) : (
      <Section key={b.id} block={b}>
        {sections[b.id - (page === "home" ? 1 : 0)]}
      </Section>
    ),
  );
}
function Section({
  block: b,
  children,
}: {
  block: Block;
  children: ReactNode;
}) {
  if (!b.id) return <Hero block={b} />;
  return (
    <>
      {(b.title || b.description || b.button || b.image) && (
        <section className="px-8 py-12 text-center bg-white">
          {b.image && (
            <div
              className="h-64 bg-center bg-cover mb-6"
              style={{ backgroundImage: 'url("' + b.image + '")' }}
            />
          )}
          <h2 className="text-3xl font-bold">{b.title}</h2>
          <p className="my-4 whitespace-pre-line">{b.description}</p>
          {b.button && (
            <a
              className="inline-block px-6 py-3 bg-brand-gold rounded-lg"
              href={b.href || "/register-interest"}
            >
              {b.button}
            </a>
          )}
        </section>
      )}
      {children}
    </>
  );
}
