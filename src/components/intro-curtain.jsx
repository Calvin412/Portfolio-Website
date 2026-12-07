"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site } from "@/data/site";

export default function IntroCurtain() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("portfolio-intro") === "seen";
    } catch {
      seen = false;
    }

    if (seen || reduceMotion) {
      const skipTimer = window.setTimeout(() => setVisible(false), 0);
      return () => window.clearTimeout(skipTimer);
    }

    try {
      window.sessionStorage.setItem("portfolio-intro", "seen");
    } catch {
      // Ignore storage restrictions.
    }

    const timer = window.setTimeout(() => setVisible(false), 1250);
    return () => window.clearTimeout(timer);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#171a16] text-white"
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: reduceMotion ? 0 : 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 grid grid-cols-3">
            {[0, 1, 2].map((panel) => (
              <motion.div
                key={panel}
                className="border-r border-white/10 last:border-r-0"
                initial={{ scaleY: 1 }}
                animate={{ scaleY: 0 }}
                transition={{
                  delay: reduceMotion ? 0 : 0.55 + panel * 0.08,
                  duration: reduceMotion ? 0 : 0.55,
                  ease: [0.76, 0, 0.24, 1],
                }}
                style={{ originY: panel % 2 === 0 ? 0 : 1 }}
              />
            ))}
          </div>

          <motion.div
            className="relative z-10 text-center"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ delay: reduceMotion ? 0 : 0.1, duration: reduceMotion ? 0 : 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/50">
              Portfolio
            </p>
            <p className="mt-4 text-4xl font-medium tracking-[-0.06em] sm:text-6xl">
              {site.initials}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
