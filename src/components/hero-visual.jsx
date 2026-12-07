"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { site } from "@/data/site";

export default function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 18, mass: 0.6 };
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-9, 9]),
    springConfig,
  );
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [9, -9]),
    springConfig,
  );
  const shiftX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), springConfig);
  const shiftY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-12, 12]), springConfig);

  function handleMove(event) {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function handleLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div
      className="relative mx-auto w-full max-w-md [perspective:1200px]"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        className="relative aspect-[4/5] rounded-[2.25rem] border border-line bg-surface p-5 shadow-[0_40px_100px_-60px_rgba(30,35,28,0.45)] backdrop-blur-xl sm:rounded-[3rem]"
        style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-3 rounded-[1.8rem] border border-line/70 sm:rounded-[2.5rem]" />

        <div className="absolute inset-x-8 top-8 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
          <span>Portfolio / 2026</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Online
          </span>
        </div>

        <div className="absolute left-1/2 top-[22%] h-[44%] w-[70%] -translate-x-1/2">
          <div className="absolute inset-0 rounded-full border border-accent/30" />
          <div className="absolute inset-[14%] rounded-full border border-accent/45" />
          <div className="absolute inset-[30%] rounded-full bg-accent-soft" />
          <div className="absolute inset-[38%] flex items-center justify-center rounded-full bg-accent text-background">
            <span className="text-lg font-medium tracking-[-0.04em] text-white">
              {site.initials}
            </span>
          </div>
        </div>

        <div className="absolute bottom-9 left-8 right-8 space-y-3">
          <div className="h-px w-full bg-line" />
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Full stack
              </p>
              <p className="mt-1 text-lg tracking-[-0.03em] text-foreground">
                Laravel + Next.js
              </p>
            </div>
            <p className="max-w-[8rem] text-right text-[11px] leading-4 text-muted">
              Frontend-first portfolio, backend later.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute -left-3 top-[22%] rounded-full border border-line bg-background/85 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur sm:-left-8"
        style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
      >
        Responsive by default
      </motion.div>
      <motion.div
        className="absolute -right-2 bottom-[20%] rounded-full border border-line bg-background/85 px-4 py-2 text-xs font-medium text-foreground shadow-lg backdrop-blur sm:-right-6"
        style={reduceMotion ? undefined : { x: shiftX, y: shiftY }}
      >
        Motion with intent
      </motion.div>
    </div>
  );
}
