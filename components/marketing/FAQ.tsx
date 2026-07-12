"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FAQItem {
  question: string;
  answer: string;
}

export function FAQ({
  items,
  title,
  className,
}: {
  items: FAQItem[];
  title?: string;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={cn("px-6 lg:px-12 py-16 lg:py-20", className)}>
      <div className="container-klein">
        {title && (
          <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-10 max-w-3xl">
            {title}
          </h2>
        )}
        <ol className="border-t border-hairline">
          {items.map((item, i) => {
            const open = openIndex === i;
            return (
              <li key={item.question} className="border-b border-hairline">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-heading text-h4 font-medium text-primary-700">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 text-primary-700 shrink-0 transition-transform duration-200",
                      open && "rotate-180"
                    )}
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  className={cn(
                    "grid transition-all duration-320 ease-out-soft",
                    open ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="font-body text-body text-neutral-700 leading-relaxed max-w-3xl">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
