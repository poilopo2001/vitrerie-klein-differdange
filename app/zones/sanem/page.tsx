import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { FAQ, type FAQItem } from "@/components/marketing/FAQ";
import { BUSINESS } from "@/lib/data/business";


export const metadata: Metadata = {
  title: "Vitrier à Sanem — Differdange, LU",
  description: "Vitrier à Sanem : zone résidentielle en croissance, double vitrage pavillon, miroiterie. Intervention sous 24-48 h depuis Differdange.",
  alternates: { canonical: `${BUSINESS.url}/zones/sanem` },
  keywords: ["vitrier Sanem", "vitrerie Sanem", "double vitrage Sanem", "vitrier résidentiel Sanem"].filter(Boolean),
};

export default function Page() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil" }, { label: "Zones desservies", href: "/zones" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Propriétaire pavillonnaire Sanem/Soleuvre</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              Vitrier à Sanem
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Vitrier à Sanem et Soleuvre : double vitrage pavillon neuf, miroir salle de bain, paroi de douche sécurit. Atelier Klein à 15-20 min, devis 24 h.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.24}>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/devis"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary-600 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
              >
                Demander un devis
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-primary-600 text-primary-700 font-body font-medium hover:bg-primary-600 hover:text-secondary-100 transition-colors"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS.phone}
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">49.5486° N, 5.9283° E</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">mairie Sanem, localité Soleuvre, salle polyvalente</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">double vitrage pavillon neuf, miroir salle de bain, paroi de douche</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">'Famille Alves, Soleuvre — double vitrage chambre d'enfant renforcée anti-effraction'</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">'Remplacement vitrage fixe grand format baie vitrée séjour, Sanem'</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">15 à 20 min</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">double vitrage, miroir salle de bain, paroi de douche</p>
        </div>
      </section>



      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">Un projet, une urgence ?</p>
            <h2 className="font-heading text-h2 font-semibold tracking-tight">
              On décroche, on mesure, on coupe.
            </h2>
            <p className="mt-4 font-body text-body-lg text-secondary-200/90">
              Atelier au 36 rue de l&apos;Alzette, Differdange. Lun-ven 7h30-18h, samedi sur demande.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-secondary-100 text-primary-700 font-body font-medium hover:bg-secondary-200 transition-colors"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phone}
            </a>
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-secondary-200/40 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
            >
              Demande de devis détaillée
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
