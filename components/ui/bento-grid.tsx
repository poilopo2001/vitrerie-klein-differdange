import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * BentoGrid — Layout asymétrique pondéré (signature Klein).
 * Cellules de tailles variables mais toutes alignées sur la grille 12 colonnes.
 *
 * Usage:
 * <BentoGrid>
 *   <BentoGridItem className="md:col-span-4 md:row-span-2">…</BentoGridItem>
 *   <BentoGridItem className="md:col-span-4">…</BentoGridItem>
 *   <BentoGridItem className="md:col-span-4">…</BentoGridItem>
 * </BentoGrid>
 *
 * Pas de débordement, gouttière 24px desktop / 16px mobile.
 */
export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6",
        "auto-rows-[minmax(180px,auto)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export interface BentoGridItemProps {
  className?: string;
  children?: ReactNode;
  /** Header content (photo, illustration, pictogramme) */
  header?: ReactNode;
  /** Icon à côté du titre */
  icon?: ReactNode;
  /** Titre — souvent en Source Serif 4 */
  title?: ReactNode;
  /** Description — corps en Geist */
  description?: ReactNode;
  /** Style de bordure latérale (motif signature Klein) */
  emphasis?: "vertical" | "none";
}

/**
 * BentoGridItem — Cellule du Bento avec option "preuve" (filet vertical primary-600).
 * Gère hover discret: bordure primary + shadow-md + translateY -2px.
 */
export function BentoGridItem({
  className,
  children,
  header,
  icon,
  title,
  description,
  emphasis = "none",
}: BentoGridItemProps) {
  return (
    <div
      className={cn(
        "group/bento relative",
        "rounded-lg bg-secondary-100 border border-hairline",
        "p-6 md:p-8",
        "transition-all duration-320 ease-out-soft",
        "hover:border-primary-600 hover:shadow-md hover:-translate-y-0.5",
        emphasis === "vertical" && "border-emphasis-v",
        className
      )}
    >
      {header && (
        <div className="mb-5 overflow-hidden rounded-md">{header}</div>
      )}
      <div className="flex flex-col gap-3">
        {icon && <div className="text-primary-600">{icon}</div>}
        {title && (
          <h3 className="font-heading text-xl text-primary-600 font-semibold tracking-tight">
            {title}
          </h3>
        )}
        {description && (
          <p className="font-body text-body-sm text-neutral-600 leading-relaxed">
            {description}
          </p>
        )}
        {children}
      </div>
    </div>
  );
}

/**
 * ProofCard — Variante du BentoGridItem pour les encadrés de preuves chiffrées.
 * Filet vertical primary-600 2px à gauche, chiffre en grand Source Serif 4,
 * label en Geist 500 uppercase tracking large.
 */
export function ProofCard({
  figure,
  label,
  hint,
  className,
}: {
  figure: ReactNode;
  label: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-emphasis-v rounded-md bg-secondary-100",
        "p-4 sm:p-6 transition-all duration-320 ease-out-soft",
        "hover:shadow-sm",
        className
      )}
    >
      <div className="font-heading text-primary-600 text-[1.625rem] sm:text-[clamp(2.25rem,2.5vw+0.5rem,3rem)] font-semibold leading-none tracking-tight tabular-nums break-words">
        {figure}
      </div>
      <div className="mt-3 font-body text-overline uppercase tracking-wider text-primary-600">
        {label}
      </div>
      {hint && (
        <div className="mt-2 font-body text-caption text-neutral-600">{hint}</div>
      )}
    </div>
  );
}