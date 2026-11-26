"use client";

import { useState } from "react";
import { CircleExclamationPoint, LoaderCircle, Lock } from "lucide-react";
import { useAssessment } from "@/components/assessment/AssessmentProvider";
import { site } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Client-side shell for the portal sign-in. Wire `onSubmit` to your auth
 * provider (e.g. Amazon Cognito, Auth.js or Clerk) when the portal goes live.
 */
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);
  const { openAssessment } = useAssessment();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!EMAIL_RE.test(email.trim())) next.email = "Enter a valid work email.";
    if (password.length < 8) next.password = "Password must be at least 8 characters.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setErrors({
      form: `We couldn't find an active portal account for ${email.trim()}. Portal access is invite-only — contact ${site.email}.`,
    });
  }

  const input =
    "block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm shadow-sm outline-none transition focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/15 aria-[invalid=true]:border-rose-400";

  return (
    <form noValidate onSubmit={onSubmit} className="mt-8 space-y-5">
      {errors.form && (
        <p role="alert" className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          <CircleExclamationPoint className="mt-0.5 h-4 w-4 shrink-0" /> {errors.form}
        </p>
      )}
      <div>
        <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-slate-800">
          Work email
        </label>
        <input
          id="login-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          className={input}
        />
        {errors.email && (
          <p id="login-email-error" className="mt-1.5 text-xs text-rose-600">
            {errors.email}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-slate-800">
          Password
        </label>
        <input
          id="login-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? "login-password-error" : undefined}
          className={input}
        />
        {errors.password && (
          <p id="login-password-error" className="mt-1.5 text-xs text-rose-600">
            {errors.password}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-70"
      >
        {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
        Sign in securely
      </button>
      <p className="text-center text-sm text-slate-600">
        Not a client yet?{" "}
        <button type="button" onClick={() => openAssessment()} className="font-semibold text-cyan-700 hover:underline">
          Request a site assessment
        </button>
      </p>
    </form>
  );
}
