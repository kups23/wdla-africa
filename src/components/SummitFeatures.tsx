import type { ReactNode } from "react";
export function Feature({
  label,
  title,
  children,
  dark = false,
}: {
  label: string;
  title: string;
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <section
      className={
        dark
          ? "bg-[#0B1F33] text-white"
          : "bg-white text-[#0B1F33] border-b border-slate-200"
      }
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <p className="text-xs tracking-[0.18em] uppercase font-bold text-[#F5A623] mb-4">
          {label}
        </p>
        {title && (
          <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight font-bold leading-tight max-w-5xl">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  );
}
export function Highlights({
  items,
}: {
  items: { title: string; description: string }[];
}) {
  return (
    <ol
      className={
        items.length % 3 === 0
          ? "grid md:grid-cols-3 gap-7 mt-10"
          : "grid md:grid-cols-2 gap-7 mt-10"
      }
    >
      {items.map(({ title, description }, index) => (
        <li key={title} className="border-t border-[#F5A623] pt-5">
          <span className="text-[#F5A623] font-mono font-bold">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-bold mt-3">{title}</h3>
          <p className="mt-3 leading-relaxed opacity-90">{description}</p>
        </li>
      ))}
    </ol>
  );
}
