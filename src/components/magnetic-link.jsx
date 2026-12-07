"use client";

import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

export default function MagneticLink({
  href,
  children,
  className,
  transitionType = "nav-forward",
  external = false,
  onClick,
  ariaLabel,
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 240, damping: 18, mass: 0.35 });

  const isInternal = !external && typeof href === "string" && href.startsWith("/");
  const Component = isInternal ? Link : "a";

  const componentProps = isInternal
    ? { href, transitionTypes: [transitionType], ...props }
    : {
        href,
        ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
        ...props,
      };

  function handleMove(event) {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = event.clientX - bounds.left - bounds.width / 2;
    const relativeY = event.clientY - bounds.top - bounds.height / 2;
    x.set(relativeX * 0.16);
    y.set(relativeY * 0.16);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className="inline-flex max-w-full"
      style={reduceMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <Component
        className={cn(
          "group inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className,
        )}
        aria-label={ariaLabel}
        onClick={onClick}
        {...componentProps}
      >
        {children}
      </Component>
    </motion.div>
  );
}
