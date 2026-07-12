"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * ScrollProgress — Fixed horizontal indicator at the top of the viewport.
 * Shows reading/progress through the page using the brand primary color.
 *
 * Used as the institutional "scroll-linked" progress bar
 * mentioned in the design system layout-strategy.
 */
export function ScrollProgress({
  className,
  position = "top",
}: {
  className?: string;
  position?: "top" | "bottom";
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={cn(
        "fixed left-0 right-0 z-sticky h-[2px] origin-left bg-primary-600",
        position === "top" ? "top-0" : "bottom-0",
        className
      )}
      style={{ scaleX }}
    />
  );
}

/**
 * ScrollLinkedTrack — vertical scroll-linked progress bar (e.g. for the Process timeline).
 * Wrap in a relative parent and place inside to track that section's progress.
 */
export function ScrollLinkedTrack({
  className,
  trackClassName,
}: {
  className?: string;
  trackClassName?: string;
}) {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div
      className={cn(
        "absolute top-0 bottom-0 left-0 w-[2px] bg-secondary-500",
        trackClassName
      )}
    >
      <motion.div
        className={cn("origin-top bg-primary-600 w-full", className)}
        style={{ scaleY: smooth }}
      />
    </div>
  );
}