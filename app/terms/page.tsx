import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Service", alternates: { canonical: "/terms" } };

// NOTE: Template only — have this reviewed by counsel before launch.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="26 November 2026">
      <p>
        These Terms govern your use of the website and the {site.product} platform operated by {site.legalName}{" "}
        (&quot;Macapellar&quot;). By using them you agree to these Terms.
      </p>

      <h2>1. Services</h2>
      <p>
        Field services (geophysical surveys, drilling and construction) are governed by a separate written contract.
        These Terms cover the website, the online estimator and the client portal.
      </p>

      <h2>2. Estimator outputs</h2>
      <p>
        The Site Feasibility &amp; Yield Estimator produces simulated, indicative outputs based on regional terrain
        models. They are not a substitute for an on-site investigation and must not be relied on for engineering,
        financial or investment decisions.
      </p>

      <h2>3. Accounts</h2>
      <p>
        Portal accounts are issued to clients and partners. You are responsible for keeping your credentials
        confidential and for activity under your account.
      </p>

      <h2>4. Acceptable use</h2>
      <ul>
        <li>Do not attempt to gain unauthorised access to the platform or other users&apos; data.</li>
        <li>Do not reverse-engineer, scrape or overload the service.</li>
        <li>Do not upload unlawful or infringing content.</li>
      </ul>

      <h2>5. Intellectual property</h2>
      <p>
        The platform, models, software and site content are owned by {site.legalName}. Clients own the project data
        they provide; we may use aggregated, de-identified data to improve our models.
      </p>

      <h2>6. Zero-Dry-Hole Guarantee Framework</h2>
      <p>
        Where offered, the guarantee applies only to boreholes sited by a Macapellar geophysical survey and is subject
        to the conditions in your project contract.
      </p>

      <h2>7. Liability</h2>
      <p>
        To the extent permitted by law, the website and estimator are provided &quot;as is&quot; and we are not liable
        for indirect or consequential losses arising from their use.
      </p>

      <h2>8. Governing law</h2>
      <p>These Terms are governed by the laws of the Federal Republic of Nigeria.</p>

      <h2>9. Contact</h2>
      <p>
        {site.legalName} ({site.rcNumber}), {fullAddress} · {site.email}
      </p>
    </LegalPage>
  );
}
