import Link from "next/link";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mcp-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00B4D8" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#mcp-g)" />
      {/* strata */}
      <path d="M5 11.5h22M5 17h22M5 22.5h22" stroke="#0A192F" strokeOpacity=".35" strokeWidth="1.4" />
      {/* bore line + droplet */}
      <path d="M16 5v15" stroke="#0A192F" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 19.5c1.9 2.3 2.9 3.9 2.9 5.1a2.9 2.9 0 1 1-5.8 0c0-1.2 1-2.8 2.9-5.1Z" fill="#fff" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const text = tone === "light" ? "text-white" : "text-navy-900";
  const sub = tone === "light" ? "text-slate-400" : "text-slate-500";
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Macapellar Multi-Dynamic Limited — home">
      <LogoMark className="h-8 w-8 shrink-0 transition-transform group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className={`text-[15px] font-bold tracking-tight ${text}`}>Macapellar</span>
        <span className={`mt-1 font-mono text-[9px] tracking-[0.18em] uppercase ${sub}`}>
          Multi-Dynamic Limited
        </span>
      </span>
    </Link>
  );
}
