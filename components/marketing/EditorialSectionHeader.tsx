"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * EditorialSectionHeader — En-tête éditorial numéroté (style cahier d'atelier).
 *
 * ─ 02 ──────── Services ────────
 *
 * Le filet horizontal s'étend de 0 à 100 % à l'entrée du viewport (480 ms ease-out).
 * Respecte prefers-reduced-motion (apparaît instantanément, sans animation).
 *
 * @example
 *   <EditorialSectionHeader number="02" label="Services" />
 *   <EditorialSectionHeader number="02" label="Services" description="11 corps de métier sous un même toit." />
 */
export interface EditorialSectionHeaderProps {
  /** Numéro du chapitre (00–99). Affiché en Geist Mono. */
  number: string;
  /** Label court (catégorie éditoriale). Uppercase, tracking large. */
  label: string;
  /** Description optionnelle sous le header. */
  description?: string;
  /** Classes supplémentaires. */
  className?: string;
}

export function EditorialSectionHeader({
  number,
  label,
  description,
  className,
}: EditorialSectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className={cn("mb-10 md:mb-14", className)}>
      <div className="flex items-center gap-4 md:gap-6">
        {/* Numéro de chapitre */}
        <span className="font-mono text-caption text-primary-600 tabular-nums">
          — {number}
        </span>

        {/* Filet animé gauche (0→auto-grow côté droit) */}
        <motion.span
          aria-hidden
          className="block h-px flex-1 bg-primary-600/30 origin-left"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 0.64, ease: [0.22, 0.61, 0.36, 1] }
          }
        />

        {/* Label */}
        <span className="font-body text-overline uppercase tracking-wider text-primary-700 whitespace-nowrap">
          {label}
        </span>

        {/* Filet à droite — statique, plus discret */}
        <span
          aria-hidden
          className="hidden sm:block h-px w-12 md:w-24 bg-secondary-500"
        />
      </div>

      {description && (
        <p className="mt-4 max-w-2xl font-body text-body-lg text-neutral-700 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}