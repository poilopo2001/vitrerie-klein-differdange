import type { Metadata } from "next";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll } from "@/components/marketing/RevealOnScroll";
import { ServiceBentoGrid } from "@/components/marketing/ServiceCardBento";
import { BUSINESS, SERVICES } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Nos 11 services vitrerie — Klein Differdange",
  description:
    "11 services vitrerie Klein à Differdange : dépannage, miroiterie sur mesure, vérrière acier, double vitrage, vitrine, verre sécurit et feuilleté, vitrocéramique.",
  alternates: { canonical: `${BUSINESS.url}/services` },
};

export default function ServicesIndexPage() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Services" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Atelier Klein · 11 services</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              Du simple vitrage 4 mm au feuilleté 44.2.
            </h1>
          </RevealOnScroll>
          <RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              Atelier de découpe à Differdange, intervention 6j/7 sur 10 communes du sud Luxembourg. Chaque service est mesuré, devis signé avant la première coupe, garantie décennale sur la pose.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-20 lg:py-28">
        <div className="container-klein">
          <RevealOnScroll>
            <ServiceBentoGrid
              services={SERVICES.map((s) => ({
                slug: s.slug,
                title: s.title,
                description: s.description,
                image: s.image,
                ...("urgence" in s ? { urgence: s.urgence } : {}),
              }))}
            />
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
