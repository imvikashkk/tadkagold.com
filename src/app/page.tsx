import type { ReactNode } from "react";
import { Countdown } from "@/components/Countdown";
import { LANGUAGES, TITLES } from "@/components/data";
import { LogoMark } from "@/components/Logo";
import { NotifyForm } from "@/components/NotifyForm";
import { Poster } from "@/components/Poster";
import { Pricing } from "@/components/Pricing";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const FEATURES: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: "Tadka Originals",
    body: "Bold stories made only for Tadka Gold — thrillers, comedies and dramas you won't find anywhere else.",
    icon: <path d="M5 4h14v16l-7-4-7 4V4Z" />,
  },
  {
    title: "Watch on any screen",
    body: "Smart TV, phone, tablet or laptop. Start on one screen and pick up right where you left off on another.",
    icon: (
      <>
        <rect x="2.5" y="4" width="15" height="10" rx="1.5" />
        <path d="M7 18h6M10 14v4" />
        <rect x="16" y="9" width="5.5" height="11" rx="1.2" />
      </>
    ),
  },
  {
    title: "Download & go",
    body: "Save episodes on your phone and watch offline — on the metro, on a flight, or anywhere the network drops.",
    icon: <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M4.5 19.5h15" />,
  },
  {
    title: "4K, HDR & Dolby sound",
    body: "Crisp picture and immersive audio on supported devices, with smart streaming that adapts to your network.",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M7.5 9.5v3h3M9.5 9.5v5M13.5 9.5v5M13.5 12l3-2.5M13.5 12l3 2.5" />
      </>
    ),
  },
  {
    title: "Profiles & Kids mode",
    body: "Up to five profiles per account, with a safe, PIN-protected space made just for kids.",
    icon: (
      <>
        <circle cx="9" cy="8.5" r="3.2" />
        <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
        <circle cx="17" cy="9.5" r="2.4" />
        <path d="M16 14.4c2.4-.2 4 1.3 4.5 3.9" />
      </>
    ),
  },
  {
    title: "Your language",
    body: "Stories, subtitles and dubs in Hindi and regional languages, so every show feels like home.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.4 2.4 3.4 5.2 3.4 8.5s-1 6.1-3.4 8.5c-2.4-2.4-3.4-5.2-3.4-8.5s1-6.1 3.4-8.5Z" />
      </>
    ),
  },
];

const FAQS = [
  {
    q: "What is Tadka Gold?",
    a: "Tadka Gold is a new streaming service for Originals, movies and web series in Hindi and regional languages. Watch on your TV, phone, tablet or laptop.",
  },
  {
    q: "When does Tadka Gold launch?",
    a: "We're putting the final touches on the platform. Join the list above and you'll be the first to know the moment we go live.",
  },
  {
    q: "How much will it cost?",
    a: "Tadka Gold passes start at ₹169 for 2 days. Choose ₹199 for 7 days, ₹299 for 15 days or ₹399 for 30 days — every pass unlocks the full library.",
  },
  {
    q: "Which devices will be supported?",
    a: "Android and iOS phones and tablets, Android TV, smart TVs, Fire TV and any modern web browser.",
  },
  {
    q: "Can I download shows to watch offline?",
    a: "Yes. On the mobile app you can download episodes and movies and watch them without an internet connection.",
  },
];

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function PosterWall() {
  const rows = [
    { items: TITLES.slice(0, 6), cls: "marquee-left" },
    { items: TITLES.slice(6, 12), cls: "marquee-right" },
    { items: [...TITLES.slice(3, 9)].reverse(), cls: "marquee-left" },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 flex w-[180%] -translate-x-1/2 -translate-y-1/2 -rotate-[8deg] flex-col gap-4 opacity-45 sm:w-[140%]">
        {rows.map((row, r) => (
          <div key={r} className={`flex w-max gap-4 ${row.cls}`}>
            {[...row.items, ...row.items, ...row.items, ...row.items].map((t, i) => (
              <Poster key={i} {...t} className="w-[130px] text-[13px] sm:w-[170px] sm:text-[15px]" />
            ))}
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(7,7,10,0.55)_0%,rgba(7,7,10,0.9)_55%,#07070a_85%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#07070a] to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#07070a] to-transparent" />
    </div>
  );
}

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--brand-2)]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-base text-white/60">{sub}</p>}
    </div>
  );
}

function Row({ title, items, badge }: { title: string; items: typeof TITLES; badge: string }) {
  return (
    <div>
      <div className="mb-4 flex items-end justify-between px-5 sm:px-10">
        <h3 className="text-lg font-semibold text-white sm:text-xl">{title}</h3>
        <span className="text-xs font-medium uppercase tracking-wider text-white/40">Streaming soon</span>
      </div>
      <div className="no-scrollbar flex snap-x gap-3 overflow-x-auto px-5 pb-6 pt-2 sm:gap-4 sm:px-10">
        {items.map((t) => (
          <div key={t.title} className="row-card shrink-0 snap-start">
            <Poster {...t} badge={badge} className="w-[150px] text-[14px] sm:w-[200px] sm:text-[17px]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-hidden">
      <SiteHeader overlay />

      {/* Hero */}
      <section id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-20 pt-32">
        <PosterWall />
        <div className="glow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,89,12,0.35),rgba(245,159,0,0.12)_45%,transparent_70%)] blur-2xl" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="rise glass mx-auto inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-white/80">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--brand-1)]" />
            Coming Soon
          </div>

          <h1 className="rise rise-2 mt-7 text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl">
            Entertainment ka
            <br />
            <span className="brand-text">Golden Tadka.</span>
          </h1>

          <p className="rise rise-3 mx-auto mt-6 max-w-xl text-base text-white/65 sm:text-lg">
            Originals, blockbuster movies and binge-worthy web series in your language — all in one place.
            Tadka Gold is almost here.
          </p>

          <div className="rise rise-4 mt-10">
            <Countdown />
          </div>

          <div id="notify" className="rise rise-4 mt-10 scroll-mt-32">
            <NotifyForm id="hero-email" />
            <p className="mt-3 text-xs text-white/40">Be the first to watch. No spam — just one email when we launch.</p>
          </div>
        </div>

        <a href="#originals" className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/40 transition hover:text-white" aria-label="Scroll down">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M6 9.5l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>

      {/* Rows */}
      <section id="originals" className="relative mx-auto w-full max-w-7xl scroll-mt-10 py-16">
        <SectionHeading
          eyebrow="First look"
          title={<>Coming to <span className="brand-text">Tadka Gold</span></>}
          sub="A sneak peek at the stories we're getting ready for you."
        />
        <div className="mt-12 space-y-6">
          <Row title="Tadka Originals" items={TITLES.slice(0, 6)} badge="Soon" />
          <Row title="Binge-worthy Web Series" items={TITLES.slice(6, 12)} badge="New" />
        </div>
      </section>

      {/* Features */}
      <section className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-10">
        <SectionHeading eyebrow="Why Tadka Gold" title="Made for the way India watches" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 hover:bg-white/[0.05]">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--brand-1)]/20 to-[var(--brand-3)]/10 text-[var(--brand-2)] ring-1 ring-white/10">
                <Icon>{f.icon}</Icon>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section className="border-y border-white/5 bg-white/[0.02] py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-white/40">Stories in your language</p>
        <div className="mx-auto mt-6 flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-3 px-5 text-xl font-medium text-white/70 sm:text-2xl">
          {LANGUAGES.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="relative mx-auto w-full max-w-7xl scroll-mt-10 px-5 py-20 sm:px-10">
        <SectionHeading
          eyebrow="Plans"
          title={<>Simple passes. <span className="brand-text">Pure entertainment.</span></>}
          sub="Pick a pass and watch everything on Tadka Gold for as long as it lasts."
        />
        <div className="mt-14">
          <Pricing />
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-10">
        <SectionHeading eyebrow="FAQ" title="Questions? We've got answers." />
        <div className="mt-10 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-white/10 bg-white/[0.03] open:bg-white/[0.05]">
              <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left font-medium text-white">
                {f.q}
                <span className="faq-icon text-2xl leading-none text-white/50 transition-transform">+</span>
              </summary>
              <p className="px-6 pb-5 text-sm leading-relaxed text-white/60">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-16 sm:px-10">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#2a1104] via-[#160b04] to-[#221a04] px-6 py-14 text-center sm:px-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[var(--brand-1)]/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[var(--brand-3)]/20 blur-3xl" />
          <div className="relative">
            <LogoMark size={52} className="mx-auto" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Lagne wala hai <span className="brand-text">Tadka</span>.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-white/60">Get early access and an exclusive launch offer. Drop your email below.</p>
            <div className="mt-8">
              <NotifyForm id="cta-email" />
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
