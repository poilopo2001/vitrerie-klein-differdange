import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { BUSINESS } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Guides vitrerie — Conseils Klein, Differdange",
  description:
    "5 guides pratiques Vitrerie Klein : vitre cassée urgence, feuilleté vs sécurit, choisir son vitrage, coûts vitrier Luxembourg, garantie décennale.",
  alternates: { canonical: `${BUSINESS.url}/guides` },
};

const GUIDES = [
  {
    slug: "vitre-cassee-urgence",
    titre: "Vitre cassée : que faire en urgence au Luxembourg ?",
    summary: "6 étapes dans l'ordre, rôle du vitrier, démarches assurance habitation, délais sécurisation. Sources ITM et INPA.",
    lecture: "8 min",
  },
  {
    slug: "verre-feuillete-vs-securit",
    titre: "Verre feuilleté vs sécurit : la différence expliquée",
    summary: "Composition, résistance, applications, normes EN 14449 et EN 12150, tableau comparatif, cas pratiques Klein.",
    lecture: "7 min",
  },
  {
    slug: "choisir-vitrage",
    titre: "Comment choisir son vitrage — guide pratique",
    summary: "Critères de choix (épaisseur, Ug, Rw, sécurité, budget), 4 cas pratiques, mention Klimabonus.",
    lecture: "7 min",
  },
  {
    slug: "cout-vitrier-luxembourg",
    titre: "Combien coûte un vitrier au Luxembourg ?",
    summary: "Tarifs 2026 par intervention, 4 exemples chiffrés Klein (dépannage, double vitrage, vérrière, vitrine).",
    lecture: "8 min",
  },
  {
    slug: "garantie-decennale-vitrier",
    titre: "Garantie décennale vitrier — ce qu'il faut savoir",
    summary: "Définition, couverture, RC pro, attestation à demander. Sources Chambre des Métiers, ITM-CRF.",
    lecture: "7 min",
  },
];

export default function GuidesIndexPage() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Guides" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Guides Klein · pédagogie vitrerie</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              5 guides pour comprendre et choisir votre vitrage.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Articles pédagogiques sur la vitrerie, le verre sécurit, le feuilleté, les coûts et la décennale. Sources citées (Chambre des Métiers, ITM-CRF, INPA).
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-20 lg:py-28">
        <div className="container-klein">
          <RevealStagger
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            staggerChildren={0.08}
          >
            {GUIDES.map((g) => (
              <RevealItem key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="group block rounded-lg border border-hairline bg-secondary-50 p-6 h-full hover:border-primary-600 hover:shadow-md transition-all duration-320 ease-out-soft"
                >
                  <p className="font-body text-overline uppercase tracking-wider text-primary-700">
                    Guide · {g.lecture}
                  </p>
                  <h2 className="mt-3 font-heading text-h3 font-semibold text-primary-700 tracking-tight">
                    {g.titre}
                  </h2>
                  <p className="mt-3 font-body text-body-sm text-neutral-700 leading-relaxed">
                    {g.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-body text-body-sm font-medium text-primary-700 link-underline">
                    Lire le guide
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
