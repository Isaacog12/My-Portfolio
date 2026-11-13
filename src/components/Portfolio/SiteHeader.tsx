import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/data/site";

const navItems = [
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
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="flex min-h-11 items-center gap-2.5 rounded text-foreground"
          onClick={() => setMenuOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid h-7 w-7 place-items-center rounded-[3px] bg-foreground font-mono text-[11px] font-bold leading-none text-background"
          >
            OI
          </span>
          <span className="text-sm font-semibold tracking-tight">
            {site.name}
          </span>
          <span className="hidden font-mono text-xs text-muted sm:inline">
            / {site.shortName}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center rounded px-3 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={`mailto:${site.email}`}
          className="hidden min-h-11 items-center gap-1.5 rounded border border-border px-3.5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent md:flex"
        >
          Email
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>

        <button
          ref={menuButtonRef}
          type="button"
          className="grid h-11 w-11 place-items-center rounded border border-border text-foreground md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X aria-hidden="true" size={20} />
          ) : (
            <Menu aria-hidden="true" size={20} />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-content px-5 py-3 sm:px-8">
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-11 items-center justify-between border-b border-border py-2 text-base"
                  >
                    {item.label}
                    <span aria-hidden="true" className="font-mono text-xs text-muted">
                      &rarr;
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${site.email}`}
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex min-h-11 items-center justify-center rounded bg-accent px-4 text-sm font-medium text-accent-foreground"
            >
              Email me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
