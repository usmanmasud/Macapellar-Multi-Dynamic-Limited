import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Solutions } from "@/components/sections/Solutions";
import { Platform } from "@/components/sections/Platform";
import { WhyMacapellar } from "@/components/sections/WhyMacapellar";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { About } from "@/components/sections/About";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <TrustBar />
        <Solutions />
        <Platform />
        <WhyMacapellar />
        <CaseStudies />
        <About />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
