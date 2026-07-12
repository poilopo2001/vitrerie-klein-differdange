// lib/seo.ts
// Helpers pour JSON-LD / schema.org réutilisables sur toutes les pages.

import { BUSINESS } from "@/lib/data/business";

export function localBusinessSchema(extra: Record<string, unknown> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${BUSINESS.url}#business`,
    name: BUSINESS.name,
    legalName: BUSINESS.legal,
    description:
      "Vitrier-miroitier à Differdange depuis 12 ans. Dépannage vitre, miroiterie sur mesure, verre sécurit et feuilleté, vérrière acier, vitrine commerciale.",
    url: BUSINESS.url,
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    image: `${BUSINESS.url}/images/atelier-rue-alzette.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.line1,
      postalCode: "L-2585",
      addressLocality: "Differdange",
      addressCountry: "LU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.lat,
      longitude: BUSINESS.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:30",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:00",
      },
    ],
    priceRange: "€€",
    areaServed: [
      "Differdange",
      "Oberkorn",
      "Pétange",
      "Rodange",
      "Esch-sur-Alzette",
      "Belvaux",
      "Sanem",
      "Dudelange",
      "Mondercange",
      "Luxembourg-Ville",
    ],
    ...extra,
  };
}

export function serviceSchema(service: {
  slug: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    name: service.title,
    description: service.description,
    provider: { "@id": `${BUSINESS.url}#business` },
    areaServed: "Grand-Duché de Luxembourg",
    url: `${BUSINESS.url}/services/${service.slug}`,
  };
}

export function breadcrumbSchema(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${BUSINESS.url}${it.href}`,
    })),
  };
}

export function faqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

export function articleSchema(opts: {
  slug: string;
  title: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    author: { "@id": `${BUSINESS.url}#business` },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      logo: {
        "@type": "ImageObject",
        url: `${BUSINESS.url}/favicon.ico`,
      },
    },
    mainEntityOfPage: `${BUSINESS.url}/guides/${opts.slug}`,
  };
}
