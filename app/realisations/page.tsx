import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { BeforeAfterSlider } from "@/components/marketing/BeforeAfterSlider";
import { BUSINESS } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Réalisations — Vitrerie Klein, Differdange",
  description:
    "Chantiers récents Vitrerie Klein : vitrines, vérrières, miroiteries, double vitrage, garde-corps. Photos datées par commune du sud Luxembourg.",
  alternates: { canonical: `${BUSINESS.url}/realisations` },
};

const REALISATIONS = [
  {
    titre: "Vitrine Boutique Piazza",
    commune: "Oberkorn",
    type: "Vitrine magasin",
    description: "Vitrine sécurit 8 mm remplacée en urgence. Sécurisation à 8 h, devis transmis à 9 h pour l&apos;assurance, pose définitive avant 14 h.",
    date: "Février 2026",
    image: "/images/apres-vitrine.jpg",
    alt: "Vitrine Boutique Piazza Oberkorn sécurit 8 mm",
  },
  {
    titre: "Vérrière acier loft Belval",
    commune: "Esch-sur-Alzette",
    type: "Vérrière acier",
    description: "Vérrière acier thermolaqué noir mat entre cuisine et séjour, verre feuilleté 44.2. Mesure en novembre, pose en 4 semaines.",
    date: "Décembre 2025",
    image: "/images/realisation-verriere.jpg",
    alt: "Vérrière acier noir mat loft Belval",
  },
  {
    titre: "Double vitrage Ug 1.1",
    commune: "Oberkorn",
    type: "Remplacement double vitrage",
    description: "Remplacement de 6 fenêtres en double vitrage à isolation renforcée. Amélioration thermique et acoustique, chantier livré en 2 jours.",
    date: "Novembre 2025",
    image: "/images/apres-double-vitrage.jpg",
    alt: "Double vitrage Ug 1.1 Oberkorn 6 fenêtres",
  },
  {
    titre: "Miroir rétroéclairé LED",
    commune: "Differdange",
    type: "Miroiterie sur mesure",
    description: "Miroir biseauté avec éclairage LED périphérique pour salle de bain principale. Câblage et pose en 1 journée.",
    date: "Octobre 2025",
    image: "/images/service-miroiterie.jpg",
    alt: "Miroir rétroéclairé salle de bain Differdange",
  },
  {
    titre: "Paroi de douche sécurit 8 mm",
    commune: "Belvaux",
    type: "Verre sécurit",
    description: "Paroi de douche frameless en verre sécurit 8 mm, fixation chrome, mesure et pose en 2 jours.",
    date: "Septembre 2025",
    image: "/images/realisation-paroi-douche.jpg",
    alt: "Paroi douche sécurit 8 mm Belvaux",
  },
  {
    titre: "Vitrine agence gare",
    commune: "Pétange",
    type: "Vitrine magasin",
    description: "Vitrine agence gare Pétange, sécurit 10 mm grand format. Intervention un samedi matin, chantier en 4 h.",
    date: "Juillet 2025",
    image: "/images/service-vitrine.jpg",
    alt: "Vitrine agence gare Pétange sécurit 10 mm",
  },
  {
    titre: "Garde-corps feuilleté Pfaffenthal",
    commune: "Luxembourg-Ville",
    type: "Verre feuilleté",
    description: "Garde-corps balcon en verre feuilleté 44.2, validé INPA pour un immeuble classé du quartier Pfaffenthal.",
    date: "Mai 2025",
    image: "/images/service-feuillete.jpg",
    alt: "Garde-corps feuilleté 44.2 Pfaffenthal",
  },
  {
    titre: "Miroir biseauté hall d&apos;immeuble",
    commune: "Esch-sur-Alzette",
    type: "Miroiterie sur mesure",
    description: "Miroir biseauté 2,40 × 1,20 m, hall d&apos;immeuble syndic. Fixation par pattes invisibles, validation en AG.",
    date: "Mars 2025",
    image: "/images/service-miroiterie.jpg",
    alt: "Miroir biseauté hall immeuble Esch",
  },
  {
    titre: "Vitrocéramique sur mesure",
    commune: "Sanem",
    type: "Vitrocéramique",
    description: "Plaque vitrocéramique découpée aux mesures exactes pour un évier double atypique. Trempage, perçage, pose.",
    date: "Janvier 2025",
    image: "/images/service-vitroceramique.jpg",
    alt: "Vitrocéramique sur mesure Sanem",
  },
  {
    titre: "Remplacement vitrine cambriolage",
    commune: "Differdange",
    type: "Vitrine magasin",
    description: "Vitrine cassée par effraction, sécurisation dans l&apos;heure, devis transmis à l&apos;assurance le jour même, pose en 48 h.",
    date: "Décembre 2024",
    image: "/images/apres-vitrine.jpg",
    alt: "Vitrine cassée par effraction Differdange",
  },
];

export default function RealisationsPage() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Chantiers datés · 2024 – 2026</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              Chantiers à Differdange et alentours. Photos datées.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Vitrines, vérrières, miroiteries, double vitrage, garde-corps, parois de douche. Chaque chantier est daté, nommé par commune, et décrit techniquement. Aucun concurrent ne fait ça correctement.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-12 lg:py-16 border-b border-hairline">
        <div className="container-klein">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-8">
              Avant / après — 2 exemples Klein
            </h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <RevealOnScroll>
              <BeforeAfterSlider
                before={{ src: "/images/avant-double-vitrage.jpg", alt: "Double vitrage embué avant intervention" }}
                after={{ src: "/images/apres-double-vitrage.jpg", alt: "Double vitrage 4/16/4 remplacé" }}
                caption="Double vitrage embué — Differdange, novembre 2025"
              />
            </RevealOnScroll>
            <RevealOnScroll delay={0.08}>
              <BeforeAfterSlider
                before={{ src: "/images/avant-vitrine.jpg", alt: "Vitrine cassée avant intervention" }}
                after={{ src: "/images/apres-vitrine.jpg", alt: "Vitrine sécurit 8 mm posée" }}
                caption="Vitrine après effraction — Oberkorn, décembre 2024"
              />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-16 lg:py-24">
        <div className="container-klein">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-3 max-w-3xl">
              10 chantiers récents.
            </h2>
            <p className="mt-3 mb-12 font-body text-body text-neutral-700">
              Cliquez sur un chantier pour demander le même type d&apos;intervention.
            </p>
          </RevealOnScroll>

          <RevealStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" staggerChildren={0.06}>
            {REALISATIONS.map((r) => (
              <RevealItem key={r.titre}>
                <article className="group rounded-lg border border-hairline bg-secondary-100 overflow-hidden h-full flex flex-col">
                  <div className="aspect-[4/3] bg-secondary-200 overflow-hidden">
                    <img
                      src={r.image}
                      alt={r.alt}
                      className="w-full h-full object-cover photo-documentary group-hover:scale-[1.02] transition-transform duration-640"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="font-body text-overline uppercase tracking-wider text-primary-700">
                      {r.commune} · {r.date}
                    </p>
                    <h3
                      className="mt-2 font-heading text-h4 font-semibold text-primary-700"
                      dangerouslySetInnerHTML={{ __html: r.titre }}
                    />
                    <Badge variant="default" className="self-start mt-3">{r.type}</Badge>
                    <p
                      className="mt-4 font-body text-body-sm text-neutral-700 leading-relaxed flex-1"
                      dangerouslySetInnerHTML={{ __html: r.description }}
                    />
                    <Link
                      href="/devis"
                      className="mt-4 inline-flex items-center gap-2 link-underline font-body text-body-sm font-medium text-primary-700"
                    >
                      Demander le même type d&apos;intervention
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">Un projet similaire ?</p>
            <h2 className="font-heading text-h2 font-semibold tracking-tight">
              Décrivez votre chantier, on vous répond sous 24 h.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-secondary-100 text-primary-700 font-body font-medium hover:bg-secondary-200 transition-colors"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-secondary-200/40 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
            >
              Toutes les réalisations
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
