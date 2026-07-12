"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

/**
 * Marquee — Infinite horizontal scrolling band.
 * Used for certifications, commune names, témoignages courts.
 *
 * Direction: "left" | "right"
 * Speed:    "fast" (20s) | "normal" (40s) | "slow" (80s)
 * PauseOnHover: keep readable on hover
 */
export interface MarqueeProps {
  className?: string;
  children: React.ReactNode;
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  repeat?: number;
}

export function Marquee({
  className,
  children,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  repeat = 4,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [--gap:2rem] [gap:var(--gap)]",
        "mask-[linear-gradient(to_right,transparent,white_8%,white_92%,transparent)]",
        className
      )}
    >
      {Array.from({ length: repeat }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "flex shrink-0 justify-around [gap:var(--gap)]",
            "animate-marquee flex-row",
            direction === "right" && "[animation-direction:reverse]",
            pauseOnHover && "group-hover:[animation-play-state:paused]"
          )}
          style={
            {
              animationDuration:
                speed === "fast" ? "20s" : speed === "slow" ? "80s" : "40s",
            } as React.CSSProperties
          }
        >
          {children}
        </div>
      ))}
    </div>
  );
}

/**
 * MarqueeItem — single unit in the marquee. Subtle institutional card.
 */
export function MarqueeItem({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 px-5 py-2.5",
        "bg-secondary-100 border border-hairline rounded-md",
        "text-sm font-medium text-primary-700",
        className
      )}
    >
      {children}
    </div>
  );
}