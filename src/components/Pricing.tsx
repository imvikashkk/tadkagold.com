import Link from "next/link";
import { PLAN_FEATURES, PLANS } from "./data";

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-0.5 shrink-0 text-[var(--brand-2)]" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Pricing() {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLANS.map((p) => (
          <div
            key={p.days}
            className={`relative flex flex-col rounded-2xl p-6 transition hover:-translate-y-1 ${
              p.highlight
                ? "bg-gradient-to-b from-[var(--brand-1)]/25 to-[var(--brand-2)]/5 ring-1 ring-[var(--brand-1)]/60 shadow-[0_20px_60px_-20px_rgba(232,89,12,0.5)]"
                : "border border-white/10 bg-white/[0.03] hover:border-white/20"
            }`}
          >
            {p.tag && (
              <span
                className={`absolute -top-3 left-6 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                  p.highlight ? "bg-[var(--brand-1)] text-white" : "bg-white text-black"
                }`}
              >
                {p.tag}
              </span>
            )}
            <p className="text-sm font-semibold uppercase tracking-wider text-white/70">{p.days} Days Pass</p>
            <p className="mt-4 flex items-baseline gap-1 text-white">
              <span className="text-2xl font-medium">₹</span>
              <span className="text-5xl font-bold tracking-tight">{p.price}</span>
            </p>
            <p className="mt-1 text-sm text-white/45">
              for {p.days} days · just ₹{(p.price / p.days).toFixed(p.price % p.days === 0 ? 0 : 1)}/day
            </p>
            <div className="my-6 h-px bg-white/10" />
            <p className="text-sm text-white/60">
              Unlimited streaming for <span className="font-semibold text-white">{p.days} days</span>
            </p>
            <Link
              href="/#notify"
              className={`mt-auto block rounded-full px-5 py-3 text-center text-sm font-semibold ${
                p.highlight ? "btn-brand" : "border border-white/20 text-white transition hover:bg-white/10"
              }`}
              style={{ marginTop: "1.75rem" }}
            >
              Notify me at launch
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <p className="text-sm font-semibold text-white">Every pass includes</p>
        <ul className="mt-4 grid gap-3 text-sm text-white/60 sm:grid-cols-2 lg:grid-cols-3">
          {PLAN_FEATURES.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Check />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-white/35">Prices in Indian Rupees, inclusive of applicable taxes. Passes go on sale when Tadka Gold launches.</p>
      </div>
    </div>
  );
}
