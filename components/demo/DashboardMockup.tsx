"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Bell,
  CircleCheck,
  Gauge,
  Layers,
  LayoutDashboard,
  MapPin,
  Radar,
  Settings,
  Share2,
  TrendingUp,
} from "lucide-react";

type BoreholeId = "BH-01" | "BH-02" | "BH-03";

interface Borehole {
  id: BoreholeId;
  x: number;
  depth: number;
  drilled: number;
  baseYield: number;
  status: "Producing" | "Drilling";
  swl: number;
}

const BOREHOLES: Borehole[] = [
  { id: "BH-01", x: 135, depth: 72, drilled: 72, baseYield: 3.1, status: "Producing", swl: 12.4 },
  { id: "BH-02", x: 285, depth: 86, drilled: 86, baseYield: 2.4, status: "Producing", swl: 13.1 },
  { id: "BH-03", x: 425, depth: 64, drilled: 41, baseYield: 1.8, status: "Drilling", swl: 11.8 },
];

const LAYERS = [
  { name: "Laterite", to: 6, fill: "#9a6b4b", aquifer: false },
  { name: "Saprolite", to: 22, fill: "#8b7a63", aquifer: false },
  { name: "Weathered basement", to: 48, fill: "#0e7490", aquifer: true },
  { name: "Fractured bedrock", to: 84, fill: "#155e75", aquifer: true },
  { name: "Fresh basement", to: 110, fill: "#334155", aquifer: false },
];

const MILESTONES = [
  { name: "Geophysical survey · 18 VES stations", pct: 100, status: "Complete", date: "02 Oct" },
  { name: "Borehole drilling · 3 wells", pct: 76, status: "On track", date: "28 Nov" },
  { name: "Foundations & substructure", pct: 48, status: "On track", date: "19 Dec" },
  { name: "Superstructure · Block A", pct: 12, status: "Scheduled", date: "06 Feb" },
];

// SVG geometry
const W = 520;
const TOP = 26;
const MAX_D = 110;
const K = 1.95; // px per metre
const y = (d: number) => TOP + d * K;

function boundary(depth: number, i: number) {
  const amp = depth === 0 ? 1.2 : 2 + i * 0.8;
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 20) {
    const d = depth + amp * Math.sin(x / 68 + i * 1.7) + (depth ? amp * 0.5 * Math.sin(x / 23 + i) : 0);
    pts.push(`${x},${y(Math.max(0, d)).toFixed(1)}`);
  }
  return pts;
}

/** Deterministic seeded noise so SSR and first client render match. */
function seeded(i: number, seed: number) {
  const s = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

function initialSeries(base: number, seed: number) {
  return Array.from({ length: 36 }, (_, i) => +(base + (seeded(i, seed) - 0.5) * base * 0.16 + Math.sin(i / 5) * base * 0.05).toFixed(2));
}

export function DashboardMockup() {
  const [selected, setSelected] = useState<BoreholeId>("BH-01");
  const [series, setSeries] = useState<Record<BoreholeId, number[]>>(() => ({
    "BH-01": initialSeries(3.1, 1),
    "BH-02": initialSeries(2.4, 2),
    "BH-03": initialSeries(1.8, 3),
  }));
  const [drillDepth, setDrillDepth] = useState(41);

  // Live telemetry tick
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const t = setInterval(() => {
      setSeries((prev) => {
        const next = { ...prev };
        for (const bh of BOREHOLES) {
          const arr = prev[bh.id];
          const last = arr[arr.length - 1];
          const drift = (bh.baseYield - last) * 0.25;
          const v = Math.max(0.2, last + drift + (Math.random() - 0.5) * bh.baseYield * 0.08);
          next[bh.id] = [...arr.slice(1), +v.toFixed(2)];
        }
        return next;
      });
      setDrillDepth((d) => (d >= 63.8 ? 41 : +(d + 0.2).toFixed(1)));
    }, 1400);
    return () => clearInterval(t);
  }, []);

  const bh = BOREHOLES.find((b) => b.id === selected)!;
  const data = series[selected];
  const current = data[data.length - 1];
  const prev = data[data.length - 8];
  const delta = ((current - prev) / prev) * 100;

  const bands = useMemo(() => {
    const bounds = [0, ...LAYERS.map((l) => l.to)].map((d, i) => boundary(Math.min(d, MAX_D), i));
    return LAYERS.map((layer, i) => {
      const top = bounds[i];
      const bottom = [...bounds[i + 1]].reverse();
      return { ...layer, d: `M${top.join(" L")} L${bottom.join(" L")} Z` };
    });
  }, []);

  const spark = useMemo(() => {
    const max = Math.max(...data) * 1.08;
    const min = Math.min(...data) * 0.9;
    const pts = data.map((v, i) => [(i / (data.length - 1)) * 280, 70 - ((v - min) / (max - min)) * 64]);
    const line = pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ");
    return { line, area: `0,74 ${line} 280,74`, last: pts[pts.length - 1] };
  }, [data]);

  return (
    <div className="relative">
      {/* Floating callouts */}
      <div className="animate-float absolute top-24 -left-6 z-20 hidden items-center gap-3 rounded-xl border border-white/10 bg-navy-800/90 px-4 py-3 shadow-2xl backdrop-blur xl:flex">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-emerald/15">
          <CircleCheck className="h-4 w-4 text-brand-emerald" />
        </span>
        <div>
          <p className="text-xs font-semibold text-white">Aquifer strike confirmed</p>
          <p className="font-mono text-[11px] text-slate-400">BH-02 · fractured zone @ 86 m</p>
        </div>
      </div>
      <div
        className="animate-float absolute -right-6 bottom-28 z-20 hidden items-center gap-3 rounded-xl border border-white/10 bg-navy-800/90 px-4 py-3 shadow-2xl backdrop-blur xl:flex"
        style={{ animationDelay: "1.5s" }}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-cyan/15">
          <Share2 className="h-4 w-4 text-brand-cyan" />
        </span>
        <div>
          <p className="text-xs font-semibold text-white">Weekly report shared</p>
          <p className="font-mono text-[11px] text-slate-400">4 stakeholders · auto-generated</p>
        </div>
      </div>

      {/* Glow */}
      <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-b from-brand-cyan/40 via-white/5 to-brand-emerald/20 blur-sm" />

      <div
        className="overflow-hidden rounded-2xl border border-white/10 bg-navy-950/95 shadow-[0_40px_120px_-30px_rgba(0,180,216,.35)]"
        role="group"
        aria-label="AquaGrid OS dashboard showing aquifer depth profile, live borehole yield telemetry and construction milestones"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-white/5 bg-navy-900 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          </div>
          <div className="mx-auto hidden rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-400 sm:block">
            app.macapellar.com/command-center
          </div>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-brand-emerald uppercase sm:ml-0">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-emerald opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-emerald" />
            </span>
            Live
          </span>
        </div>

        <div className="flex">
          {/* Sidebar */}
          <aside className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-white/5 bg-navy-900/60 py-4 md:flex">
            {[LayoutDashboard, Layers, Radar, Activity, Bell, Settings].map((Icon, i) => (
              <span
                key={i}
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  i === 0 ? "bg-brand-cyan/15 text-brand-cyan" : "text-slate-500"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </aside>

          <div className="min-w-0 flex-1 p-3 sm:p-5">
            {/* Project header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 text-left">
                <p className="truncate text-sm font-semibold text-white">Site AG-0412 · Agro Hub Phase II</p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <MapPin className="h-3 w-3" /> 09.0820°N 07.4951°E · Basement complex
                </p>
              </div>
              <div className="flex rounded-lg border border-white/10 bg-white/5 p-0.5" role="tablist" aria-label="Select borehole">
                {BOREHOLES.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    role="tab"
                    aria-selected={selected === b.id}
                    onClick={() => setSelected(b.id)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                      selected === b.id ? "bg-brand-cyan text-navy-950" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {b.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 lg:grid-cols-5">
              {/* Aquifer depth profile */}
              <div className="rounded-xl border border-white/5 bg-navy-900/70 p-3 text-left lg:col-span-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <Layers className="h-3.5 w-3.5 text-brand-cyan" /> Aquifer depth profile
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">ERT inversion · RMS 2.1%</p>
                </div>
                <svg viewBox={`0 0 ${W + 40} ${y(MAX_D) + 6}`} className="h-auto w-full">
                  <defs>
                    <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <line x1="0" y1="0" x2="0" y2="6" stroke="#67e8f9" strokeOpacity=".22" strokeWidth="1.5" />
                    </pattern>
                    <linearGradient id="bh-glow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#00B4D8" />
                      <stop offset="1" stopColor="#10B981" />
                    </linearGradient>
                  </defs>

                  {bands.map((b) => (
                    <g key={b.name}>
                      <path d={b.d} fill={b.fill} fillOpacity={b.aquifer ? 0.55 : 0.42} />
                      {b.aquifer && <path d={b.d} fill="url(#hatch)" />}
                    </g>
                  ))}

                  {/* water table */}
                  <line x1="0" x2={W} y1={y(12.4)} y2={y(12.4)} stroke="#00B4D8" strokeWidth="1.2" strokeDasharray="6 6" className="animate-dash" />
                  <text x="6" y={y(12.4) - 4} className="fill-cyan-300 font-mono" fontSize="9">
                    SWL 12.4 m
                  </text>

                  {/* layer labels */}
                  {[
                    ["Laterite", 3],
                    ["Saprolite", 15],
                    ["Weathered basement", 36],
                    ["Fractured bedrock", 68],
                    ["Fresh basement", 99],
                  ].map(([label, d]) => (
                    <text key={label} x="8" y={y(d as number) + 3} className="fill-slate-300 font-mono" fontSize="9" opacity=".75">
                      {label}
                    </text>
                  ))}

                  {/* boreholes */}
                  {BOREHOLES.map((b) => {
                    const active = b.id === selected;
                    const depth = b.status === "Drilling" ? drillDepth : b.drilled;
                    return (
                      <g
                        key={b.id}
                        onClick={() => setSelected(b.id)}
                        className="cursor-pointer"
                        opacity={active ? 1 : 0.55}
                      >
                        <rect x={b.x - 14} y={TOP - 18} width="28" height={y(b.depth) - TOP + 30} fill="transparent" />
                        {b.status === "Drilling" && (
                          <line x1={b.x} x2={b.x} y1={y(depth)} y2={y(b.depth)} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="2 4" />
                        )}
                        <rect
                          x={b.x - (active ? 3 : 2)}
                          y={TOP}
                          width={active ? 6 : 4}
                          height={y(depth) - TOP}
                          rx="2"
                          fill={active ? "url(#bh-glow)" : "#cbd5e1"}
                          style={{ transition: "height 1.2s linear" }}
                        />
                        <polygon
                          points={`${b.x - 5},${y(depth)} ${b.x + 5},${y(depth)} ${b.x},${y(depth) + 7}`}
                          fill={active ? "#10B981" : "#cbd5e1"}
                        />
                        <rect x={b.x - 22} y={TOP - 20} width="44" height="14" rx="3" fill={active ? "#00B4D8" : "#1e293b"} />
                        <text x={b.x} y={TOP - 10} textAnchor="middle" fontSize="9" className={`font-mono ${active ? "fill-navy-950" : "fill-slate-300"}`} fontWeight="600">
                          {b.id}
                        </text>
                        <text x={b.x + 9} y={y(depth) + 4} fontSize="9" className="fill-white font-mono" fontWeight="600">
                          {depth.toFixed(b.status === "Drilling" ? 1 : 0)} m
                        </text>
                      </g>
                    );
                  })}

                  {/* depth axis */}
                  {[0, 20, 40, 60, 80, 100].map((d) => (
                    <g key={d}>
                      <line x1={W + 4} x2={W + 9} y1={y(d)} y2={y(d)} stroke="#475569" />
                      <text x={W + 12} y={y(d) + 3} fontSize="8.5" className="fill-slate-500 font-mono">
                        {d}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Telemetry */}
              <div className="flex flex-col rounded-xl border border-white/5 bg-navy-900/70 p-3 text-left lg:col-span-2">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <Activity className="h-3.5 w-3.5 text-brand-emerald" /> Yield telemetry
                  </p>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      bh.status === "Drilling" ? "bg-amber-400/10 text-amber-300" : "bg-brand-emerald/10 text-brand-emerald"
                    }`}
                  >
                    {bh.status === "Drilling" ? "AIR-LIFT TEST" : "PRODUCING"}
                  </span>
                </div>
                <div className="mt-3 flex items-end gap-2">
                  <p className="font-mono text-3xl font-semibold tracking-tight text-white tabular-nums">{current.toFixed(2)}</p>
                  <p className="pb-1 font-mono text-xs text-slate-400">m³/h</p>
                  <p className={`ml-auto flex items-center gap-1 pb-1 font-mono text-[11px] ${delta >= 0 ? "text-brand-emerald" : "text-rose-400"}`}>
                    <TrendingUp className={`h-3 w-3 ${delta < 0 ? "rotate-180" : ""}`} />
                    {delta >= 0 ? "+" : ""}
                    {delta.toFixed(1)}%
                  </p>
                </div>
                <svg viewBox="0 0 280 76" className="mt-2 h-20 w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#10B981" stopOpacity=".35" />
                      <stop offset="1" stopColor="#10B981" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[18, 38, 58].map((gy) => (
                    <line key={gy} x1="0" x2="280" y1={gy} y2={gy} stroke="#1e293b" strokeWidth="1" />
                  ))}
                  <polygon points={spark.area} fill="url(#spark-fill)" />
                  <polyline points={spark.line} fill="none" stroke="#10B981" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
                  <circle cx={spark.last[0]} cy={spark.last[1]} r="3" fill="#10B981" />
                </svg>
                <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-white/5 pt-3">
                  {[
                    ["Depth", `${bh.status === "Drilling" ? drillDepth.toFixed(1) : bh.depth} m`],
                    ["SWL", `${bh.swl} m`],
                    ["Drawdown", `${(current * 1.9).toFixed(1)} m`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[10px] text-slate-500">{k}</dt>
                      <dd className="font-mono text-xs font-medium text-slate-200 tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Milestones */}
              <div className="rounded-xl border border-white/5 bg-navy-900/70 p-3 text-left lg:col-span-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <Gauge className="h-3.5 w-3.5 text-brand-cyan" /> Construction milestones
                  </p>
                  <p className="font-mono text-[10px] text-slate-500">Forecast completion · 14 Mar · −9 days</p>
                </div>
                <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {MILESTONES.map((m) => (
                    <li key={m.name}>
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="truncate text-slate-300">{m.name}</span>
                        <span className="shrink-0 font-mono text-slate-500">{m.date}</span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                          <div
                            className={`h-full rounded-full ${
                              m.pct === 100 ? "bg-brand-emerald" : m.pct > 20 ? "bg-brand-cyan" : "bg-slate-500"
                            }`}
                            style={{ width: `${m.pct}%` }}
                          />
                        </div>
                        <span className="w-9 text-right font-mono text-[10px] text-slate-400 tabular-nums">{m.pct}%</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
