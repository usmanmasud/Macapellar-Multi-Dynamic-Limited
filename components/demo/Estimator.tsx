"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Building,
  CalendarClock,
  CircleExclamationPoint,
  Cpu,
  Download,
  Drill,
  FileText,
  LayoutDashboard,
  LoaderCircle,
  Mountain,
  Radar,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { SCOPES, TERRAINS, estimate, type Report, type ScopeId, type TerrainId } from "@/lib/estimator";
import { SubsurfaceProfile } from "./SubsurfaceProfile";
import { useAssessment } from "@/components/assessment/AssessmentProvider";
import type { AssessmentInput } from "@/lib/validation";

const SCOPE_ICONS: Record<ScopeId, LucideIcon> = {
  borehole: Drill,
  survey: Radar,
  construction: Building,
};

const SCOPE_TO_PROJECT: Record<ScopeId, AssessmentInput["projectType"]> = {
  borehole: "Borehole Drilling",
  survey: "Geophysical Survey",
  construction: "Full Building Construction",
};

type Tab = "report" | "dashboard";

export function Estimator() {
  const [terrain, setTerrain] = useState<TerrainId>("basement");
  const [scope, setScope] = useState<ScopeId>("borehole");
  const [scale, setScale] = useState(SCOPES.borehole.default);
  const [tab, setTab] = useState<Tab>("report");
  const [computing, setComputing] = useState(false);
  const { openAssessment } = useAssessment();

  const report = useMemo(() => estimate(terrain, scope, scale), [terrain, scope, scale]);

  // Brief "model run" state for feedback when inputs change.
  useEffect(() => {
    setComputing(true);
    const t = setTimeout(() => setComputing(false), 420);
    return () => clearTimeout(t);
  }, [report.id]);

  function changeScope(s: ScopeId) {
    setScope(s);
    setScale(SCOPES[s].default);
  }

  const scopeCfg = SCOPES[scope];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-900 shadow-[0_40px_100px_-40px_rgba(10,25,47,.8)]">
      {/* App bar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-navy-950 px-4 py-3 sm:px-6">
        <span className="flex items-center gap-2 text-sm font-semibold text-white">
          <Cpu className="h-4 w-4 text-brand-cyan" /> Project Command Center
        </span>
        <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[10px] tracking-wider text-slate-400 uppercase">
          Site Feasibility & Yield Estimator
        </span>
        <span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-slate-400" aria-live="polite">
          {computing ? (
            <>
              <LoaderCircle className="h-3.5 w-3.5 animate-spin text-brand-cyan" /> Running model…
            </>
          ) : (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald" /> {report.id}
            </>
          )}
        </span>
      </div>

      <div className="grid lg:grid-cols-[340px_1fr]">
        {/* Controls */}
        <form
          className="space-y-7 border-b border-white/10 p-5 sm:p-6 lg:border-r lg:border-b-0"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Estimator inputs"
        >
          <fieldset>
            <legend className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase">
              <span className="font-mono text-brand-cyan">01</span> Region / terrain type
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {Object.values(TERRAINS).map((t) => {
                const active = t.id === terrain;
                return (
                  <label
                    key={t.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                      active
                        ? "border-brand-cyan/60 bg-brand-cyan/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/5"
                    }`}
                  >
                    <input
                      type="radio"
                      name="terrain"
                      value={t.id}
                      checked={active}
                      onChange={() => setTerrain(t.id)}
                      className="sr-only"
                    />
                    <Mountain className={`mt-0.5 h-4 w-4 shrink-0 ${active ? "text-brand-cyan" : "text-slate-500"}`} />
                    <span>
                      <span className={`block text-sm font-medium ${active ? "text-white" : "text-slate-300"}`}>{t.label}</span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-slate-500">{t.examples}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase">
              <span className="font-mono text-brand-cyan">02</span> Project scope
            </legend>
            <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-navy-950 p-1">
              {Object.values(SCOPES).map((s) => {
                const Icon = SCOPE_ICONS[s.id];
                const active = s.id === scope;
                return (
                  <label
                    key={s.id}
                    className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-lg px-1 py-2.5 text-center text-[11px] font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-cyan ${
                      active ? "bg-brand-cyan text-navy-950" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <input type="radio" name="scope" value={s.id} checked={active} onChange={() => changeScope(s.id)} className="sr-only" />
                    <Icon className="h-4 w-4" />
                    {s.label}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="flex w-full items-center justify-between text-xs font-semibold tracking-wide text-slate-300 uppercase">
              <span className="flex items-center gap-2">
                <span className="font-mono text-brand-cyan">03</span> {scopeCfg.scaleLabel}
              </span>
            </legend>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="range"
                min={scopeCfg.min}
                max={scopeCfg.max}
                step={scopeCfg.step}
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                aria-label={scopeCfg.scaleLabel}
                aria-valuetext={`${scale} ${scopeCfg.unit}`}
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/10 accent-brand-cyan"
              />
              <output className="min-w-[88px] rounded-lg border border-white/10 bg-navy-950 px-2.5 py-1.5 text-right font-mono text-sm text-white tabular-nums">
                {scale.toLocaleString()} <span className="text-xs text-slate-500">{scopeCfg.unit}</span>
              </output>
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-slate-600">
              <span>{scopeCfg.min.toLocaleString()}</span>
              <span>{scopeCfg.max.toLocaleString()}</span>
            </div>
          </fieldset>

          <p className="flex gap-2 rounded-lg border border-amber-400/20 bg-amber-400/5 p-3 text-[11px] leading-relaxed text-amber-200/80">
            <CircleExclamationPoint className="h-4 w-4 shrink-0 text-amber-300" />
            Simulated output from regional terrain models. Bankable reports require an on-site geophysical survey.
          </p>
        </form>

        {/* Output */}
        <div className="min-w-0 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex rounded-lg border border-white/10 bg-navy-950 p-1" role="tablist" aria-label="Estimator output">
              {(
                [
                  ["report", "Subsurface report", FileText],
                  ["dashboard", "Project dashboard", LayoutDashboard],
                ] as const
              ).map(([id, label, Icon]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                    tab === id ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {label}
                </button>
              ))}
            </div>
            <RiskBadge risk={report.risk} />
          </div>

          <div className={`mt-5 transition-opacity duration-300 ${computing ? "opacity-50" : "opacity-100"}`}>
            {tab === "report" ? <ReportView report={report} /> : <DashboardView report={report} />}
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-brand-emerald" />
              Covered by the Zero-Dry-Hole Guarantee Framework when survey-sited.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => downloadReport(report)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                <Download className="h-4 w-4" /> Download report
              </button>
              <button
                type="button"
                onClick={() =>
                  openAssessment({
                    projectType: SCOPE_TO_PROJECT[scope],
                    message: `From estimator ${report.id}: ${scopeCfg.label}, ${TERRAINS[terrain].label}, ${scale.toLocaleString()} ${scopeCfg.unit}. Recommended depth ${report.recommendedDepth} m, est. ${report.totalWeeks} weeks.`,
                  })
                }
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-cyan px-4 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300"
              >
                Validate this on-site <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function downloadReport(r: Report) {
  const lines = [
    "MACAPELLAR MULTI-DYNAMIC LIMITED — AquaGrid OS",
    "Site Feasibility & Yield Estimate (SIMULATED — not a field report)",
    "=".repeat(64),
    `Reference:            ${r.id}`,
    `Generated:            ${new Date().toISOString()}`,
    `Terrain:              ${r.terrain.label}`,
    `Scope:                ${r.scope.label} — ${r.scale.toLocaleString()} ${r.scope.unit}`,
    "",
    "SUBSURFACE",
    ...r.terrain.layers.map(
      (l) => `  ${String(l.from).padStart(3)}–${String(l.to).padEnd(4)} m  ${l.name.padEnd(24)} ${String(l.resistivity).padStart(5)} Ω·m${l.aquifer ? "  [aquifer]" : ""}`,
    ),
    `  Static water level: ${r.terrain.staticWaterLevel} m bgl`,
    "",
    "ESTIMATE",
    `  Recommended depth:  ${r.recommendedDepth} m (window ${r.depthRange[0]}–${r.depthRange[1]} m, screen ${r.screenInterval[0]}–${r.screenInterval[1]} m)`,
    `  Target formation:   ${r.targetLayer}`,
    `  Expected yield:     ${r.expectedYield[0]}–${r.expectedYield[1]} m³/h per borehole`,
    `  Strike probability: ${(r.strikeProbability * 100).toFixed(1)}% (regional baseline ${(r.regionalBaseline * 100).toFixed(1)}%)`,
    `  Site risk:          ${r.risk}`,
    "",
    `TIMELINE (${r.totalWeeks} weeks)`,
    ...r.timeline.map((p) => `  W${String(p.start).padStart(2)}–W${String(p.start + p.weeks).padEnd(3)} ${p.name}`),
    "",
    "RECOMMENDATIONS",
    ...r.recommendations.map((x) => `  • ${x}`),
    "",
    "Simulated from regional terrain models. Bankable reports require an on-site geophysical survey.",
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${r.id}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function RiskBadge({ risk }: { risk: Report["risk"] }) {
  const map = {
    Low: "bg-brand-emerald/10 text-brand-emerald ring-brand-emerald/30",
    Moderate: "bg-amber-400/10 text-amber-300 ring-amber-400/30",
    Elevated: "bg-rose-400/10 text-rose-300 ring-rose-400/30",
  } as const;
  return (
    <span className={`rounded-full px-2.5 py-1 font-mono text-[11px] ring-1 ${map[risk]}`}>Site risk · {risk}</span>
  );
}

function Stat({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
      <p className="text-[11px] text-slate-400">{label}</p>
      <p className={`mt-1 font-mono text-lg font-semibold tabular-nums ${accent ? "text-brand-emerald" : "text-white"}`}>{value}</p>
      {sub && <p className="mt-0.5 font-mono text-[10px] text-slate-500">{sub}</p>}
    </div>
  );
}

function ReportView({ report }: { report: Report }) {
  const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_260px]">
      <div className="rounded-xl border border-white/10 bg-navy-950/60 p-3">
        <SubsurfaceProfile report={report} />
      </div>
      <div className="grid grid-cols-2 gap-3 self-start xl:grid-cols-1">
        <Stat label="Recommended drilling depth" value={`${report.recommendedDepth} m`} sub={`Drilling window ${report.depthRange[0]}–${report.depthRange[1]} m`} />
        <Stat label="Target formation" value={report.targetLayer} />
        <Stat
          label="Expected yield / borehole"
          value={`${report.expectedYield[0]}–${report.expectedYield[1]} m³/h`}
          sub={`≈ ${report.dailyVolume.toLocaleString()} m³/day total`}
        />
        <Stat
          label="Strike probability (AquaGrid-sited)"
          value={pct(report.strikeProbability)}
          sub={`Regional baseline ${pct(report.regionalBaseline)}`}
          accent
        />
      </div>
      <div className="xl:col-span-2">
        <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase">
          <Sparkles className="h-3.5 w-3.5 text-brand-cyan" /> Model recommendations
        </p>
        <ul className="mt-3 space-y-2">
          {report.recommendations.map((r) => (
            <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-slate-300">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-cyan" />
              {r}
            </li>
          ))}
        </ul>
        {report.riskFactors.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {report.riskFactors.map((r) => (
              <span key={r} className="rounded-md bg-amber-400/10 px-2 py-1 text-[11px] text-amber-200/90">
                ⚠ {r}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function DashboardView({ report }: { report: Report }) {
  const total = report.totalWeeks;
  const ticks = Array.from({ length: Math.min(total, 12) + 1 }, (_, i) => Math.round((i / Math.min(total, 12)) * total));
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {report.kpis.map((k) => (
          <Stat key={k.label} label={k.label} value={k.value} sub={k.hint} />
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-navy-950/60 p-4">
        <div className="flex items-center justify-between">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-300 uppercase">
            <CalendarClock className="h-3.5 w-3.5 text-brand-cyan" /> Forecast timeline
          </p>
          <p className="font-mono text-xs text-white">
            {total} <span className="text-slate-500">weeks</span>
          </p>
        </div>

        <div className="mt-4 space-y-2.5">
          {report.timeline.map((p, i) => (
            <div key={p.name} className="grid grid-cols-[minmax(0,140px)_1fr] items-center gap-3 sm:grid-cols-[200px_1fr]">
              <p className="truncate text-xs text-slate-300" title={p.name}>
                {p.name}
              </p>
              <div className="relative h-6 rounded bg-white/[0.03]">
                <div
                  key={`${report.id}-${i}`}
                  className="animate-fade-up absolute inset-y-0 flex items-center rounded bg-gradient-to-r from-brand-cyan/80 to-brand-emerald/80 px-2 font-mono text-[10px] font-semibold text-navy-950"
                  style={{
                    left: `${(p.start / total) * 100}%`,
                    width: `${(p.weeks / total) * 100}%`,
                    animationDelay: `${i * 70}ms`,
                  }}
                >
                  <span className="truncate">{p.weeks}w</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-2 grid grid-cols-[minmax(0,140px)_1fr] gap-3 sm:grid-cols-[200px_1fr]">
          <span />
          <div className="relative h-4 font-mono text-[9px] text-slate-500">
            {ticks.map((t, i) => (
              <span key={i} className="absolute -translate-x-1/2" style={{ left: `${(t / total) * 100}%` }}>
                W{t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat label="Recommended depth" value={`${report.recommendedDepth} m`} />
        <Stat label="Strike probability" value={`${(report.strikeProbability * 100).toFixed(1)}%`} accent />
        <Stat label="Stakeholder reporting" value="Weekly" sub="Auto-generated PDF + portal" />
      </div>
    </div>
  );
}
