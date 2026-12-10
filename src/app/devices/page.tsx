import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Card, PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Supported Devices — Tadka Gold",
  description: "Watch Tadka Gold on Android, iOS, Android TV, smart TVs, Fire TV and web browsers.",
};

const DEVICES: { name: string; req: string[]; icon: ReactNode }[] = [
  {
    name: "Android phones & tablets",
    req: ["Android 8.0 or later", "Download from Google Play", "Offline downloads supported"],
    icon: <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M11 18.5h2" /></>,
  },
  {
    name: "iPhone & iPad",
    req: ["iOS / iPadOS 15 or later", "Download from the App Store", "Offline downloads supported"],
    icon: <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 5h3" /></>,
  },
  {
    name: "Android TV & Google TV",
    req: ["Android TV 9.0 or later", "Available on Google Play for TV", "4K HDR on supported models"],
    icon: <><rect x="2.5" y="4" width="19" height="13" rx="1.5" /><path d="M8 20.5h8" /></>,
  },
  {
    name: "Smart TVs",
    req: ["Samsung Tizen & LG webOS (2019+)", "More brands coming after launch", "Or cast from your phone"],
    icon: <><rect x="2.5" y="4" width="19" height="13" rx="1.5" /><path d="M12 17v3.5M8 20.5h8" /></>,
  },
  {
    name: "Amazon Fire TV",
    req: ["Fire TV Stick (2nd gen) or later", "Fire OS 6 or later", "Download from the Appstore"],
    icon: <><rect x="9" y="3" width="6" height="18" rx="2" /><circle cx="12" cy="7.5" r="1.3" /></>,
  },
  {
    name: "Web browsers",
    req: ["Latest Chrome, Edge, Firefox or Safari", "Windows, macOS & Linux", "Full HD in supported browsers"],
    icon: <><rect x="2.5" y="4" width="19" height="16" rx="2" /><path d="M2.5 8.5h19M5.5 6.3h.01M8 6.3h.01" /></>,
  },
];

const SPEEDS = [
  { q: "Data Saver", s: "1 Mbps" },
  { q: "SD (480p)", s: "3 Mbps" },
  { q: "HD (1080p)", s: "5 Mbps" },
  { q: "4K Ultra HD", s: "15 Mbps" },
];

export default function DevicesPage() {
  return (
    <PageShell
      eyebrow="Supported Devices"
      title={<>Watch on <span className="brand-text">every screen</span></>}
      intro="Tadka Gold will be available on phones, tablets, TVs and browsers at launch. Here's what you'll need."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DEVICES.map((d) => (
          <Card key={d.name}>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-1)]/20 to-[var(--brand-3)]/10 text-[var(--brand-2)] ring-1 ring-white/10">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {d.icon}
              </svg>
            </div>
            <h2 className="mt-5 text-lg font-semibold text-white">{d.name}</h2>
            <ul className="mt-3 space-y-1.5 text-sm text-white/55">
              {d.req.map((r) => (
                <li key={r} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--brand-2)]" />
                  {r}
                </li>
              ))}
            </ul>
            <span className="mt-5 inline-block rounded-full border border-white/15 px-3 py-1 text-xs text-white/50">Available at launch</span>
          </Card>
        ))}
      </div>

      <h2 className="mt-16 text-2xl font-bold text-white">Recommended internet speed</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {SPEEDS.map((s) => (
          <Card key={s.q} className="text-center">
            <p className="brand-text text-3xl font-extrabold">{s.s}</p>
            <p className="mt-1 text-sm text-white/55">{s.q}</p>
          </Card>
        ))}
      </div>
      <p className="mt-4 text-xs text-white/40">
        Device and OS requirements may change before launch. The final list will be published in the app stores.
      </p>
    </PageShell>
  );
}
