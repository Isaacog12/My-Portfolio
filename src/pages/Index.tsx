import SiteHeader from "@/components/Portfolio/SiteHeader";
import Hero from "@/components/Portfolio/Hero";
import Projects from "@/components/Portfolio/Projects";
import Skills from "@/components/Portfolio/Skills";
import Contact from "@/components/Portfolio/Contact";
import SiteFooter from "@/components/Portfolio/SiteFooter";
import { ArrowUpRight, Braces, Lightbulb, Workflow } from "lucide-react";

const Index = () => (
  <div className="min-h-dvh bg-[#080d18] text-white">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded focus:bg-cyan-300 focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-slate-950">Skip to content</a>
    <SiteHeader />
    <main id="main">
      <Hero />
      <section id="about" aria-labelledby="about-heading" className="section-shell">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:py-28">
          <div><p className="eyebrow">02 / A little about me</p><h2 id="about-heading" className="section-title mt-3">Curious by nature.<br /><span className="gradient-text">Builder by choice.</span></h2></div>
          <div><p className="text-lg leading-8 text-slate-300">I'm Ogbomo Isaac (Tife), a Computer Science graduate and full-stack developer in Nigeria. I enjoy building complete web products — from shaping the data and backend logic to crafting interfaces that feel clear and intuitive.</p><p className="mt-5 text-sm leading-7 text-slate-400">My work spans ticketing, campus mobility, education tools and blockchain-based verification. I care about solving practical problems and making software useful beyond the code editor.</p><div className="mt-8 grid gap-3 sm:grid-cols-3"><div className="about-value"><Braces size={19} /><span>End-to-end thinking</span></div><div className="about-value"><Lightbulb size={19} /><span>Practical problem-solving</span></div><div className="about-value"><Workflow size={19} /><span>Continuous learning</span></div></div><a href="#work" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 transition hover:text-white">See what I've built <ArrowUpRight size={16} /></a></div>
        </div>
      </section>
      <Projects />
      <Skills />
      <Contact />
    </main>
    <SiteFooter />
  </div>
);

export default Index;
