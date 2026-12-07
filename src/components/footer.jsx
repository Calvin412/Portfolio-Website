import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-xs font-semibold text-white">
            {site.initials}
          </span>
          <div>
            <p className="text-sm font-medium tracking-[-0.02em]">{site.name}</p>
            <p className="text-xs text-muted">© {site.year} · Placeholder portfolio</p>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted" aria-label="Footer navigation">
          {site.nav.map((item) => (
            <Link key={item.href} href={`/${item.href}`} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/#home"
          className="inline-flex items-center gap-2 self-start text-xs text-muted transition-colors hover:text-foreground sm:self-auto"
        >
          Back to top
          <ArrowUp size={14} />
        </Link>
      </div>
    </footer>
  );
}
