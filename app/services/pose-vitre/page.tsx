import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { FAQ, type FAQItem } from "@/components/marketing/FAQ";
import { BUSINESS } from "@/lib/data/business";


export const metadata: Metadata = {
  title: "Pose de vitre sur châssis bois, PVC, alu — LU",
  description: "Pose de vitre neuve sur châssis bois, PVC ou aluminium à Differdange et Luxembourg. Simple ou double vitrage, toutes épaisseurs. Garantie décennale.",
  alternates: { canonical: `${BUSINESS.url}/services/pose-vitre` },
  keywords: ["pose vitre Differdange", "pose vitre Luxembourg", "remplacement vitre chassis bois", "pose double vitrage Differdange"].filter(Boolean),
};

export default function Page() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil" }, { label: "Services", href: "/services" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Particulier en construction neuve</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              Pose de vitre — neuf et rénovation
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              'Pose de vitre sur châssis bois, PVC ou alu, du simple au double vitrage.'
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
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">sur châssis bois ancien, sur châssis PVC, sur châssis alu, en rénovation (dépose + pose)</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">simple 4 mm, double 4/16/4, double phonique 44.2, feuilleté 44.2, sécurit 8 mm</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">Repérage du châssis → Mesure en tableau et en passage → Découpe atelier → Pose avec parclose, mastic et cales</p>
        </div>
      </section>

      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">Fourchettes indicatives</p>
          <p className="font-body text-body text-neutral-700 leading-relaxed">'Pose simple vitrage 4 mm : à partir de 65 € TTC par ouvrant. Double 4/16/4 : à partir de 145 € TTC par ouvrant.'</p>
          <p className="mt-3 font-body text-caption text-neutral-600 italic">Devis détaillé avant pose. Validité 30 jours.</p>
        </div>
      </section>

      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">EN 12150 (sécurit), EN 14449 (feuilleté), DTU 39 (mise en œuvre)</p>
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
