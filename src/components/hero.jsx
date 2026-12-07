import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import HeroVisual from "@/components/hero-visual";
import MagneticLink from "@/components/magnetic-link";
import Reveal from "@/components/reveal";
import RotatingText from "@/components/rotating-text";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-16 sm:pb-28 lg:pt-24">
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-accent-soft/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-peach/25 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-muted backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {site.availability}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              {site.hero.eyebrow}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <h1 className="mt-4 text-balance text-4xl font-medium leading-[1.04] tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl">
              {site.hero.title}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 text-lg tracking-[-0.02em] text-foreground/80 sm:text-xl">
              I&apos;m a <RotatingText items={site.hero.roles} />
            </p>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted">
              {site.hero.description}
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <MagneticLink
                href="#work"
                className="bg-accent px-6 py-3 text-white hover:bg-accent/85"
              >
                View selected work
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticLink>
              <MagneticLink
                href={`mailto:${site.email}`}
                className="border border-line bg-surface px-6 py-3 text-foreground hover:bg-accent-soft"
              >
                <Mail size={15} />
                Get in touch
              </MagneticLink>
            </div>
          </Reveal>

          <Reveal delay={0.38}>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="transition-colors hover:text-foreground"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18} y={32}>
          <HeroVisual />
        </Reveal>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground lg:flex"
      >
        Scroll to explore
        <ArrowDown size={14} />
      </a>
    </section>
  );
}
