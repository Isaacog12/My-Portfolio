import { Code2, Database, Globe2, Rocket } from "lucide-react";
import { skillGroups } from "@/data/site";

const icons = [Code2, Database, Globe2, Rocket];

const Skills = () => (
  <section id="skills" aria-labelledby="skills-heading" className="section-shell">
    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="section-heading"><div><p className="eyebrow">03 / My toolkit</p><h2 id="skills-heading" className="section-title">Tools I use to <span className="gradient-text">make it happen.</span></h2></div><p className="max-w-sm text-sm leading-7 text-slate-400">The technologies I work with to take an idea from its first schema to a polished, deployed product.</p></div>
      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => { const Icon = icons[index % icons.length]; return <article key={group.area} className="skill-card"><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-300/15 bg-cyan-300/[.07] text-cyan-200"><Icon size={21} /></span><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-slate-500">0{index + 1} / Expertise</p><h3 className="mt-1 text-lg font-semibold text-white">{group.area}</h3></div></div><div className="mt-6 flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="tech-chip">{item}</span>)}</div></article>; })}
      </div>
      <div className="mt-8 rounded-2xl border border-cyan-300/15 bg-gradient-to-r from-cyan-300/[.08] via-blue-500/[.05] to-violet-500/[.08] p-6 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-cyan-200">How I work</p><p className="mt-2 text-xl font-semibold text-white">Understand the problem. Build the solution. Ship it.</p></div><p className="mt-3 max-w-sm text-sm leading-6 text-slate-400 sm:mt-0">I enjoy working across the stack and connecting the technical details to the experience people actually use.</p></div>
    </div>
  </section>
);

export default Skills;
