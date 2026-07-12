import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { BUSINESS } from "@/lib/data/business";


export const metadata: Metadata = {
  title: "Remplacement vitre cassée Luxembourg — 24 à 48 h",
  description: "Remplacement de tous types de vitrages cassés à Differdange et Luxembourg. Du simple au feuilleté. Sécurisation immédiate, devis signé avant pose.",
  alternates: { canonical: `${BUSINESS.url}/services/remplacement-vitre` },
  keywords: ["remplacement vitre Differdange", "vitre cassée Differdange", "remplacement vitre cassée Luxembourg"].filter(Boolean),
};

export default function Page() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil" }, { label: "Services", href: "/services" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Particulier</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              Remplacement vitre cassée — tous types
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Vitre cassée à Differdange ou Luxembourg ? Sécurisation dans l&apos;heure, remplacement sous 24 à 48 h. Du simple 4 mm au feuilleté 44.2, devis signé avant pose.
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

      <section className="bg-secondary-100 px-6 lg:px-12 py-16 lg:py-24 border-y border-hairline">
        <div className="container-klein grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <RevealOnScroll className="lg:col-span-5">
            <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">
              Le bon verre, au bon endroit
            </p>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight">
              Six vitrages remplacés à l&apos;atelier.
            </h2>
            <p className="mt-4 font-body text-body text-neutral-700 leading-relaxed">
              On relève l&apos;épaisseur, le type de châssis et l&apos;usage avant de couper. Une vitre de fenêtre, une porte ou un garde-corps ne demandent ni le même verre ni la même fixation.
            </p>
          </RevealOnScroll>

          <RevealStagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0">
            {[
              ["Simple 4 mm", "Fenêtres anciennes, cadres intérieurs et petites surfaces."],
              ["Double 4/16/4", "Ouvrants courants avec isolation thermique et acoustique."],
              ["Feuilleté 44.2", "Fenêtres basses, garde-corps et zones exposées aux chocs."],
              ["Sécurit 8 mm", "Portes, parois et usages demandant un verre trempé."],
              ["Double acoustique", "Façades sur rue et pièces sensibles au bruit."],
              ["Verre imprimé", "Salles d'eau et zones où l'intimité compte."],
            ].map(([title, description]) => (
              <RevealItem key={title}>
                <article className="border-t border-hairline py-5">
                  <h3 className="font-heading text-h4 font-semibold text-primary-700">{title}</h3>
                  <p className="mt-2 font-body text-body-sm text-neutral-600 leading-relaxed">{description}</p>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-16 lg:py-24">
        <div className="container-klein">
          <RevealOnScroll className="max-w-3xl">
            <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">Déroulé type</p>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight">
              De la mise en sécurité à la pose définitive.
            </h2>
          </RevealOnScroll>
          <RevealStagger className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-hairline">
            {[
              ["01", "Photo ou visite", "Vous envoyez une photo du bris ou nous passons relever le châssis."],
              ["02", "Sécurisation", "Pour une urgence, la baie est protégée et le chantier remis au propre."],
              ["03", "Coupe atelier", "Le vitrage est découpé au 36 rue de l'Alzette puis contrôlé avant départ."],
              ["04", "Pose et contrôle", "Pose, calage, étanchéité et vérification finale avec vous."],
            ].map(([number, title, description]) => (
              <RevealItem key={number}>
                <article className="py-6 lg:px-6 lg:first:pl-0 border-b lg:border-b-0 lg:border-r lg:last:border-r-0 border-hairline h-full">
                  <p className="font-heading text-h3 font-semibold text-primary-700 tabular-nums">{number}</p>
                  <h3 className="mt-3 font-heading text-h4 font-semibold text-primary-700">{title}</h3>
                  <p className="mt-2 font-body text-body-sm text-neutral-600 leading-relaxed">{description}</p>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>
          <RevealOnScroll className="mt-10 border-emphasis-v pl-5 max-w-4xl">
            <p className="font-body text-body text-neutral-700 leading-relaxed">
              <strong className="text-primary-700">Urgence :</strong> sécurisation dans l&apos;heure sur Differdange selon disponibilité, puis remplacement dès réception du vitrage. <strong className="text-primary-700">Intervention planifiée :</strong> mesure, commande et pose au créneau annoncé sur le devis.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-16 lg:py-20 border-t border-hairline">
        <div className="container-klein grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <RevealOnScroll>
            <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">Devis détaillé</p>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight">
              Le prix dépend de quatre mesures.
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 font-body text-body text-neutral-700">
              {[
                "Dimensions et épaisseur du vitrage",
                "Simple, double, feuilleté ou trempé",
                "État du châssis et accès au chantier",
                "Niveau d'urgence et délai de fabrication",
              ].map((item) => (
                <li key={item} className="border-t border-hairline py-4">{item}</li>
              ))}
            </ul>
            <p className="mt-5 font-body text-body-sm text-neutral-600">
              Le devis indique séparément fourniture, déplacement et pose. Rien n&apos;est coupé avant votre accord.
            </p>
          </RevealOnScroll>
        </div>
      </section>



      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-body text-overline uppercase tracking-wider text-accent-300 mb-3">Un projet, une urgence ?</p>
            <h2 className="font-heading text-h2 font-semibold text-secondary-100 tracking-tight">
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
