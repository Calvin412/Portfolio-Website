"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CornerDownLeft, Search } from "lucide-react";
import { projects } from "@/data/projects";

const baseItems = [
  { label: "Home", href: "/", group: "Pages" },
  { label: "About", href: "/#about", group: "Sections" },
  { label: "Skills", href: "/#skills", group: "Sections" },
  { label: "Work", href: "/#work", group: "Sections" },
  { label: "Experience", href: "/#experience", group: "Sections" },
  { label: "Contact", href: "/#contact", group: "Sections" },
];

const projectItems = projects.map((project) => ({
  label: project.title,
  href: `/projects/${project.slug}`,
  group: project.category,
}));

const allItems = [...baseItems, ...projectItems];

function subscribeToPlatform() {
  return () => {};
}

function getPlatformSnapshot() {
  if (typeof navigator === "undefined") return "";
  return navigator.userAgentData?.platform || navigator.platform || navigator.userAgent;
}

function getServerPlatformSnapshot() {
  return "";
}

export default function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef(null);
  const resultsRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const platform = useSyncExternalStore(
    subscribeToPlatform,
    getPlatformSnapshot,
    getServerPlatformSnapshot,
  );
  const isMac = /mac|iphone|ipad|ipod/i.test(platform);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return allItems;
    return allItems.filter((item) =>
      `${item.label} ${item.group}`.toLowerCase().includes(normalized),
    );
  }, [query]);

  useEffect(() => {
    function handleKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") closePalette();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;

    function handlePointerDown(event) {
      if (dialogRef.current?.contains(event.target)) return;
      if (triggerRef.current?.contains(event.target)) return;
      setOpen(false);
      setQuery("");
      setActiveIndex(0);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  // Keep the keyboard-selected result visible inside the scrollable list.
  useEffect(() => {
    const list = resultsRef.current;
    const item = list?.children[activeIndex];
    if (!list || !item) return;

    const top = item.offsetTop;
    const bottom = top + item.offsetHeight;

    if (top < list.scrollTop) {
      list.scrollTop = top;
    } else if (bottom > list.scrollTop + list.clientHeight) {
      list.scrollTop = bottom - list.clientHeight;
    }
  }, [activeIndex, results.length]);

  function closePalette() {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }

  function goTo(item) {
    closePalette();
    router.push(item.href);
  }

  function handleInputKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, results.length - 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    }
    if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      goTo(results[activeIndex]);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="hidden h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-xs text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inline-flex"
        aria-label="Open command palette"
        aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
      >
        <Search size={14} />
        <span>Search</span>
        <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">
          {isMac ? "⌘ K" : "Ctrl K"}
        </kbd>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[240] flex items-start justify-center px-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[72px] bg-foreground/25 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              ref={dialogRef}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-line bg-background shadow-2xl"
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              data-lenis-prevent
            >
              <div className="flex items-center gap-3 border-b border-line px-5 py-4">
                <Search size={18} className="text-muted" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Search pages and projects..."
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
                  aria-label="Search pages and projects"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="command-results"
                  aria-activedescendant={results[activeIndex] ? `result-${activeIndex}` : undefined}
                />
                <button
                  type="button"
                  onClick={closePalette}
                  className="rounded-full border border-line px-2 py-1 text-[10px] text-muted hover:text-foreground"
                >
                  ESC
                </button>
              </div>

              <div
                ref={resultsRef}
                id="command-results"
                className="relative max-h-[50vh] overflow-y-auto overscroll-contain p-2"
                role="listbox"
                data-lenis-prevent
              >
                {results.length ? (
                  results.map((item, index) => (
                    <button
                      key={`${item.group}-${item.label}`}
                      id={`result-${index}`}
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => goTo(item)}
                      className={`flex w-full items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left transition-colors ${
                        index === activeIndex ? "bg-accent-soft text-foreground" : "text-muted hover:bg-surface"
                      }`}
                      role="option"
                      aria-selected={index === activeIndex}
                    >
                      <span>
                        <span className="block text-sm font-medium">{item.label}</span>
                        <span className="mt-0.5 block text-[11px] uppercase tracking-[0.14em] text-muted">
                          {item.group}
                        </span>
                      </span>
                      {index === activeIndex ? (
                        <CornerDownLeft size={15} className="text-accent" />
                      ) : (
                        <ArrowUpRight size={15} className="opacity-40" />
                      )}
                    </button>
                  ))
                ) : (
                  <p className="px-4 py-8 text-center text-sm text-muted">No matches found.</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
