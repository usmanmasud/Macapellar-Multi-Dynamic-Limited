import { Building, Droplets, Factory, Landmark, Sprout, Users } from "lucide-react";

const sectors = [
  { icon: Landmark, label: "State water agencies" },
  { icon: Users, label: "NGOs & development partners" },
  { icon: Sprout, label: "Agriculture & irrigation" },
  { icon: Factory, label: "Industrial estates" },
  { icon: Building, label: "Real-estate developers" },
  { icon: Droplets, label: "Community water schemes" },
];

export function TrustBar() {
  return (
    <section aria-label="Sectors we serve" className="border-b border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center font-mono text-xs tracking-[0.16em] text-slate-500 uppercase">
          Built for teams that can&apos;t afford a dry hole or a missed deadline
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {sectors.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 text-sm font-medium text-slate-500">
              <Icon className="h-4 w-4 text-slate-400" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
