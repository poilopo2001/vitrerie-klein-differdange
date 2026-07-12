import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * ServiceCardBento — Carte de service signature Klein.
 * Variantes : hero (4 col), medium (4 col), standard (3 col).
 * Toutes affichent un filet vertical primary-600 à gauche (motif signature).
 */
export interface ServiceCardBentoProps {
  slug: string;
  title: string;
  description: string;
  href: string;
  variant: "hero" | "medium" | "standard";
  image?: string;
  urgence?: boolean;
  className?: string;
}

export function ServiceCardBento({
  title,
  description,
  href,
  variant,
  image,
  urgence,
  className,
}: ServiceCardBentoProps) {
  const hero = variant === "hero";
  const medium = variant === "medium";

  return (
    <Link
      href={href}
      aria-label={`Voir le service ${title}`}
      className={cn(
        "group/bento relative block overflow-hidden rounded-lg",
        "bg-secondary-100 border border-hairline",
        "p-6 md:p-8",
        "transition-all duration-320 ease-out-soft",
        "hover:border-primary-600 hover:shadow-md hover:-translate-y-0.5",
        "before:absolute before:left-0 before:top-3 before:bottom-3 before:w-[2px] before:bg-primary-600",
        className
      )}
    >
      {image && (
        <div
          className={cn(
            "mb-5 overflow-hidden rounded-md bg-secondary-200",
            hero ? "aspect-[16/9]" : "aspect-[4/3]"
          )}
        >
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover photo-documentary group-hover/bento:scale-[1.02] transition-transform duration-640 ease-out-soft"
            loading="lazy"
          />
        </div>
      )}

      {urgence && (
        <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-danger-50 text-danger-500 border border-danger-500/30 font-body text-overline uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-danger-500 animate-pulse" aria-hidden="true" />
          Urgence
        </span>
      )}

      <h3
        className={cn(
          "font-heading font-semibold text-primary-700 tracking-tight",
          hero && "text-h2",
          medium && "text-h4",
          !hero && !medium && "text-h5"
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          "mt-3 font-body text-neutral-700 leading-relaxed",
          hero ? "text-body-lg" : "text-body-sm"
        )}
      >
        {description}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 font-body text-body-sm font-medium text-primary-700 link-underline">
        En savoir plus
        <ArrowRight className="h-4 w-4 transition-transform group-hover/bento:translate-x-1" />
      </span>
    </Link>
  );
}

/**
 * ServiceBentoGrid — Grille Bento des 11 services Klein.
 * Layout desktop : 1 hero (8 col) + 2 medium (4 col) sur la 1ʳᵉ rangée,
 * puis 8 standards sur 2 lignes de 4.
 */
export function ServiceBentoGrid({
  services,
  className,
}: {
  services: Array<{
    slug: string;
    title: string;
    description: string;
    image?: string;
    urgence?: boolean;
  }>;
  className?: string;
}) {
  // Slot 1 : hero
  // Slots 2-3 : medium
  // Slots 4-11 : standard
  const [first, second, third, ...rest] = services;

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-auto", className)}>
      {first && (
        <ServiceCardBento
          slug={first.slug}
          title={first.title}
          description={first.description}
          href={`/services/${first.slug}`}
          image={first.image}
          urgence={first.urgence}
          variant="hero"
          className="md:col-span-8 md:row-span-2"
        />
      )}
      {second && (
        <ServiceCardBento
          slug={second.slug}
          title={second.title}
          description={second.description}
          href={`/services/${second.slug}`}
          image={second.image}
          variant="medium"
          className="md:col-span-4"
        />
      )}
      {third && (
        <ServiceCardBento
          slug={third.slug}
          title={third.title}
          description={third.description}
          href={`/services/${third.slug}`}
          image={third.image}
          variant="medium"
          className="md:col-span-4"
        />
      )}
      {rest.map((s) => (
        <ServiceCardBento
          key={s.slug}
          slug={s.slug}
          title={s.title}
          description={s.description}
          href={`/services/${s.slug}`}
          image={s.image}
          variant="standard"
          className="md:col-span-3"
        />
      ))}
    </div>
  );
}
