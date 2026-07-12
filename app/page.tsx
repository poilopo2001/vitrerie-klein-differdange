import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Phone,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  Square,
  LayoutGrid,
  Sparkles,
  Hammer,
  Layers,
  Building2,
  Flame,
  GlassWater,
  Gauge,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Button } from "@/components/ui/button";
import { BentoGrid, BentoGridItem, ProofCard } from "@/components/ui/bento-grid";
import { Marquee, MarqueeItem } from "@/components/ui/marquee";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { ProcessTimeline, type ProcessStep } from "@/components/marketing/ProcessTimeline";
import { ServiceBentoGrid } from "@/components/marketing/ServiceCardBento";
import { BeforeAfterSlider } from "@/components/marketing/BeforeAfterSlider";
import { FAQ } from "@/components/marketing/FAQ";
import { BUSINESS, SERVICES, ZONES } from "@/lib/data/business";
import { localBusinessSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Vitrerie Klein — Vitrier-miroitier à Differdange",
  description:
    "Vitrier-miroitier à Differdange depuis 12 ans. Atelier 36 rue de l'Alzette. Dépannage vitre 6j/7, miroiterie sur mesure, vérrière acier. 700 poses/an, devis sous 24 h.",
  alternates: { canonical: `${BUSINESS.url}/` },
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    label: "Diagnostic",
    title: "Diagnostic et devis clair",
    description:
      "Appel, photo par SMS si besoin, devis détaillé sous 24 h ouvrées. Vous voyez ce que vous payez avant la première coupe.",
    image: { src: "/images/process-01.jpg", alt: "Diagnostic Klein au 36 rue de l'Alzette" },
    duration: "Sous 24 h",
  },
  {
    number: "02",
    label: "Mesure sur site",
    title: "Prise de mesure sur place",
    description:
      "Déplacement à l'atelier ou sur chantier. Cote précise au millimètre, repérage du châssis, nature du bâti (bois, PVC, alu).",
    image: { src: "/images/process-02.jpg", alt: "Mesure au mètre sur châssis Differdange" },
    duration: "Visite : 1 à 2 h",
  },
  {
    number: "03",
    label: "Coupe en atelier",
    title: "Découpe et fabrication atelier",
    description:
      "Au 36 rue de l'Alzette. Table de découpe, contrôle qualité avant pose, parcloses alignées. Vous pouvez passer voir la coupe.",
    image: { src: "/images/process-03.jpg", alt: "Table de découpe au 36 rue de l'Alzette" },
    duration: "Atelier : 2 à 5 jours",
    proof: { value: "700", label: "poses par an" },
  },
  {
    number: "04",
    label: "Pose et contrôle",
    title: "Pose et contrôle final",
    description:
      "Intervention tenue dans le délai annoncé. Nettoyage du chantier, contrôle final, garantie décennale sur la pose.",
    image: { src: "/images/process-04.jpg", alt: "Pose d'un double vitrage 4/16/4 Oberkorn" },
    duration: "Pose : 2 à 4 h par ouvrant",
  },
];

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "depannage-vitrerie": AlertTriangle,
  miroiterie: Square,
  verriere: LayoutGrid,
  "pose-vitre": Hammer,
  "remplacement-double-vitrage": Layers,
  "vitrine-magasin": Building2,
  "verre-feuillete": ShieldCheck,
  "verre-securit": Flame,
  "reparation-vitre": Wrench,
  "remplacement-vitre": GlassWater,
  vitroceramique: Sparkles,
};

export default function Home() {
  const ld = localBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />

      {/* ─── Hero ─── */}
      <section className="bg-secondary-300 px-0 sm:px-6 lg:px-12 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-32">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">
              Vitrier-miroitier · Differdange · 36 rue de l&apos;Alzette
            </Badge>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-[2.35rem] leading-[1.04] sm:text-display-xl font-semibold text-primary-700 max-w-4xl tracking-tight">
              Vitrier à Differdange.
              <br />
              <span className="text-primary-600">Mesuré sur place, facturé ce qui est posé.</span>
            </h1>
          </RevealOnScroll>

          <RevealOnScroll delay={0.16}>
            <p className="mt-6 sm:mt-8 max-w-2xl font-body text-body sm:text-body-lg text-neutral-700 leading-relaxed">
              Atelier et showroom au 36 rue de l&apos;Alzette. 12 ans à découper et poser du verre dans le sud Luxembourg. Dépannage vitre cassée sous 24 à 48 h, miroiterie sur mesure, vérrière acier, vitrine commerciale.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.24}>
            <div className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton ariaLabel="Demander un devis sous 24 heures">
                Demander un devis sous 24 h
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <a
                href="tel:+35227152535"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-primary-600 bg-secondary-100 text-primary-700 font-body font-medium hover:bg-primary-600 hover:text-secondary-100 transition-colors"
              >
                <Phone className="h-4 w-4" />
                +352 27 15 25 35
              </a>
            </div>
          </RevealOnScroll>

          {/* Preuves — motif signature */}
          <RevealStagger
            className="mt-10 sm:mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
            staggerChildren={0.08}
            delayChildren={0.32}
          >
            <RevealItem>
              <ProofCard
                figure={<span>12 ans</span>}
                label="À découper et poser du verre"
                hint="Atelier ouvert depuis 2014 à Differdange."
              />
            </RevealItem>
            <RevealItem>
              <ProofCard
                figure={<span>700 poses/an</span>}
                label="La main ne tremble pas"
                hint="Découpe, pose, contrôle — sur 10 communes."
              />
            </RevealItem>
            <RevealItem>
              <ProofCard
                figure={<span>6j/7</span>}
                label="Présent sur chantier"
                hint="Lundi-vendredi 7h30-18h. Samedi sur demande."
              />
            </RevealItem>
            <RevealItem>
              <ProofCard
                figure={<span>Décennale</span>}
                label="Garantie + RC pro LU"
                hint="Tous les points de fixation sont couverts."
              />
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      {/* ─── Marquee communes ─── */}
      <section className="border-y border-hairline py-10 bg-secondary-100">
        <div className="container-klein mb-3">
          <p className="font-body text-overline uppercase tracking-wider text-primary-700">
            On intervient sur 10 communes du sud Luxembourg
          </p>
        </div>
        <Marquee speed="slow">
          {ZONES.map((z) => (
            <MarqueeItem key={z.slug}>
              <span className="font-heading font-semibold text-primary-700">{z.name}</span>
              <span className="font-body text-caption text-neutral-600">· {z.delay}</span>
            </MarqueeItem>
          ))}
        </Marquee>
      </section>

      {/* ─── Services Bento ─── */}
      <section className="bg-secondary-300 px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <div className="mb-12 max-w-3xl">
            <RevealOnScroll>
              <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">
                Nos 11 services
              </p>
              <h2 className="font-heading text-h1 font-semibold text-primary-700 tracking-tight">
                Du simple vitrage au feuilleté 44.2.
              </h2>
              <p className="mt-4 font-body text-body-lg text-neutral-700">
                Atelier de découpe à Differdange, intervention 6j/7 sur Differdange, Oberkorn, Pétange, Rodange, Esch, Belvaux, Sanem, Dudelange, Mondercange et Luxembourg-Ville.
              </p>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.12}>
            <ServiceBentoGrid
              services={SERVICES.map((s) => ({
                slug: s.slug,
                title: s.title,
                description: s.short,
                image: s.image,
                ...((s as { urgence?: boolean }).urgence !== undefined
                  ? { urgence: (s as { urgence?: boolean }).urgence }
                  : {}),
              }))}
            />
          </RevealOnScroll>
        </div>
      </section>

      {/* ─── Process Timeline ─── */}
      <ProcessTimeline steps={PROCESS_STEPS} />

      {/* ─── Avant/après réalisations ─── */}
      <section className="bg-secondary-300 px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <div className="mb-12 max-w-3xl">
            <RevealOnScroll>
              <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">
                Chantiers datés
              </p>
              <h2 className="font-heading text-h1 font-semibold text-primary-700 tracking-tight">
                Avant / après — 3 cas Klein
              </h2>
              <p className="mt-4 font-body text-body-lg text-neutral-700">
                Double vitrage embué, vitrine après cambriolage, paroi de douche. Trois exemples que Klein mesure et pose dans le sud Luxembourg.
              </p>
            </RevealOnScroll>
          </div>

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

          <div className="mt-8 text-center">
            <Link
              href="/realisations"
              className="inline-flex items-center gap-2 link-underline font-body font-medium text-primary-700"
            >
              Voir toutes les réalisations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Témoignages ─── */}
      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-12 max-w-3xl">
              Trois chantiers, trois signatures.
            </h2>
          </RevealOnScroll>
          <RevealStagger
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            staggerChildren={0.1}
          >
            {[
              {
                name: "Famille Schmitz",
                commune: "Esch-sur-Alzette",
                detail:
                  "Vérrière acier entre cuisine et séjour, loft Belval. Mesure en mars, pose en 4 semaines. On a passé à l&apos;atelier pour valider la coupe.",
              },
              {
                name: "Boutique Piazza",
                commune: "Oberkorn",
                detail:
                  "Vitrine sécurit 8 mm cassée à 7 h. Sécurisation à 8 h, devis transmis à 9 h pour l&apos;assurance, pose définitive avant 14 h.",
              },
              {
                name: "Madame Leick",
                commune: "Differdange",
                detail:
                  "Double vitrage de la chambre bué depuis 2 ans. Diagnostic sur place, devis clair, remplacement en 48 h. L&apos;assurance a remboursé sans discuter.",
              },
            ].map((t) => (
              <RevealItem key={t.name}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>{t.name}</CardTitle>
                    <p className="text-caption text-muted-foreground font-body">
                      {t.commune} · 2025
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="font-heading text-body italic text-primary-700 leading-relaxed">
                      « {t.detail} »
                    </p>
                  </CardContent>
                </Card>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <FAQ
        title="Trois questions fréquentes"
        items={[
          {
            question: "Combien de temps pour une intervention ?",
            answer:
              "Sous 24 à 48 h sur Differdange, Oberkorn, Pétange, Rodange. Pour une vitrine cassée, sécurisation dans l'heure, pose définitive dans la semaine.",
          },
          {
            question: "Mon assurance habitation couvre-t-elle le remplacement ?",
            answer:
              "Dans la majorité des cas oui (bris de glace, tempête, effraction). On vous transmet un devis détaillé et conforme le jour même pour la déclaration à votre assureur.",
          },
          {
            question: "Quelle est la différence entre feuilleté et sécurit ?",
            answer:
              "Le feuilleté 44.2 tient en place en cas de choc (garde-corps, fenêtre basse). Le sécurit (verre trempé) explose en petits morceaux non tranchants (douche, porte, cloison). On vous oriente selon l'usage et la norme ITM-CRF si besoin.",
          },
        ]}
      />

      {/* ─── CTA final ─── */}
      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-20 lg:py-24">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">
              Un projet, une urgence ?
            </p>
            <h2 className="font-heading text-h2 font-semibold text-secondary-100 tracking-tight">
              On décroche, on mesure, on coupe.
            </h2>
            <p className="mt-4 font-body text-body-lg text-secondary-200/90">
              Atelier au 36 rue de l&apos;Alzette, Differdange. Lun-ven 7h30-18h, samedi sur demande. Décennale sur la pose, RC pro Luxembourg.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+35227152535"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-secondary-100 text-primary-700 font-body font-medium hover:bg-secondary-200 transition-colors"
            >
              <Phone className="h-4 w-4" />
              {BUSINESS.phone}
            </a>
            <Link
              href="/devis"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-secondary-200/40 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
            >
              Devis détaillé
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
