import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { BUSINESS, ZONES } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Zones desservies — Vitrier Klein sud Luxembourg",
  description:
    "10 communes desservies par Vitrerie Klein : Differdange, Oberkorn, Pétange, Rodange, Esch-sur-Alzette, Belvaux, Sanem, Dudelange, Mondercange, Luxembourg-Ville.",
  alternates: { canonical: `${BUSINESS.url}/zones` },
};

export default function ZonesIndexPage() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Zones desservies" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Atelier Klein · 10 communes · sud LU</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              On intervient sur 10 communes, depuis Differdange.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Atelier-showroom au 36 rue de l&apos;Alzette, Differdange. Délai d&apos;intervention 5 à 45 minutes selon la commune, devis avant pose.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-20 lg:py-28">
        <div className="container-klein">
          <RevealStagger
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            staggerChildren={0.06}
          >
            {ZONES.map((zone) => (
              <RevealItem key={zone.slug}>
                <Link
                  href={`/zones/${zone.slug}`}
                  className="group block rounded-lg border border-hairline bg-secondary-50 p-6 h-full hover:border-primary-600 hover:shadow-md transition-all duration-320 ease-out-soft"
                >
                  <p className="font-body text-overline uppercase tracking-wider text-primary-700">
                    Commune
                  </p>
                  <h2 className="mt-2 font-heading text-h3 font-semibold text-primary-700 tracking-tight">
                    {zone.name}
                  </h2>
                  <p className="mt-3 font-body text-body-sm text-neutral-700">{zone.delay}</p>
                  <ul className="mt-4 space-y-1.5 font-body text-body-sm text-neutral-600">
                    {zone.specialties.map((s) => (
                      <li key={s} className="border-l border-secondary-500 pl-2">{s}</li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 font-body text-body-sm font-medium text-primary-700 link-underline">
                    Voir la page {zone.name}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>
    </>
  );
}
