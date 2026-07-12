import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function PageHero({
  eyebrow,
  h1,
  intro,
  cta,
  meta,
}: {
  eyebrow?: string;
  h1: string;
  intro?: string;
  cta?: { label: string; href: string; variant?: "primary" | "secondary" };
  meta?: string[];
}) {
  return (
    <section className="bg-secondary-300 border-b border-hairline px-6 lg:px-12 pt-20 pb-16 lg:pt-28 lg:pb-24">
      <div className="container-klein">
        {eyebrow && (
          <Badge variant="certif" className="mb-6">
            {eyebrow}
          </Badge>
        )}
        <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
          {h1}
        </h1>
        {intro && (
          <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
            {intro}
          </p>
        )}
        {cta && (
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href={cta.href}
              className={cn(
                "inline-flex items-center gap-2 px-6 py-3 rounded-md font-body font-medium transition-colors",
                cta.variant === "secondary"
                  ? "border border-primary-600 text-primary-700 bg-transparent hover:bg-primary-600 hover:text-secondary-100"
                  : "bg-primary-600 text-secondary-100 hover:bg-primary-700"
              )}
            >
              {cta.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
        {meta && meta.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {meta.map((item) => (
              <span
                key={item}
                className="inline-flex items-center px-3 py-1.5 rounded-sm bg-secondary-200 border border-hairline text-caption font-body text-neutral-700"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function BreadcrumbNav({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="bg-secondary-200 border-b border-hairline">
      <div className="container-klein py-3">
        <ol className="flex items-center gap-2 font-body text-caption text-neutral-700 flex-wrap">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
                {item.href && !isLast ? (
                  <Link href={item.href} className="link-underline hover:text-primary-700">
                    {item.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-primary-700 font-medium" : ""}>
                    {item.label}
                  </span>
                )}
                {!isLast && <span className="text-neutral-400">/</span>}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}

export function CtaBanner({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
      <div className="container-klein">
        <div className="max-w-3xl">
          <h2 className="font-heading text-h2 font-semibold text-secondary-100 tracking-tight">
            {title}
          </h2>
          {description && (
            <p className="mt-4 font-body text-body-lg text-secondary-200/90 leading-relaxed">
              {description}
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={primary.href}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-secondary-100 text-primary-700 font-body font-medium hover:bg-secondary-200 transition-colors"
          >
            {primary.label}
            <ArrowRight className="h-4 w-4" />
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-secondary-200/40 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function ProofStrip() {
  const items = [
    { figure: "12", label: "Années à Differdange" },
    { figure: "700", label: "Poses par an" },
    { figure: "6j/7", label: "Disponibilité" },
    { figure: "Décennale", label: "Garantie + RC pro LU" },
  ];
  return (
    <section className="bg-secondary-200 border-y border-hairline px-6 lg:px-12 py-12 lg:py-16">
      <div className="container-klein grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {items.map((item) => (
          <div
            key={item.label}
            className="border-emphasis-v rounded-md bg-secondary-100 p-6"
          >
            <div className="font-heading text-h2 font-semibold text-primary-700 tabular-nums tracking-tight">
              {item.figure}
            </div>
            <div className="mt-2 font-body text-overline uppercase tracking-wider text-primary-700">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}