import type { Metadata } from "next";
import Link from "next/link";
import { CookiePreferences } from "@/components/CookiePreferences";
import { PageShell } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/components/data";

export const metadata: Metadata = {
  title: "Cookie Preferences — Tadka Gold",
  description: "Choose which optional cookies Tadka Gold may use.",
};

export default function CookiesPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Cookie Preferences"
      intro="Cookies help Tadka Gold work smoothly and get better. Choose which optional cookies you're happy for us to use."
      updated="2 December 2026"
      width="prose"
    >
      <CookiePreferences />

      <div className="legal mt-12">
        <h2>What are cookies?</h2>
        <p>
          Cookies are small text files stored on your device when you visit a website. Similar technologies, such as
          local storage in our apps, work in the same way. Some are essential; others are optional and used only with
          your consent.
        </p>
        <h2>Changing your mind</h2>
        <p>
          You can come back to this page at any time to update your choices. You can also block or delete cookies in
          your browser settings, though some parts of the Service may stop working properly.
        </p>
        <p>
          Read more in our <Link href="/privacy">Privacy Policy</Link>, or write to us at{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </div>
    </PageShell>
  );
}
