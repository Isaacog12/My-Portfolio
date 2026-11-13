import { skillGroups } from "@/data/site";

const Skills = () => (
  <section id="skills" aria-labelledby="skills-heading" className="border-b border-border">
    <div className="mx-auto max-w-content px-5 py-16 sm:px-8 sm:py-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        03 / Skills
      </p>
      <h2
        id="skills-heading"
        className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        Stack, by area
      </h2>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        Tools I reach for when building and shipping a product.
      </p>

      <dl className="mt-8 border-t border-border">
        {skillGroups.map((group) => (
          <div
            key={group.area}
            className="grid gap-2 border-b border-border py-5 sm:grid-cols-[11rem_1fr] sm:gap-8"
          >
            <dt className="font-mono text-[11px] uppercase leading-6 tracking-[0.12em] text-muted sm:text-xs">
              {group.area}
            </dt>
            <dd className="text-sm leading-6 sm:text-[15px]">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
