"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * ScrollHint — Indice de défilement sobre en bas du hero.
 *
 * Combine :
 * - un filet qui s'étend de gauche à droite (entrée retardée)
 * - une flèche qui oscille verticalement en boucle (très subtile)
 *
 * Respecte prefers-reduced-motion (statique).
 */
export function ScrollHint() {
  const reduced = useReducedMotion();

  return (
    <div className="mt-12 sm:mt-16 flex items-center gap-3 text-primary-600/60">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
        Faites défiler
      </span>
      <motion.span
        aria-hidden
        className="block h-px w-12 bg-primary-600/30 origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={
          reduced
            ? { duration: 0 }
            : { delay: 1.2, duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }
        }
      />
      <motion.span
        aria-hidden
        className="inline-block text-primary-600/50"
        animate={reduced ? undefined : { y: [0, 3, 0] }}
        transition={
          reduced
            ? undefined
            : {
                duration: 1.8,
                repeat: Infinity,
                ease: [0.22, 0.61, 0.36, 1],
              }
        }
      >
        ↓
      </motion.span>
    </div>
  );
}