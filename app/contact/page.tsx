import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll } from "@/components/marketing/RevealOnScroll";
import { BUSINESS } from "@/lib/data/business";
import { localBusinessSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact — Vitrerie Klein, Differdange, LU",
  description:
    "Contacter Vitrerie Klein à Differdange : 36 rue de l'Alzette L-2585, +352 27 15 25 35, contact@vitrerie-klein.lu. Lundi-vendredi 7h30-18h.",
  alternates: { canonical: `${BUSINESS.url}/contact` },
};

export default function ContactPage() {
  const ld = localBusinessSchema({
    "@type": ["LocalBusiness", "ContactPage"],
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Contact" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Atelier Klein · Differdange</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              Vous pouvez passer, appeler, ou écrire. Réponse sous 24 h ouvrées.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              L&apos;atelier et le showroom sont ouverts aux heures d&apos;ouverture. Pour une urgence (vitre cassée, vitrine brisée), appelez directement — on sécurise dans l&apos;heure sur Differdange et alentours.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RevealOnScroll>
              <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-600 text-secondary-100">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-body text-overline uppercase tracking-wider text-primary-700">Téléphone</p>
                  </div>
                </div>
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="mt-4 block font-heading text-h3 font-semibold text-primary-700 link-underline"
                >
                  {BUSINESS.phone}
                </a>
                <p className="mt-2 font-body text-body-sm text-neutral-600">Appel direct à l&apos;atelier, pas de standard externalisé.</p>
              </article>
            </RevealOnScroll>
            <RevealOnScroll delay={0.06}>
              <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-600 text-secondary-100">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-body text-overline uppercase tracking-wider text-primary-700">Email</p>
                  </div>
                </div>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="mt-4 block font-heading text-h4 font-semibold text-primary-700 link-underline break-all"
                >
                  {BUSINESS.email}
                </a>
                <p className="mt-2 font-body text-body-sm text-neutral-600">Réponse sous 24 h ouvrées.</p>
              </article>
            </RevealOnScroll>
            <RevealOnScroll delay={0.12}>
              <article className="rounded-lg border border-hairline bg-secondary-50 p-6 h-full">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary-600 text-secondary-100">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-body text-overline uppercase tracking-wider text-primary-700">Atelier</p>
                  </div>
                </div>
                <address className="not-italic mt-4 font-heading text-h4 font-semibold text-primary-700">
                  36 rue de l&apos;Alzette
                  <br />
                  L-2585 Differdange
                </address>
                <p className="mt-2 font-body text-body-sm text-neutral-600">Showroom ouvert aux heures d&apos;ouverture.</p>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      <section className="bg-secondary-300 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-6 flex items-center gap-3">
              <Clock className="h-6 w-6" />
              Horaires d&apos;ouverture.
            </h2>
            <ul className="space-y-3 font-body text-body text-neutral-700">
              <li className="flex items-center justify-between border-b border-hairline pb-2">
                <span className="font-medium text-primary-700">Lundi — Vendredi</span>
                <span>7h30 — 18h00</span>
              </li>
              <li className="flex items-center justify-between border-b border-hairline pb-2">
                <span className="font-medium text-primary-700">Samedi</span>
                <span>Sur rendez-vous</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-medium text-primary-700">Dimanche</span>
                <span>Fermé (urgence dépannage sur appel)</span>
              </li>
            </ul>
            <p className="mt-6 font-body text-body-sm text-neutral-600">
              Pour une vitrine cassée un samedi ou un dimanche, appelez le {BUSINESS.phone} — un protocole d&apos;urgence reste en place.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-h2 font-semibold text-primary-700 tracking-tight mb-6">
              Plan d&apos;accès.
            </h2>
            <figure className="rounded-lg overflow-hidden border border-hairline bg-secondary-200">
              <img
                src="/images/zone-differdange.jpg"
                alt="Vue de Differdange depuis Belval"
                className="w-full aspect-[16/9] object-cover photo-documentary"
                loading="lazy"
              />
              <figcaption className="px-4 py-3 font-body text-caption text-neutral-700 bg-secondary-100 border-t border-hairline">
                Depuis l&apos;A13, sortie Differdange, suivre centre-ville. Rue de l&apos;Alzette parallèle à la rivière, n° 36.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="bg-primary-600 text-secondary-100 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein max-w-3xl">
          <h2 className="font-heading text-h2 font-semibold text-secondary-100 tracking-tight">
            Pour un devis détaillé, utilisez le formulaire en 4 étapes.
          </h2>
          <p className="mt-4 font-body text-body-lg text-secondary-200/90">
            Le formulaire de devis permet de préciser le type de vitrage, les dimensions, et de joindre une photo. On vous répond sous 24 h ouvrées.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="/devis"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-secondary-100 text-primary-700 font-body font-medium hover:bg-secondary-200 transition-colors"
            >
              Faire une demande de devis
            </a>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-secondary-200/40 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
            >
              Appeler maintenant
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
