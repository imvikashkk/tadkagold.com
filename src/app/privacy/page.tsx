import type { Metadata } from "next";
import Link from "next/link";
import { LegalDoc, type LegalSection } from "@/components/LegalDoc";
import { PageShell } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/components/data";

export const metadata: Metadata = {
  title: "Privacy Policy — Tadka Gold",
  description: "How Tadka Gold collects, uses and protects your personal data.",
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "intro",
    title: "Who we are",
    body: (
      <p>
        Tadka Gold is operated by Zenz World (&quot;we&quot;, &quot;us&quot;). This Privacy Policy explains what
        personal data we collect when you use our website, apps and services, why we collect it, and the choices you
        have. We process personal data in line with the Digital Personal Data Protection Act, 2023 and other
        applicable Indian laws.
      </p>
    ),
  },
  {
    id: "collect",
    title: "Data we collect",
    body: (
      <ul>
        <li><strong>Account data:</strong> name, email address, mobile number and password.</li>
        <li><strong>Payment data:</strong> pass purchased, amount and transaction reference. Card and UPI details are handled by our payment partners — we do not store them.</li>
        <li><strong>Viewing data:</strong> titles watched, watch progress, searches, ratings and profile preferences.</li>
        <li><strong>Device data:</strong> device type, operating system, app version, IP address and approximate location (city level).</li>
        <li><strong>Communications:</strong> messages you send to our support team.</li>
        <li><strong>Pre-launch sign-ups:</strong> the email address you give us to be notified at launch.</li>
      </ul>
    ),
  },
  {
    id: "use",
    title: "How we use your data",
    body: (
      <ul>
        <li>To create and manage your account and process your pass purchases.</li>
        <li>To stream content, remember your progress and personalise recommendations.</li>
        <li>To keep the Service secure and prevent fraud and account sharing.</li>
        <li>To provide customer support and send important service messages.</li>
        <li>To send launch updates and offers — only if you have opted in. You can unsubscribe at any time.</li>
        <li>To understand how the Service is used and improve it.</li>
      </ul>
    ),
  },
  {
    id: "share",
    title: "Who we share data with",
    body: (
      <>
        <p>We do not sell your personal data. We share it only with:</p>
        <ul>
          <li>service providers who help us run the Service (cloud hosting, video delivery, payments, analytics, customer support), under contracts that protect your data;</li>
          <li>authorities, where required by law or to protect rights and safety.</li>
        </ul>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        We use cookies and similar technologies to keep you signed in, remember preferences and measure usage. You can
        manage optional cookies on our <Link href="/cookies">Cookie Preferences</Link> page.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    body: (
      <p>
        We keep personal data only as long as needed for the purposes above or as required by law (for example,
        payment records for tax purposes). When you delete your account we delete or anonymise your data within a
        reasonable period.
      </p>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: <p>We use encryption in transit, access controls and regular security reviews to protect your data. No system is completely secure, so please use a strong, unique password.</p>,
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>Subject to applicable law, you can:</p>
        <ul>
          <li>access a summary of the personal data we hold about you;</li>
          <li>correct or update inaccurate data;</li>
          <li>request erasure of your data and account;</li>
          <li>withdraw consent for marketing at any time;</li>
          <li>nominate another person to exercise your rights in case of death or incapacity;</li>
          <li>raise a grievance with us, and then with the Data Protection Board of India.</li>
        </ul>
        <p>To exercise any of these rights, write to {mail}.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>Accounts are for adults aged 18 and over. Children may use Kids profiles set up and supervised by a parent or guardian. We do not knowingly collect personal data directly from children.</p>,
  },
  {
    id: "contact",
    title: "Changes & contact",
    body: (
      <p>
        We may update this policy from time to time and will post the latest version here. For privacy questions or
        grievances, contact our Grievance Officer at {mail}.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <PageShell eyebrow="Legal" title="Privacy Policy" updated="2 December 2026" width="prose">
      <LegalDoc sections={SECTIONS} />
    </PageShell>
  );
}
