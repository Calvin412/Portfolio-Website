import Reveal from "@/components/reveal";
import SectionHeading from "@/components/section-heading";
import { site } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="border-y border-line bg-surface/40 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label={site.about.label}
          title={site.about.title}
          description="A concise snapshot of the experience and interests behind the work."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-accent-soft sm:rounded-[2.5rem]">
              <div className="absolute left-1/2 top-[18%] h-44 w-44 -translate-x-1/2 rounded-full bg-accent/30 blur-2xl" />
              <div className="absolute bottom-0 left-1/2 h-[58%] w-[72%] -translate-x-1/2 rounded-t-full border border-accent/35 bg-background/60" />
              <div className="absolute inset-x-6 top-6 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                <span>Profile</span>
                <span>Placeholder</span>
              </div>
              <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-line bg-background/70 p-4 backdrop-blur">
                <p className="text-sm font-medium tracking-[-0.02em]">{site.name}</p>
                <p className="mt-1 text-xs text-muted">{site.role}</p>
              </div>
            </div>
          </Reveal>

          <div>
            <div className="space-y-6 text-base leading-8 text-muted sm:text-lg">
              {site.about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 0.08}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-2">
                {site.about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-line bg-background px-4 py-2 text-sm text-foreground"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
              {site.stats.map((stat, index) => (
                <Reveal key={stat.label} delay={0.06 * index} className="bg-background p-5 sm:p-6">
                  <p className="text-2xl font-medium tracking-[-0.05em] text-foreground sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-muted">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
