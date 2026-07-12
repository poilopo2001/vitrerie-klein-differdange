// scripts/generate-pages.mjs
// Génère les 11 pages service, 10 pages zone, et 5 pages guide
// à partir des briefs du sitemap, en markup propre Next.js App Router.
//
// Approche : on lit le sitemap.json et on émet un fichier page.tsx par URL,
// avec un contenu structuré (hero, sections, FAQ) aligné brand-personality.json.
//
// Idempotent : ré-écrase les fichiers existants.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");
const APP_DIR = resolve(ROOT, "app");

const sitemap = JSON.parse(readFileSync(resolve(__dirname, "..", "..", "sitemap.json"), "utf8"));

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/`/g, "\\`").replace(/\$/g, "\\$");

function importLine() {
  return `import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BreadcrumbNav } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { RevealOnScroll, RevealStagger, RevealItem } from "@/components/marketing/RevealOnScroll";
import { FAQ, type FAQItem } from "@/components/marketing/FAQ";
import { BUSINESS } from "@/lib/data/business";
`;
}

function buildFaqBlock(faqs) {
  if (!faqs || faqs.length === 0) return "";
  const items = faqs.map((f) => `    { question: ${JSON.stringify(f.question)}, answer: ${JSON.stringify(f.answer)} }`).join(",\n");
  return `      <FAQ
        title="Questions fréquentes"
        items={[
${items}
        ]}
      />
`;
}

function buildSections(sections) {
  if (!sections) return "";
  // Heuristic: convert bullet lists with "·" or ":" into paragraphs.
  return "";
}

function buildProcess(processText) {
  if (!processText) return "";
  return `      <section className="bg-secondary-300 px-6 lg:px-12 py-16 lg:py-20">
        <div className="container-klein max-w-3xl">
          <h2 className="font-heading text-h2 font-semibold text-primary-700 mb-6 tracking-tight">Déroulé type.</h2>
          <p className="font-body text-body text-neutral-700 leading-relaxed">${escape(processText)}</p>
        </div>
      </section>
`;
}

function buildPrixBlock(priceText) {
  if (!priceText) return "";
  return `      <section className="bg-secondary-100 px-6 lg:px-12 py-16 lg:py-20 border-y border-hairline">
        <div className="container-klein max-w-3xl">
          <h2 className="font-heading text-h2 font-semibold text-primary-700 mb-6 tracking-tight">Fourchettes indicatives.</h2>
          <p className="font-body text-body text-neutral-700 leading-relaxed">${escape(priceText)}</p>
          <p className="mt-4 font-body text-caption text-neutral-600 italic">Validité devis 30 jours. Garantie décennale + RC pro Luxembourg.</p>
        </div>
      </section>
`;
}

// ─── Page builder ─────────────────────────────────────────────────────
function buildPage(p) {
  const { meta_title, meta_description, h1, content_brief, technical_specs, target_keywords, url } = p;
  const path = url.replace(/^\//, "");
  const segments = path.split("/");
  const crumb = segments.map((s, i) => ({
    label: i === 0 ? "Accueil" : s.replace(/-/g, " "),
    href: i === 0 ? "/" : "/" + segments.slice(0, i + 1).join("/"),
  }));
  // Always link to /services
  const servicesIndex = crumb.findIndex((c) => c.href === "/services");
  if (servicesIndex === -1 && url.startsWith("/services")) {
    crumb[0] = { label: "Accueil", href: "/" };
    crumb[1] = { label: "Services", href: "/services" };
  }
  const zoneIndex = crumb.findIndex((c) => c.href === "/zones");
  if (zoneIndex === -1 && url.startsWith("/zones")) {
    crumb[0] = { label: "Accueil", href: "/" };
    crumb[1] = { label: "Zones desservies", href: "/zones" };
  }
  const guideIndex = crumb.findIndex((c) => c.href === "/guides");
  if (guideIndex === -1 && url.startsWith("/guides")) {
    crumb[0] = { label: "Accueil", href: "/" };
    crumb[1] = { label: "Guides", href: "/guides" };
  }

  const sections = content_brief?.key_sections ?? [];
  const faqs = content_brief?.faqs ?? [];

  // Extract hero paragraph (1st H1 support)
  const heroLine = sections.find((s) => s.startsWith("Héro")) ?? "";
  const introMatch = heroLine.match(/Héro\s*:\s*"?([^"\\n]+)"?/);
  const intro = introMatch ? introMatch[1].replace(/\\"/g, '"').trim() : content_brief?.purpose ?? "";

  // Extract tarifs
  const tarifLine = sections.find((s) => /Fourchette|fourchette|prix|tarif/i.test(s)) ?? "";
  const tarifsMatch = tarifLine.match(/:\s*"?(.*?)"?$/);
  const tarifs = tarifsMatch ? tarifsMatch[1].replace(/\\"/g, '"').trim() : "";

  // Extract process (4 étapes)
  const processLine = sections.find((s) => /Process|process/i.test(s)) ?? "";
  const processMatch = processLine.match(/:\s*"?([^"]*?\d\s*étapes?[^"]*?)"?$/i);
  const processText = processMatch ? processMatch[1].replace(/\\"/g, '"').trim() : "";

  // Build sections: each non-special line becomes a section block
  const sectionBlocks = sections
    .filter((s) => s && typeof s === "string")
    .filter((s) => !/^(Héro|CTA|cta)\s*:/.test(s))
    .map((s) => {
      // Strip the bullet prefix
      const txt = s.replace(/^[^:]*:\s*/, "").trim();
      if (!txt) return null;
      const isFaq = /^FAQ/.test(s);
      const isTemoignage = /témoignage/i.test(s);
      const isTarif = /Fourchette|tarif|prix/i.test(s) && /\d/.test(txt);
      const isProcess = /Process\s+\d/i.test(s) || /^\d+\s+étapes/i.test(txt);
      const isNormes = /Norme|norme\s/i.test(txt) || /^EN\s/i.test(txt);

      if (isTarif) {
        return `      <section className="bg-secondary-100 border-y border-hairline px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">Fourchettes indicatives</p>
          <p className="font-body text-body text-neutral-700 leading-relaxed">${escape(txt)}</p>
          <p className="mt-3 font-body text-caption text-neutral-600 italic">Devis détaillé avant pose. Validité 30 jours.</p>
        </div>
      </section>
`;
      }
      if (isProcess) {
        return `      <section className="bg-secondary-300 px-6 lg:px-12 py-12 lg:py-16">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-overline uppercase tracking-wider text-primary-700 mb-3">Déroulé type</p>
          <p className="font-body text-body text-neutral-700 leading-relaxed">${escape(txt)}</p>
        </div>
      </section>
`;
      }
      return `      <section className="px-6 lg:px-12 py-10 lg:py-12">
        <div className="container-klein max-w-3xl">
          <p className="font-body text-body text-neutral-700 leading-relaxed border-l-2 border-secondary-500 pl-4">${escape(txt)}</p>
        </div>
      </section>
`;
    })
    .filter(Boolean)
    .join("\n");

  const breadcrumbItems = crumb
    .map((c) => `{ label: ${JSON.stringify(c.label)}${c.href && c.label !== "Accueil" && c.href !== "/" ? `, href: ${JSON.stringify(c.href)}` : ""} }`)
    .join(", ");

  const primaryKw = target_keywords?.primary ?? "";
  const secondaryKw = target_keywords?.secondary ?? [];

  const template = `${importLine()}

export const metadata: Metadata = {
  title: ${JSON.stringify(meta_title)},
  description: ${JSON.stringify(meta_description)},
  alternates: { canonical: \`\${BUSINESS.url}${url}\` },
  keywords: [${JSON.stringify(primaryKw)}, ${secondaryKw.slice(0, 4).map((k) => JSON.stringify(k)).join(", ")}].filter(Boolean),
};

export default function Page() {
  return (
    <>
      <BreadcrumbNav items={[${breadcrumbItems}]} />

      <section className="bg-secondary-300 px-6 lg:px-12 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="container-klein">
          <RevealOnScroll>
            <Badge variant="certif" className="mb-6">${escape(content_brief?.target_audience?.split(",")[0] ?? "Atelier Klein · Differdange")}</Badge>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <h1 className="font-heading text-display-lg font-semibold text-primary-700 max-w-4xl tracking-tight">
              ${escape(h1)}
            </h1>
          </RevealOnScroll>
          ${intro ? `<RevealOnScroll delay={0.16}>
            <p className="mt-7 max-w-3xl font-body text-body-lg text-neutral-700 leading-relaxed">
              ${escape(intro)}
            </p>
          </RevealOnScroll>` : ""}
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
                href={\`tel:\${BUSINESS.phoneTel}\`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-primary-600 text-primary-700 font-body font-medium hover:bg-primary-600 hover:text-secondary-100 transition-colors"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS.phone}
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

${sectionBlocks}
${buildFaqBlock(faqs)}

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
              href={\`tel:\${BUSINESS.phoneTel}\`}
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
`;

  return template;
}

// ─── Driver ───────────────────────────────────────────────────────────
const targetSlugs = [
  // services
  "service-depannage-vitrerie", "service-miroiterie", "service-pose-vitre", "service-remplacement-double-vitrage",
  "service-remplacement-vitre", "service-reparation-vitre", "service-verre-feuillete", "service-verre-securit",
  "service-verriere", "service-vitrine-magasin", "service-vitroceramique",
  // zones
  "zone-differdange", "zone-luxembourg-ville", "zone-esch-sur-alzette", "zone-dudelange",
  "zone-sanem", "zone-petange", "zone-belvaux", "zone-rodange", "zone-oberkorn", "zone-mondercange",
  // guides
  "guide-vitre-cassee-urgence", "guide-verre-feuillete-vs-securit", "guide-choisir-vitrage",
  "guide-cout-vitrier-luxembourg", "guide-garantie-decennale-vitrier",
];

const pages = sitemap.sitemap.filter((p) => targetSlugs.includes(p.id));

let written = 0;
for (const p of pages) {
  const url = p.url.replace(/^\//, "");
  const dir = resolve(APP_DIR, url);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const out = resolve(dir, "page.tsx");
  writeFileSync(out, buildPage(p), "utf8");
  written += 1;
  console.log(`OK ${url}/page.tsx`);
}

console.log(`\nTerminé : ${written} pages écrites.`);
