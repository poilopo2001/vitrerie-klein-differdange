import type { Metadata, Viewport } from "next";
import { Source_Serif_4, Geist, Geist_Mono } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import "./globals.css";

// ─── Polices ────────────────────────────────────────────────────────
const heading = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const accent = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vitrerie-klein.lu"),
  title: {
    default: "Vitrerie Klein — Vitrier-miroitier à Differdange, LU",
    template: "%s — Vitrerie Klein",
  },
  description:
    "Vitrier-miroitier à Differdange depuis 12 ans. Dépannage vitre 6j/7, miroiterie sur mesure, verre sécurit et feuilleté, vérrière acier. 700 poses/an, devis sous 24 h.",
  keywords: [
    "vitrier Differdange",
    "vitrier Luxembourg",
    "miroitier Differdange",
    "dépannage vitrerie",
    "miroiterie sur mesure",
    "vérrière Luxembourg",
    "vitrine magasin",
    "double vitrage Differdange",
  ],
  openGraph: {
    type: "website",
    locale: "fr_LU",
    siteName: "Vitrerie Klein",
    title: "Vitrerie Klein — Vitrier-miroitier à Differdange",
    description:
      "Atelier au 36 rue de l'Alzette à Differdange. Dépannage vitrerie, miroiterie sur mesure, vérrière acier, vitrine commerciale. Garantie décennale, RC pro Luxembourg.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vitrerie Klein — Vitrier-miroitier à Differdange",
    description:
      "Atelier au 36 rue de l'Alzette à Differdange. Dépannage vitrerie, miroiterie sur mesure, vérrière acier, vitrine commerciale. Garantie décennale, RC pro Luxembourg.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#1C2B3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${heading.variable} ${body.variable} ${accent.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-secondary-300 text-neutral-900">
        <a href="#main" className="skip-link">
          Aller au contenu principal
        </a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
