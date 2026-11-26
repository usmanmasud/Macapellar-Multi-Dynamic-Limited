import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };

// NOTE: Template only — have this reviewed by counsel (e.g. for NDPA 2023 / GDPR compliance) before launch.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="26 November 2026">
      <p>
        This Privacy Policy explains how {site.legalName} (&quot;Macapellar&quot;, &quot;we&quot;, &quot;us&quot;)
        collects, uses and protects personal data when you visit our website, use the {site.product} platform or
        request our services. We process personal data in line with the Nigeria Data Protection Act 2023 and other
        applicable laws.
      </p>

      <h2>1. Data we collect</h2>
      <ul>
        <li>Contact details you submit (name, email, phone, organisation).</li>
        <li>Project information (site location, project type, budget range, project description).</li>
        <li>Platform data for clients (survey results, telemetry, project records, user account details).</li>
        <li>Technical data (IP address, browser type, pages visited) collected through server logs.</li>
      </ul>

      <h2>2. How we use it</h2>
      <ul>
        <li>To respond to assessment requests and prepare proposals.</li>
        <li>To deliver contracted services and operate the client portal.</li>
        <li>To improve our models and services using aggregated, de-identified data.</li>
        <li>To meet legal, accounting and regulatory obligations.</li>
      </ul>

      <h2>3. Legal basis</h2>
      <p>
        We rely on your consent, the performance of a contract with you, our legitimate interests in operating and
        improving our business, and compliance with legal obligations.
      </p>

      <h2>4. Sharing</h2>
      <p>
        We do not sell personal data. We share it only with service providers who process it on our behalf (such as
        cloud hosting and email providers) under appropriate safeguards, or where required by law.
      </p>

      <h2>5. Retention &amp; security</h2>
      <p>
        We keep personal data only as long as needed for the purposes above. Data is encrypted in transit and access
        is restricted on a need-to-know basis.
      </p>

      <h2>6. Your rights</h2>
      <p>
        You may request access to, correction or deletion of your personal data, object to processing, or withdraw
        consent at any time by emailing <a className="text-cyan-700 underline" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>7. Contact</h2>
      <p>
        {site.legalName} ({site.rcNumber})
        <br />
        {fullAddress}
        <br />
        {site.email}
      </p>
    </LegalPage>
  );
}
