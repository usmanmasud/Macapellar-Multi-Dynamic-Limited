"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, LogIn, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/lib/site";
import { useAssessment } from "@/components/assessment/AssessmentProvider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openAssessment } = useAssessment();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-navy-900/85 shadow-lg shadow-navy-950/20 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-navy-900"
      >
        Skip to content
      </a>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            <LogIn className="h-4 w-4" /> Client Portal
          </Link>
          <Link
            href="/#platform"
            className="rounded-lg border border-white/15 px-3.5 py-2 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
          >
            Launch App
          </Link>
          <button
            type="button"
            onClick={() => openAssessment()}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-brand-cyan px-4 py-2 text-sm font-semibold text-navy-950 shadow-[0_0_0_1px_rgba(0,180,216,.4),0_8px_24px_-8px_rgba(0,180,216,.6)] transition hover:bg-cyan-300"
          >
            Request a Site Assessment
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-slate-200 hover:bg-white/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/10 px-5 pt-3 pb-6 animate-fade-up lg:hidden">
          <ul className="space-y-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
              >
                <LogIn className="h-4 w-4" /> Client Portal (Login)
              </Link>
            </li>
          </ul>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <Link
              href="/#platform"
              onClick={() => setOpen(false)}
              className="rounded-lg border border-white/15 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Launch App
            </Link>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openAssessment();
              }}
              className="rounded-lg bg-brand-cyan px-4 py-3 text-sm font-semibold text-navy-950"
            >
              Request a Site Assessment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
