/**
 * Site Feasibility & Yield Estimator — deterministic simulation engine.
 *
 * This is a front-end model for demonstration. It encodes typical
 * hydrogeological profiles for common West African terrain classes and turns
 * them into a subsurface report, drilling plan, timeline and KPI preview.
 * Real reports are produced from on-site VES/ERT survey data.
 */

export type TerrainId = "basement" | "sedimentary" | "coastal" | "semiarid" | "volcanic";
export type ScopeId = "borehole" | "survey" | "construction";

export interface Layer {
  name: string;
  from: number; // m below ground level
  to: number;
  resistivity: number; // apparent resistivity, Ω·m
  aquifer?: boolean;
}

export interface Terrain {
  id: TerrainId;
  label: string;
  short: string;
  examples: string;
  maxDepth: number;
  layers: Layer[];
  staticWaterLevel: number; // m bgl
  yieldRange: [number, number]; // m³/h per borehole
  targetAquifer: number; // index into this terrain's aquifer layers to target
  regionalSuccess: number; // baseline strike rate without targeting (0–1)
  drillRate: number; // metres per rig-day
  bearingCapacity: number; // kPa at founding depth
  foundation: string;
  risks: string[];
}

export const TERRAINS: Record<TerrainId, Terrain> = {
  basement: {
    id: "basement",
    label: "Crystalline Basement",
    short: "Basement",
    examples: "Granite/gneiss terrain — e.g. North-Central & South-West plateaus",
    maxDepth: 120,
    layers: [
      { name: "Lateritic topsoil", from: 0, to: 6, resistivity: 420 },
      { name: "Clayey saprolite", from: 6, to: 22, resistivity: 85 },
      { name: "Weathered basement", from: 22, to: 48, resistivity: 140, aquifer: true },
      { name: "Fractured bedrock", from: 48, to: 84, resistivity: 360, aquifer: true },
      { name: "Fresh basement", from: 84, to: 120, resistivity: 2400 },
    ],
    staticWaterLevel: 12,
    yieldRange: [0.8, 3.6],
    targetAquifer: 1,
    regionalSuccess: 0.62,
    drillRate: 38,
    bearingCapacity: 250,
    foundation: "Pad footings on lateritic crust at 1.5–2.0 m",
    risks: ["Discontinuous fracture aquifers", "Seasonal water-table drawdown"],
  },
  sedimentary: {
    id: "sedimentary",
    label: "Sedimentary Basin",
    short: "Sedimentary",
    examples: "Sandstone/shale sequences — e.g. Sokoto, Chad & Benue troughs",
    maxDepth: 180,
    layers: [
      { name: "Sandy topsoil", from: 0, to: 5, resistivity: 310 },
      { name: "Shale aquitard", from: 5, to: 38, resistivity: 22 },
      { name: "Upper sand aquifer", from: 38, to: 72, resistivity: 190, aquifer: true },
      { name: "Clay-shale band", from: 72, to: 98, resistivity: 30 },
      { name: "Confined sandstone", from: 98, to: 180, resistivity: 260, aquifer: true },
    ],
    staticWaterLevel: 28,
    yieldRange: [6, 24],
    targetAquifer: 1,
    regionalSuccess: 0.74,
    drillRate: 55,
    bearingCapacity: 180,
    foundation: "Raft or strip footings at 1.8 m; check shale swell potential",
    risks: ["Expansive shale at shallow depth", "Deeper drilling for confined aquifer"],
  },
  coastal: {
    id: "coastal",
    label: "Coastal Alluvial",
    short: "Coastal",
    examples: "Coastal plain sands & deltaic deposits — e.g. Lagos, Delta, Rivers",
    maxDepth: 140,
    layers: [
      { name: "Alluvial sand", from: 0, to: 8, resistivity: 180 },
      { name: "Peat / organic clay", from: 8, to: 21, resistivity: 12 },
      { name: "Coastal plain sands", from: 21, to: 62, resistivity: 520, aquifer: true },
      { name: "Marine clay", from: 62, to: 84, resistivity: 9 },
      { name: "Deep sand aquifer", from: 84, to: 140, resistivity: 340, aquifer: true },
    ],
    staticWaterLevel: 4,
    yieldRange: [8, 30],
    targetAquifer: 1,
    regionalSuccess: 0.8,
    drillRate: 62,
    bearingCapacity: 75,
    foundation: "Bored piles to dense sand (~22 m) — soft organic clay present",
    risks: ["Saline intrusion in shallow aquifer", "Low bearing capacity soils"],
  },
  semiarid: {
    id: "semiarid",
    label: "Semi-Arid Plateau",
    short: "Semi-Arid",
    examples: "Sahelian regolith over basement — e.g. far North-East & North-West",
    maxDepth: 160,
    layers: [
      { name: "Aeolian sand", from: 0, to: 10, resistivity: 650 },
      { name: "Calcrete hardpan", from: 10, to: 24, resistivity: 900 },
      { name: "Weathered regolith", from: 24, to: 62, resistivity: 120 },
      { name: "Fractured basement", from: 62, to: 118, resistivity: 420, aquifer: true },
      { name: "Fresh bedrock", from: 118, to: 160, resistivity: 3100 },
    ],
    staticWaterLevel: 46,
    yieldRange: [0.5, 4.2],
    targetAquifer: 0,
    regionalSuccess: 0.48,
    drillRate: 30,
    bearingCapacity: 300,
    foundation: "Shallow footings on calcrete at 1.2 m",
    risks: ["Deep static water level", "Low recharge — yield must be conserved"],
  },
  volcanic: {
    id: "volcanic",
    label: "Volcanic Highland",
    short: "Volcanic",
    examples: "Basaltic flows — e.g. Jos & Biu plateaus, Cameroon line",
    maxDepth: 150,
    layers: [
      { name: "Volcanic soil", from: 0, to: 5, resistivity: 210 },
      { name: "Weathered basalt", from: 5, to: 30, resistivity: 95 },
      { name: "Vesicular basalt", from: 30, to: 74, resistivity: 280, aquifer: true },
      { name: "Massive basalt", from: 74, to: 108, resistivity: 1800 },
      { name: "Inter-flow zone", from: 108, to: 150, resistivity: 340, aquifer: true },
    ],
    staticWaterLevel: 18,
    yieldRange: [3, 12],
    targetAquifer: 0,
    regionalSuccess: 0.66,
    drillRate: 34,
    bearingCapacity: 350,
    foundation: "Pad footings on weathered basalt at 1.5 m",
    risks: ["Hard massive basalt slows penetration", "Variable vesicle connectivity"],
  },
};

export interface ScopeConfig {
  id: ScopeId;
  label: string;
  scaleLabel: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  default: number;
}

export const SCOPES: Record<ScopeId, ScopeConfig> = {
  borehole: {
    id: "borehole",
    label: "Borehole Drilling",
    scaleLabel: "Number of boreholes",
    unit: "boreholes",
    min: 1,
    max: 24,
    step: 1,
    default: 4,
  },
  survey: {
    id: "survey",
    label: "Geophysical Survey",
    scaleLabel: "Survey area",
    unit: "ha",
    min: 5,
    max: 500,
    step: 5,
    default: 60,
  },
  construction: {
    id: "construction",
    label: "Full Building Construction",
    scaleLabel: "Gross floor area",
    unit: "m²",
    min: 250,
    max: 20000,
    step: 250,
    default: 2500,
  },
};

export interface Phase {
  name: string;
  start: number; // week offset
  weeks: number;
}

export interface Kpi {
  label: string;
  value: string;
  hint?: string;
}

export interface Report {
  id: string;
  terrain: Terrain;
  scope: ScopeConfig;
  scale: number;
  recommendedDepth: number;
  depthRange: [number, number]; // drilling window
  screenInterval: [number, number];
  targetLayer: string;
  expectedYield: [number, number];
  dailyVolume: number; // m³/day across all boreholes (or 1 for survey/construction)
  strikeProbability: number;
  regionalBaseline: number;
  timeline: Phase[];
  totalWeeks: number;
  risk: "Low" | "Moderate" | "Elevated";
  riskFactors: string[];
  recommendations: string[];
  kpis: Kpi[];
}

const round = (n: number, d = 1) => Math.round(n * 10 ** d) / 10 ** d;

function sequence(phases: Array<[string, number]>): Phase[] {
  let cursor = 0;
  return phases.map(([name, weeks], i) => {
    // Allow light overlap between consecutive phases for realism.
    const start = i === 0 ? 0 : Math.max(0, cursor - (weeks > 2 ? 1 : 0));
    cursor = start + weeks;
    return { name, start, weeks };
  });
}

function hashId(...parts: Array<string | number>): string {
  let h = 2166136261;
  for (const ch of parts.join("|")) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
}

export function estimate(terrainId: TerrainId, scopeId: ScopeId, scale: number): Report {
  const terrain = TERRAINS[terrainId];
  const scope = SCOPES[scopeId];
  const aquifers = terrain.layers.filter((l) => l.aquifer);
  const target = aquifers[Math.min(terrain.targetAquifer, aquifers.length - 1)];
  const thickness = target.to - target.from;

  const recommendedDepth = Math.round(target.from + thickness * (thickness > 60 ? 0.45 : 0.6));
  const depthRange: [number, number] = [
    Math.max(target.from + 4, recommendedDepth - 12),
    Math.min(target.to, recommendedDepth + 15),
  ];
  const screenInterval: [number, number] = [
    Math.max(target.from, terrain.staticWaterLevel + 6),
    recommendedDepth - 2,
  ];

  const [yMin, yMax] = terrain.yieldRange;
  const expectedYield: [number, number] = [round(yMin + (yMax - yMin) * 0.25), round(yMax * 0.92)];
  const boreholes = scopeId === "borehole" ? scale : 1;
  const midYield = (expectedYield[0] + expectedYield[1]) / 2;
  // 16 h/day pumping schedule.
  const dailyVolume = Math.round(midYield * 16 * boreholes);

  const strikeProbability = Math.min(
    0.992,
    terrain.regionalSuccess + (1 - terrain.regionalSuccess) * 0.94,
  );

  let phases: Array<[string, number]>;
  const riskFactors = [...terrain.risks];
  const recommendations: string[] = [];
  let kpis: Kpi[];

  if (scopeId === "borehole") {
    const rigs = Math.min(4, Math.ceil(scale / 5));
    const drillDays = (scale * recommendedDepth) / (terrain.drillRate * rigs);
    phases = [
      ["Mobilisation & permits", 1],
      ["VES / ERT geophysical survey", 1 + Math.ceil(scale / 8)],
      ["AquaGrid aquifer targeting", 1],
      ["Drilling & casing", Math.max(1, Math.ceil(drillDays / 6))],
      ["Pump test & water quality", 1 + Math.ceil(scale / 6)],
      ["Telemetry install & handover", 1],
    ];
    recommendations.push(
      `Drill to ${recommendedDepth} m targeting the ${target.name.toLowerCase()}.`,
      `Deploy ${rigs} rig${rigs > 1 ? "s" : ""} in parallel; install 6" uPVC casing with slotted screens across ${screenInterval[0]}–${screenInterval[1]} m.`,
      "Fit AquaGrid flow/level sensors for live yield and drawdown telemetry.",
    );
    kpis = [
      { label: "Boreholes", value: `${scale}`, hint: `${rigs} rig${rigs > 1 ? "s" : ""}` },
      { label: "Total metres", value: `${(scale * recommendedDepth).toLocaleString()} m` },
      { label: "Combined yield", value: `${dailyVolume.toLocaleString()} m³/d` },
      { label: "Telemetry nodes", value: `${scale * 2}` },
    ];
  } else if (scopeId === "survey") {
    const stations = Math.round(scale * 1.6 + 8);
    phases = [
      ["Desk study & satellite lineaments", 1],
      ["Field mobilisation", 1],
      ["VES / ERT data acquisition", 1 + Math.ceil(scale / 60)],
      ["Inversion & predictive modelling", 1 + Math.ceil(scale / 150)],
      ["Siting report & drill targets", 1],
    ];
    recommendations.push(
      `Acquire ~${stations} VES stations plus 2D ERT profiles across the ${scale} ha site.`,
      `Prioritise drill targets in the ${target.name.toLowerCase()} (${target.from}–${target.to} m).`,
      "Deliver ranked drill points with GPS coordinates and confidence scores.",
    );
    kpis = [
      { label: "Survey area", value: `${scale} ha` },
      { label: "VES stations", value: `${stations}` },
      { label: "ERT profiles", value: `${Math.max(2, Math.round(scale / 25))}` },
      { label: "Drill targets", value: `${Math.max(3, Math.round(scale / 15))}` },
    ];
  } else {
    const floors = Math.max(1, Math.min(8, Math.round(scale / 1200)));
    phases = [
      ["Geotechnical investigation", 2],
      ["Design, BIM & approvals", 3 + Math.ceil(scale / 5000)],
      ["Site prep & foundations", 2 + Math.ceil(scale / 2500)],
      ["Superstructure", 4 + Math.ceil(scale / 600)],
      ["MEP, water supply & finishes", 3 + Math.ceil(scale / 1200)],
      ["Commissioning & handover", 1],
    ];
    if (terrain.bearingCapacity < 120) riskFactors.unshift("Soft soils — deep foundations required");
    recommendations.push(
      `Foundation: ${terrain.foundation}.`,
      `Integrate an on-site borehole at ${recommendedDepth} m for construction and permanent water supply.`,
      "Track every milestone, RFI and materials delivery in the AquaGrid digital twin.",
    );
    kpis = [
      { label: "Floor area", value: `${scale.toLocaleString()} m²` },
      { label: "Indicative floors", value: `G+${floors - 1}` },
      { label: "Bearing capacity", value: `${terrain.bearingCapacity} kPa` },
      { label: "Supply borehole", value: `${recommendedDepth} m` },
    ];
  }

  const timeline = sequence(phases);
  const totalWeeks = Math.max(...timeline.map((p) => p.start + p.weeks));

  const riskScore =
    (1 - terrain.regionalSuccess) * 2 +
    (terrain.staticWaterLevel > 35 ? 0.4 : 0) +
    (terrain.bearingCapacity < 120 && scopeId === "construction" ? 0.5 : 0);
  const risk: Report["risk"] = riskScore < 0.65 ? "Low" : riskScore < 1 ? "Moderate" : "Elevated";

  return {
    id: `MCP-${scopeId.slice(0, 3).toUpperCase()}-${hashId(terrainId, scopeId, scale)}`,
    terrain,
    scope,
    scale,
    recommendedDepth,
    depthRange,
    screenInterval,
    targetLayer: target.name,
    expectedYield,
    dailyVolume,
    strikeProbability,
    regionalBaseline: terrain.regionalSuccess,
    timeline,
    totalWeeks,
    risk,
    riskFactors: riskFactors.slice(0, 3),
    recommendations,
    kpis,
  };
}
