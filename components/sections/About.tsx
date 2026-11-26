import { Compass, Leaf, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { fullAddress, site } from "@/lib/site";

const values = [
  {
    icon: Target,
    title: "Mission",
    text: "Make every infrastructure decision in Africa start from verified subsurface data — so water is found, foundations hold and budgets survive.",
  },
  {
    icon: Compass,
    title: "Approach",
    text: "Pair a proprietary GeoTech/ConTech platform with our own field crews. Each project feeds the model; the model de-risks the next project.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    text: "Yield-optimised abstraction, drawdown monitoring and right-sized foundations protect aquifers and cut embodied carbon.",
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-slate-200 bg-slate-50 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            align="left"
            eyebrow="About"
            title="A GeoTech & ConTech company, built from the ground up."
            description={
              <>
                {site.legalName} started as a drilling and construction contractor and saw the same problem on every
                site: decisions made without data. {site.product} is our answer — the operating system for what lies
                beneath, and everything built on top of it.
              </>
            }
          />
          <Reveal className="mt-8 rounded-xl border border-slate-200 bg-white p-5 font-mono text-xs leading-relaxed text-slate-600">
            <p>
              <span className="text-slate-400">entity</span> {site.legalName}
            </p>
            <p>
              <span className="text-slate-400">reg_no</span> {site.rcNumber}
            </p>
            <p>
              <span className="text-slate-400">hq</span> {fullAddress}
            </p>
            <p>
              <span className="text-slate-400">focus</span> GeoTech · ConTech · Water infrastructure
            </p>
          </Reveal>
        </div>

        <div className="space-y-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100}>
              <div className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition hover:shadow-lg hover:shadow-slate-900/5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-brand-cyan">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-navy-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
