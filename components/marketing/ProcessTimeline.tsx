"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProcessStep {
  number: string;
  label: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  duration?: string;
  proof?: { value: string; label: string };
}

export function ProcessTimeline({
  steps,
  className,
}: {
  steps: ProcessStep[];
  className?: string;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 30%"],
  });
  const railHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const [activeIndex, setActiveIndex] = useState(0);
  const breakpoints = steps.map((_, i) => i / steps.length);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      let next = 0;
      for (let i = 0; i < breakpoints.length; i++) {
        if (v >= breakpoints[i]) next = i;
      }
      setActiveIndex(next);
    });
    return () => unsubscribe();
  }, [scrollYProgress, breakpoints]);

  return (
    <section
      ref={sectionRef}
      className={cn("bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-24 lg:py-32", className)}
      aria-label="Process Klein en 4 étapes"
    >
      <div className="container-klein">
        <div className="mb-12 max-w-3xl">
          <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">
            Le process Klein
          </p>
          <h2 className="font-heading text-h1 font-semibold text-primary-700 tracking-tight">
            Quatre étapes. Pas de magie.
          </h2>
          <p className="mt-4 font-body text-body-lg text-neutral-700">
            Du diagnostic à la pose : ce qui se passe, dans l&apos;ordre, et combien de temps ça prend.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Timeline */}
          <ol className="lg:col-span-4 relative pl-12">
            {/* Rail de fond */}
            <div
              aria-hidden="true"
              className="absolute left-[18px] top-2 bottom-2 w-[2px] bg-secondary-500"
            />
            {/* Rail qui se remplit */}
            <motion.div
              aria-hidden="true"
              className="absolute left-[18px] top-2 w-[2px] bg-primary-600 origin-top"
              style={{ height: railHeight }}
            />
            {steps.map((step, i) => {
              const active = i === activeIndex;
              const passed = i < activeIndex;
              return (
                <li key={step.number} className="relative pb-10 last:pb-0">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[6px] top-0 w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all duration-320",
                      active && "w-11 h-11 border-primary-600 bg-secondary-100 shadow-focus -left-[10px]",
                      passed && "border-primary-600 bg-primary-600 text-secondary-100",
                      !active && !passed && "border-secondary-500 bg-secondary-100"
                    )}
                  >
                    {passed ? <Check className="h-4 w-4" /> : <span className={cn("font-heading font-semibold text-body-sm", active ? "text-primary-700" : "text-neutral-600")}>{step.number}</span>}
                  </span>
                  <div className="ml-8">
                    <p className={cn("font-body text-overline uppercase tracking-wider", active ? "text-primary-700" : "text-neutral-600")}>
                      Étape {step.number}
                    </p>
                    <p className={cn("font-heading text-h4 mt-1", active ? "text-primary-700" : "text-neutral-700")}>
                      {step.label}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Panneau actif */}
          <div className="lg:col-span-8">
            <ActiveStepPanel step={steps[activeIndex]} index={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ActiveStepPanel({ step, index }: { step: ProcessStep; index: number }) {
  if (!step) return null;
  return (
    <motion.div
      key={`${step.number}-${index}`}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.48, ease: [0.65, 0, 0.35, 1] as const }}
      className="rounded-lg bg-secondary-50 border border-hairline overflow-hidden"
    >
      <div className="grid grid-cols-1 md:grid-cols-5">
        <div className="md:col-span-2 relative aspect-[4/3] md:aspect-auto bg-secondary-200">
          <img
            src={step.image.src}
            alt={step.image.alt}
            className="absolute inset-0 w-full h-full object-cover photo-documentary"
            loading="lazy"
          />
        </div>
        <div className="md:col-span-3 p-8 md:p-10">
          <p className="font-body text-overline uppercase tracking-wider text-primary-700">
            Étape {step.number} / 4
          </p>
          <h3 className="mt-2 font-heading text-h2 font-semibold text-primary-700">{step.title}</h3>
          <p className="mt-4 font-body text-body text-neutral-700 leading-relaxed">{step.description}</p>

          <div className="mt-6 flex flex-wrap gap-4 items-center">
            {step.duration && (
              <span className="inline-flex items-center px-3 py-1.5 rounded-sm bg-secondary-200 border border-hairline font-body text-caption text-neutral-700">
                {step.duration}
              </span>
            )}
            {step.proof && (
              <div className="border-emphasis-v pl-3">
                <span className="font-heading text-h3 font-semibold text-primary-700 tabular-nums">{step.proof.value}</span>
                <span className="ml-2 font-body text-overline uppercase tracking-wider text-primary-700">
                  {step.proof.label}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
