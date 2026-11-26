/**
 * Marketing content. Metrics and case studies below are PLACEHOLDERS —
 * replace them with verified figures from your own project records before
 * launch. Reviewers and clients may ask for evidence behind every number.
 */

export const metrics = [
  { value: "98.4%", label: "Aquifer strike accuracy", detail: "Survey-guided drill targets that hit water" },
  { value: "40%", label: "Faster project delivery", detail: "vs. paper-based scheduling & reporting" },
  { value: "0", label: "Dry-hole guarantee framework", detail: "Re-drill at our cost on surveyed sites" },
  { value: "24/7", label: "Borehole telemetry", detail: "Yield, drawdown & pump health, live" },
] as const;

export const caseStudies = [
  {
    tag: "Borehole Drilling",
    title: "Peri-urban community water scheme",
    location: "Crystalline basement terrain",
    summary:
      "VES survey across 40 ha narrowed 11 candidate points to 4 high-confidence targets. All four boreholes struck fractured-bedrock aquifers on the first attempt.",
    stats: [
      { k: "Strike rate", v: "4 / 4" },
      { k: "Avg. depth", v: "76 m" },
      { k: "Yield", v: "2.9 m³/h" },
    ],
  },
  {
    tag: "Smart Project Management",
    title: "Agro-processing facility & water supply",
    location: "Sedimentary basin",
    summary:
      "Combined geotechnical investigation, a 140 m production borehole and a 3,200 m² processing hall — tracked end-to-end in an AquaGrid digital twin shared with investors.",
    stats: [
      { k: "Delivery", v: "−6 wks" },
      { k: "Floor area", v: "3,200 m²" },
      { k: "Yield", v: "18 m³/h" },
    ],
  },
  {
    tag: "Building Construction",
    title: "Mid-rise commercial block on soft soils",
    location: "Coastal alluvial plain",
    summary:
      "Cone penetration and borehole logs identified a dense sand layer at 22 m, informing a bored-pile design that removed 18% of the originally specified concrete volume.",
    stats: [
      { k: "Concrete saved", v: "18%" },
      { k: "Pile depth", v: "22 m" },
      { k: "Floors", v: "G+5" },
    ],
  },
] as const;
