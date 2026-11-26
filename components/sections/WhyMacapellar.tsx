import { Code, Cpu, Drill, HardHat, LineChart, Plus, ShieldCheck, Truck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { metrics } from "@/lib/content";

const software = [
  { icon: Cpu, text: "Predictive aquifer models trained on regional resistivity data" },
  { icon: LineChart, text: "Live telemetry, forecasting and automated stakeholder reports" },
  { icon: Code, text: "Cloud-native platform with role-based client portal & API" },
];

const field = [
  { icon: Drill, text: "Owned rotary & DTH drilling rigs and geophysical instruments" },
  { icon: HardHat, text: "Hydrogeologists, geotechnical & structural engineers on staff" },
  { icon: Truck, text: "Mobilisation logistics run from the same digital board" },
];

export function WhyMacapellar() {
  return (
    <section id="why" className="relative isolate overflow-hidden bg-navy-900 py-24 sm:py-32">
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="absolute bottom-0 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,.14),transparent)]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="dark"
          eyebrow="Why Macapellar"
          title={
            <>
              Software that understands the ground. <span className="text-slate-500">Crews that execute on it.</span>
            </>
          }
          description="Pure software companies can't drill. Traditional contractors don't model. Macapellar owns both sides of the loop — so every metre drilled improves the model, and every model makes the next metre cheaper."
        />

        <div className="mt-16 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <p className="font-mono text-xs tracking-[0.14em] text-brand-cyan uppercase">Tech layer · AquaGrid OS</p>
            <ul className="mt-6 space-y-5">
              {software.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-4 text-sm text-slate-300">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-cyan/10 text-brand-cyan ring-1 ring-brand-cyan/20">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="pt-2">{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="flex items-center justify-center" aria-hidden="true">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-brand-cyan to-brand-emerald text-navy-950 shadow-[0_0_40px_rgba(0,180,216,.4)]">
              <Plus className="h-5 w-5" strokeWidth={3} />
            </span>
          </div>

          <Reveal delay={120} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
            <p className="font-mono text-xs tracking-[0.14em] text-brand-emerald uppercase">Field layer · Heavy execution</p>
            <ul className="mt-6 space-y-5">
              {field.map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-4 text-sm text-slate-300">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-emerald/10 text-brand-emerald ring-1 ring-brand-emerald/20">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="pt-2">{text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 80} className="bg-navy-900 p-6 sm:p-8">
              <dt className="text-sm font-medium text-slate-300">{m.label}</dt>
              <dd className="mt-3 font-mono text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                <span className="text-gradient">{m.value}</span>
              </dd>
              <dd className="mt-2 text-xs text-slate-500">{m.detail}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-brand-emerald" />
          Zero-Dry-Hole Guarantee Framework applies to boreholes sited by a Macapellar geophysical survey. Terms apply.
        </Reveal>
      </div>
    </section>
  );
}
