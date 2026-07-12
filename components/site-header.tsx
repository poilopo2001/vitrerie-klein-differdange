"use client";

import Link from "next/link";
import { Phone, X } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/**
 * SiteHeader — Institutional top bar + primary nav.
 * Le bouton "Devis" ouvre le drawer multistep (props onOpenDevis).
 */
export function SiteHeader({ onOpenDevis }: { onOpenDevis?: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-hairline bg-secondary-300/95 backdrop-blur sticky top-0 z-40">
      {/* Top utility strip */}
      <div className="border-b border-hairline">
        <div className="container-klein flex items-center justify-between py-2 text-caption">
          <span className="font-body text-neutral-700 hidden md:inline">
            Atelier 36 rue de l&apos;Alzette, L-2585 Differdange
          </span>
          <div className="flex items-center gap-3">
            <Badge variant="certif" className="hidden md:inline-flex text-[0.65rem]">
              Décennale · RC pro LU
            </Badge>
            <span className="font-body text-neutral-700 hidden sm:inline">
              Lun-ven 7h30 - 18h
            </span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-klein">
        <div className="flex items-center justify-between py-5 gap-6">
          <Link href="/" className="group flex items-baseline gap-2">
            <span className="font-heading text-h3 font-semibold text-primary-700 tracking-tight">
              Vitrerie Klein
            </span>
            <span className="hidden sm:inline font-body text-caption text-neutral-600">
              Differdange
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7 text-body-sm font-body">
            <Link href="/services/depannage-vitrerie" className="link-underline text-primary-700 hover:text-primary-600">
              Dépannage
            </Link>
            <Link href="/services/miroiterie" className="link-underline text-primary-700 hover:text-primary-600">
              Miroiterie
            </Link>
            <Link href="/services/verriere" className="link-underline text-primary-700 hover:text-primary-600">
              Vérrière
            </Link>
            <Link href="/zones/differdange" className="link-underline text-primary-700 hover:text-primary-600">
              Zones
            </Link>
            <Link href="/realisations" className="link-underline text-primary-700 hover:text-primary-600">
              Réalisations
            </Link>
            <Link href="/guides/cout-vitrier-luxembourg" className="link-underline text-primary-700 hover:text-primary-600">
              Tarifs
            </Link>
            <Link href="/a-propos" className="link-underline text-primary-700 hover:text-primary-600">
              À propos
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+35227152535"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-md border border-primary-600 text-primary-700 font-body text-body-sm hover:bg-primary-600 hover:text-secondary-100 transition-colors duration-200"
            >
              <Phone className="h-4 w-4" />
              +352 27 15 25 35
            </a>
            {onOpenDevis ? (
              <button
                type="button"
                onClick={onOpenDevis}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary-600 text-secondary-100 font-body text-body-sm font-medium hover:bg-primary-700 transition-colors duration-200"
              >
                Devis sous 24 h
              </button>
            ) : (
              <Link
                href="/devis"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary-600 text-secondary-100 font-body text-body-sm font-medium hover:bg-primary-700 transition-colors duration-200"
              >
                Devis sous 24 h
              </Link>
            )}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Ouvrir le menu"
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-md hover:bg-secondary-200 text-primary-700"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : (
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                  <rect y="4" width="22" height="2" fill="currentColor" />
                  <rect y="10" width="22" height="2" fill="currentColor" />
                  <rect y="16" width="22" height="2" fill="currentColor" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu (full) */}
        {mobileOpen && (
          <nav
            aria-label="Menu principal mobile"
            className="lg:hidden border-t border-hairline bg-secondary-100 -mx-6 px-6 md:-mx-8 md:px-8"
          >
            <ul className="py-4 space-y-1 font-body text-body">
              {[
                { href: "/services/depannage-vitrerie", label: "Dépannage vitrerie" },
                { href: "/services/miroiterie", label: "Miroiterie sur mesure" },
                { href: "/services/verriere", label: "Vérrière acier" },
                { href: "/services/double-vitrage-remplacement", label: "Double vitrage" },
                { href: "/zones/differdange", label: "Zones desservies" },
                { href: "/realisations", label: "Réalisations" },
                { href: "/guides/cout-vitrier-luxembourg", label: "Tarifs" },
                { href: "/a-propos", label: "À propos" },
                { href: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 text-primary-700 hover:text-primary-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2 grid grid-cols-2 gap-2">
                <a
                  href="tel:+35227152535"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md border border-primary-600 text-primary-700 font-body text-body-sm"
                >
                  <Phone className="h-4 w-4" />
                  Appeler
                </a>
                {onOpenDevis && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenDevis();
                    }}
                    className="inline-flex items-center justify-center px-4 py-3 rounded-md bg-primary-600 text-secondary-100 font-body text-body-sm"
                  >
                    Devis
                  </button>
                )}
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
