import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { marqueeSkills, skillGroups } from "@/data/skills";

export default function Skills() {
  const marqueeItems = [...marqueeSkills, ...marqueeSkills];

  return (
    <section id="skills" className="overflow-hidden py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label="Toolkit"
          title="The tools I reach for"
          description="A practical stack for building products from interface to database."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.title} delay={groupIndex * 0.08}>
              <div className="group h-full rounded-3xl border border-line bg-surface p-6 transition-colors hover:bg-background sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-medium tracking-[-0.03em]">{group.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{group.description}</p>
                  </div>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-xs text-accent">
                    0{groupIndex + 1}
                  </span>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-accent-soft px-3 py-1.5 text-xs font-medium text-foreground transition-transform duration-300 group-hover:-translate-y-0.5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-16 border-y border-line py-5">
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
          {marqueeItems.map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className="flex items-center gap-8 text-sm font-medium uppercase tracking-[0.18em] text-muted"
              aria-hidden={index >= marqueeSkills.length ? "true" : undefined}
            >
              {skill}
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
