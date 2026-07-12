// Génère les visuels documentaires de Vitrerie Klein via Gemini.
//
// Usage PowerShell:
//   $env:GEMINI_API_KEY="..."; node scripts/generate-images.mjs
//
// Pour régénérer aussi les fichiers déjà présents:
//   $env:FORCE_IMAGES="1"; node scripts/generate-images.mjs

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  renameSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const OUT_DIR = resolve(__dirname, "..", "public", "images");
const API_KEY = process.env.GEMINI_API_KEY;
const FORCE = process.env.FORCE_IMAGES === "1";
const MODEL = "gemini-3.1-flash-image-preview";
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);
const MAX_ATTEMPTS = 3;
// JPEG 1x1 valide utilisé uniquement pour conserver le chemin attendu par Next/Image
// quand Gemini est indisponible. Le fallback éditorial lisible est écrit à côté en SVG.
const FALLBACK_JPEG_BASE64 =
  "/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////2wBDAf//////////////////////////////////////////////////////////////////////////////////////wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIQAxAAAAF//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABBQJ//8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAwEBPwF//8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAgBAgEBPwF//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQAGPwJ//8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPyF//9oADAMBAAIAAwAAABD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAEDAQE/EH//xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oACAECAQE/EH//xAAUEAEAAAAAAAAAAAAAAAAAAAAA/9oACAEBAAE/EH//2Q==";

if (!API_KEY) {
  console.error("GEMINI_API_KEY manquant. Aucune requête ne sera envoyée.");
  process.exitCode = 1;
  throw new Error("GEMINI_API_KEY manquant");
}

mkdirSync(OUT_DIR, { recursive: true });

const STYLE =
  "documentary photography, natural daylight, real Luxembourg construction site, " +
  "muted neutral pearl grey and deep navy blue color grade, no bright colors, " +
  "no people facing camera, focus on glass, hands, tools, no text overlay, no watermark, " +
  "photorealistic, 16:9 aspect ratio";

const images = [
  {
    filename: "hero-home.jpg",
    label: "Hero accueil",
    prompt:
      "A Luxembourg glazier installing a large window in a residential building in Differdange, " +
      "three-quarter back view, gloved hands holding the glass edge, workshop van softly visible outside, " +
      "wide composition with calm negative space on the left for website copy",
  },
  {
    filename: "atelier.jpg",
    label: "Atelier",
    prompt:
      "Interior of a modest working glazier workshop at 36 rue de l'Alzette in Differdange, " +
      "glass sheets stored safely on A-frames, cutting table, navy work apron, hand tools, no staged showroom",
  },
  {
    filename: "service-depannage.jpg",
    label: "Dépannage",
    prompt:
      "A local glazier intervention beside a navy service van in Differdange, a broken window already made safe, " +
      "technician seen from behind carrying a replacement pane with suction handles",
  },
  {
    filename: "service-miroiterie.jpg",
    label: "Miroiterie",
    prompt:
      "Freshly installed custom beveled mirror in a real Luxembourg apartment bathroom, " +
      "installer's gloved hands making the final alignment, restrained grey stone and navy details",
  },
  {
    filename: "service-double-vitrage.jpg",
    label: "Double vitrage",
    prompt:
      "Close documentary view of insulated double glazing being fitted into a timber window frame, " +
      "hands using glazing packers and a suction handle, visible spacer bar and precise clean joint",
  },
  {
    filename: "service-verriere.jpg",
    label: "Verrière",
    prompt:
      "Completed matte black steel interior glass partition between kitchen and living room in a Belval loft, " +
      "artisan tightening one discreet fixing, authentic inhabited interior without staged luxury styling",
  },
  {
    filename: "service-vitrine.jpg",
    label: "Vitrine",
    prompt:
      "Commercial storefront glazing replacement in the south of Luxembourg early in the morning, " +
      "large tempered pane held with professional suction lifters, technician faces turned away",
  },
  {
    filename: "process-1-diagnostic.jpg",
    label: "01 Diagnostic",
    alias: "process-01.jpg",
    prompt:
      "Glazier inspecting a cracked window on site and photographing the damage for a precise diagnosis, " +
      "close view of gloved hand, glass crack, flashlight and smartphone, no visible screen text",
  },
  {
    filename: "process-2-mesure.jpg",
    label: "02 Mesure",
    alias: "process-02.jpg",
    prompt:
      "Close-up of a steel tape measure and handwritten unbranded notebook beside a window frame, " +
      "gloved hands taking millimeter measurements, authentic Luxembourg renovation site",
  },
  {
    filename: "process-3-coupe.jpg",
    label: "03 Coupe",
    alias: "process-03.jpg",
    prompt:
      "Glass cutting table inside a real artisan workshop, gloved hands guiding a glass cutter along a straightedge, " +
      "subtle reflections, organized tools, focus on the score line",
  },
  {
    filename: "process-4-pose.jpg",
    label: "04 Pose",
    alias: "process-04.jpg",
    prompt:
      "Final installation of a clear window pane in a Luxembourg home, technician pressing the glazing bead into place, " +
      "clean joint and tools visible, face outside the frame",
  },
  {
    filename: "realisation-1.jpg",
    label: "Réalisation 01",
    prompt:
      "Before and after style documentary composition of a failed misted double-glazed window replaced with clear glazing, " +
      "same residential frame in Differdange, believable construction details, no divider labels or text",
  },
  {
    filename: "realisation-2.jpg",
    label: "Réalisation 02",
    prompt:
      "Finished black steel and laminated glass interior partition in an Esch-sur-Alzette apartment renovation, " +
      "natural lived-in setting, precise joints and reflections, no people",
  },
  {
    filename: "realisation-3.jpg",
    label: "Réalisation 03",
    prompt:
      "Finished Luxembourg retail storefront after glass replacement, clean silicone joints and subtle street reflections, " +
      "artisan packing tools into a navy van in the background, no readable shop branding",
  },
];

const statuses = [];

function sleep(ms) {
  return new Promise((resolvePromise) => setTimeout(resolvePromise, ms));
}

function escapeXml(value) {
  return value.replace(/[<>&'\"]/g, (character) => {
    const entities = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '\"': "&quot;",
    };
    return entities[character];
  });
}

function writeFallback(filename, label, reason) {
  const baseName = filename.slice(0, -extname(filename).length);
  const svgFilename = `${baseName}.fallback.svg`;
  const svgPath = resolve(OUT_DIR, svgFilename);
  const safeLabel = escapeXml(label);
  const safeReason = escapeXml(reason.slice(0, 120));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" role="img" aria-label="${safeLabel}">
  <rect width="1600" height="900" fill="#ECECE9"/>
  <rect x="32" y="32" width="1536" height="836" fill="none" stroke="#1C2B3A" stroke-width="4"/>
  <path d="M32 720H1568" stroke="#1C2B3A" stroke-width="2" opacity=".45"/>
  <text x="96" y="650" fill="#1C2B3A" font-family="Georgia, serif" font-size="96">${safeLabel}</text>
  <text x="100" y="790" fill="#1C2B3A" font-family="monospace" font-size="24" opacity=".62">Gemini indisponible — ${safeReason}</text>
</svg>`;
  writeFileSync(svgPath, svg, "utf8");
  // Le SVG documente visuellement le fallback; le JPEG minimal garantit que le
  // chemin .jpg déjà référencé par le site continue de répondre sans image cassée.
  // Une régénération forcée qui échoue ne doit jamais écraser une bonne image existante.
  if (!existsSync(resolve(OUT_DIR, filename))) {
    saveAtomically(resolve(OUT_DIR, filename), Buffer.from(FALLBACK_JPEG_BASE64, "base64"));
  }
  console.warn(`FALLBACK SVG ${svgFilename} + continuité ${filename} préservée — ${reason}`);
  return svgFilename;
}

async function requestImage(prompt) {
  const body = {
    contents: [{ parts: [{ text: `${prompt}. ${STYLE}.` }] }],
    generationConfig: {
      responseModalities: ["TEXT", "IMAGE"],
      imageConfig: { aspectRatio: "16:9", imageSize: "2K" },
    },
  };

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    let response;
    try {
      response = await fetch(`${ENDPOINT}?key=${encodeURIComponent(API_KEY)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(120_000),
      });
    } catch (error) {
      if (attempt === MAX_ATTEMPTS) throw error;
      console.warn(`  tentative ${attempt}/${MAX_ATTEMPTS} interrompue: ${error.message}`);
      await sleep(1_500 * attempt);
      continue;
    }

    if (response.ok) {
      const payload = await response.json();
      const parts = payload.candidates?.[0]?.content?.parts ?? [];
      const imagePart = parts.find((part) => part.inlineData?.data);
      if (!imagePart) {
        throw new Error("réponse Gemini sans donnée image");
      }
      return {
        buffer: Buffer.from(imagePart.inlineData.data, "base64"),
        mimeType: imagePart.inlineData.mimeType ?? "image/jpeg",
      };
    }

    const errorText = (await response.text()).slice(0, 500);
    const apiError = new Error(`HTTP ${response.status}: ${errorText}`);
    if (!RETRYABLE_STATUS.has(response.status) || attempt === MAX_ATTEMPTS) {
      throw apiError;
    }

    console.warn(`  tentative ${attempt}/${MAX_ATTEMPTS}: HTTP ${response.status}, nouvel essai`);
    await sleep(1_500 * attempt);
  }

  throw new Error("nombre maximal de tentatives atteint");
}

function saveAtomically(targetPath, buffer) {
  const temporaryPath = `${targetPath}.tmp`;
  writeFileSync(temporaryPath, buffer);
  try {
    renameSync(temporaryPath, targetPath);
  } catch (error) {
    if (existsSync(targetPath)) unlinkSync(targetPath);
    renameSync(temporaryPath, targetPath);
  }
}

async function generateOne(image, index) {
  const outputPath = resolve(OUT_DIR, image.filename);
  console.log(`[${index + 1}/${images.length}] ${image.filename}`);

  if (!FORCE && existsSync(outputPath)) {
    console.log(`EXISTING ${image.filename} — conservée`);
    statuses.push({ filename: image.filename, status: "existing" });
    if (image.alias && !existsSync(resolve(OUT_DIR, image.alias))) {
      copyFileSync(outputPath, resolve(OUT_DIR, image.alias));
    }
    return;
  }

  try {
    const generated = await requestImage(image.prompt);
    if (!generated.mimeType.startsWith("image/")) {
      throw new Error(`type MIME inattendu: ${generated.mimeType}`);
    }
    saveAtomically(outputPath, generated.buffer);
    if (image.alias) copyFileSync(outputPath, resolve(OUT_DIR, image.alias));
    console.log(`GEMINI OK ${image.filename} (${generated.mimeType}, ${generated.buffer.length} octets)`);
    statuses.push({ filename: image.filename, status: "gemini", mimeType: generated.mimeType });
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    const fallback = writeFallback(image.filename, image.label, reason);
    statuses.push({ filename: image.filename, status: "fallback-svg", fallback, reason });
  }
}

console.log(`Génération de ${images.length} scènes avec ${MODEL}`);
console.log(`Destination: ${OUT_DIR}`);
console.log(`Mode: ${FORCE ? "régénération forcée" : "images manquantes uniquement"}`);

for (let index = 0; index < images.length; index += 1) {
  await generateOne(images[index], index);
  if (index < images.length - 1) await sleep(800);
}

const geminiCount = statuses.filter((item) => item.status === "gemini").length;
const existingCount = statuses.filter((item) => item.status === "existing").length;
const fallbackCount = statuses.filter((item) => item.status === "fallback-svg").length;

console.log("\nBILAN");
console.log(`Gemini générées: ${geminiCount}`);
console.log(`Déjà présentes: ${existingCount}`);
console.log(`Fallback SVG: ${fallbackCount}`);
for (const item of statuses.filter((entry) => entry.status === "fallback-svg")) {
  console.log(`- ${item.filename} -> ${item.fallback}`);
}

if (fallbackCount > 0) process.exitCode = 2;
