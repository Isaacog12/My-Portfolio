import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

const SiteFooter = () => (
  <footer className="border-t border-white/[.08] bg-[#070b13]">
    <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div><p className="text-sm font-semibold text-white">{site.name} <span className="font-mono text-xs font-normal text-slate-500">/ {site.shortName}</span></p><p className="mt-1 font-mono text-[10px] text-slate-600">© {new Date().getFullYear()} · Crafted with React, TypeScript and Tailwind.</p></div>
      <a href="#top" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-white/10 px-4 text-xs text-slate-400 transition hover:border-cyan-300/40 hover:text-cyan-200">Back to top <ArrowUp size={14} /></a>
    </div>
  </footer>
);

export default SiteFooter;
