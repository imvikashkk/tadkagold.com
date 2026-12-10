import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About Us — Tadka Gold",
  description: "Tadka Gold is a new streaming home for Originals, movies and web series in Indian languages. A Zenz World product.",
};

const VALUES = [
  { title: "Stories from everywhere", body: "Great stories don't only come from big cities. We look for voices from every corner of India — small towns, new writers, fresh faces." },
  { title: "Your language first", body: "Hindi, Bhojpuri, Tamil, Telugu, Bengali and more. Every title gets the subtitles and dubs it deserves, so nobody is left out." },
  { title: "Fair & simple pricing", body: "Short, affordable passes instead of long commitments. Watch for a weekend or a whole month — you decide." },
  { title: "Built for Indian networks", body: "Smart streaming that adjusts to your connection, plus downloads for when the signal drops." },
];

const STATS = [
  { k: "10+", v: "Languages at launch" },
  { k: "5", v: "Device platforms" },
  { k: "₹169", v: "Passes starting at" },
  { k: "4K", v: "On supported devices" },
];

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About Us"
      title={<>Entertainment ka <span className="brand-text">Golden Tadka</span></>}
      intro="Tadka Gold is a new streaming platform bringing bold Originals, movies and web series to every screen in India — in the language you love."
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-5 text-white/65 leading-relaxed">
          <h2 className="text-2xl font-bold text-white">Why we&apos;re building Tadka Gold</h2>
          <p>
            India watches more stories than ever, but too often the best ones are locked behind expensive plans or
            aren&apos;t available in your language. We started Tadka Gold to change that.
          </p>
          <p>
            Our mission is simple: add a golden <span className="text-white">tadka</span> — that extra flavour — to every viewer&apos;s
            screen with great stories, and make them easy and affordable to watch on any device.
          </p>
          <p>
            Tadka Gold is a product of{" "}
            <a href="https://zenzworld.com" target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4 hover:text-[var(--brand-3)]">
              Zenz World
            </a>
            .
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {STATS.map((s) => (
            <Card key={s.v} className="text-center">
              <p className="brand-text text-4xl font-extrabold">{s.k}</p>
              <p className="mt-2 text-sm text-white/55">{s.v}</p>
            </Card>
          ))}
        </div>
      </div>

      <h2 className="mt-20 text-center text-2xl font-bold text-white">What we believe in</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {VALUES.map((v) => (
          <Card key={v.title}>
            <h3 className="text-lg font-semibold text-white">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{v.body}</p>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link href="/#notify" className="btn-brand inline-block rounded-full px-7 py-3 font-semibold">
          Get notified at launch
        </Link>
      </div>
    </PageShell>
  );
}
