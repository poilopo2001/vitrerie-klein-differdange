"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * RevealOnScroll — Wrapper Framer Motion pour révéler un bloc
 * (fade + translateY) à l'entrée du viewport.
 *
 * Utilisé sur H2, paragraphes signature, sections principales.
 * Respecte prefers-reduced-motion (fade seul).
 */
export interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  /** Délai avant le début (en secondes) */
  delay?: number;
  /** Distance du translateY en pixels */
  distance?: number;
  /** Durée de l'animation (secondes) */
  duration?: number;
  /** Threshold d'intersection */
  threshold?: number;
  /** Une seule animation (défaut true) */
  once?: boolean;
  /** Tag HTML du wrapper */
  as?: "div" | "section" | "article" | "p" | "h2" | "h3" | "span";
}

export function RevealOnScroll({
  children,
  className,
  delay = 0,
  distance = 16,
  duration = 0.48,
  threshold = 0.15,
  once = true,
  as = "div",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once, amount: threshold });

  const variants = reduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration, delay } },
      }
    : {
        hidden: { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, delay, ease: [0.22, 0.61, 0.36, 1] as const },
        },
      };

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      className={cn(className)}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

/**
 * RevealStagger — Wrapper qui stagger les enfants directs.
 */
export function RevealStagger({
  children,
  className,
  delayChildren = 0,
  staggerChildren = 0.08,
  threshold = 0.15,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
  threshold?: number;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once, amount: threshold });

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren, delayChildren },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={container}
      custom={reduced}
    >
      {children}
    </motion.div>
  );
}

/**
 * RevealItem — enfant à utiliser dans RevealStagger.
 */
export function RevealItem({
  children,
  className,
  distance = 16,
  duration = 0.48,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  duration?: number;
}) {
  const reduced = useReducedMotion();
  const variants = reduced
    ? {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration } },
      }
    : {
        hidden: { opacity: 0, y: distance },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration, ease: [0.22, 0.61, 0.36, 1] as const },
        },
      };

  return (
    <motion.div className={cn(className)} variants={variants}>
      {children}
    </motion.div>
  );
}
