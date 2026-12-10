import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  updated?: string;
  children: ReactNode;
  /** "prose" for long-form legal text, "wide" for card layouts. */
  width?: "prose" | "wide";
};

export function PageShell({ eyebrow, title, intro, updated, children, width = "wide" }: Props) {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-hidden">
      <SiteHeader />
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,89,12,0.22),rgba(245,159,0,0.08)_45%,transparent_70%)] blur-2xl" />
        <div className="relative mx-auto max-w-4xl px-5 pb-14 pt-16 text-center sm:px-10 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--brand-2)]">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
          {intro && <p className="mx-auto mt-5 max-w-2xl text-base text-white/60 sm:text-lg">{intro}</p>}
          {updated && <p className="mt-4 text-xs text-white/35">Last updated: {updated}</p>}
        </div>
      </section>
      <main className={`mx-auto w-full px-5 py-14 sm:px-10 ${width === "prose" ? "max-w-3xl" : "max-w-6xl"}`}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 ${className}`}>{children}</div>;
}
