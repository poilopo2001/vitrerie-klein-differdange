"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * MagneticButton — subtle magnetic hover effect for primary CTAs.
 * Cursor attracts the button by ~12px max within a 60px radius.
 *
 * Use sparingly: 1 per view max (hero CTA, key conversion).
 */
export interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  asChild?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  ariaLabel?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  className,
  strength = 0.25,
  onClick,
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.5 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
      style={{ x: sx, y: sy }}
      className={cn(
        "inline-flex items-center justify-center gap-2",
        "px-7 py-4 rounded-md font-medium text-base",
        "bg-primary-600 text-secondary-100",
        "transition-colors duration-100 ease-out-soft",
        "hover:bg-primary-700 active:scale-[0.98]",
        "focus-institutional",
        "disabled:opacity-50 disabled:pointer-events-none",
        className
      )}
    >
      {children}
    </motion.button>
  );
}