import Link from "next/link";
import { Building, FileText, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { fullAddress, site } from "@/lib/site";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "AquaGrid OS", href: "/#platform" },
      { label: "Feasibility Estimator", href: "/#platform" },
      { label: "Client Portal", href: "/login" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Hydrogeological Investigation", href: "/#solutions" },
      { label: "Precision Borehole Drilling", href: "/#solutions" },
      { label: "Smart Project Management", href: "/#solutions" },
      { label: "Building Construction", href: "/#solutions" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Case Studies", href: "/#case-studies" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-950 text-slate-400" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              GeoTech &amp; ConTech: geophysical groundwater mapping, precision borehole drilling and cloud-based
              construction management on {site.product}.
            </p>

            <address className="mt-7 space-y-3 text-sm not-italic">
              <p className="flex gap-3">
                <Building className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <span>
                  <span className="block font-semibold text-slate-200">{site.legalName}</span>
                  <span className="font-mono text-xs">{site.rcNumber}</span>
                </span>
              </p>
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <span>{fullAddress}</span>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <a href={`mailto:${site.email}`} className="transition hover:text-white">
                  {site.email}
                </a>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition hover:text-white">
                  {site.phone}
                </a>
              </p>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-slate-300 uppercase">{col.title}</h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="text-sm transition hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved. Registered in {site.address.country} · {site.rcNumber}.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="flex items-center gap-1.5 transition hover:text-white">
              <FileText className="h-3.5 w-3.5" /> Privacy Policy
            </Link>
            <Link href="/terms" className="flex items-center gap-1.5 transition hover:text-white">
              <FileText className="h-3.5 w-3.5" /> Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
