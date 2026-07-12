"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence } from "framer-motion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MultistepQuoteDrawer } from "@/components/marketing/MultistepQuoteDrawer";
import { StickyMobileCTA } from "@/components/marketing/StickyMobileCTA";
import { ScrollProgress } from "@/components/ui/scroll-progress";

/**
 * SiteShell — Enveloppe globale : header, drawer, sticky mobile, footer.
 * Le drawer multistep est porté ici pour être disponible sur TOUTES les pages.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <SiteHeader onOpenDevis={() => setDrawerOpen(true)} />
      <ScrollProgress />
      <main id="main" className="flex-1 pb-24 md:pb-0">
        {children}
      </main>
      <SiteFooter />
      <StickyMobileCTA onOpenDevis={() => setDrawerOpen(true)} />

      <AnimatePresence>
        {drawerOpen && (
          <MultistepQuoteDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
