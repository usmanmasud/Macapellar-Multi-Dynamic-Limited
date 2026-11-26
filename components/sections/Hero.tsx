import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { AssessmentButton } from "@/components/assessment/AssessmentButton";
import { DashboardMockup } from "@/components/demo/DashboardMockup";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 pt-28 pb-20 sm:pt-36 lg:pb-28">
      {/* Backdrop */}
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 left-1/2 -z-10 h-[38rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,180,216,.22),transparent)]" />
      <div className="absolute top-1/2 -right-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(16,185,129,.14),transparent)]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="#platform"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pr-3 pl-1 text-xs font-medium text-slate-300 backdrop-blur transition hover:border-brand-cyan/40"
          >
            <span className="rounded-full bg-brand-emerald/15 px-2 py-0.5 font-mono text-[10px] tracking-wider text-brand-emerald uppercase">
              New
            </span>
            AquaGrid OS — live borehole telemetry & digital twins
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="mt-7 text-4xl font-extrabold tracking-tight text-balance text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.04]">
            Data-Driven <span className="text-gradient">Subsurface Intelligence</span> &amp; Smart Infrastructure.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-pretty text-slate-300 sm:text-lg">
            Macapellar Multi-Dynamic Limited combines geophysical groundwater mapping, precision borehole drilling,
            and cloud-based construction management to de-risk infrastructure projects from the ground up.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <AssessmentButton className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-cyan px-6 py-3.5 text-sm font-semibold text-navy-950 shadow-[0_10px_30px_-10px_rgba(0,180,216,.8)] transition hover:bg-cyan-300 sm:w-auto">
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </AssessmentButton>
            <Link
              href="#platform"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              <Play className="h-4 w-4 fill-current text-brand-emerald" />
              Explore Interactive Platform Demo
            </Link>
          </div>

          <dl className="mx-auto mt-10 flex max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-3 font-mono text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald" />
              <dt className="sr-only">Accuracy</dt>
              <dd>98.4% strike accuracy</dd>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-cyan" />
              <dt className="sr-only">Telemetry</dt>
              <dd>24/7 yield telemetry</dd>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
              <dt className="sr-only">Delivery</dt>
              <dd>40% faster delivery</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto mt-16 max-w-6xl lg:mt-20">
          <DashboardMockup />
        </div>
      </div>
    </section>
  );
}
