import { ArrowUpRight, FileDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { site } from "@/data/site";

const Contact = () => (
  <section id="contact" aria-labelledby="contact-heading" className="section-shell">
    <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="contact-panel relative overflow-hidden rounded-[2rem] p-7 sm:p-12 lg:p-16">
        <div className="contact-orb" aria-hidden="true" />
        <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div><p className="eyebrow text-cyan-200">04 / Let's work together</p><h2 id="contact-heading" className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-[-.04em] text-white sm:text-6xl">Have a good idea? <span className="gradient-text">Let's build it.</span></h2><p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">I'm open to technology roles, collaborations and interesting projects. Reach out and let's talk.</p><a href={`mailto:${site.email}`} className="primary-button mt-8 w-fit"><Mail size={16} /> {site.email} <ArrowUpRight size={16} /></a></div>
          <div className="flex flex-wrap gap-3 lg:max-w-[220px] lg:flex-col"><a className="contact-social" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>{site.linkedin && <a className="contact-social" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={15} /></a>}{site.cvUrl && <a className="contact-social" href={site.cvUrl} download={site.cvFileName}><FileDown size={17} /> Download CV <ArrowUpRight size={15} /></a>}<span className="flex items-center gap-2 px-3 py-2 text-xs text-slate-400"><MapPin size={15} /> {site.location}</span></div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
