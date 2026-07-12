import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, AlertTriangle, Shield, Wrench, Camera } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { FAQ } from "@/components/marketing/FAQ";
import { BUSINESS } from "@/lib/data/business";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Dépannage vitrerie urgent à Differdange — 6j/7",
  description:
    "Vitrier en urgence à Differdange : sécurisation immédiate, remplacement vitre cassée sous 24 à 48 h. Atelier 36 rue de l'Alzette, devis avant pose.",
  alternates: { canonical: `${BUSINESS.url}/services/depannage-vitrerie` },
};

const STEPS = [
  { n: "01", title: "Sécurisation immédiate", body: "Contreplaqué ou vitrage provisoire. On intervient dans l'heure sur Differdange, Oberkorn, Pétange, Rodange." },
  { n: "02", title: "Diagnostic &amp; devis", body: "Photo par SMS ou WhatsApp, devis détaillé sous 24 h ouvrées. Vous voyez ce que vous payez avant la coupe." },
  { n: "03", title: "Prise de cote", body: "Visite atelier ou chantier, cote au millimètre sur châssis bois, PVC ou alu." },
  { n: "04", title: "Remplacement définitif", body: "Découpe atelier, pose avec parclose et mastic, contrôle qualité. Garantie décennale sur la pose." },
];

const DELAYS = [
  { type: "Simple vitrage (4 mm)", delay: "Sécurisation 1 h, remplacement 24-48 h", price: "à partir de 180 € TTC" },
  { type: "Double vitrage 4/16/4", delay: "Sécurisation 1 h, remplacement 48-72 h", price: "à partir de 220 € TTC" },
  { type: "Vitrine commerciale", delay: "Sécurisation 1 h, pose définitive 24-72 h", price: "à partir de 380 € TTC" },
];

export default function Page() {
  const ld = [
    serviceSchema({
      slug: "depannage-vitrerie",
      title: "Dépannage vitrerie",
      description: "Vitrier en urgence à Differdange : sécurisation immédiate, remplacement vitre cassée sous 24 à 48 h.",
    }),
    breadcrumbSchema([
      { name: "Accueil", href: "/" },
      { name: "Services", href: "/services" },
      { name: "Dépannage vitrerie", href: "/services/depannage-vitrerie" },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Services", href: "/services" }, { label: "Dépannage vitrerie" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-20 lg:pb-24">
        <div className="container-klein">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-danger-50 text-danger-500 border border-danger-500/30 font-body text-overline uppercase tracking-wider mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-danger-500 animate-pulse" />
                  Urgence 24-48 h
                </span>
              </RevealOnScroll>
              <RevealOnScroll delay={0.08}>
                <h1 className="font-heading text-display-lg font-semibold text-primary-700 tracking-tight">
                  Vitre cassée à Differdange ? On sécurise dans l&apos;heure, on remplace dans la semaine.
                </h1>
              </RevealOnScroll>
              <RevealOnScroll delay={0.16}>
                <p className="mt-6 font-body text-body-lg text-neutral-700 leading-relaxed">
                  Atelier Klein au 36 rue de l&apos;Alzette. Atelier de découpe à Differdange, intervention 6j/7 sur les 10 communes du sud Luxembourg. Sécurisation immédiate, devis signé avant pose.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={0.24}>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href={`tel:${BUSINESS.phoneTel}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-danger-500 text-secondary-100 font-body font-medium hover:bg-danger-500/90 transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Appeler maintenant
                  </a>
                  <Link
                    href="/devis"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-primary-600 text-primary-700 font-body font-medium hover:bg-primary-600 hover:text-secondary-100 transition-colors"
                  >
                    Devis en ligne
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </RevealOnScroll>
            </div>
            <RevealOnScroll delay={0.12} className="lg:col-span-5">
              <figure className="rounded-lg overflow-hidden border border-hairline bg-secondary-200">
                <img
                  src="/images/service-depannage.jpg"
                  alt="Dépannage vitrerie en cours à Differdange par Klein"
                  className="w-full aspect-[4/3] object-cover photo-documentary"
                  loading="eager"
                />
              </figure>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-8">
              Délais par type d&apos;urgence.
            </h2>
          </RevealOnScroll>
          <RevealStagger className="grid grid-cols-1 md:grid-cols-3 gap-4" staggerChildren={0.08}>
            {DELAYS.map((d) => (
              <RevealItem key={d.type}>
                <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                  <p className="font-body text-overline uppercase tracking-wider text-primary-700">{d.type}</p>
                  <p className="mt-3 font-body text-body text-neutral-700">{d.delay}</p>
                  <p className="mt-4 font-heading text-h4 font-semibold text-primary-700 tabular-nums">{d.price}</p>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-3">
              Process en 4 étapes.
            </h2>
            <p className="mb-10 font-body text-body text-neutral-700">
              Le même déroulé que pour un chantier planifié, en plus rapide. Pas de coup de téléphone interminable, pas de devis fantôme.
            </p>
          </RevealOnScroll>
          <RevealStagger className="space-y-4" staggerChildren={0.08}>
            {STEPS.map((s) => (
              <RevealItem key={s.n}>
                <article className="flex gap-5 rounded-lg border border-hairline bg-secondary-100 p-5">
                  <span className="shrink-0 w-12 h-12 rounded-full bg-primary-600 text-secondary-100 flex items-center justify-center font-heading font-semibold">
                    {s.n}
                  </span>
                  <div>
                    <h3
                      className="font-heading text-h4 font-semibold text-primary-700"
                      dangerouslySetInnerHTML={{ __html: s.title }}
                    />
                    <p
                      className="mt-2 font-body text-body-sm text-neutral-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: s.body }}
                    />
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-12 lg:py-16 border-y border-hairline">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-6">
              Mise en sécurité : à partir de 95 € TTC.
            </h2>
          </RevealOnScroll>
          <ul className="space-y-2 font-body text-body text-neutral-700">
            <li className="border-l-2 border-primary-600 pl-4">Mise en sécurité par contreplaqué : à partir de 95 € TTC</li>
            <li className="border-l-2 border-primary-600 pl-4">Remplacement simple vitrage 4 mm : à partir de 180 € TTC</li>
            <li className="border-l-2 border-primary-600 pl-4">Double vitrage 4/16/4 : à partir de 220 € TTC</li>
            <li className="border-l-2 border-primary-600 pl-4">Vitrine commerciale sécurit 8 mm : à partir de 380 € TTC</li>
          </ul>
          <p className="mt-6 font-body text-caption text-neutral-600 italic">
            Devis détaillé avant pose. Validité 30 jours. Garantie décennale + RC pro Luxembourg.
          </p>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <blockquote className="border-l-2 border-primary-600 pl-5">
              <p className="font-heading text-h3 italic text-primary-700 leading-snug">
                « Double vitrage bué depuis 2 ans, intervention 48 h. Le devis a été clair avant la pose, l&apos;assurance a remboursé sans discuter. »
              </p>
              <footer className="mt-3 font-body text-body-sm text-neutral-700">
                Madame Leick — Differdange · double vitrage remplacé · novembre 2025
              </footer>
            </blockquote>
          </RevealOnScroll>
        </div>
      </section>

      <FAQ
        title="5 questions fréquentes après une vitre cassée"
        items={[
          {
            question: "Mon assurance habitation couvre-t-elle le remplacement ?",
            answer: "Dans la majorité des cas oui (bris de glace, tempête, effraction). On vous transmet un devis détaillé et conforme le jour même pour la déclaration à votre assureur (Foyer, AXA, Bâloise, etc.).",
          },
          {
            question: "Quel délai pour une intervention le samedi ?",
            answer: "Sécurisation immédiate possible 7j/7 sur appel. Remplacement définitif planifié en début de semaine suivante, sous 24 à 72 h.",
          },
          {
            question: "Que faire en attendant l'arrivée du vitrier ?",
            answer: "Éloigner enfants et animaux. Ne pas toucher aux éclats. Calez la baie avec une couverture épaisse. Photographier la scène avant tout nettoyage, pour l'assurance.",
          },
          {
            question: "Garantie sur la pose ?",
            answer: "Garantie décennale sur tous les points de fixation et la tenue du vitrage. RC professionnelle Luxembourg. Attestation fournie sur demande.",
          },
          {
            question: "Pouvez-vous intervenir pour une vitrine de magasin ?",
            answer: "Oui, sécurisation dans l&apos;heure sur Differdange et Oberkorn, pose définitive sous 24 à 72 h. Voir la page vitrine magasin pour les délais par zone.",
          },
        ]}
      />

      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">Vitre cassée maintenant ?</p>
            <h2 className="font-heading text-h2 font-semibold tracking-tight">
              Appelez, on est souvent à l&apos;atelier à 50 m.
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
              Devis en ligne
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
