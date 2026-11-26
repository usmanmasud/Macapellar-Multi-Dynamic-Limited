import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-navy-900 px-6 text-center">
      <LogoMark className="h-12 w-12" />
      <p className="mt-8 font-mono text-sm text-brand-cyan">404 · NO AQUIFER DETECTED</p>
      <h1 className="mt-3 text-3xl font-bold text-white">This page is a dry hole.</h1>
      <p className="mt-3 text-slate-400">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" className="mt-8 rounded-lg bg-brand-cyan px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-cyan-300">
        Back to home
      </Link>
    </main>
  );
}
