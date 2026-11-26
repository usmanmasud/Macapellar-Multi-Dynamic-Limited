"use client";

import { useState } from "react";
import { ArrowRight, Building, Check, Drill, LayoutDashboard, Radar, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { useAssessment } from "@/components/assessment/AssessmentProvider";
import type { AssessmentInput } from "@/lib/validation";

interface Pillar {
  id: string;
  icon: LucideIcon;
  title: string;
  blurb: string;
  module: string;
  accent: string;
  capabilities: string[];
  outputs: string[];
  projectType: AssessmentInput["projectType"];
  cta: string;
}

const pillars: Pillar[] = [
  {
    id: "hydro",
    icon: Radar,
    title: "Hydrogeological Investigation",
    blurb:
      "Subsurface geophysical surveys, aquifer mapping and resistivity analysis powered by predictive modelling.",
    module: "AquaGrid · Survey",
    accent: "from-cyan-500/15 to-cyan-500/0 text-cyan-600",
    capabilities: [
      "Vertical Electrical Sounding (VES) & 2D Electrical Resistivity Tomography",
      "Satellite lineament & remote-sensing pre-screening",
      "Inversion modelling with ranked drill targets and confidence scores",
      "Water-quality risk mapping (salinity, iron, nitrates)",
    ],
    outputs: ["Resistivity sections", "Aquifer depth maps", "GPS drill targets", "PDF siting report"],
    projectType: "Geophysical Survey",
    cta: "Scope a groundwater survey",
  },
  {
    id: "drill",
    icon: Drill,
    title: "Precision Borehole Drilling",
    blurb:
      "Automated drilling logistics, real-time depth/flow-rate logging and sustainable water-yield optimisation.",
    module: "AquaGrid · Telemetry",
    accent: "from-emerald-500/15 to-emerald-500/0 text-emerald-600",
    capabilities: [
      "Rotary & DTH rigs dispatched from a live logistics board",
      "Lithology, penetration rate and depth logged per metre",
      "Step-drawdown & constant-rate pump testing",
      "IoT flow, level and pump-health sensors after handover",
    ],
    outputs: ["Drill logs", "Pump-test curves", "Live yield dashboard", "Abstraction alerts"],
    projectType: "Borehole Drilling",
    cta: "Plan a borehole programme",
  },
  {
    id: "pm",
    icon: LayoutDashboard,
    title: "Smart Project Management",
    blurb:
      "End-to-end digital-twin tracking, resource allocation, timeline forecasting and transparent stakeholder reporting.",
    module: "AquaGrid · Command Center",
    accent: "from-sky-500/15 to-sky-500/0 text-sky-600",
    capabilities: [
      "Digital twin of every site: survey, drilling and build in one model",
      "Crew, rig and materials allocation with conflict detection",
      "Timeline forecasting from live progress data",
      "Automated weekly reports for funders and stakeholders",
    ],
    outputs: ["Gantt & S-curves", "Geo-tagged site photos", "Budget burn", "Stakeholder portal"],
    projectType: "Smart Project Management",
    cta: "Set up a project command center",
  },
  {
    id: "build",
    icon: Building,
    title: "Building Construction",
    blurb:
      "Modern structural engineering and commercial/residential construction backed by rigorous geotechnical data.",
    module: "AquaGrid · Build",
    accent: "from-indigo-500/15 to-indigo-500/0 text-indigo-600",
    capabilities: [
      "Geotechnical investigation drives foundation design",
      "Structural design, BIM coordination & approvals",
      "Commercial, residential and industrial delivery",
      "Integrated on-site water supply from day one",
    ],
    outputs: ["Soil test reports", "Foundation designs", "BIM models", "QA/QC checklists"],
    projectType: "Full Building Construction",
    cta: "Start a construction project",
  },
];

export function Solutions() {
  const [active, setActive] = useState(pillars[0].id);
  const { openAssessment } = useAssessment();
  const current = pillars.find((p) => p.id === active)!;

  return (
    <section id="solutions" className="relative scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Solutions"
          title={
            <>
              Four pillars. <span className="text-slate-400">One subsurface-to-skyline platform.</span>
            </>
          }
          description="Every engagement starts with data. Our field teams capture it, AquaGrid OS models it, and every decision — where to drill, how deep to found, when to pour — is made on evidence."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" role="tablist" aria-label="Solutions">
          {pillars.map((p, i) => {
            const isActive = p.id === active;
            const Icon = p.icon;
            return (
              <Reveal key={p.id} delay={i * 80}>
                <button
                  type="button"
                  role="tab"
                  id={`tab-${p.id}`}
                  aria-selected={isActive}
                  aria-controls="solution-panel"
                  onClick={() => setActive(p.id)}
                  onMouseEnter={() => setActive(p.id)}
                  className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border p-6 text-left transition duration-300 ${
                    isActive
                      ? "-translate-y-1 border-brand-cyan/50 bg-white shadow-xl shadow-cyan-900/5 ring-1 ring-brand-cyan/30"
                      : "border-slate-200 bg-slate-50/60 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-lg"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${p.accent} ring-1 ring-slate-900/5`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-5 font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                    0{i + 1} · {p.module}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold tracking-tight text-navy-900">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.blurb}</p>
                  <span
                    className={`mt-5 inline-flex items-center gap-1 text-sm font-semibold transition ${
                      isActive ? "text-cyan-700" : "text-slate-400 group-hover:text-slate-600"
                    }`}
                  >
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span
                    className={`absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-brand-cyan to-brand-emerald transition-transform duration-500 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Detail panel */}
        <div
          id="solution-panel"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          key={current.id}
          className="animate-fade-up mt-6 grid gap-8 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 sm:p-8 lg:grid-cols-5"
        >
          <div className="lg:col-span-3">
            <p className="font-mono text-xs tracking-wider text-cyan-700 uppercase">Capabilities</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {current.capabilities.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-emerald/10">
                    <Check className="h-3 w-3 text-brand-emerald" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-6 lg:col-span-2 lg:border-l lg:border-slate-200 lg:pl-8">
            <div>
              <p className="font-mono text-xs tracking-wider text-slate-500 uppercase">Data delivered in AquaGrid</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {current.outputs.map((o) => (
                  <li
                    key={o}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-700"
                  >
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => openAssessment({ projectType: current.projectType })}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 sm:w-auto sm:self-start"
            >
              {current.cta} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
