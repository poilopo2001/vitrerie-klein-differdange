import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { BUSINESS } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Demande de devis — Vitrerie Klein, LU",
  description:
    "Demande de devis vitrerie Klein : 4 étapes pour particuliers, syndics, commerces. Réponse sous 24 h ouvrées, devis détaillé avant pose.",
  alternates: { canonical: `${BUSINESS.url}/devis` },
};

const STEPS = [
  {
    n: "01",
    title: "Type d&apos;intervention",
    body: "Dépannage vitre cassée, miroiterie sur mesure, vérrière acier, vitrine, double vitrage, vitrocéramique ou autre.",
  },
  {
    n: "02",
    title: "Dimensions et châssis",
    body: "Largeur et hauteur approximatives en centimètres. Type de châssis : bois, PVC, alu, mixte. Une reprise de cote précise aura lieu sur place.",
  },
  {
    n: "03",
    title: "Photo et contexte",
    body: "Une photo accélère le devis. Décrivez la situation en quelques mots (type de vitre, ancienneté, exposition, accès).",
  },
  {
    n: "04",
    title: "Coordonnées et créneau",
    body: "Prénom, nom, email, téléphone, commune. Indiquez le délai souhaité : urgence 24-48 h, cette semaine, ce mois-ci.",
  },
];

export default function DevisPage() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Devis" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Devis Klein · réponse sous 24 h ouvrées</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              4 étapes pour un devis détaillé. Sans engagement.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Le formulaire est rapide (2 à 3 minutes). Si vous préférez nous parler directement, on décroche au {BUSINESS.phone}.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((s) => (
              <RevealOnScroll key={s.n} delay={Number(s.n) * 0.06}>
                <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                  <p className="font-body text-overline uppercase tracking-wider text-primary-700">Étape {s.n}</p>
                  <h2
                    className="mt-3 font-heading text-h4 font-semibold text-primary-700"
                    dangerouslySetInnerHTML={{ __html: s.title }}
                  />
                  <p
                    className="mt-3 font-body text-body-sm text-neutral-700 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: s.body }}
                  />
                </article>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll>
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-primary-600 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
              >
                Démarrer ma demande
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md border border-primary-600 text-primary-700 font-body font-medium hover:bg-primary-600 hover:text-secondary-100 transition-colors"
              >
                <Phone className="h-4 w-4" />
                Appeler maintenant
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-300 border-y border-hairline px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-8">
              Ce qu&apos;il y a dans un devis Klein.
            </h2>
          </RevealOnScroll>
          <RevealStagger className="space-y-3" staggerChildren={0.06}>
            {[
              "Fourniture du vitrage (type, épaisseur, dimensions au mm)",
              "Dépose de l'ancien vitrage et nettoyage du chantier",
              "Parcloses, mastic silicone, cales de vitrage",
              "Main-d'œuvre de pose (temps estimé)",
              "Déplacement (Differdange inclus, surplus au-delà communiqué)",
              "Validité 30 jours — pas de surprise à la facture",
              "Garantie décennale sur la pose, RC professionnelle Luxembourg",
            ].map((line) => (
              <RevealItem key={line}>
                <p className="font-body text-body text-neutral-700 flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary-700 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
          <p className="mt-8 font-body text-body-sm text-neutral-600 italic">
            Pas de devis, pas de coupe. Vous voyez ce que vous payez avant la première lame.
          </p>
        </div>
      </section>
    </>
  );
}
