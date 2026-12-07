import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, ViewTransition } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import MagneticLink from "@/components/magnetic-link";
import PageTransition from "@/components/page-transition";
import ProjectVisual from "@/components/project-visual";
import { getAdjacentProject, getProjectBySlug, projects } from "@/data/projects";
import { site } from "@/data/site";
import Loading from "../../loading";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
    },
  };
}

export default function ProjectPage({ params }) {
  return (
    <Suspense fallback={<Loading />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}

async function ProjectPageContent({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const nextProject = getAdjacentProject(slug);

  return (
    <PageTransition>
      <main className="pt-12 sm:pt-16">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/#work"
              transitionTypes={["nav-back"]}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowLeft size={15} />
              Back to work
            </Link>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {project.category} · {project.year}
            </p>
          </div>

          <header className="mt-10 max-w-4xl">
            <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted sm:text-xl">{project.description}</p>
          </header>

          <div className="mt-12 aspect-16/10 overflow-hidden rounded-[1.75rem] border border-line sm:rounded-[2.5rem]">
            <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
              <div className="h-full w-full">
                <ProjectVisual visual={project.visual} />
              </div>
            </ViewTransition>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
            <div className="bg-background p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Role</p>
              <p className="mt-2 text-sm font-medium text-foreground">{project.role}</p>
            </div>
            <div className="bg-background p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Year</p>
              <p className="mt-2 text-sm font-medium text-foreground">{project.year}</p>
            </div>
            <div className="bg-background p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Stack</p>
              <p className="mt-2 text-sm font-medium text-foreground">{project.techStack.join(" · ")}</p>
            </div>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div className="space-y-12">
              <section>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Overview</p>
                <h2 className="mt-3 text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
                  The challenge
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-muted">{project.challenge}</p>
              </section>

              <section>
                <h2 className="text-2xl font-medium tracking-[-0.04em] sm:text-3xl">The approach</h2>
                <ol className="mt-6 space-y-4">
                  {project.approach.map((item, index) => (
                    <li key={item} className="flex gap-4 rounded-2xl border border-line bg-surface p-5">
                      <span className="text-sm font-medium text-accent">0{index + 1}</span>
                      <p className="text-sm leading-7 text-muted">{item}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <h2 className="text-2xl font-medium tracking-[-0.04em] sm:text-3xl">Visual placeholders</h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((visual, index) => (
                    <div
                      key={`${project.slug}-gallery-${index}`}
                      className="aspect-4/3 overflow-hidden rounded-2xl border border-line"
                    >
                      <ProjectVisual visual={visual} />
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Outcome</p>
                <div className="mt-6 space-y-5">
                  {project.results.map((result) => (
                    <div key={result.label} className="border-b border-line pb-5 last:border-0 last:pb-0">
                      <p className="text-3xl font-medium tracking-tighter text-foreground">
                        {result.value}
                      </p>
                      <p className="mt-1 text-xs text-muted">{result.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-line bg-accent-soft p-6 sm:p-7">
                <p className="text-sm font-medium text-foreground">Like this case study?</p>
                <p className="mt-2 text-sm leading-6 text-muted">
                  Placeholder links can be swapped for real live demos and repositories later.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <MagneticLink
                    href={project.links.live}
                    external={project.links.live.startsWith("http")}
                    className="border border-line bg-background px-4 py-2 text-xs text-foreground hover:bg-background/70"
                  >
                    Live demo
                    <ArrowUpRight size={14} />
                  </MagneticLink>
                  <MagneticLink
                    href={project.links.source}
                    external={project.links.source.startsWith("http")}
                    className="border border-line bg-background px-4 py-2 text-xs text-foreground hover:bg-background/70"
                  >
                    Source
                    <ArrowUpRight size={14} />
                  </MagneticLink>
                </div>
              </div>
            </aside>
          </div>
        </div>

        <section className="mt-24 border-t border-line bg-surface/40 py-16 sm:py-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Next project</p>
              <h2 className="mt-3 text-3xl font-medium tracking-tighter sm:text-4xl">
                {nextProject.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{nextProject.description}</p>
            </div>
            <MagneticLink
              href={`/projects/${nextProject.slug}`}
              className="self-start bg-accent px-6 py-3 text-white hover:bg-accent/85 sm:self-auto"
            >
              View case study
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticLink>
          </div>
        </section>

        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-12 sm:px-8 lg:px-12">
          <MagneticLink
            href={`mailto:${site.email}`}
            className="border border-line bg-surface px-6 py-3 text-foreground hover:bg-accent-soft"
          >
            Start a conversation
          </MagneticLink>
        </div>
      </main>
    </PageTransition>
  );
}
