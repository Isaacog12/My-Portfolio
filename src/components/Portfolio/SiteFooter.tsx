import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

const SiteFooter = () => (
  <footer className="border-t border-border bg-surface">
    <div className="mx-auto flex max-w-content flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">
          {site.name}{" "}
          <span className="font-mono text-xs font-normal text-muted">
            ({site.shortName})
          </span>
        </p>
        <p className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} · Built with React, TypeScript and
          Tailwind.
        </p>
      </div>

      <a
        href="#top"
        className="inline-flex min-h-11 w-fit items-center gap-2 rounded text-sm text-muted transition-colors hover:text-foreground"
      >
        Back to top
        <ArrowUp aria-hidden="true" size={15} />
      </a>
    </div>
  </footer>
);

export default SiteFooter;
