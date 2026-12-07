"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  ViewTransition,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProjectVisual from "@/components/project-visual";
import SectionHeading from "@/components/section-heading";
import { cn } from "@/lib/utils";

function subscribeResize(callback) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getWindowWidth() {
  return window.innerWidth;
}

function getServerWindowWidth() {
  return 1024;
}

function circularOffset(index, active, length) {
  let offset = index - active;
  if (offset > length / 2) offset -= length;
  if (offset < -length / 2) offset += length;
  return offset;
}

function CarouselCard({ project, index, offset, cardWidth, gap, onCardClick }) {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const isActive = offset === 0;
  const magnitude = Math.abs(offset);
  const distance = Math.min(magnitude, 3);
  const sideScale = (level) => 1 - level * 0.16;

  // With six projects, one card would sit alone on one side. Hide that extra
  // card so the visible left and right cards stay evenly spaced.
  const isHidden = magnitude > 2;
  const scale = isActive ? 1 : sideScale(distance);
  const opacity = isHidden ? 0 : 1 - distance * 0.24;

  // Measure x from card edges, not centers, so both side gaps are identical.
  let edgeX = 0;
  if (magnitude > 0) {
    edgeX = cardWidth / 2 + gap;
    for (let level = 1; level < magnitude; level += 1) {
      edgeX += sideScale(level) * cardWidth + gap;
    }
    edgeX += (sideScale(magnitude) * cardWidth) / 2;
  }
  const x = Math.sign(offset) * edgeX;
  const y = 0;

  const sharedProps = {
    onClick: (event) => onCardClick(index, event),
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    className: cn(
      "block w-[230px] rounded-[1.75rem] border p-3 text-left shadow-[0_30px_70px_-45px_rgba(20,25,18,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:w-[330px] sm:rounded-[2rem] lg:w-[430px] xl:w-[500px]",
      isActive
        ? "border-accent/45 bg-surface-solid"
        : "border-line bg-surface/80",
    ),
    "aria-label": isActive
      ? `Open case study: ${project.title}`
      : `Bring ${project.title} to the center`,
    "aria-current": isActive ? "true" : undefined,
    "aria-hidden": isHidden ? true : undefined,
    tabIndex: isHidden ? -1 : 0,
  };

  const wrapperProps = isActive
    ? {
        ...sharedProps,
        href: `/projects/${project.slug}`,
        transitionTypes: ["nav-forward"],
      }
    : {
        ...sharedProps,
        type: "button",
      };

  const Wrapper = isActive ? Link : "button";

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        top: "50%",
        // Scale around the card's visual center so side cards stay vertically centered.
        originX: 0,
        originY: 0,
        zIndex: 50 - distance,
        pointerEvents: isHidden ? "none" : "auto",
      }}
      initial={false}
      animate={{
        x,
        y,
        scale,
        opacity,
      }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="-translate-x-1/2 -translate-y-1/2">
        <Wrapper {...wrapperProps}>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
            <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
              <div className="h-full w-full">
                <ProjectVisual visual={project.visual} />
              </div>
            </ViewTransition>

            <AnimatePresence>
              {isActive && hovered ? (
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                  animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
                  transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                >
                  <ProjectVisual visual={project.preview} preview />
                </motion.div>
              ) : null}
            </AnimatePresence>

            {isActive ? (
              <span className="absolute bottom-3 left-3 rounded-full bg-background/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground backdrop-blur">
                Click to view
              </span>
            ) : null}
          </div>

          <div className="px-2 pb-2 pt-4">
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-full border border-line bg-surface-solid px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground">
                {project.category}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                {project.year}
              </span>
            </div>
            <h3 className="mt-3 text-lg font-medium tracking-[-0.04em] text-foreground sm:text-2xl">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted sm:text-sm sm:leading-6">
              {project.description}
            </p>
          </div>
        </Wrapper>
      </div>
    </motion.div>
  );
}

export default function ProjectCarousel({ projects }) {
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const reduceMotion = useReducedMotion();
  const windowWidth = useSyncExternalStore(subscribeResize, getWindowWidth, getServerWindowWidth);

  // SIDE CARD GAP: change these numbers to make the space bigger or smaller.
  // This is the edge-to-edge gap in px, not the distance between card centers.
  // Mobile <640, tablet 640-1023, desktop 1024-1279, xl 1280+.
  const gap = windowWidth < 640 ? 12 : windowWidth < 1024 ? 16 : windowWidth < 1280 ? 22 : 28;

  // Keep these in sync with the card width classes in CarouselCard.
  const cardWidth = windowWidth < 640 ? 230 : windowWidth < 1024 ? 330 : windowWidth < 1280 ? 430 : 500;
  const count = projects.length;

  const move = useCallback(
    (direction) => {
      if (count < 2) return;
      setActive((current) => (current + direction + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (reduceMotion || dragging || count < 2) return undefined;
    const timer = window.setInterval(() => move(1), 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion, dragging, count, move]);

  function handleCardClick(index, event) {
    if (draggingRef.current) {
      event.preventDefault();
      return;
    }
    if (index !== active) {
      event.preventDefault();
      setActive(index);
    }
  }

  function handleDragStart() {
    draggingRef.current = true;
    setDragging(true);
  }

  function handleDragEnd(_event, info) {
    const threshold = 55;
    if (info.offset.x < -threshold) move(1);
    if (info.offset.x > threshold) move(-1);
    window.setTimeout(() => {
      draggingRef.current = false;
      setDragging(false);
    }, 90);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  }

  return (
    <section id="work" className="overflow-hidden py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          label="Selected work"
          title="Projects I've helped bring to life"
          description="Drag, swipe, or use the arrows to explore. The center card opens the case study."
        />
      </div>

      <div
        className="relative mt-12 h-107.5 sm:h-125 lg:h-142.5"
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected projects"
        tabIndex={0}
        onKeyDown={handleKeyDown}
      >
        <motion.div
          className="h-full w-full"
          drag={count > 1 ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          dragMomentum={false}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          style={{ touchAction: "pan-y" }}
        >
          {projects.map((project, index) => (
            <CarouselCard
              key={project.slug}
              project={project}
              index={index}
              offset={circularOffset(index, active, count)}
              cardWidth={cardWidth}
              gap={gap}
              onCardClick={handleCardClick}
            />
          ))}
        </motion.div>
      </div>

      <div className="pointer-events-auto relative z-[60] mx-auto mt-6 flex w-full max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-3 px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={count < 2}
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:bg-accent-soft hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-40 sm:h-10 sm:w-10"
          aria-label="Previous project"
        >
          <ArrowLeft size={16} />
        </button>

        <div className="flex flex-wrap items-center justify-center gap-x-0.5 gap-y-1 sm:gap-1" aria-label="Choose project">
          {projects.map((project, index) => (
            <button
              key={`dot-${project.slug}`}
              type="button"
              onClick={() => setActive(index)}
              className="group grid h-7 min-w-7 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-8 sm:min-w-8"
              aria-label={`Show ${project.title}`}
              aria-current={index === active}
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all",
                  index === active
                    ? "w-8 bg-accent group-hover:bg-accent"
                    : "w-2 bg-line group-hover:bg-accent/60",
                )}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => move(1)}
          disabled={count < 2}
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface text-muted transition-colors hover:bg-accent-soft hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-40 sm:h-10 sm:w-10"
          aria-label="Next project"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
