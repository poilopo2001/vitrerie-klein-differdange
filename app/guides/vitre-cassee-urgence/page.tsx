import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone, Shield, Camera, FileText, AlertTriangle } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { FAQ } from "@/components/marketing/FAQ";
import { BUSINESS } from "@/lib/data/business";
import { articleSchema, faqSchema, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Vitre cassée : que faire en urgence au Luxembourg ?",
  description:
    "Guide complet vitre cassée au Luxembourg : 6 étapes en urgence, rôle du vitrier, démarches assurance, délais sécurisation. Sources ITM et INPA.",
  alternates: { canonical: `${BUSINESS.url}/guides/vitre-cassee-urgence` },
};

const STEPS = [
  { n: "01", title: "Sécuriser immédiatement", body: "Éloigner enfants et animaux. Ne pas toucher aux éclats. Caler la baie avec une couverture épaisse pour limiter les courants d'air et l'intrusion." },
  { n: "02", title: "Photographier la scène", body: "Avant tout nettoyage. Les photos serviront à l'assurance et au vitrier pour préparer la coupe avant de se déplacer." },
  { n: "03", title: "Appeler un vitrier", body: "Numéro Klein : +352 27 15 25 35. Pas de standard externalisé, on décroche ou on rappelle dans la journée." },
  { n: "04", title: "Sécurisation provisoire", body: "Contreplaqué ou vitrage provisoire posé par Klein dans l'heure sur Differdange, Oberkorn, Pétange, Rodange." },
  { n: "05", title: "Déclaration assurance", body: "Déclaration dans les 5 jours ouvrés. Devis transmis par Klein dans la journée pour joindre à votre déclaration." },
  { n: "06", title: "Pose définitive", body: "Mesure précise, commande atelier, pose. Garantie décennale sur la pose, RC pro Luxembourg." },
];

const CAS = [
  { title: "Vitre cassée par tentative d'effraction", body: "Avant d'appeler le vitrier : dépôt de plainte à la police. Conserver la scène en l'état. Photographs de chaque côté du vitrage. Le devis Klein mentionnera explicitement le contexte « effraction » pour faciliter l'indemnisation." },
  { title: "Tempête ou grêle", body: "Les assurances couvrent généralement le bris de glace. Pour une fenêtre complète brisée, sécuriser d'abord avec une bâche, puis appel vitrier. Si plusieurs fenêtres sont touchées, on peut grouper les poses pour réduire les frais de déplacement." },
  { title: "Accident domestique", body: "Ballon de football, chute de meuble, maladresse : c'est le cas le plus fréquent. La casse est généralement couverte par l'assurance habitation (option « bris de glace » ou incluse dans la multirisque)." },
];

export default function Page() {
  const ld = [
    articleSchema({
      slug: "vitre-cassee-urgence",
      title: "Vitre cassée : que faire en urgence au Luxembourg ?",
      description: "6 étapes dans l'ordre, rôle du vitrier, démarches assurance, délais sécurisation.",
    }),
    faqSchema([
      {
        question: "Mon assurance habitation couvre-t-elle une vitre cassée ?",
        answer: "Dans la majorité des cas oui. L'option « bris de glace » est souvent incluse dans la multirisque habitation. Le devis Klein est conforme pour la déclaration.",
      },
      {
        question: "Quel délai pour une intervention le samedi ?",
        answer: "Sécurisation immédiate possible 7j/7 sur appel. Remplacement définitif planifié en début de semaine suivante.",
      },
      {
        question: "Comment déclarer un sinistre vitre à l'assurance ?",
        answer: "Déclaration dans les 5 jours ouvrés par courrier ou espace client en ligne. Joindre le devis Klein, les photos de la casse, et le cas échéant le dépôt de plainte.",
      },
      {
        question: "Puis-je nettoyer moi-même les éclats avant l'arrivée du vitrier ?",
        answer: "Oui pour les petits débris, en vous protégeant les mains. Conservez les gros morceaux pour l'assurance. Photographiez la scène avant nettoyage.",
      },
    ]),
    breadcrumbSchema([
      { name: "Accueil", href: "/" },
      { name: "Guides", href: "/guides" },
      { name: "Vitre cassée urgence", href: "/guides/vitre-cassee-urgence" },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Guides", href: "/guides" }, { label: "Vitre cassée urgence" }]} />

      <article className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-20 lg:pb-20">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Guide · Vitre cassée · Urgence LU</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 tracking-tight">
              Vitre cassée : que faire en urgence au Luxembourg ?
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 font-body text-body-lg text-neutral-700 leading-relaxed">
              Tempête, tentative d&apos;effraction, accident domestique : situation fréquente au LU. Ce guide pose les 6 étapes à suivre dans l&apos;ordre, du réflexe de sécurisation à la pose définitive. Sources ITM-CRF, INPA.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.24}>
            <div className="mt-7 flex flex-wrap gap-2 font-body text-caption text-neutral-600">
              <span className="px-2 py-1 rounded-sm bg-secondary-200 border border-hairline">Lecture 8 min</span>
              <span className="px-2 py-1 rounded-sm bg-secondary-200 border border-hairline">Sources : ITM-CRF, INPA</span>
              <span className="px-2 py-1 rounded-sm bg-secondary-200 border border-hairline">Mis à jour juillet 2026</span>
            </div>
          </RevealOnScroll>
        </div>
      </article>

      <section className="bg-secondary-100 px-6 lg:px-12 py-12 lg:py-16 border-y border-hairline">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-3">
              6 étapes à suivre dans l&apos;ordre.
            </h2>
            <p className="mb-10 font-body text-body text-neutral-700">
              Suivre ce déroulé limite les risques (blessure, intrusion) et accélère la prise en charge par votre assurance.
            </p>
          </RevealOnScroll>
          <RevealStagger className="space-y-4" staggerChildren={0.06}>
            {STEPS.map((s) => (
              <RevealItem key={s.n}>
                <article className="flex gap-5 rounded-lg border border-hairline bg-secondary-50 p-5">
                  <span className="shrink-0 w-12 h-12 rounded-full bg-primary-600 text-secondary-100 flex items-center justify-center font-heading font-semibold">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-heading text-h4 font-semibold text-primary-700">{s.title}</h3>
                    <p className="mt-2 font-body text-body-sm text-neutral-700 leading-relaxed">{s.body}</p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-3">
              3 cas particuliers.
            </h2>
            <p className="mb-8 font-body text-body text-neutral-700">
              Quelques situations courantes où le déroulé varie légèrement.
            </p>
          </RevealOnScroll>
          <RevealStagger className="space-y-4" staggerChildren={0.08}>
            {CAS.map((c) => (
              <RevealItem key={c.title}>
                <article className="rounded-md border border-hairline bg-secondary-50 p-5">
                  <h3 className="font-heading text-h4 font-semibold text-primary-700">{c.title}</h3>
                  <p className="mt-2 font-body text-body-sm text-neutral-700 leading-relaxed">{c.body}</p>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-12 lg:py-16 border-y border-hairline">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-3">
              Normes et sources.
            </h2>
            <ul className="space-y-3 font-body text-body text-neutral-700">
              <li className="border-l-2 border-secondary-500 pl-4">
                <strong className="text-primary-700">ITM-CRF</strong> — Inspection du Travail et des Mines, Condition de travail et de sécurité. Régit notamment les hauteurs de garde-corps et la nature du vitrage requis (44.2 minimum pour un balcon).
              </li>
              <li className="border-l-2 border-secondary-500 pl-4">
                <strong className="text-primary-700">INPA</strong> — Institut National du Patrimoine Architectural. Pour les immeubles classés du centre historique (Pfaffenthal, Clausen, Grund), validation préalable INPA pour le choix du vitrage.
              </li>
              <li className="border-l-2 border-secondary-500 pl-4">
                <strong className="text-primary-700">EN 14449</strong> — Norme européenne pour le verre feuilleté. Classification selon composition (44.2, 55.2, etc.).
              </li>
              <li className="border-l-2 border-secondary-500 pl-4">
                <strong className="text-primary-700">EN 12150</strong> — Norme européenne pour le verre sécurit (trempé thermiquement).
              </li>
            </ul>
          </RevealOnScroll>
        </div>
      </section>

      <FAQ
        title="Questions fréquentes"
        items={[
          {
            question: "Mon assurance habitation couvre-t-elle une vitre cassée ?",
            answer:
              "Dans la majorité des cas oui. L&apos;option « bris de glace » est souvent incluse dans la multirisque habitation. Le devis Klein est conforme pour la déclaration.",
          },
          {
            question: "Quel délai pour une intervention le samedi ?",
            answer:
              "Sécurisation immédiate possible 7j/7 sur appel. Remplacement définitif planifié en début de semaine suivante, sous 24 à 72 h selon le type de vitrage.",
          },
          {
            question: "Comment déclarer un sinistre vitre à l&apos;assurance ?",
            answer:
              "Déclaration dans les 5 jours ouvrés par courrier ou espace client en ligne. Joindre le devis Klein, les photos de la casse, et le cas échéant le dépôt de plainte.",
          },
          {
            question: "Puis-je nettoyer moi-même les éclats avant l&apos;arrivée du vitrier ?",
            answer:
              "Oui pour les petits débris, en vous protégeant les mains avec des gants épais. Conservez les gros morceaux pour l&apos;assurance. Photographiez la scène avant nettoyage.",
          },
          {
            question: "Un syndic peut-il grouper plusieurs poses ?",
            answer:
              "Oui, on propose des poses groupées par immeuble avec factures détaillées par lot. C&apos;est un cas fréquent à Esch, Belvaux, Oberkorn.",
          },
        ]}
      />

      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">Vitre cassée maintenant ?</p>
            <h2 className="font-heading text-h2 font-semibold tracking-tight">
              Appelez Klein, on sécurise dans l&apos;heure.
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
              href="/services/depannage-vitrerie"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-secondary-200/40 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
            >
              Page dépannage vitrerie
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
