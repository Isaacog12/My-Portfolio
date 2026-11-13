import { ArrowUpRight, Github } from "lucide-react";
import {
  compactProjects,
  featuredProjects,
  type Project,
} from "@/data/projects";

const stackTagClass =
  "rounded border border-border bg-surface px-2 py-1 font-mono text-[11px] leading-none text-muted";

const ProjectLinks = ({ project }: { project: Project }) => {
  const links = [
    project.liveUrl && { href: project.liveUrl, label: "Live site", external: true },
    project.repoUrl && { href: project.repoUrl, label: "Repository", external: true },
  ].filter((link): link is { href: string; label: string; external: boolean } =>
    Boolean(link),
  );

  if (links.length === 0) return null;

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded border border-border px-3.5 text-sm font-medium transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
          >
            {link.label === "Repository" ? (
              <Github aria-hidden="true" size={15} />
            ) : (
              <ArrowUpRight aria-hidden="true" size={15} />
            )}
            {link.label}
            <span className="sr-only"> for {project.name} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
};

const Projects = () => (
  <section id="work" aria-labelledby="work-heading" className="border-b border-border">
    <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            01 / Projects
          </p>
          <h2
            id="work-heading"
            className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Selected work
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-muted">
          Four case studies followed by five smaller builds. Each one lists the
          stack and where to see it running.
        </p>
      </div>

      <div className="mt-10">
        {featuredProjects.map((project, index) => (
          <article
            key={project.slug}
            aria-labelledby={`${project.slug}-heading`}
            className="border-t border-border py-10 first:pt-0"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-muted"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3
                    id={`${project.slug}-heading`}
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                  >
                    {project.name}
                  </h3>
                </div>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  {project.summary}
                </p>

                <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Problem
                </h4>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed sm:text-base">
                  {project.problem}
                </p>

                <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  What I built
                </h4>
                <ul className="mt-2 max-w-2xl list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-muted sm:text-base">
                  {project.built.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <dl className="text-sm">
                  <div className="border-t border-border py-4 first:border-t-0 first:pt-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      Role
                    </dt>
                    <dd className="mt-1.5 leading-relaxed">{project.role}</dd>
                  </div>
                  <div className="border-t border-border py-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                      Stack
                    </dt>
                    <dd className="mt-2">
                      <ul className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <li key={tech} className={stackTagClass}>
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>

                <div className="mt-2">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          02 / Also built
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {compactProjects.map((project, index) => (
            <li
              key={project.slug}
              className="flex flex-col gap-3 rounded border border-border bg-background p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-medium tracking-tight">{project.name}</h4>
                <span aria-hidden="true" className="font-mono text-[11px] text-muted">
                  {String(featuredProjects.length + index + 1).padStart(2, "0")}
                </span>
              </div>

              {project.summary && (
                <p className="text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>
              )}

              <p className="font-mono text-[11px] leading-relaxed text-muted">
                {project.stack.join(" · ")}
              </p>

              <div className="mt-auto pt-1">
                <ProjectLinks project={project} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Projects;
