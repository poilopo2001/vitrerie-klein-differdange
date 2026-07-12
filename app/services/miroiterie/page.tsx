import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { FAQ, type FAQItem } from "@/components/marketing/FAQ";
import { BUSINESS } from "@/lib/data/business";


export const metadata: Metadata = {
  title: "Miroiterie sur mesure à Differdange — devis 24 h",
  description: "Miroirs découpés, biseautés, vieillis ou rétroéclairés à Differdange. Sur mesure pour salle de bain, dressing, hall d'immeuble, commerce. Devis 24 h.",
  alternates: { canonical: `${BUSINESS.url}/services/miroiterie` },
  keywords: ["miroitier Differdange", "miroir sur mesure Luxembourg", "miroir salle de bain Differdange", "miroir rétroéclairé Luxembourg"].filter(Boolean),
};

export default function Page() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil" }, { label: "Services", href: "/services" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Particulier en rénovation (salle de bain</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              Miroiterie sur mesure — découpe et façonnage
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Miroir sur mesure découpé et façonné dans notre atelier de Differdange. Pose en salle de bain, dressing ou hall d&apos;immeuble. Devis sous 24 h.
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
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">clair, biseauté, vieilli/antic, rétroéclairé LED, miroir sécurité (film)</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">Prise de mesures sur place → Choix du type de miroir → Découpe en atelier → Pose avec adhésif spécial ou clips</p>
        </div>
      </section>

      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">Fourchettes indicatives</p>
          <p className="font-body text-body text-neutral-700 leading-relaxed">'Miroir clair 6 mm : à partir de 90 €/m². Biseauté : à partir de 140 €/m². Rétroéclairé : sur devis.'</p>
          <p className="mt-3 font-body text-caption text-neutral-600 italic">Devis détaillé avant pose. Validité 30 jours.</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">3 exemples de chantiers (avec commune et type d'usage)</p>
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
