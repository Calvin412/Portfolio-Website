"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function NavLinks() {
  const [activeId, setActiveId] = useState(site.nav[0].href.slice(1));

  useEffect(() => {
    let frame = 0;

    function schedule() {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const marker = window.innerHeight * 0.35;
        let current = site.nav[0].href.slice(1);

        site.nav.forEach((item) => {
          const id = item.href.replace("#", "");
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= marker) {
            current = id;
          }
        });

        setActiveId(current);
      });
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
      {site.nav.map((item) => {
        const id = item.href.replace("#", "");
        const isActive = activeId === id;

        return (
          <Link
            key={item.href}
            href={`/${item.href}`}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
              isActive
                ? "bg-accent-soft text-foreground ring-1 ring-accent/30"
                : "text-muted hover:bg-surface hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
