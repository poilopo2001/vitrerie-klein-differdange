import type { Metadata } from "next";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll } from "@/components/marketing/RevealOnScroll";
import { BUSINESS } from "@/lib/data/business";

export const metadata: Metadata = {
  title: "Mentions légales — Vitrerie Klein",
  description:
    "Mentions légales et politique de confidentialité Vitrerie Klein. Éditeur, hébergeur, cookies, droits RGPD, contact DPO.",
  alternates: { canonical: `${BUSINESS.url}/mentions-legales` },
};

export default function MentionsLegalesPage() {
  return (
    <>
      <BreadcrumbNav items={[{ label: "Accueil", href: "/" }, { label: "Mentions légales" }]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-12 lg:pt-24">
        <div className="container-klein max-w-3xl">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">Mentions légales · RGPD · Cookies</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 tracking-tight">
              Mentions légales et politique de confidentialité
            </h1>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-secondary-100 px-6 lg:px-12 py-16">
        <div className="container-klein max-w-3xl space-y-10">
          <Block title="Éditeur du site">
            <p>{BUSINESS.legal}</p>
            <p>36 rue de l&apos;Alzette, L-2585 Differdange, Grand-Duché de Luxembourg</p>
            <p>Téléphone : {BUSINESS.phone}</p>
            <p>Email : {BUSINESS.email}</p>
            <p>Numéro d&apos;immatriculation : [à compléter — RC commerce Luxembourg]</p>
            <p>TVA LU : [à compléter]</p>
          </Block>

          <Block title="Hébergeur">
            <p>Vercel Inc. — 340 S Lemon Ave #4133, Walnut, CA 91789, USA.</p>
            <p>Hébergement des données au sein de l&apos;Union européenne (région Frankfurt).</p>
          </Block>

          <Block title="Contact DPO">
            <p>
              Pour toute demande relative à la protection des données personnelles :{" "}
              <a href={`mailto:${BUSINESS.dpo}`} className="text-primary-700 link-underline">
                {BUSINESS.dpo}
              </a>
              .
            </p>
          </Block>

          <Block title="Cookies et mesure d&apos;audience">
            <p>
              Le site utilise uniquement des cookies de mesure d&apos;audience anonymes (Vercel Analytics ou équivalent). Aucun cookie publicitaire, aucun tracker tiers, aucun partage avec des régies.
            </p>
            <p>Vous pouvez désactiver les cookies depuis les paramètres de votre navigateur sans perte de fonctionnalité.</p>
          </Block>

          <Block title="Données personnelles collectées">
            <p>
              Les données transmises via le formulaire de devis (prénom, nom, email, téléphone, commune, message, photo jointe) sont conservées 12 mois maximum, puis supprimées. Elles ne sont jamais cédées à des tiers.
            </p>
            <p>
              La base légale du traitement est l&apos;exécution de mesures précontractuelles (article 6.1.b du RGPD) et votre consentement explicite via la case RGPD du formulaire.
            </p>
          </Block>

          <Block title="Vos droits RGPD">
            <ul className="space-y-2">
              <li>Droit d&apos;accès à vos données</li>
              <li>Droit de rectification</li>
              <li>Droit à l&apos;effacement</li>
              <li>Droit à la portabilité</li>
              <li>Droit d&apos;opposition et de retrait du consentement</li>
            </ul>
            <p className="mt-3">
              Pour exercer ces droits : email à{" "}
              <a href={`mailto:${BUSINESS.dpo}`} className="text-primary-700 link-underline">
                {BUSINESS.dpo}
              </a>
              . Réponse sous 30 jours.
            </p>
          </Block>

          <Block title="Propriété intellectuelle">
            <p>
              L&apos;ensemble des contenus (textes, photographies, illustrations, code source) est protégé par le droit d&apos;auteur. Toute reproduction sans autorisation écrite préalable est interdite.
            </p>
          </Block>

          <Block title="Médiation consommation">
            <p>[À compléter — instance de médiation agréée au Luxembourg].</p>
          </Block>

          <Block title="Crédits">
            <p>
              Site conçu et réalisé par Leadgen.lu — démo. Photographies générées par IA (Gemini) à partir de prompts photo-documentaires ; aucune image de stock utilisée.
            </p>
          </Block>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <RevealOnScroll>
      <article className="border-l-2 border-primary-600 pl-5">
        <h2 className="font-heading text-h4 font-semibold text-primary-700 mb-3">{title}</h2>
        <div className="font-body text-body text-neutral-700 leading-relaxed space-y-2">{children}</div>
      </article>
    </RevealOnScroll>
  );
}
