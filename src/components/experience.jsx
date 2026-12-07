import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { site } from "@/data/site";

export default function Experience() {
  return (
    <section id="experience" className="border-y border-line bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            label="Experience"
            title="One year, two teams, real work"
            description="A snapshot of the internship work that shaped how I build, collaborate, and ship features."
          />
          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-wrap gap-2">
              <span className="rounded-full border border-line bg-background px-4 py-2 text-xs text-muted">
                1 year total
              </span>
              <span className="rounded-full border border-line bg-background px-4 py-2 text-xs text-muted">
                2 companies
              </span>
            </div>
          </Reveal>
        </div>

        <ol className="relative space-y-4">
          <div className="absolute bottom-8 left-6 top-8 w-px bg-line sm:left-7" aria-hidden="true" />

          {site.experience.map((item, index) => (
            <li
              key={item.company}
              className="relative rounded-3xl border border-line bg-background p-5 sm:p-7"
            >
              <Reveal delay={index * 0.08}>
                <div className="flex gap-5 sm:gap-6">
                  <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-background text-xs font-semibold text-accent sm:h-14 sm:w-14">
                    0{index + 1}
                  </span>

                  <div className="min-w-0 pt-1">
                    <h3 className="text-xl font-medium tracking-[-0.03em] sm:text-2xl">
                      {item.company}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">{item.role}</p>

                    <div
                      className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl border border-line bg-surface/60 p-4"
                      aria-label={`${item.start} to ${item.end}`}
                    >
                      <div
                        className="relative flex h-14 w-3 shrink-0 flex-col items-center py-1"
                        aria-hidden="true"
                      >
                        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                        <span className="mt-1 w-px flex-1 bg-accent/40" />
                        <span className="h-2.5 w-2.5 rounded-full border border-accent bg-background" />
                      </div>

                      <div className="grid min-w-[12rem] flex-1 grid-cols-2 gap-4">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                            From
                          </span>
                          <span className="mt-1 block text-sm font-medium text-foreground">
                            {item.start}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                            To
                          </span>
                          <span className="mt-1 block text-sm font-medium text-foreground">
                            {item.end}
                          </span>
                        </div>
                      </div>

                      <span className="rounded-full border border-line bg-background px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                        {item.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-7 text-muted">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-medium text-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
