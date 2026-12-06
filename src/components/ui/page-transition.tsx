"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Short enter transition for route content. Disabled when the user prefers reduced motion. */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>
      {children}
    </motion.div>
  );
}
