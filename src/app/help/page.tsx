import type { Metadata } from "next";
import Link from "next/link";
import { Card, PageShell } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/components/data";

export const metadata: Metadata = {
  title: "Help Centre — Tadka Gold",
  description: "Answers about Tadka Gold plans, payments, devices, downloads and your account.",
};

const TOPICS: { title: string; faqs: { q: string; a: string }[] }[] = [
  {
    title: "Getting started",
    faqs: [
      { q: "What is Tadka Gold?", a: "Tadka Gold is a streaming platform for Originals, movies and web series in Hindi and other Indian languages, available on phones, tablets, laptops and TVs." },
      { q: "When will Tadka Gold launch?", a: "We're launching soon. Sign up on the home page with your email and we'll tell you the moment we go live." },
      { q: "How do I create an account?", a: "At launch, download the Tadka Gold app or visit our website, sign up with your mobile number or email, and choose a pass." },
    ],
  },
  {
    title: "Plans & payments",
    faqs: [
      { q: "What plans are available?", a: "We offer simple passes: ₹169 for 2 days, ₹199 for 7 days, ₹299 for 15 days and ₹399 for 30 days. Every pass unlocks the full library." },
      { q: "Which payment methods will you accept?", a: "We plan to accept UPI, debit and credit cards, net banking and popular wallets. The final list will be shown at checkout." },
      { q: "What happens when my pass ends?", a: "Your access pauses at the end of the validity period. You can buy a new pass at any time to continue watching." },
      { q: "Can I get a refund?", a: "Passes are generally non-refundable once activated. If you were charged incorrectly or faced a technical issue, write to us and we'll look into it." },
    ],
  },
  {
    title: "Watching",
    faqs: [
      { q: "Can I download shows?", a: "Yes. On the Android and iOS apps you can download most titles and watch them offline during your pass validity." },
      { q: "What video quality do you support?", a: "Up to Full HD on most devices and 4K HDR on supported TVs and devices. Quality adjusts automatically to your internet speed." },
      { q: "How much data does streaming use?", a: "Roughly 0.3 GB/hour on Data Saver, 0.7 GB/hour in SD, 1.5–3 GB/hour in HD and around 7 GB/hour in 4K." },
    ],
  },
  {
    title: "Account & profiles",
    faqs: [
      { q: "How many profiles can I create?", a: "Up to five profiles per account, including a PIN-protected Kids profile." },
      { q: "On how many devices can I watch at once?", a: "The number of simultaneous screens depends on your pass and will be shown clearly before you buy." },
      { q: "How do I delete my account?", a: "Write to us from your registered email and we'll delete your account and personal data as described in our Privacy Policy." },
    ],
  },
];

export default function HelpPage() {
  return (
    <PageShell
      eyebrow="Help Centre"
      title="How can we help?"
      intro="Find quick answers about plans, payments, watching and your account."
    >
      <div className="grid gap-3 sm:grid-cols-4">
        {TOPICS.map((t) => (
          <a
            key={t.title}
            href={`#${t.title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-center text-sm font-medium text-white transition hover:border-[var(--brand-1)]/60 hover:bg-white/[0.06]"
          >
            {t.title}
          </a>
        ))}
      </div>

      <div className="mt-14 space-y-14">
        {TOPICS.map((t) => (
          <section key={t.title} id={t.title.toLowerCase().replace(/[^a-z]+/g, "-")} className="scroll-mt-24">
            <h2 className="text-xl font-bold text-white">{t.title}</h2>
            <div className="mt-5 space-y-3">
              {t.faqs.map((f) => (
                <details key={f.q} className="rounded-2xl border border-white/10 bg-white/[0.03] open:bg-white/[0.05]">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-5 font-medium text-white">
                    {f.q}
                    <span className="faq-icon text-2xl leading-none text-white/50 transition-transform">+</span>
                  </summary>
                  <p className="px-6 pb-5 text-sm leading-relaxed text-white/60">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <Card className="mt-16 flex flex-col items-center gap-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <h2 className="text-xl font-bold text-white">Still need help?</h2>
          <p className="mt-1 text-sm text-white/55">Our support team usually replies within 24 hours.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
            Contact Us
          </Link>
          <a href={`mailto:${SUPPORT_EMAIL}`} className="btn-brand rounded-full px-6 py-3 text-sm font-semibold">
            Email support
          </a>
        </div>
      </Card>
    </PageShell>
  );
}
