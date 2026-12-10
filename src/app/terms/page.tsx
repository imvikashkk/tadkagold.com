import type { Metadata } from "next";
import Link from "next/link";
import { LegalDoc, type LegalSection } from "@/components/LegalDoc";
import { PageShell } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/components/data";

export const metadata: Metadata = {
  title: "Terms of Use — Tadka Gold",
  description: "The terms that apply when you use Tadka Gold.",
};

const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    body: (
      <p>
        These Terms of Use (&quot;Terms&quot;) govern your access to and use of Tadka Gold, including our website,
        mobile and TV apps and all content made available through them (the &quot;Service&quot;). Tadka Gold is
        operated by Zenz World (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;). By creating an account or using
        the Service you agree to these Terms. If you do not agree, please do not use the Service.
      </p>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility & accounts",
    body: (
      <ul>
        <li>You must be at least 18 years old to create an account and buy a pass. Minors may use the Service only under the supervision of a parent or guardian.</li>
        <li>You are responsible for the accuracy of the information you provide and for keeping your login details confidential.</li>
        <li>You are responsible for all activity under your account. Tell us immediately at {mail} if you suspect unauthorised use.</li>
      </ul>
    ),
  },
  {
    id: "passes",
    title: "Passes, pricing & payment",
    body: (
      <>
        <p>Access to the Service is provided through prepaid passes. Current passes are:</p>
        <ul>
          <li><strong>2 Days Pass</strong> — ₹169</li>
          <li><strong>7 Days Pass</strong> — ₹199</li>
          <li><strong>15 Days Pass</strong> — ₹299</li>
          <li><strong>30 Days Pass</strong> — ₹399</li>
        </ul>
        <p>
          Prices are in Indian Rupees and include applicable taxes unless stated otherwise. A pass is valid for the
          period shown at the time of purchase, starting from activation. We may change prices or passes in future;
          changes will not affect a pass you have already bought.
        </p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Cancellations & refunds",
    body: (
      <p>
        Passes are non-refundable once activated, except where required by law or where you were charged in error.
        If you face a payment or technical issue, contact us at {mail} within 7 days and we will review your request.
      </p>
    ),
  },
  {
    id: "use",
    title: "Using the Service",
    body: (
      <>
        <p>Your pass gives you a limited, personal, non-exclusive, non-transferable licence to stream content for private, non-commercial viewing. You agree not to:</p>
        <ul>
          <li>copy, record, download (other than through our in-app download feature), redistribute or publicly display any content;</li>
          <li>circumvent, disable or interfere with any security, DRM or access controls;</li>
          <li>share, sell or rent your account or pass to others;</li>
          <li>use bots, scrapers or other automated means to access the Service;</li>
          <li>use the Service for any unlawful purpose.</li>
        </ul>
      </>
    ),
  },
  {
    id: "content",
    title: "Content & availability",
    body: (
      <p>
        Content available on the Service may vary by region and may change over time. Titles carry age ratings and
        content descriptors in line with applicable Indian regulations. Video quality depends on your device, plan and
        internet connection. We do not guarantee that any particular title will remain available.
      </p>
    ),
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <p>
        The Service, the Tadka Gold name and logo, and all content are owned by us or our licensors and are protected
        by copyright, trademark and other laws. Nothing in these Terms transfers any ownership rights to you.
      </p>
    ),
  },
  {
    id: "termination",
    title: "Suspension & termination",
    body: (
      <p>
        We may suspend or terminate your access if you breach these Terms or use the Service in a way that may cause
        harm to us, other users or third parties. You may stop using the Service and request account deletion at any
        time by writing to {mail}.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers & limitation of liability",
    body: (
      <p>
        The Service is provided &quot;as is&quot; and &quot;as available&quot;. To the maximum extent permitted by
        law, we are not liable for indirect, incidental or consequential losses, and our total liability for any claim
        relating to the Service is limited to the amount you paid for your current pass.
      </p>
    ),
  },
  {
    id: "grievance",
    title: "Grievance redressal",
    body: (
      <p>
        If you have a complaint about content or the Service, write to our Grievance Officer at {mail} with the
        subject &quot;Grievance&quot;. We will acknowledge your complaint within 24 hours and aim to resolve it within
        15 days, in line with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code)
        Rules, 2021.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: <p>These Terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of the courts of India.</p>,
  },
  {
    id: "changes",
    title: "Changes & contact",
    body: (
      <p>
        We may update these Terms from time to time. We will post the updated version on this page and, for
        significant changes, notify you in the app or by email. Questions? Write to {mail}. See also our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <PageShell eyebrow="Legal" title="Terms of Use" updated="2 December 2026" width="prose">
      <LegalDoc sections={SECTIONS} />
    </PageShell>
  );
}
