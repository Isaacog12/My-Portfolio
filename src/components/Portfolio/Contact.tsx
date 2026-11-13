import { ArrowUpRight, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

const linkClass =
  "flex min-h-11 items-center justify-between gap-3 rounded border border-border px-4 text-sm font-medium transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent";

const Contact = () => (
  <section id="contact" aria-labelledby="contact-heading">
    <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            04 / Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Get in touch
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Hiring, contracting or need a product built? Email is the fastest
            way to reach me and I reply from there.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-7 inline-flex min-h-11 items-center gap-2.5 break-all text-lg font-medium text-accent underline decoration-accent/40 decoration-1 underline-offset-4 transition-colors hover:decoration-accent sm:text-2xl"
          >
            <Mail aria-hidden="true" size={20} className="shrink-0" />
            {site.email}
          </a>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Based in {site.location}
          </p>
        </div>

        <div className="lg:col-span-5">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Elsewhere
          </h3>
          <ul className="mt-3 space-y-2">
            <li>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                <span className="flex items-center gap-2.5">
                  <Github aria-hidden="true" size={16} />
                  GitHub
                </span>
                <ArrowUpRight aria-hidden="true" size={15} className="text-muted" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            {site.linkedin && (
              <li>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin aria-hidden="true" size={16} />
                    LinkedIn
                  </span>
                  <ArrowUpRight aria-hidden="true" size={15} className="text-muted" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            )}
            {site.cvUrl && (
              <li>
                <a href={site.cvUrl} download={site.cvFileName} className={linkClass}>
                  <span className="flex items-center gap-2.5">
                    <FileDown aria-hidden="true" size={16} />
                    Download CV
                  </span>
                  <span className="font-mono text-[11px] text-muted">PDF</span>
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
