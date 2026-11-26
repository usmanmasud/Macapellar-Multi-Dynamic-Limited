import { Reveal } from "./Reveal";

interface Props {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeading({ eyebrow, title, description, tone = "light", align = "center" }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p
        className={`inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] uppercase ${
          dark ? "text-brand-cyan" : "text-cyan-700"
        }`}
      >
        <span className="h-px w-6 bg-current opacity-60" />
        {eyebrow}
      </p>
      <h2
        className={`mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
          dark ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed text-pretty sm:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
