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
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Marquee, MarqueeItem } from "@/components/ui/marquee";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedNumber } from "@/components/ui/animated-number";
import {
  RevealOnScroll,
  RevealStagger,
  RevealItem,
} from "@/components/marketing/RevealOnScroll";
import {
  ProcessTimeline,
  type ProcessStep,
} from "@/components/marketing/ProcessTimeline";
import { ServiceBentoGrid } from "@/components/marketing/ServiceCardBento";
import { BeforeAfterSlider } from "@/components/marketing/BeforeAfterSlider";
import { FAQ } from "@/components/marketing/FAQ";
import { EditorialSectionHeader } from "@/components/marketing/EditorialSectionHeader";
import { ScrollHint } from "@/components/marketing/ScrollHint";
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
      <section className="relative overflow-hidden bg-secondary-300 px-0 sm:px-6 lg:px-12 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-32">
        {/* Monogramme "K" en filigrane — signature visuelle sobre */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-[6vw] -top-[8vw] sm:-right-[4vw] sm:-top-[5vw] select-none"
        >
          <span className="font-heading text-[28rem] sm:text-[40rem] lg:text-[56rem] leading-none text-primary-600/[0.035] tracking-tighter">
            K
          </span>
        </div>

        <div className="container-klein relative">
          {/* En-tête éditorial — numéro + label + filet */}
          <RevealOnScroll>
            <div className="mb-8 sm:mb-12 flex items-center gap-4 sm:gap-6">
              <span className="font-mono text-caption text-primary-600 tabular-nums">
                — N°01
              </span>
              <span className="block h-px w-8 sm:w-16 bg-primary-600/40" />
              <span className="font-body text-overline uppercase tracking-wider text-primary-700 whitespace-nowrap">
                Atelier · depuis 2014
              </span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <Badge variant="certif" className="mb-6 sm:mb-8">
              Vitrier-miroitier · Differdange · 36 rue de l&apos;Alzette
            </Badge>
          </RevealOnScroll>

          {/* H1 staggeré ligne par ligne — effet éditorial */}
          <h1 className="font-heading text-[2.35rem] leading-[1.04] sm:text-display-xl font-semibold text-primary-700 max-w-4xl tracking-tight">
            <RevealOnScroll as="span" delay={0.16} distance={20} duration={0.64}>
              <span className="block">Vitrier à Differdange.</span>
            </RevealOnScroll>
            <RevealOnScroll as="span" delay={0.28} distance={20} duration={0.64}>
              <span className="block text-primary-600 italic font-normal mt-1 sm:mt-2">
                Mesuré sur place, facturé ce qui est posé.
              </span>
            </RevealOnScroll>
          </h1>

          <RevealOnScroll delay={0.4}>
            <p className="mt-6 sm:mt-8 max-w-2xl font-body text-body sm:text-body-lg text-neutral-700 leading-relaxed">
              Atelier et showroom au 36 rue de l&apos;Alzette. 12 ans à
              découper et poser du verre dans le sud Luxembourg. Dépannage
              vitre cassée sous 24 à 48 h, miroiterie sur mesure, vérrière
              acier, vitrine commerciale.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.48}>
            <div className="mt-7 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton ariaLabel="Demander un devis sous 24 heures">
                Demander un devis sous 24 h
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <a
                href="tel:+35227152535"
                className="group/phone inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-primary-600 bg-secondary-100 text-primary-700 font-body font-medium hover:bg-primary-600 hover:text-secondary-100 transition-all duration-200 ease-out-soft hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4 transition-transform duration-200 group-hover/phone:rotate-12" />
                +352 27 15 25 35
              </a>
            </div>
          </RevealOnScroll>

          {/* Preuves — motif signature, avec AnimatedNumber sur 12 et 700 */}
          <RevealStagger
            className="mt-10 sm:mt-16 lg:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6"
            staggerChildren={0.08}
            delayChildren={0.56}
          >
            <RevealItem>
              <ProofCard
                figure={
                  <>
                    <AnimatedNumber value={12} duration={1.4} />
                    <span className="text-[0.6em] font-medium ml-1">ans</span>
                  </>
                }
                label="À découper et poser du verre"
                hint="Atelier ouvert depuis 2014 à Differdange."
              />
            </RevealItem>
            <RevealItem>
              <ProofCard
                figure={
                  <>
                    <AnimatedNumber value={700} duration={1.8} />
                    <span className="text-[0.55em] font-medium ml-1">poses/an</span>
                  </>
                }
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

          {/* Scroll hint — indice visuel sobre */}
          <RevealOnScroll delay={0.88} duration={0.64}>
            <ScrollHint />
          </RevealOnScroll>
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
              <span className="font-heading font-semibold text-primary-700">
                {z.name}
              </span>
              <span className="font-body text-caption text-neutral-600">
                · {z.delay}
              </span>
            </MarqueeItem>
          ))}
        </Marquee>
      </section>

      {/* ─── Services Bento ─── */}
      <section className="bg-secondary-300 px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <EditorialSectionHeader
            number="02"
            label="Services"
            description="Du simple vitrage au feuilleté 44.2. Atelier de découpe à Differdange, intervention 6j/7 sur Differdange, Oberkorn, Pétange, Rodange, Esch, Belvaux, Sanem, Dudelange, Mondercange et Luxembourg-Ville."
          />

          <RevealOnScroll delay={0.12}>
            <h2 className="font-heading text-h1 font-semibold text-primary-700 tracking-tight max-w-3xl mb-12">
              Onze corps de métier, un seul numéro.
            </h2>
          </RevealOnScroll>

          <RevealOnScroll delay={0.16}>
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
      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <EditorialSectionHeader
            number="03"
            label="Méthode"
            description="Quatre étapes, du premier appel à la pose. Chaque chantier suit le même rythme — celui qui vous évite les surprises."
          />
        </div>
        <ProcessTimeline steps={PROCESS_STEPS} />
      </section>

      {/* ─── Avant/après réalisations ─── */}
      <section className="bg-secondary-300 px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <EditorialSectionHeader
            number="04"
            label="Chantiers datés"
            description="Double vitrage embué, vitrine après cambriolage, paroi de douche. Trois exemples que Klein mesure et pose dans le sud Luxembourg."
          />

          <RevealOnScroll delay={0.12}>
            <h2 className="font-heading text-h1 font-semibold text-primary-700 tracking-tight max-w-3xl mb-12">
              Avant / après — 3 cas Klein
            </h2>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <RevealOnScroll>
              <BeforeAfterSlider
                before={{
                  src: "/images/avant-double-vitrage.jpg",
                  alt: "Double vitrage embué avant intervention",
                }}
                after={{
                  src: "/images/apres-double-vitrage.jpg",
                  alt: "Double vitrage 4/16/4 remplacé",
                }}
                caption="Double vitrage embué — Differdange, novembre 2025"
              />
            </RevealOnScroll>
            <RevealOnScroll delay={0.08}>
              <BeforeAfterSlider
                before={{
                  src: "/images/avant-vitrine.jpg",
                  alt: "Vitrine cassée avant intervention",
                }}
                after={{
                  src: "/images/apres-vitrine.jpg",
                  alt: "Vitrine sécurit 8 mm posée",
                }}
                caption="Vitrine après effraction — Oberkorn, décembre 2024"
              />
            </RevealOnScroll>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/realisations"
              className="group/link inline-flex items-center gap-2 link-underline font-body font-medium text-primary-700"
            >
              Voir toutes les réalisations
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Témoignages ─── */}
      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <EditorialSectionHeader
            number="05"
            label="Signatures"
            description="Trois chantiers, trois signatures. Pas d'avis Google laissé par un cousin — des clients qu'on peut recroiser dans le sud."
          />

          <RevealOnScroll delay={0.08}>
            <h2 className="font-heading text-h1 font-semibold text-primary-700 tracking-tight max-w-3xl mb-12">
              Ce qu&apos;on entend en repartant.
            </h2>
          </RevealOnScroll>

          <RevealStagger
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            staggerChildren={0.12}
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
            ].map((t, i) => (
              <RevealItem key={t.name}>
                <Card className="group/t h-full transition-all duration-320 ease-out-soft hover:-translate-y-1 hover:shadow-md hover:border-primary-600/30">
                  <CardHeader>
                    {/* Numéro éditorial discret sur le témoignage */}
                    <span className="font-mono text-[10px] tracking-[0.2em] text-primary-600/50 mb-2">
                      T—{String(i + 1).padStart(2, "0")}
                    </span>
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
      <section className="bg-secondary-300 px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <EditorialSectionHeader
            number="06"
            label="Questions fréquentes"
          />

          <FAQ
            title="Trois questions qu'on nous pose chaque semaine."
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
        </div>
      </section>

      {/* ─── CTA final ─── */}
      <section className="relative overflow-hidden bg-primary-600 text-secondary-100 px-6 lg:px-12 py-20 lg:py-28">
        {/* Filigrane "K" miroir, équilibre visuel avec le hero */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-[4vw] -bottom-[10vw] select-none"
        >
          <span className="font-heading text-[40rem] leading-none text-secondary-100/[0.025] tracking-tighter">
            K
          </span>
        </div>

        <div className="container-klein relative">
          {/* Numéro éditorial + label */}
          <RevealOnScroll>
            <div className="mb-8 flex items-center gap-4 sm:gap-6">
              <span className="font-mono text-caption text-accent-300 tabular-nums">
                — N°07
              </span>
              <span className="block h-px w-8 sm:w-16 bg-secondary-200/40" />
              <span className="font-body text-overline uppercase tracking-wider text-secondary-200/80 whitespace-nowrap">
                Dernier acte
              </span>
            </div>
          </RevealOnScroll>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div className="max-w-2xl">
              <RevealOnScroll delay={0.08}>
                <h2 className="font-heading text-h2 font-semibold text-secondary-100 tracking-tight">
                  On décroche, on mesure, on coupe.
                </h2>
              </RevealOnScroll>
              <RevealOnScroll delay={0.16}>
                <p className="mt-5 font-body text-body-lg text-secondary-200/90">
                  Atelier au 36 rue de l&apos;Alzette, Differdange. Lun-ven
                  7h30-18h, samedi sur demande. Décennale sur la pose, RC pro
                  Luxembourg.
                </p>
              </RevealOnScroll>
              <RevealOnScroll delay={0.24}>
                <p className="mt-6 font-heading italic text-secondary-200/70 text-body">
                  — Klein &amp; fils, Differdange
                </p>
              </RevealOnScroll>
            </div>
            <RevealOnScroll delay={0.16}>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+35227152535"
                  className="group/cta inline-flex items-center gap-2 px-6 py-3 rounded-md bg-secondary-100 text-primary-700 font-body font-medium hover:bg-secondary-200 transition-all duration-200 ease-out-soft hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4 transition-transform duration-200 group-hover/cta:rotate-12" />
                  {BUSINESS.phone}
                </a>
                <Link
                  href="/devis"
                  className="group/dev inline-flex items-center gap-2 px-6 py-3 rounded-md border border-secondary-200/40 text-secondary-100 font-body font-medium hover:bg-primary-700 hover:border-secondary-200/60 transition-all duration-200 ease-out-soft hover:-translate-y-0.5"
                >
                  Devis détaillé
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/dev:translate-x-1" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * ProofCard — Variante locale pour la home (utilise AnimatedNumber).
 * Style identique au composant UI mais exporté ici pour éviter un import
 * cyclique dans une Server Component.
 */
function ProofCard({
  figure,
  label,
  hint,
}: {
  figure: React.ReactNode;
  label: string;
  hint?: string;
}) {
  return (
    <div className="group/p border-emphasis-v rounded-md bg-secondary-100 p-4 sm:p-6 transition-all duration-320 ease-out-soft hover:shadow-md hover:-translate-y-0.5 hover:bg-secondary-50">
      <div className="font-heading text-primary-600 text-[1.625rem] sm:text-[clamp(2.25rem,2.5vw+0.5rem,3rem)] font-semibold leading-none tracking-tight tabular-nums break-words">
        {figure}
      </div>
      <div className="mt-3 font-body text-overline uppercase tracking-wider text-primary-600">
        {label}
      </div>
      {hint && (
        <div className="mt-2 font-body text-caption text-neutral-600">
          {hint}
        </div>
      )}
    </div>
  );
}