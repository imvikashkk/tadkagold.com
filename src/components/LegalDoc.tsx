import type { ReactNode } from "react";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Table of contents + numbered sections for legal pages. */
export function LegalDoc({ sections }: { sections: LegalSection[] }) {
  return (
    <>
      <nav aria-label="On this page" className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">On this page</p>
        <ol className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-white/60 transition hover:text-white">
                {i + 1}. {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="legal mt-6">
        {sections.map((s, i) => (
          <section key={s.id}>
            <h2 id={s.id}>
              {i + 1}. {s.title}
            </h2>
            {s.body}
          </section>
        ))}
      </div>
    </>
  );
}
