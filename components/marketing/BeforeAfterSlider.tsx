"use client";

import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BeforeAfterSliderProps {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  beforeLabel?: string;
  afterLabel?: string;
  initial?: number;
  caption?: string;
  className?: string;
}

export function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Avant",
  afterLabel = "Après",
  initial = 50,
  caption,
  className,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(initial);
  const reduced = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);

  const handleX = useTransform(x, (v) => `${v}%`);
  const clipPath = useTransform(x, (v) => `inset(0 ${100 - v}% 0 0)`);

  const clamp = (v: number) => Math.max(0, Math.min(100, v));

  function handlePointerDown(e: React.PointerEvent) {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function handlePointerMove(e: React.PointerEvent) {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const ratio = ((e.clientX - rect.left) / rect.width) * 100;
    x.set(clamp(ratio));
  }
  function handlePointerUp(e: React.PointerEvent) {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  }
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") x.set(clamp(x.get() - 5));
    if (e.key === "ArrowRight") x.set(clamp(x.get() + 5));
    if (e.key === "Home") x.set(0);
    if (e.key === "End") x.set(100);
  }

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] md:aspect-[16/9] overflow-hidden rounded-lg border border-hairline bg-secondary-200 select-none"
      >
        {/* Image « avant » */}
        <img
          src={before.src}
          alt={before.alt}
          className="absolute inset-0 w-full h-full object-cover photo-documentary"
          loading="lazy"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 px-2 py-1 rounded-sm bg-primary-600 text-secondary-100 font-body text-overline uppercase tracking-wider"
        >
          {beforeLabel}
        </span>

        {/* Image « après » clipée */}
        <motion.img
          src={after.src}
          alt={after.alt}
          style={{ clipPath: reduced ? undefined : clipPath }}
          className="absolute inset-0 w-full h-full object-cover photo-documentary"
          loading="lazy"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 px-2 py-1 rounded-sm bg-success-500 text-secondary-100 font-body text-overline uppercase tracking-wider"
        >
          {afterLabel}
        </span>

        {/* Filet vertical + poignée */}
        <motion.div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-[2px] bg-primary-600 pointer-events-none"
          style={{ left: handleX }}
        />
        <motion.button
          type="button"
          aria-label="Glisser pour comparer avant/après"
          aria-valuenow={Math.round(x.get())}
          aria-valuemin={0}
          aria-valuemax={100}
          role="slider"
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 w-12 h-12 rounded-full",
            "bg-secondary-100 border-2 border-primary-600 shadow-md",
            "flex items-center justify-center cursor-grab active:cursor-grabbing",
            "focus-institutional z-10"
          )}
          style={{ left: handleX, x: "-50%" }}
        >
          <ChevronsLeftRight className="h-5 w-5 text-primary-600" />
        </motion.button>
      </div>
      {caption && (
        <figcaption className="font-body text-caption text-neutral-600">{caption}</figcaption>
      )}
    </figure>
  );
}
