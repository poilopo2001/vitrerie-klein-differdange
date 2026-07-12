"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FileText, Phone } from "lucide-react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * StickyMobileCTA — Barre fixe mobile (< 768 px) après 400 px de scroll.
 * Deux boutons : Appeler (secondaire) + Devis (primaire).
 */
export function StickyMobileCTA({
  onOpenDevis,
  forceShow = false,
  className,
}: {
  onOpenDevis?: () => void;
  forceShow?: boolean;
  className?: string;
}) {
  const { scrollY } = useScroll();
  const [past, setPast] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (current) => {
    setPast(current > 400);
  });

  // Masquer si drawer ouvert (callback fourni par parent via storage event)
  useEffect(() => {
    const handler = (e: Event) => {
      const ce = e as CustomEvent<{ open: boolean }>;
      setHidden(Boolean(ce.detail?.open));
    };
    window.addEventListener("vitrerie-klein:drawer", handler);
    return () => window.removeEventListener("vitrerie-klein:drawer", handler);
  }, []);

  if (forceShow) return null;
  if (!past) return null;

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { y: 80, opacity: 0 }}
      animate={reduced ? { opacity: 1 } : { y: hidden ? 80 : 0, opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] as const }}
      className={cn(
        "md:hidden fixed inset-x-0 bottom-0 z-40",
        "border-t border-hairline bg-secondary-100/95 backdrop-blur-md",
        "px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]",
        className
      )}
      aria-hidden={hidden}
    >
      <div className="flex items-stretch gap-2">
        <a
          href="tel:+35227152535"
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-success-50 text-success-500 font-medium text-sm border border-success-500/30"
        >
          <Phone className="h-4 w-4" />
          Appeler
        </a>
        {onOpenDevis ? (
          <button
            type="button"
            onClick={onOpenDevis}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-primary-600 text-secondary-100 font-medium text-sm"
          >
            <FileText className="h-4 w-4" />
            Devis en 2 min
          </button>
        ) : (
          <Link
            href="/devis"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-primary-600 text-secondary-100 font-medium text-sm"
          >
            <FileText className="h-4 w-4" />
            Devis en 2 min
          </Link>
        )}
      </div>
    </motion.div>
  );
}
