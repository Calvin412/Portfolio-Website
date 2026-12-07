import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CommandPalette from "@/components/command-palette";
import MagneticLink from "@/components/magnetic-link";
import NavLinks from "@/components/nav-links";
import MobileMenu from "@/components/mobile-menu";
import ThemeToggle from "@/components/theme-toggle";
import { site } from "@/data/site";

export default function Navigation() {
  return (
    <header
      className="sticky top-0 z-[150] border-b border-line/70 bg-background/75 backdrop-blur-xl"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`${site.name}, home`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-xs font-semibold text-white transition-transform duration-300 group-hover:rotate-12">
            {site.initials}
          </span>
          <span className="hidden text-sm font-semibold tracking-[-0.03em] sm:block">
            {site.name}
          </span>
        </Link>

        <NavLinks />

        <div className="flex items-center gap-2">
          <CommandPalette />
          <ThemeToggle />
          <MagneticLink
            href={`mailto:${site.email}`}
            className="hidden bg-accent px-5 py-2.5 text-white hover:bg-accent/85 md:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticLink>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
