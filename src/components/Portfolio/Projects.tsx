import { ArrowUpRight, Github, Globe2, Layers3, ShieldCheck, Ticket, GraduationCap, type LucideIcon } from "lucide-react";
import { compactProjects, featuredProjects, type Project } from "@/data/projects";

const projectIcons: LucideIcon[] = [Ticket, Globe2, ShieldCheck, GraduationCap];
const visualThemes = ["visual-cyan", "visual-violet", "visual-blue", "visual-amber"];

const ProjectLinks = ({ project }: { project: Project }) => {
  const links = [
    project.liveUrl && { href: project.liveUrl, label: "Live preview", icon: Globe2 },
    project.repoUrl && { href: project.repoUrl, label: "Source code", icon: Github },
  ].filter((link): link is { href: string; label: string; icon: LucideIcon } => Boolean(link));
  if (!links.length) return <span className="text-xs text-slate-500">Details available on request</span>;
  return <div className="flex flex-wrap gap-2">{links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="project-link"><link.icon size={14} />{link.label}<ArrowUpRight size={13} /></a>)}</div>;
};

const ProjectVisual = ({ index, name }: { index: number; name: string }) => {
  const Icon = projectIcons[index % projectIcons.length];
  return <div className={`project-visual ${visualThemes[index % visualThemes.length]}`}>
    <div className="flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[.2em] text-white/55">Featured project / {String(index + 1).padStart(2, "0")}</span><Layers3 size={17} className="text-white/50" /></div>
    <div className="visual-window">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3"><i className="window-dot bg-rose-300/80" /><i className="window-dot bg-amber-200/80" /><i className="window-dot bg-emerald-300/80" /><span className="ml-auto font-mono text-[9px] text-white/40">{name.toLowerCase().replaceAll(" ", "-")}.app</span></div>
      <div className="grid min-h-[145px] grid-cols-[1fr_auto] items-center gap-4 p-5">
        <div><div className="h-2 w-20 rounded-full bg-white/25" /><div className="mt-3 h-2 w-32 max-w-full rounded-full bg-white/15" /><div className="mt-2 h-2 w-24 rounded-full bg-white/10" /><div className="mt-5 flex gap-2"><span className="h-7 w-16 rounded-md bg-white/15" /><span className="h-7 w-10 rounded-md border border-white/15" /></div></div>
        <div className="grid h-20 w-20 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-2xl"><Icon size={35} strokeWidth={1.4} className="text-white/90" /></div>
      </div>
    </div>
    <span className="absolute bottom-5 right-6 font-mono text-[10px] tracking-widest text-white/45">DESIGNED TO SOLVE</span>
  </div>;
};

const Projects = () => (
  <section id="work" aria-labelledby="work-heading" className="section-shell">
    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="section-heading"><div><p className="eyebrow">01 / Selected work</p><h2 id="work-heading" className="section-title">Things I've <span className="gradient-text">built.</span></h2></div><p className="max-w-sm text-sm leading-7 text-slate-400">A selection of products and experiments — from ticketing and campus mobility to education and blockchain verification.</p></div>
      <div className="mt-14 grid gap-7 lg:grid-cols-2">
        {featuredProjects.map((project, index) => <article key={project.slug} className="project-card group">
          <ProjectVisual index={index} name={project.name} />
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-cyan-300/80">0{index + 1} / Case study</p><h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">{project.name}</h3></div><ArrowUpRight size={20} className="mt-1 shrink-0 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300" /></div>
            <p className="mt-4 text-sm leading-7 text-slate-400">{project.summary}</p>
            <div className="mt-5 rounded-xl border border-white/[.07] bg-white/[.025] p-4"><p className="font-mono text-[10px] uppercase tracking-[.16em] text-slate-500">What I worked on</p><ul className="mt-3 space-y-2">{project.built.slice(0, 3).map((item) => <li key={item} className="flex gap-2 text-xs leading-6 text-slate-300"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />{item}</li>)}</ul></div>
            <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((tech) => <span key={tech} className="tech-chip">{tech}</span>)}</div>
            <div className="mt-6 border-t border-white/[.08] pt-5"><ProjectLinks project={project} /></div>
          </div>
        </article>)}
      </div>
      <div className="mt-20"><div className="flex items-center gap-4"><h3 className="font-mono text-xs uppercase tracking-[.2em] text-slate-400">More experiments & builds</h3><span className="h-px flex-1 bg-white/10" /></div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{compactProjects.map((project, index) => <article key={project.slug} className="compact-project"><div className="flex items-center justify-between"><span className="font-mono text-[10px] text-slate-600">0{index + 5}</span><ArrowUpRight size={16} className="text-slate-600" /></div><h4 className="mt-5 text-lg font-semibold text-white">{project.name}</h4>{project.summary && <p className="mt-2 min-h-12 text-xs leading-6 text-slate-400">{project.summary}</p>}<p className="mt-4 font-mono text-[10px] leading-5 text-slate-500">{project.stack.join(" · ")}</p><div className="mt-5"><ProjectLinks project={project} /></div></article>)}</div>
      </div>
    </div>
  </section>
);

export default Projects;
