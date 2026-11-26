import type { Report } from "@/lib/estimator";

const EARTH = ["#a16207", "#78716c", "#57534e", "#475569", "#334155"];
const AQUIFER = "#0891b2";

const W = 600;
const SECTION_W = 420;
const LOG_X = 452;
const LOG_W = 128;
const TOP = 24;
const H = 300;

/** Cross-section with drilled borehole + 1D resistivity log for an estimator report. */
export function SubsurfaceProfile({ report }: { report: Report }) {
  const { terrain, recommendedDepth, screenInterval } = report;
  const k = H / terrain.maxDepth;
  const y = (d: number) => TOP + d * k;
  const bx = SECTION_W * 0.62;

  // log10 resistivity → x in log panel (1 – 10 000 Ω·m)
  const rx = (r: number) => LOG_X + (Math.log10(Math.max(1, r)) / 4) * LOG_W;
  const logPath = terrain.layers
    .map((l, i) => `${i === 0 ? "M" : "L"}${rx(l.resistivity).toFixed(1)},${y(l.from).toFixed(1)} L${rx(l.resistivity).toFixed(1)},${y(l.to).toFixed(1)}`)
    .join(" ");

  const ticks = Array.from({ length: Math.floor(terrain.maxDepth / 20) + 1 }, (_, i) => i * 20);

  return (
    <svg
      viewBox={`0 0 ${W} ${TOP + H + 26}`}
      className="h-auto w-full"
      role="img"
      aria-label={`Simulated subsurface cross-section for ${terrain.label}. Recommended drilling depth ${recommendedDepth} metres targeting ${report.targetLayer}.`}
    >
      <defs>
        <pattern id="sp-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#a5f3fc" strokeOpacity=".28" strokeWidth="1.6" />
        </pattern>
        <pattern id="sp-screen" width="6" height="4" patternUnits="userSpaceOnUse">
          <rect width="6" height="4" fill="#10B981" />
          <rect y="1.5" width="6" height="1" fill="#052e1f" />
        </pattern>
        <linearGradient id="sp-bore" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2e8f0" />
          <stop offset="1" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      {/* Layers */}
      {terrain.layers.map((l, i) => (
        <g key={l.name}>
          <rect
            x="0"
            y={y(l.from)}
            width={SECTION_W}
            height={(l.to - l.from) * k}
            fill={l.aquifer ? AQUIFER : EARTH[i % EARTH.length]}
            fillOpacity={l.aquifer ? 0.5 : 0.38}
          />
          {l.aquifer && <rect x="0" y={y(l.from)} width={SECTION_W} height={(l.to - l.from) * k} fill="url(#sp-hatch)" />}
          <line x1="0" x2={SECTION_W} y1={y(l.to)} y2={y(l.to)} stroke="#0f172a" strokeOpacity=".5" />
          {(l.to - l.from) * k > 13 && (
            <text x="10" y={y(l.from) + Math.min(16, ((l.to - l.from) * k) / 2 + 4)} fontSize="10.5" className="font-mono" fill={l.aquifer ? "#cffafe" : "#e2e8f0"} fillOpacity=".9">
              {l.name}
              {l.aquifer ? "  ◆ aquifer" : ""}
            </text>
          )}
        </g>
      ))}

      {/* Surface */}
      <line x1="0" x2={SECTION_W} y1={TOP} y2={TOP} stroke="#a3e635" strokeOpacity=".7" strokeWidth="2" />

      {/* Static water level */}
      <line
        x1="0"
        x2={SECTION_W}
        y1={y(terrain.staticWaterLevel)}
        y2={y(terrain.staticWaterLevel)}
        stroke="#00B4D8"
        strokeWidth="1.4"
        strokeDasharray="6 6"
        className="animate-dash"
      />
      <text x={SECTION_W - 6} y={y(terrain.staticWaterLevel) - 5} textAnchor="end" fontSize="10" className="font-mono" fill="#67e8f9">
        ▽ SWL {terrain.staticWaterLevel} m
      </text>

      {/* Borehole (re-animates when report changes) */}
      <g key={report.id}>
        <rect className="animate-drill" x={bx - 5} y={TOP} width="10" height={recommendedDepth * k} fill="url(#sp-bore)" rx="1.5" />
        <rect
          className="animate-drill"
          x={bx - 5}
          y={y(screenInterval[0])}
          width="10"
          height={(screenInterval[1] - screenInterval[0]) * k}
          fill="url(#sp-screen)"
          style={{ animationDelay: "0.9s" }}
        />
        <circle cx={bx} cy={y(recommendedDepth)} r="5" fill="#10B981" className="animate-fade-up" style={{ animationDelay: "1.3s" }} />
        <g className="animate-fade-up" style={{ animationDelay: "1.3s" }}>
          <line x1={bx + 8} x2={bx + 30} y1={y(recommendedDepth)} y2={y(recommendedDepth)} stroke="#10B981" />
          <rect x={bx + 30} y={y(recommendedDepth) - 11} width="92" height="22" rx="4" fill="#052e1f" stroke="#10B981" strokeOpacity=".6" />
          <text x={bx + 76} y={y(recommendedDepth) + 4} textAnchor="middle" fontSize="11" fontWeight="600" className="font-mono" fill="#6ee7b7">
            TD {recommendedDepth} m
          </text>
        </g>
        {/* rig */}
        <path d={`M${bx - 12},${TOP} L${bx},${TOP - 20} L${bx + 12},${TOP} Z`} fill="none" stroke="#e2e8f0" strokeWidth="1.5" />
      </g>

      {/* Depth axis */}
      {ticks.map((d) => (
        <g key={d}>
          <line x1={SECTION_W} x2={SECTION_W + 6} y1={y(d)} y2={y(d)} stroke="#64748b" />
          <text x={SECTION_W + 9} y={y(d) + 3.5} fontSize="9.5" className="font-mono" fill="#94a3b8">
            {d}
          </text>
        </g>
      ))}

      {/* Resistivity log */}
      <rect x={LOG_X} y={TOP} width={LOG_W} height={H} fill="#0b1628" stroke="#1e293b" />
      {[1, 2, 3].map((p) => (
        <line key={p} x1={LOG_X + (p / 4) * LOG_W} x2={LOG_X + (p / 4) * LOG_W} y1={TOP} y2={TOP + H} stroke="#1e293b" />
      ))}
      <path d={logPath} fill="none" stroke="#00B4D8" strokeWidth="2" strokeLinejoin="round" style={{ transition: "d .6s ease" }} />
      <text x={LOG_X} y={TOP - 8} fontSize="9.5" className="font-mono" fill="#94a3b8">
        ρa (Ω·m, log)
      </text>
      {["1", "10", "100", "1k", "10k"].map((t, i) => (
        <text key={t} x={LOG_X + (i / 4) * LOG_W} y={TOP + H + 14} fontSize="8.5" textAnchor="middle" className="font-mono" fill="#64748b">
          {t}
        </text>
      ))}
      <text x="0" y={TOP + H + 18} fontSize="9.5" className="font-mono" fill="#64748b">
        Depth (m bgl) · simulated profile
      </text>
    </svg>
  );
}
