import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { ProofCard } from "@/components/ui/bento-grid";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { BUSINESS } from "@/lib/data/business";
import { localBusinessSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Vitrier à Differdange — atelier 36 rue de l'Alzette",
  description:
    "Vitrier à Differdange : atelier 36 rue de l'Alzette, dépannage 6j/7, intervention sous 24 à 48 h. Dépannage, miroiterie, vérrière, vitrine commerciale.",
  alternates: { canonical: `${BUSINESS.url}/zones/differdange` },
};

const SERVICES_LOCAUX = [
  { title: "Dépannage vitrerie 24-48 h", body: "Atelier sur place, sécurisation dans l'heure, remplacement sous 24-72 h." },
  { title: "Miroiterie sur mesure", body: "Miroirs découpés, biseautés, rétroéclairés. Salle de bain, dressing, hall d'immeuble." },
  { title: "Vitrine commerçante", body: "Sécurit 8-10 mm, dépannage express, devis transmis à l'assurance dans la journée." },
];

export default function Page() {
  const ld = [
    localBusinessSchema({ "@type": ["LocalBusiness", "Place"] }),
    breadcrumbSchema([
      { name: "Accueil", href: "/" },
      { name: "Zones desservies", href: "/zones" },
      { name: "Differdange", href: "/zones/differdange" },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Zones", href: "/zones" }, { label: "Differdange" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-20 lg:pb-24">
        <div className="container-klein">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <Badge variant="certif" className="mb-6">Atelier Klein · 36 rue de l&apos;Alzette</Badge>
              </RevealOnScroll>
              <RevealOnScroll delay={0.08}>
                <h1 className="font-heading text-display-lg font-semibold text-primary-700 tracking-tight">
                  Atelier et showroom au 36 rue de l&apos;Alzette, à Differdange.
                </h1>
              </RevealOnScroll>
              <RevealOnScroll delay={0.16}>
                <p className="mt-6 font-body text-body-lg text-neutral-700 leading-relaxed">
                  Passez à l&apos;atelier, on regarde votre châssis ensemble. Échantillons de verre disponibles : clair, dépoli, granité, vieilli, rétroéclairé. Devis signé sur place.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={0.24}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Link
                    href="/devis"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary-600 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
                  >
                    Demander un devis pour Differdange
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
            <RevealOnScroll delay={0.12} className="lg:col-span-5">
              <figure className="rounded-lg overflow-hidden border border-hairline bg-secondary-200">
                <img
                  src="/images/atelier-rue-alzette.jpg"
                  alt="Atelier Vitrerie Klein au 36 rue de l'Alzette, Differdange"
                  className="w-full aspect-[4/3] object-cover photo-documentary"
                  loading="eager"
                />
                <figcaption className="px-4 py-3 font-body text-caption text-neutral-700 bg-secondary-100 border-t border-hairline">
                  36 rue de l&apos;Alzette, L-2585 Differdange.
                </figcaption>
              </figure>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein">
          <RevealStagger className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6" staggerChildren={0.06}>
            <RevealItem>
              <ProofCard figure={<span>5 min</span>} label="Atelier sur place" hint="On est à 5 min de chaque quartier." />
            </RevealItem>
            <RevealItem>
              <ProofCard figure={<span>1 h</span>} label="Sécurisation" hint="Contreplaqué ou vitrage provisoire." />
            </RevealItem>
            <RevealItem>
              <ProofCard figure={<span>24-48 h</span>} label="Remplacement" hint="Atelier de découpe à l&apos;atelier." />
            </RevealItem>
            <RevealItem>
              <ProofCard figure={<span>Décennale</span>} label="Garantie + RC pro LU" hint="Tous points de fixation." />
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-6 flex items-center gap-3">
              <MapPin className="h-6 w-6" />
              Repères locaux.
            </h2>
            <ul className="space-y-3 font-body text-body text-neutral-700">
              <li className="border-emphasis-v pl-3">Atelier 36 rue de l&apos;Alzette, parallèle à la rivière Alzette</li>
              <li className="border-emphasis-v pl-3">Mairie de Differdange à 8 min à pied</li>
              <li className="border-emphasis-v pl-3">Fonds de Belval à 10 min en voiture</li>
              <li className="border-emphasis-v pl-3">Cité op der Léier (Oberkorn) à 5 min</li>
              <li className="border-emphasis-v pl-3">Gare CFL Differdange à 12 min à pied</li>
            </ul>
            <p className="mt-6 font-body text-body-sm text-neutral-600">
              Plan d&apos;accès : depuis l&apos;A13, sortie Differdange, suivre centre-ville. Rue de l&apos;Alzette parallèle à la rivière, n° 36.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-6">
              3 services les plus demandés à Differdange.
            </h2>
            <RevealStagger className="space-y-3" staggerChildren={0.08}>
              {SERVICES_LOCAUX.map((s) => (
                <RevealItem key={s.title}>
                  <article className="rounded-md border border-hairline bg-secondary-50 p-5">
                    <h3 className="font-heading text-h4 font-semibold text-primary-700">{s.title}</h3>
                    <p className="mt-2 font-body text-body-sm text-neutral-700">{s.body}</p>
                  </article>
                </RevealItem>
              ))}
            </RevealStagger>
          </div>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-12 lg:py-16 border-y border-hairline">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-6">
              Chantier récent à Differdange.
            </h2>
          </RevealOnScroll>
          <RevealOnScroll>
            <blockquote className="border-l-2 border-primary-600 pl-5">
              <p className="font-heading text-h3 italic text-primary-700 leading-snug">
                « Double vitrage bué depuis 2 ans, intervention 48 h. Le devis a été clair avant la pose, l&apos;assurance a remboursé sans discuter. »
              </p>
              <footer className="mt-3 font-body text-body-sm text-neutral-700">
                Madame Leick — Differdange · double vitrage 4/16/4 remplacé · novembre 2025
              </footer>
            </blockquote>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">Atelier Klein, 36 rue de l&apos;Alzette</p>
            <h2 className="font-heading text-h2 font-semibold tracking-tight">
              Passez à l&apos;atelier, on regarde votre châssis ensemble.
            </h2>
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
              Demande de devis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
