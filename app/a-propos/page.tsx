import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { ProofCard } from "@/components/ui/bento-grid";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { BUSINESS } from "@/lib/data/business";
import { localBusinessSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "À propos — Vitrerie Klein, 12 ans à Differdange",
  description:
    "Vitrerie Klein, 12 ans d'expérience, 700 poses/an à Differdange. Atelier 36 rue de l'Alzette, garantie décennale, RC pro Luxembourg.",
  alternates: { canonical: `${BUSINESS.url}/a-propos` },
};

export default function AProposPage() {
  const ld = localBusinessSchema({
    "@type": ["LocalBusiness", "Organization"],
    founder: { "@type": "Person", name: "Klein" },
    foundingDate: "2014",
    numberOfEmployees: 3,
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">
              Vitrerie Klein · Differdange depuis 2014
            </Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              12 ans, 700 poses par an — la même paire de mains.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Atelier Klein au 36 rue de l&apos;Alzette, à Differdange. 12 ans de coupe et de pose dans le sud Luxembourg. Engagement : mesuré sur place, facturé ce qui est posé.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-20 lg:py-28">
        <div className="container-klein max-w-4xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 mb-6 tracking-tight">
              L&apos;histoire.
            </h2>
            <p className="font-body text-body-lg text-neutral-700 leading-relaxed">
              Klein créé en 2014 à Differdange, au bord de l&apos;Alzette. Choix volontaire de s&apos;ancrer dans le Minett, à 20 minutes de Luxembourg-Ville et à la frontière française — pour servir une clientèle à la fois luxembourgeoise, frontalière et francophone. 12 ans plus tard, l&apos;atelier et le showroom sont toujours au même endroit, et la majorité de la clientèle vient sur recommandation.
            </p>
            <p className="mt-6 font-body text-body text-neutral-700 leading-relaxed">
              Differdange, c&apos;est le sud du fer et du verre : les hauts-fourneaux reconvertis à Belval, la gare transfrontalière à Pétange, les immeubles haussmanniens d&apos;Esch. Le verre y a remplacé la fonte comme matière de précision. Klein s&apos;inscrit dans cette continuité sans en faire un folklore : on mesure, on coupe, on pose.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-300 border-y border-hairline px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein">
          <RevealStagger
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
            staggerChildren={0.08}
          >
            <RevealItem>
              <ProofCard figure={<span>12 ans</span>} label="Atelier ouvert" hint="Depuis 2014, même adresse." />
            </RevealItem>
            <RevealItem>
              <ProofCard figure={<span>700</span>} label="Poses par an" hint="Découpe, miroiterie, vérrière." />
            </RevealItem>
            <RevealItem>
              <ProofCard figure={<span>6j/7</span>} label="Disponibilité chantier" hint="Lundi-vendredi 7h30-18h." />
            </RevealItem>
            <RevealItem>
              <ProofCard figure={<span>Décennale</span>} label="Garantie + RC pro LU" hint="Tous points de fixation." />
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-24 lg:py-32">
        <div className="container-klein">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 mb-10 max-w-3xl tracking-tight">
              L&apos;équipe.
            </h2>
          </RevealOnScroll>
          <RevealStagger
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            staggerChildren={0.1}
          >
            <RevealItem>
              <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                <Badge variant="default">Klein</Badge>
                <h3 className="mt-4 font-heading text-h4 font-semibold text-primary-700">Artisan vitrier-miroitier fondateur</h3>
                <p className="mt-3 font-body text-body-sm text-neutral-700 leading-relaxed">
                  Atelier, devis, poses techniques : vérrière, garde-corps, vitrocéramique. Mesure sur place, signature du devis avant la première coupe.
                </p>
              </article>
            </RevealItem>
            <RevealItem>
              <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                <Badge variant="default">Atelier de découpe</Badge>
                <h3 className="mt-4 font-heading text-h4 font-semibold text-primary-700">36 rue de l&apos;Alzette</h3>
                <p className="mt-3 font-body text-body-sm text-neutral-700 leading-relaxed">
                  Coupe au coupe-verre, polissage, contrôle qualité avant pose. Trempage externalisé pour le sécurit. Stock petit vitrage 4, 6, 8 mm.
                </p>
              </article>
            </RevealItem>
            <RevealItem>
              <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                <Badge variant="default">Poseurs</Badge>
                <h3 className="mt-4 font-heading text-h4 font-semibold text-primary-700">2 à 3 poseurs</h3>
                <p className="mt-3 font-body text-body-sm text-neutral-700 leading-relaxed">
                  Intervention 6j/7 sur Differdange et communes limitrophes. Poses groupées pour syndics de copropriété, factures détaillées par lot.
                </p>
              </article>
            </RevealItem>
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-20 lg:py-28">
        <div className="container-klein grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 mb-6 tracking-tight">
              L&apos;atelier-showroom.
            </h2>
            <p className="font-body text-body text-neutral-700 leading-relaxed mb-6">
              Atelier et showroom au 36 rue de l&apos;Alzette, L-2585 Differdange. Vous passez, on regarde votre châssis ensemble. Échantillons de verre disponibles : clair, dépoli, granité, vieilli, rétroéclairé.
            </p>
            <ul className="space-y-2 font-body text-body text-neutral-700">
              {[
                "Showroom ouvert aux heures d'atelier",
                "Échantillons de verre disponibles",
                "Devis signé sur place",
                "Découpe atelier au coupe-verre",
                "Polissage des bords",
                "Stock petit vitrage (4, 6, 8 mm)",
              ].map((l) => (
                <li key={l} className="border-emphasis-v pl-3">{l}</li>
              ))}
            </ul>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <figure className="rounded-lg overflow-hidden border border-hairline bg-secondary-200">
              <img
                src="/images/atelier-rue-alzette.jpg"
                alt="Façade de l'atelier Vitrerie Klein au 36 rue de l'Alzette, Differdange"
                className="w-full aspect-[4/3] object-cover photo-documentary"
                loading="lazy"
              />
              <figcaption className="px-4 py-3 font-body text-caption text-neutral-700 bg-secondary-100 border-t border-hairline">
                Atelier Klein au 36 rue de l&apos;Alzette, L-2585 Differdange.
              </figcaption>
            </figure>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-20 lg:py-28">
        <div className="container-klein max-w-4xl">
          <RevealOnScroll>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 mb-6 tracking-tight">
              Ce que Klein n&apos;est pas.
            </h2>
          </RevealOnScroll>
          <RevealStagger className="space-y-3" staggerChildren={0.08}>
            {[
              "Pas le vitrier 24/7 qui promet 30 minutes sans engagement.",
              "Pas le maître verrier patrimonial qui refuse de chiffrer.",
              "Pas le pure-player SEO sans visage ni adresse.",
              "Pas le courtier Moselle qui capte la clientèle par prix.",
              "Pas le corporate impersonnel sans interlocuteur identifié.",
            ].map((line) => (
              <RevealItem key={line}>
                <p className="font-body text-body text-neutral-700 border-l-2 border-secondary-500 pl-4">
                  {line}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">
              Atelier-showroom
            </p>
            <h2 className="font-heading text-h2 font-semibold tracking-tight">
              Passez à l&apos;atelier, on regarde votre châssis ensemble.
            </h2>
            <address className="not-italic mt-4 font-body text-body-lg text-secondary-200/90">
              36 rue de l&apos;Alzette, L-2585 Differdange
              <br />
              Lun-ven 7h30-18h · samedi sur demande
            </address>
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
              Demander un devis
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
