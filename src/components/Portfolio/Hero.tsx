import { ArrowDown, FileDown } from "lucide-react";
import { site } from "@/data/site";

const Hero = () => (
  <section
    id="top"
    aria-labelledby="hero-heading"
    className="border-b border-border"
  >
    <div className="mx-auto max-w-content px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        {site.name}
        <span aria-hidden="true" className="px-2">
          /
        </span>
        {site.shortName}
        <span aria-hidden="true" className="px-2">
          /
        </span>
        {site.location}
      </p>

      <h1
        id="hero-heading"
        className="mt-6 max-w-3xl text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
      >
        {site.statement}
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {site.stackLine}
      </p>

      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a
          href="#work"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent px-5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-strong"
        >
          View projects
          <ArrowDown aria-hidden="true" size={16} />
        </a>
        <a
          href="#contact"
          className="inline-flex min-h-11 items-center justify-center rounded border border-border px-5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
        >
          Contact
        </a>
        {site.cvUrl && (
          <a
            href={site.cvUrl}
            download={site.cvFileName}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded px-5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <FileDown aria-hidden="true" size={16} />
            Download CV
            <span className="sr-only">(PDF)</span>
          </a>
        )}
      </div>
    </div>
  </section>
);

export default Hero;
