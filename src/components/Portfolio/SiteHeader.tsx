import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const SiteHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex min-h-11 items-center gap-3" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">OI<span>.</span></span>
          <span className="text-sm font-semibold tracking-tight text-white">{site.name}<span className="ml-2 font-mono text-xs font-normal text-slate-500">/ {site.shortName}</span></span>
        </a>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => <li key={item.href}><a href={item.href} className="nav-link">{item.label}</a></li>)}
          </ul>
        </nav>
        <a href={`mailto:${site.email}`} className="hidden min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-white transition hover:border-cyan-300/60 hover:bg-cyan-300/10 md:inline-flex">
          Let's talk <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <button ref={menuButtonRef} type="button" className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white md:hidden" aria-expanded={menuOpen} aria-controls="mobile-nav" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && <div id="mobile-nav" className="border-t border-white/10 bg-[#080d18] md:hidden"><nav aria-label="Mobile" className="mx-auto max-w-7xl px-5 py-4 sm:px-8"><ul>{navItems.map((item) => <li key={item.href}><a href={item.href} onClick={() => setMenuOpen(false)} className="flex min-h-12 items-center justify-between border-b border-white/10 text-sm text-slate-300">{item.label}<span aria-hidden="true">↗</span></a></li>)}</ul><a href={`mailto:${site.email}`} onClick={() => setMenuOpen(false)} className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-cyan-300 px-4 text-sm font-semibold text-slate-950">Email me</a></nav></div>}
    </header>
  );
};

export default SiteHeader;
