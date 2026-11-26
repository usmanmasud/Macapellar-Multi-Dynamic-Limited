import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main id="main">
        <header className="bg-navy-900 pt-32 pb-14">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="font-mono text-xs tracking-[0.16em] text-brand-cyan uppercase">Legal</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-white">{title}</h1>
            <p className="mt-3 font-mono text-xs text-slate-400">Last updated: {updated}</p>
          </div>
        </header>
        <article className="mx-auto max-w-3xl px-5 py-14 text-[15px] leading-relaxed text-slate-700 sm:px-8 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-navy-900 [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
