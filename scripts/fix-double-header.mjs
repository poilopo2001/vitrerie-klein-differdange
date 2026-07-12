// scripts/fix-double-header.mjs
// Retire SiteHeader / <main id="main"> / SiteFooter des pages
// puisqu'ils sont déjà fournis par SiteShell (app/layout.tsx → components/layout/SiteShell.tsx).

import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..", "app");

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (entry === "page.tsx") acc.push(full);
  }
  return acc;
}

const pages = walk(ROOT);
let modified = 0;
let skipped = 0;

for (const file of pages) {
  let src = readFileSync(file, "utf8");
  const before = src;

  // 1. Retirer les imports SiteHeader et SiteFooter (avec variantes d'espaces/newlines)
  src = src.replace(/^\s*import\s*\{\s*SiteHeader\s*\}\s*from\s*"@\/components\/site-header";\s*\n/m, "");
  src = src.replace(/^\s*import\s*\{\s*SiteFooter\s*\}\s*from\s*"@\/components\/site-footer";\s*\n/m, "");

  // 2. Retirer le bloc d'ouverture : <SiteHeader /> suivi de <main id="main" ...>
  //    Variante 1: indentation 6 espaces + <SiteHeader /> puis 6 espaces + <main ...>
  src = src.replace(
    /\n[ \t]*<SiteHeader\s*\/>\s*\n[ \t]*<main\s+id="main"[^>]*>\s*\n/g,
    "\n"
  );

  // 3. Retirer le bloc de fermeture : </main> puis <SiteFooter />
  //    Variante 1: indentation 6 espaces + </main> puis 6 espaces + <SiteFooter />
  src = src.replace(
    /\n[ \t]*<\/main>\s*\n[ \t]*<SiteFooter\s*\/>\s*\n/g,
    "\n"
  );

  if (src !== before) {
    writeFileSync(file, src, "utf8");
    modified++;
    console.log(`FIXED  ${file.replace(ROOT, "")}`);
  } else {
    skipped++;
  }
}

console.log(`\nTerminé : ${modified} page(s) modifiée(s), ${skipped} déjà conformes.`);