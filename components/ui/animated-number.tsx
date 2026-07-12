"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * AnimatedNumber — Counts up to a value when entering viewport.
 * Used for proof figures ("12", "700", "6/7", "24h").
 *
 * Honors prefers-reduced-motion (jumps to final value).
 */
export interface AnimatedNumberProps {
  value: number;
  duration?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
  /** Decimal precision. Default 0. */
  decimals?: number;
  /** Force locale formatting (fr-FR uses thin spaces). Default "fr-FR". */
  locale?: string;
}

export function AnimatedNumber({
  value,
  duration = 1.2,
  className,
  prefix,
  suffix,
  decimals = 0,
  locale = "fr-FR",
}: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (latest) =>
    Number(latest).toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );

  useEffect(() => {
    if (!inView) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      motionValue.set(value);
      return;
    }

    const controls = animate(motionValue, value, {
      duration,
      ease: [0.22, 0.61, 0.36, 1], // --ease-out
    });
    return () => controls.stop();
  }, [inView, value, duration, motionValue]);

  return (
    <span
      ref={ref}
      className={cn("tabular-nums inline-block", className)}
      aria-label={`${prefix ?? ""}${value}${suffix ?? ""}`}
    >
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}