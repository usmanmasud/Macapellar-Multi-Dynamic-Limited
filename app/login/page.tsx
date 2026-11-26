import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { LoginForm } from "./LoginForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Portal",
  description: `Sign in to the ${site.product} client portal.`,
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative isolate hidden flex-col justify-between overflow-hidden bg-navy-900 p-12 lg:flex">
        <div className="bg-grid absolute inset-0 -z-10" />
        <div className="absolute -bottom-40 -left-20 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(0,180,216,.25),transparent)]" />
        <Logo />
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-brand-cyan uppercase">{site.product} · Client Portal</p>
          <h1 className="mt-4 max-w-md text-4xl font-bold tracking-tight text-white">
            Your sites, boreholes and builds — live.
          </h1>
          <ul className="mt-8 space-y-3 font-mono text-sm text-slate-400">
            <li>→ Real-time yield & drawdown telemetry</li>
            <li>→ Survey reports and drill logs</li>
            <li>→ Milestones, photos and weekly reports</li>
          </ul>
        </div>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} {site.legalName}</p>
      </div>

      <div className="flex flex-col bg-white px-6 py-10 sm:px-12">
        <div className="flex items-center justify-between lg:justify-end">
          <div className="lg:hidden">
            <div className="rounded-lg bg-navy-900 p-2">
              <Logo />
            </div>
          </div>
          <Link href="/" className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-navy-900">
            <ArrowLeft className="h-4 w-4" /> Back to site
          </Link>
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <h2 className="text-2xl font-bold tracking-tight text-navy-900">Sign in</h2>
          <p className="mt-2 text-sm text-slate-600">Access is provisioned for active clients and partners.</p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
