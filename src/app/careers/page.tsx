import type { Metadata } from "next";
import { Card, PageShell } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/components/data";

export const metadata: Metadata = {
  title: "Careers — Tadka Gold",
  description: "Help build India's next favourite streaming platform. Careers at Tadka Gold.",
};

const PERKS = [
  { title: "Build from day one", body: "Join early and shape the product, the content and the culture." },
  { title: "Flexible work", body: "Hybrid and remote-friendly. We care about output, not hours at a desk." },
  { title: "Free Tadka Gold", body: "Every team member gets complimentary access to everything we stream." },
  { title: "Learn & grow", body: "Learning budget, mentorship and room to take on bigger challenges." },
];

const TEAMS = [
  "Engineering (Web, Mobile, TV)",
  "Video Streaming & Infrastructure",
  "Content & Programming",
  "Design & Product",
  "Marketing & Growth",
  "Customer Support",
];

export default function CareersPage() {
  return (
    <PageShell
      eyebrow="Careers"
      title={<>Add India&apos;s next <span className="brand-text">Tadka</span></>}
      intro="We're a small, ambitious team building a streaming platform for every Indian screen. If you love stories and technology, we'd love to meet you."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PERKS.map((p) => (
          <Card key={p.title}>
            <h3 className="font-semibold text-white">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{p.body}</p>
          </Card>
        ))}
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-2xl font-bold text-white">Teams we&apos;re growing</h2>
          <p className="mt-3 text-white/55">Openings will be posted here as we get closer to launch.</p>
        </div>
        <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
          {TEAMS.map((t) => (
            <li key={t} className="flex items-center justify-between px-6 py-4">
              <span className="text-white">{t}</span>
              <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/50">Opening soon</span>
            </li>
          ))}
        </ul>
      </div>

      <Card className="mt-16 text-center">
        <h2 className="text-xl font-bold text-white">Don&apos;t see your role?</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-white/55">
          Send us your CV and a few lines about what you&apos;d like to build with us. Use the subject line &quot;Careers&quot;.
        </p>
        <a
          href={`mailto:${SUPPORT_EMAIL}?subject=Careers`}
          className="btn-brand mt-6 inline-block rounded-full px-7 py-3 font-semibold"
        >
          {SUPPORT_EMAIL}
        </a>
      </Card>
    </PageShell>
  );
}
