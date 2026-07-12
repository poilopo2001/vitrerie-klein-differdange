import Link from "next/link";

/**
 * SiteFooter — Institutional footer with NAP, services, zones, certifications.
 * Static (server component). Mention "Réalisé par Leadgen.lu — démo" required.
 */
export function SiteFooter() {
  return (
    <footer className="bg-primary-600 text-secondary-200 mt-auto">
      <div className="container-klein py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* NAP */}
          <div>
            <h3 className="font-heading text-h4 text-secondary-100 mb-4">
              Vitrerie Klein
            </h3>
            <address className="not-italic font-body text-body-sm leading-relaxed text-secondary-200/90">
              36 rue de l&apos;Alzette
              <br />
              L-2585 Differdange
              <br />
              Grand-Duché de Luxembourg
            </address>
            <div className="mt-4 space-y-1 font-body text-body-sm">
              <a
                href="tel:+35227152535"
                className="block text-secondary-100 hover:text-accent-300 transition-colors"
              >
                +352 27 15 25 35
              </a>
              <a
                href="mailto:contact@vitrerie-klein.lu"
                className="block text-secondary-100 hover:text-accent-300 transition-colors"
              >
                contact@vitrerie-klein.lu
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-h5 text-secondary-100 mb-4">
              Services
            </h4>
            <ul className="space-y-2 font-body text-body-sm">
              <li>
                <Link href="/services/depannage-vitrerie" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Dépannage vitrerie
                </Link>
              </li>
              <li>
                <Link href="/services/miroiterie" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Miroiterie sur mesure
                </Link>
              </li>
              <li>
                <Link href="/services/remplacement-double-vitrage" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Remplacement double vitrage
                </Link>
              </li>
              <li>
                <Link href="/services/verriere" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Vérrière acier
                </Link>
              </li>
              <li>
                <Link href="/services/vitrine-magasin" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Vitrine magasin
                </Link>
              </li>
              <li>
                <Link href="/services/verre-feuillete" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Verre feuilleté 44.2
                </Link>
              </li>
              <li>
                <Link href="/services/verre-securit" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Verre sécurit
                </Link>
              </li>
            </ul>
          </div>

          {/* Zones */}
          <div>
            <h4 className="font-heading text-h5 text-secondary-100 mb-4">
              Zones desservies
            </h4>
            <ul className="space-y-2 font-body text-body-sm">
              <li>
                <Link href="/zones/differdange" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Differdange
                </Link>
              </li>
              <li>
                <Link href="/zones/esch-sur-alzette" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Esch-sur-Alzette
                </Link>
              </li>
              <li>
                <Link href="/zones/petange" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Pétange
                </Link>
              </li>
              <li>
                <Link href="/zones/dudelange" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Dudelange
                </Link>
              </li>
              <li>
                <Link href="/zones/luxembourg-ville" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Luxembourg-Ville
                </Link>
              </li>
              <li>
                <Link href="/zones/sanem" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Sanem
                </Link>
              </li>
              <li>
                <Link href="/zones/belvaux" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Belvaux
                </Link>
              </li>
              <li>
                <Link href="/zones/oberkorn" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Oberkorn
                </Link>
              </li>
              <li>
                <Link href="/zones/rodange" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Rodange
                </Link>
              </li>
              <li>
                <Link href="/zones/mondercange" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Mondercange
                </Link>
              </li>
            </ul>
          </div>

          {/* Institutionnel */}
          <div>
            <h4 className="font-heading text-h5 text-secondary-100 mb-4">
              Atelier & confiance
            </h4>
            <ul className="space-y-2 font-body text-body-sm">
              <li>
                <Link href="/a-propos" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  À propos — 12 ans à Differdange
                </Link>
              </li>
              <li>
                <Link href="/realisations" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Réalisations
                </Link>
              </li>
              <li>
                <Link href="/guides/garantie-decennale-vitrier" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Garantie décennale
                </Link>
              </li>
              <li>
                <Link href="/guides/cout-vitrier-luxembourg" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Tarifs vitrier LU
                </Link>
              </li>
              <li>
                <Link href="/devis" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Demande de devis
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/mentions-legales" className="text-secondary-200/90 hover:text-secondary-100 link-underline">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-secondary-700/40 flex flex-col md:flex-row md:items-center md:justify-between gap-3 font-body text-caption text-secondary-200/80">
          <p>
            © {new Date().getFullYear()} Vitrerie Klein S.à r.l. — Tous droits réservés.
          </p>
          <p className="flex items-center gap-3 flex-wrap">
            <span>Garantie décennale · RC pro Luxembourg</span>
            <span className="opacity-50">·</span>
            <span>Réalisé par Leadgen.lu — démo</span>
          </p>
        </div>
      </div>
    </footer>
  );
}