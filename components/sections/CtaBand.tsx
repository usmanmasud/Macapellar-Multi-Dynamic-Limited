import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AssessmentButton } from "@/components/assessment/AssessmentButton";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="relative isolate overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-center sm:px-14 sm:py-20">
          <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="absolute -top-24 left-1/2 -z-10 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,180,216,.35),transparent)]" />
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
            Know what&apos;s underground before you commit capital.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            Book a site assessment and get a data-backed feasibility report, drilling plan and project timeline.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <AssessmentButton className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-cyan px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-cyan-300 sm:w-auto">
              Request a Site Assessment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </AssessmentButton>
            <Link
              href="/#platform"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/5 sm:w-auto"
            >
              Try the estimator
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
