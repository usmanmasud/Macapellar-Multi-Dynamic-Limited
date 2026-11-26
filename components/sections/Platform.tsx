import { Cloud, Cpu, Database, Satellite } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Estimator } from "@/components/demo/Estimator";

const stack = [
  { icon: Satellite, title: "Capture", text: "VES/ERT surveys, drill logs, IoT sensors and site imagery stream in from the field." },
  { icon: Database, title: "Model", text: "A geospatial data lake of terrain profiles trains our aquifer-prediction models." },
  { icon: Cpu, title: "Decide", text: "Drill targets, foundation designs and schedules are generated with confidence scores." },
  { icon: Cloud, title: "Share", text: "Clients, funders and regulators see the same live digital twin in the cloud portal." },
];

export function Platform() {
  return (
    <section id="platform" className="relative scroll-mt-16 overflow-hidden bg-slate-50 py-24 sm:py-32">
      <div className="bg-grid-light absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="AquaGrid OS · Interactive demo"
          title={
            <>
              Feasibility in seconds, <span className="text-gradient">not site visits.</span>
            </>
          }
          description="Pick a terrain, a scope and a scale. The same engine our engineers use to scope projects generates a simulated subsurface report, drilling depth, timeline and project dashboard — live."
        />

        <Reveal className="mt-14">
          <Estimator />
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-brand-cyan">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs text-slate-400">0{i + 1}</span>
                <h3 className="font-semibold text-navy-900">{title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
