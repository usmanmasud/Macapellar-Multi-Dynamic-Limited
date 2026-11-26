"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, CircleCheck, CircleExclamationPoint, LoaderCircle, ShieldCheck, X } from "lucide-react";
import {
  BUDGET_RANGES,
  PROJECT_TYPES,
  emptyAssessment,
  validateAssessment,
  validateField,
  type AssessmentInput,
  type FieldErrors,
} from "@/lib/validation";
import { site } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_ORDER: Array<keyof AssessmentInput> = [
  "name",
  "email",
  "company",
  "phone",
  "projectType",
  "location",
  "budget",
  "message",
  "consent",
];

export function AssessmentModal({
  prefill,
  onClose,
}: {
  prefill: Partial<AssessmentInput>;
  onClose: () => void;
}) {
  const [values, setValues] = useState<AssessmentInput>({ ...emptyAssessment, ...prefill });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AssessmentInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [reference, setReference] = useState("");
  const [serverError, setServerError] = useState("");

  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);
  const formId = useId();
  const titleId = `${formId}-title`;

  // Body scroll lock, Escape to close, focus trap, focus restore.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const first = dialogRef.current?.querySelector<HTMLElement>("input, select, textarea");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select, textarea',
      );
      if (!focusables.length) return;
      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, []);

  function update<K extends keyof AssessmentInput>(key: K, value: AssessmentInput[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (touched[key]) setErrors((e) => ({ ...e, [key]: validateField(key, value) }));
  }

  function blur<K extends keyof AssessmentInput>(key: K) {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validateField(key, values[key]) }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const all = validateAssessment(values);
    setErrors(all);
    setTouched(Object.fromEntries(FIELD_ORDER.map((k) => [k, true])));
    const firstInvalid = FIELD_ORDER.find((k) => all[k]);
    if (firstInvalid) {
      document.getElementById(`${formId}-${firstInvalid}`)?.focus();
      return;
    }

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { reference?: string; error?: string; errors?: FieldErrors };
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      setReference(data.reference ?? "");
      setStatus("success");
    } catch (err) {
      setServerError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  const fieldProps = (key: keyof AssessmentInput) => ({
    id: `${formId}-${key}`,
    name: key,
    "aria-invalid": Boolean(errors[key]) || undefined,
    "aria-describedby": errors[key] ? `${formId}-${key}-error` : undefined,
    onBlur: () => blur(key),
  });

  const inputCls = (key: keyof AssessmentInput) =>
    `block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4 ${
      errors[key]
        ? "border-rose-400 focus:border-rose-500 focus:ring-rose-500/15"
        : "border-slate-300 focus:border-brand-cyan focus:ring-brand-cyan/15"
    }`;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm animate-fade-up" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl ring-1 ring-slate-900/10 animate-fade-up sm:rounded-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-slate-50/80 px-6 py-5">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-cyan-700 uppercase">AquaGrid OS · Intake</p>
            <h2 id={titleId} className="mt-1 text-xl font-bold tracking-tight text-navy-900">
              Request a Site Assessment
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              A hydrogeologist or project engineer will respond within one business day.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-900"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "success" ? (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/60">
              <CircleCheck className="h-7 w-7 text-brand-emerald" />
            </span>
            <h3 className="mt-6 text-lg font-semibold text-navy-900">Request received</h3>
            <p className="mt-2 max-w-sm text-sm text-slate-600">
              Thanks, {values.name.split(" ")[0]}. We&apos;ve logged your site and will be in touch at{" "}
              <span className="font-medium text-slate-900">{values.email}</span>.
            </p>
            {reference && (
              <p className="mt-5 rounded-md bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-700">
                Reference: {reference}
              </p>
            )}
            <button
              type="button"
              onClick={onClose}
              className="mt-8 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="grid flex-1 grid-cols-1 gap-x-4 gap-y-5 overflow-y-auto px-6 py-6 sm:grid-cols-2">
              <Field label="Full name" required id={`${formId}-name`} error={errors.name}>
                <input
                  {...fieldProps("name")}
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  className={inputCls("name")}
                  placeholder="Adaeze Okafor"
                />
              </Field>

              <Field label="Work email" required id={`${formId}-email`} error={errors.email}>
                <input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={inputCls("email")}
                  placeholder="you@company.com"
                />
              </Field>

              <Field label="Organisation" id={`${formId}-company`} error={errors.company}>
                <input
                  {...fieldProps("company")}
                  type="text"
                  autoComplete="organization"
                  value={values.company}
                  onChange={(e) => update("company", e.target.value)}
                  className={inputCls("company")}
                  placeholder="Company, NGO or agency"
                />
              </Field>

              <Field label="Phone" id={`${formId}-phone`} error={errors.phone}>
                <input
                  {...fieldProps("phone")}
                  type="tel"
                  autoComplete="tel"
                  value={values.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputCls("phone")}
                  placeholder="+234 …"
                />
              </Field>

              <Field label="Project type" required id={`${formId}-projectType`} error={errors.projectType}>
                <select
                  {...fieldProps("projectType")}
                  value={values.projectType}
                  onChange={(e) => update("projectType", e.target.value)}
                  className={inputCls("projectType")}
                >
                  <option value="">Select…</option>
                  {PROJECT_TYPES.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </Field>

              <Field label="Indicative budget" id={`${formId}-budget`} error={errors.budget}>
                <select
                  {...fieldProps("budget")}
                  value={values.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className={inputCls("budget")}
                >
                  <option value="">Select…</option>
                  {BUDGET_RANGES.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </Field>

              <Field
                label="Site location"
                required
                id={`${formId}-location`}
                error={errors.location}
                className="sm:col-span-2"
              >
                <input
                  {...fieldProps("location")}
                  type="text"
                  value={values.location}
                  onChange={(e) => update("location", e.target.value)}
                  className={inputCls("location")}
                  placeholder="Town / LGA / State, or GPS coordinates"
                />
              </Field>

              <Field
                label="Project details"
                id={`${formId}-message`}
                error={errors.message}
                className="sm:col-span-2"
                hint={`${values.message.length}/2000`}
              >
                <textarea
                  {...fieldProps("message")}
                  rows={4}
                  value={values.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${inputCls("message")} resize-y`}
                  placeholder="Water demand, number of boreholes, building type, timelines…"
                />
              </Field>

              {/* Honeypot — hidden from humans */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label>
                  Website
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website}
                    onChange={(e) => update("website", e.target.value)}
                  />
                </label>
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm text-slate-600">
                  <input
                    {...fieldProps("consent")}
                    type="checkbox"
                    checked={values.consent}
                    onChange={(e) => update("consent", e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-cyan-600"
                  />
                  <span>
                    I agree that {site.legalName} may contact me about this request and process my
                    data in line with the{" "}
                    <a href="/privacy" target="_blank" className="font-medium text-cyan-700 underline underline-offset-2">
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id={`${formId}-consent-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
                    <CircleExclamationPoint className="h-3.5 w-3.5" /> {errors.consent}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col-reverse items-stretch gap-3 border-t border-slate-200 bg-slate-50/80 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-brand-emerald" /> Encrypted in transit. We never share your data.
              </p>
              <div className="flex flex-col gap-2 sm:items-end">
                {status === "error" && (
                  <p role="alert" className="text-xs text-rose-600">
                    {serverError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-cyan px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-sm transition hover:bg-cyan-400 disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <LoaderCircle className="h-4 w-4 animate-spin" /> Submitting…
                    </>
                  ) : (
                    <>
                      Submit request <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  id,
  error,
  hint,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  id: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-800">
          {label}
          {required && <span className="ml-0.5 text-rose-500">*</span>}
        </label>
        {hint && <span className="font-mono text-[11px] text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600">
          <CircleExclamationPoint className="h-3.5 w-3.5 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}
