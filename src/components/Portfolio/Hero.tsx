import { ArrowDown, ArrowUpRight, FileDown, Github, Linkedin, Sparkles } from "lucide-react";
import { site } from "@/data/site";

const Hero = () => (
  <section id="top" aria-labelledby="hero-heading" className="hero-section relative overflow-hidden">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-glow hero-glow-one" aria-hidden="true" />
    <div className="hero-glow hero-glow-two" aria-hidden="true" />
    <div className="relative mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-8 lg:py-24">
      <div className="hero-copy relative z-10">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2 text-xs font-medium tracking-wide text-cyan-200">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          Open to opportunities · {site.location}
        </div>
        <p className="mb-5 font-mono text-xs uppercase tracking-[.24em] text-slate-400">Hello, I'm {site.shortName}</p>
        <h1 id="hero-heading" className="max-w-3xl text-[clamp(3.25rem,7vw,6.6rem)] font-semibold leading-[.98] tracking-[-.065em] text-white">
          Building ideas<br />into <span className="gradient-text">real products.</span>
        </h1>
        <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">{site.statement} {site.stackLine}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#work" className="primary-button"><span>Explore my work</span><ArrowDown size={16} /></a>
          <a href={`mailto:${site.email}`} className="secondary-button">Let's connect <ArrowUpRight size={16} /></a>
          {site.cvUrl && <a href={site.cvUrl} download={site.cvFileName} className="inline-flex min-h-12 items-center justify-center gap-2 px-3 text-sm font-medium text-slate-400 transition hover:text-white"><FileDown size={16} /> Download CV</a>}
        </div>
        <div className="mt-12 flex items-center gap-4 text-slate-500">
          <span className="font-mono text-[10px] uppercase tracking-[.2em]">Find me</span><span className="h-px w-10 bg-white/15" />
          <a aria-label="GitHub" href={site.github} target="_blank" rel="noopener noreferrer" className="social-icon"><Github size={18} /></a>
          {site.linkedin && <a aria-label="LinkedIn" href={site.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon"><Linkedin size={18} /></a>}
        </div>
      </div>

      <div className="hero-art relative mx-auto w-full max-w-[510px]">
        <div className="art-ring art-ring-one" aria-hidden="true" /><div className="art-ring art-ring-two" aria-hidden="true" />
        <div className="profile-panel relative z-10">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex gap-1.5"><i className="window-dot bg-rose-400" /><i className="window-dot bg-amber-300" /><i className="window-dot bg-emerald-400" /></div>
            <span className="font-mono text-[10px] tracking-wider text-slate-500">ABOUT_ME.tsx</span><Sparkles size={15} className="text-cyan-300" />
          </div>
          <div className="p-6 sm:p-8">
            <div className="flex items-center gap-5">
              <div className="avatar-monogram">OI<span>.</span></div>
              <div><p className="text-xl font-semibold text-white">Ogbomo Isaac</p><p className="mt-1 text-sm text-cyan-200">Full-stack developer</p><p className="mt-1 text-xs text-slate-500">Nigeria · {site.shortName}</p></div>
            </div>
            <div className="code-window mt-8 space-y-3 rounded-xl p-5 font-mono text-xs leading-relaxed sm:text-sm">
              <p><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</p>
              <p className="pl-4"><span className="code-cyan">focus</span>: <span className="code-green">"Building useful products"</span>,</p>
              <p className="pl-4"><span className="code-cyan">frontend</span>: <span className="code-green">"React + TypeScript"</span>,</p>
              <p className="pl-4"><span className="code-cyan">backend</span>: <span className="code-green">"Supabase + PostgreSQL"</span>,</p>
              <p className="pl-4"><span className="code-cyan">mindset</span>: <span className="code-green">"Learn. Build. Ship."</span></p>
              <p>{'}'};</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2"><span className="tech-chip">React</span><span className="tech-chip">TypeScript</span><span className="tech-chip">Supabase</span><span className="tech-chip">Tailwind</span></div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 px-5 py-3"><span className="font-mono text-[10px] text-slate-500">AVAILABLE FOR THE NEXT CHALLENGE</span><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" /></div>
        </div>
        <div className="floating-note floating-note-top"><span className="text-cyan-300">✳</span> Turning concepts into code</div>
        <div className="floating-note floating-note-bottom"><span className="text-emerald-300">↗</span> Full-stack · Product-minded</div>
      </div>
    </div>
    <div className="relative mx-auto flex max-w-7xl items-center gap-5 px-5 pb-8 sm:px-8"><span className="font-mono text-[10px] uppercase tracking-[.2em] text-slate-600">Scroll to explore</span><span className="h-px w-16 bg-gradient-to-r from-cyan-300/50 to-transparent" /></div>
  </section>
);

export default Hero;
