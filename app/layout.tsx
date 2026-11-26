import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AssessmentProvider } from "@/components/assessment/AssessmentProvider";
import { fullAddress, site } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Macapellar Multi-Dynamic Limited combines geophysical groundwater mapping, precision borehole drilling and cloud-based construction management on AquaGrid OS to de-risk infrastructure projects from the ground up.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} — Subsurface Intelligence & Smart Infrastructure`,
    template: `%s · ${site.shortName}`,
  },
  description,
  applicationName: site.product,
  keywords: [
    "GeoTech",
    "ConTech",
    "groundwater mapping",
    "borehole drilling",
    "geophysical survey",
    "construction management software",
    "borehole telemetry",
    "Nigeria",
  ],
  openGraph: {
    type: "website",
    siteName: site.legalName,
    title: "Data-Driven Subsurface Intelligence & Smart Infrastructure",
    description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "Macapellar — Subsurface Intelligence & Smart Infrastructure",
    description,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0A192F",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  description: `${description} Registered address: ${fullAddress}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <AssessmentProvider>{children}</AssessmentProvider>
      </body>
    </html>
  );
}
