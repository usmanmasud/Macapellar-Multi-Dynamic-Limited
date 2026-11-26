/**
 * Company & compliance details — single source of truth.
 *
 * ⚠️  Replace every value marked PLACEHOLDER before going live. Reviewers
 *     (AWS Activate, banks, enterprise procurement) cross-check the legal
 *     name, address, registration number and a custom-domain email.
 */
export const site = {
  legalName: "Macapellar Multi-Dynamic Limited",
  shortName: "Macapellar",
  product: "AquaGrid OS",
  tagline: "Subsurface intelligence & smart infrastructure",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.macapellar.com",

  // Use a mailbox on your own domain (not Gmail/Yahoo) — AWS Activate checks this.
  email: "hello@macapellar.com",
  phone: "+234 000 000 0000", // PLACEHOLDER
  rcNumber: "RC 0000000", // PLACEHOLDER — CAC registration number
  address: {
    street: "Plot 00, [Street Name]", // PLACEHOLDER
    city: "[City]", // PLACEHOLDER
    region: "[State]", // PLACEHOLDER
    country: "Nigeria", // PLACEHOLDER — confirm
  },
} as const;

export const navLinks = [
  { label: "Platform", href: "/#platform" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "About", href: "/#about" },
] as const;

export const fullAddress = [
  site.address.street,
  site.address.city,
  site.address.region,
  site.address.country,
].join(", ");
