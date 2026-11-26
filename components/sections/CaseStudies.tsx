import { ArrowUpRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { caseStudies } from "@/lib/content";

export function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Case studies"
          title="Evidence from the field."
          description="How survey data, telemetry and a shared digital twin changed outcomes on real sites."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} as="article" className="group flex">
              <div className="flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-cyan-50 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-700">
                    {c.tag}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-slate-300 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-600" />
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-navy-900">{c.title}</h3>
                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5" /> {c.location}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">{c.summary}</p>
                <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
                  {c.stats.map((s) => (
                    <div key={s.k}>
                      <dt className="text-[11px] text-slate-500">{s.k}</dt>
                      <dd className="mt-1 font-mono text-base font-semibold text-navy-900">{s.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
