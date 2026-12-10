import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { Card, PageShell } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/components/data";

export const metadata: Metadata = {
  title: "Contact Us — Tadka Gold",
  description: `Get in touch with the Tadka Gold team at ${SUPPORT_EMAIL}.`,
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact Us"
      title="We'd love to hear from you"
      intro="Questions, feedback or partnership ideas — drop us a message and our team will get back to you."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-2)]">Email support</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="mt-3 block break-all text-xl font-semibold text-white hover:text-[var(--brand-3)]">
              {SUPPORT_EMAIL}
            </a>
            <p className="mt-2 text-sm text-white/55">We usually reply within 24 hours.</p>
          </Card>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-2)]">Quick answers</p>
            <p className="mt-3 text-sm text-white/55">Most questions about plans, payments and devices are answered in our Help Centre.</p>
            <Link href="/help" className="mt-4 inline-block text-sm font-semibold text-white underline underline-offset-4 hover:text-[var(--brand-3)]">
              Visit Help Centre →
            </Link>
          </Card>
          <Card>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-2)]">Company</p>
            <p className="mt-3 text-white">Zenz World</p>
            <a href="https://zenzworld.com" target="_blank" rel="noopener noreferrer" className="text-sm text-white/55 hover:text-white">
              zenzworld.com
            </a>
          </Card>
        </div>
        <Card className="sm:p-8">
          <h2 className="text-xl font-bold text-white">Send us a message</h2>
          <p className="mb-6 mt-1 text-sm text-white/50">This opens your email app with your message ready to send.</p>
          <ContactForm />
        </Card>
      </div>
    </PageShell>
  );
}
