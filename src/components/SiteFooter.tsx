import Link from "next/link";
import { FOOTER_LINKS, SUPPORT_EMAIL } from "./data";
import { LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-black/40">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-10">
        <div className="grid gap-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <p className="font-semibold text-white">{col.heading}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/50 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="font-semibold text-white">Coming soon on</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Android", "iOS", "Android TV", "Smart TV", "Web"].map((d) => (
                <span key={d} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">
                  {d}
                </span>
              ))}
            </div>
            <p className="mt-6 font-semibold text-white">Support</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-2 inline-block text-white/50 transition hover:text-white">
              {SUPPORT_EMAIL}
            </a>
          </div>
        </div>

        {/* Brand signature */}
        <div className="mt-16 flex flex-col items-center border-t border-white/10 pt-14 text-center">
          <LogoMark size={64} />
          <p className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tadka<span className="brand-text">Gold</span>
          </p>
          <p className="mt-2 text-sm text-white/45">Entertainment ka Golden Tadka</p>

          <div className="mt-8 flex items-center gap-4 text-[11px] font-medium uppercase tracking-[0.3em] text-white/35">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-white/30" />
            A product of
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-white/30" />
          </div>
          <div className="mt-3 flex items-start justify-center gap-5 sm:gap-7">
            {[
              { name: "Zenz World", domain: "zenzworld.com" },
              { name: "Kaama OTT", domain: "kaamaott.com" },
            ].map((c, i) => (
              <div key={c.domain} className="flex items-start gap-5 sm:gap-7">
                {i > 0 && <span className="brand-text text-2xl font-semibold leading-none">&amp;</span>}
                <a href={`https://${c.domain}`} target="_blank" rel="noopener noreferrer" className="group flex flex-col items-center">
                  <span className="text-2xl font-semibold leading-none tracking-wide text-white transition group-hover:text-[var(--brand-3)]">{c.name}</span>
                  <span className="mt-2 text-sm text-white/50 underline-offset-4 transition group-hover:text-white/80 group-hover:underline">
                    {c.domain}
                  </span>
                </a>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs text-white/30">© 2026 Tadka Gold. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
