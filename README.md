# Macapellar Multi-Dynamic Limited — Web Platform

Marketing site and interactive MVP for **AquaGrid OS**, Macapellar's GeoTech & ConTech platform:
geophysical groundwater mapping, borehole telemetry and construction project management.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react. No other runtime dependencies.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

Requires Node.js ≥ 20.9.

## Structure

```
app/
  page.tsx                 Landing page (composes sections)
  layout.tsx               Fonts, metadata, JSON-LD, assessment modal provider
  api/assessment/route.ts  Validates & forwards "Request a Site Assessment" submissions
  login/                   Client Portal sign-in shell
  privacy/, terms/         Legal pages (templates — have counsel review)
  robots.ts, sitemap.ts, icon.svg, not-found.tsx
components/
  sections/                Navbar, Hero, Solutions, Platform, WhyMacapellar, CaseStudies, About, Footer…
  demo/                    DashboardMockup (hero), Estimator + SubsurfaceProfile (interactive MVP)
  assessment/              Modal, provider/context, open-modal button
  ui/                      Logo, Reveal (scroll animation), SectionHeading
lib/
  site.ts                  ← Company name, address, RC number, email, phone
  content.ts               ← Metrics and case studies
  estimator.ts             Site Feasibility & Yield Estimator engine (pure, deterministic)
  validation.ts            Shared client/server form validation
```

## Before launch — checklist

- [ ] **`lib/site.ts`** — replace the address, phone and RC number placeholders.
- [ ] **Custom-domain email** — `hello@macapellar.com` must be a real mailbox on a domain you own.
      AWS Activate rejects applications that use Gmail/Yahoo addresses or a domain that doesn't match the website.
- [ ] **`lib/content.ts`** — replace placeholder metrics and case studies with figures you can evidence.
- [ ] **Legal pages** — have `app/privacy` and `app/terms` reviewed (NDPA 2023).
- [ ] Set `NEXT_PUBLIC_SITE_URL` and (optionally) `ASSESSMENT_WEBHOOK_URL` — see `.env.example`.

## Form submissions

`POST /api/assessment` validates input server-side (same rules as the client), drops honeypot spam,
and forwards JSON to `ASSESSMENT_WEBHOOK_URL` if set (Slack, Zapier/Make, an AWS Lambda URL, etc.).
Without it, submissions are only written to the server log — **set the webhook before launch**
or connect Amazon SES / your CRM in `route.ts`.

## Deploy

**Vercel:** import the repo; framework preset is detected automatically. Add the env vars.

**AWS Amplify Hosting:** connect the repo → Amplify detects Next.js (SSR) → add env vars → deploy.
The API route runs as a server function on both platforms.
