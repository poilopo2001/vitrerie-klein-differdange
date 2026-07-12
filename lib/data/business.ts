// lib/data/business.ts
// Constantes partagées du business — Klein Differdange.

export const BUSINESS = {
  name: "Vitrerie Klein",
  legal: "Vitrerie Klein S.à r.l.",
  phone: "+352 27 15 25 35",
  phoneTel: "+35227152535",
  email: "contact@vitrerie-klein.lu",
  dpo: "dpo@vitrerie-klein.lu",
  address: {
    line1: "36 rue de l'Alzette",
    line2: "L-2585 Differdange",
    country: "Grand-Duché de Luxembourg",
  },
  hours: "Lundi-vendredi 7h30-18h, samedi sur rendez-vous",
  hoursShort: "Lun-ven 7h30-18h",
  years: 12,
  posesPerYear: 700,
  availability: "6j/7",
  lat: 49.5247,
  lng: 5.8914,
  url: "https://vitrerie-klein.lu",
  tagline: "Mesuré sur place, facturé ce qui est posé.",
} as const;

export const SERVICES = [
  {
    slug: "depannage-vitrerie",
    title: "Dépannage vitrerie",
    short: "Intervention sous 24 à 48 h sur Differdange et alentours.",
    description:
      "Vitre cassée, baie vitrée brisée, vitrine endommagée : sécurisation immédiate et remplacement définitif dans la foulée.",
    urgence: true,
    image: "/images/service-depannage.jpg",
  },
  {
    slug: "miroiterie",
    title: "Miroiterie sur mesure",
    short: "Miroirs découpés, biseautés, rétroéclairés.",
    description:
      "Miroirs découpés, biseautés, vieillis ou rétroéclairés pour salles de bain, dressings, commerces, halls d'immeuble.",
    image: "/images/service-miroiterie.jpg",
  },
  {
    slug: "verriere",
    title: "Vérrière acier sur mesure",
    short: "Cuisine, atelier, loft. Pose en 4 semaines.",
    description:
      "Vérrières acier sur mesure pour séparation de pièces, atelier, cuisine, loft. Devis technique détaillé.",
    image: "/images/service-verriere.jpg",
  },
  {
    slug: "pose-vitre",
    title: "Pose de vitre",
    short: "Bois, PVC, alu. Simple ou double.",
    description:
      "Pose neuve sur châssis bois, PVC ou aluminium. Simple ou double vitrage, toutes épaisseurs.",
    image: "/images/service-pose-vitre.jpg",
  },
  {
    slug: "remplacement-double-vitrage",
    title: "Remplacement double vitrage",
    short: "Cassé, embué, dégradé. Amélioration Ug.",
    description:
      "Remplacement de vitrages cassés, embués ou dégradés. Amélioration de l'isolation thermique et acoustique.",
    image: "/images/service-double-vitrage.jpg",
  },
  {
    slug: "vitrine-magasin",
    title: "Vitrine de magasin",
    short: "Pose et remplacement, sécurit grand format.",
    description:
      "Pose et remplacement de vitrines commerciales, verre sécurit grand format, dépannage express.",
    image: "/images/service-vitrine.jpg",
  },
  {
    slug: "verre-feuillete",
    title: "Verre feuilleté 44.2",
    short: "Garde-corps, balustrade, sécurité ITM-CRF.",
    description:
      "Vitrage de sécurité pour garde-corps, balustrades, fenêtres basses, locaux professionnels.",
    image: "/images/service-feuillete.jpg",
  },
  {
    slug: "verre-securit",
    title: "Verre sécurit",
    short: "Douche, porte, cloison. Trempé 6-8-10 mm.",
    description:
      "Vitrage trempé pour portes, cabines de douche, cloisons intérieures. Résiste aux chocs et à la chaleur.",
    image: "/images/service-securit.jpg",
  },
  {
    slug: "reparation-vitre",
    title: "Réparation vitre",
    short: "Fissure, éclat, joint défaillant.",
    description:
      "Petites réparations de vitres : fissures, éclats, joints défaillants. Diagnostic et devis clair avant intervention.",
    image: "/images/service-reparation.jpg",
  },
  {
    slug: "remplacement-vitre",
    title: "Remplacement vitre cassée",
    short: "Du simple 4 mm au feuilleté 44.2.",
    description:
      "Remplacement de tous types de vitrages, du simple au feuilleté, en urgence ou planifié.",
    image: "/images/service-pose-vitre.jpg",
  },
  {
    slug: "vitroceramique",
    title: "Vitrocéramique",
    short: "Plaque de cuisson, table en verre sur mesure.",
    description:
      "Plaques de cuisson vitrocéramiques et tables en verre. Découpe, perçage et remplacement sur mesure.",
    image: "/images/service-vitroceramique.jpg",
  },
] as const;

export type ServiceSlug = (typeof SERVICES)[number]["slug"];

export const ZONES = [
  {
    slug: "differdange",
    name: "Differdange",
    lat: 49.5247,
    lng: 5.8914,
    delay: "Atelier sur place, 5-15 min",
    landmarks: ["Atelier 36 rue de l'Alzette", "Fonds de Belval", "Cité op der Léier (Oberkorn)"],
    specialties: ["Dépannage vitrerie", "Vitrine commerçante", "Miroiterie sur mesure"],
  },
  {
    slug: "oberkorn",
    name: "Oberkorn",
    lat: 49.5133,
    lng: 5.8956,
    delay: "5-10 min depuis l'atelier",
    landmarks: ["Cité op der Léier", "Centre Oberkorn", "Mairie annexe Differdange"],
    specialties: ["Double vitrage immeuble résidentiel", "Dépannage syndic", "Vitrine commerçante"],
  },
  {
    slug: "petange",
    name: "Pétange",
    lat: 49.5564,
    lng: 5.8769,
    delay: "15-25 min depuis Differdange",
    landmarks: ["Gare transfrontalière Pétange", "Rue de Luxembourg (axe commercial)", "Frontière française"],
    specialties: ["Vitrine commerciale dépannage express", "Double vitrage frontalier", "Miroir sur mesure"],
  },
  {
    slug: "rodange",
    name: "Rodange",
    lat: 49.5461,
    lng: 5.8353,
    delay: "15-20 min depuis Differdange",
    landmarks: ["Gare CFL Rodange", "Centre Rodange", "Frontière Belgique (Athus)", "Frontière France (Longwy)"],
    specialties: ["Double vitrage maison de rangée", "Miroir sur mesure", "Vitrine boutique"],
  },
  {
    slug: "esch-sur-alzette",
    name: "Esch-sur-Alzette",
    lat: 49.4957,
    lng: 5.9805,
    delay: "20-30 min depuis Differdange",
    landmarks: ["Théâtre d'Esch", "Hauts-Fourneaux Belval", "Rockhal", "Université de Belval"],
    specialties: ["Vérrière intérieure loft Belval", "Vitrine commerciale centre", "Double vitrage haussmannien"],
  },
  {
    slug: "belvaux",
    name: "Belvaux",
    lat: 49.5086,
    lng: 5.9305,
    delay: "15-20 min depuis Differdange",
    landmarks: ["Cité Universitaire Belval", "Rockhal", "Hauts-Fourneaux"],
    specialties: ["Vérrière loft Belval", "Paroi de douche sécurit", "Double vitrage pavillon"],
  },
  {
    slug: "sanem",
    name: "Sanem",
    lat: 49.5486,
    lng: 5.9283,
    delay: "15-20 min depuis Differdange",
    landmarks: ["Mairie de Sanem", "Localité Soleuvre", "Salle polyvalente Sanem"],
    specialties: ["Double vitrage pavillon neuf", "Miroir salle de bain", "Paroi de douche"],
  },
  {
    slug: "dudelange",
    name: "Dudelange",
    lat: 49.4786,
    lng: 6.0876,
    delay: "25-35 min depuis Differdange",
    landmarks: ["Parc Le'h", "Centre-ville rue de la Libération", "Mont Saint-Jean"],
    specialties: ["Vitrine commerçante", "Double vitrage pavillon", "Miroir sur mesure"],
  },
  {
    slug: "luxembourg-ville",
    name: "Luxembourg-Ville",
    lat: 49.6116,
    lng: 6.1319,
    delay: "30-45 min depuis Differdange",
    landmarks: ["Palais Grand-Ducal", "Place d'Armes", "Quartier Grund", "Pfaffenthal", "Gare Centrale", "INPA"],
    specialties: ["Verre feuilleté immeubles classés", "Vitrine commerciale Gare", "Miroiterie patrimoniale"],
  },
  {
    slug: "mondercange",
    name: "Mondercange",
    lat: 49.5341,
    lng: 5.9889,
    delay: "20-25 min depuis Differdange",
    landmarks: ["Centre Mondercange", "Château de Mondercange", "Zones résidentielles"],
    specialties: ["Double vitrage pavillon", "Miroir sur mesure", "Paroi de douche sécurisée"],
  },
] as const;

export type ZoneSlug = (typeof ZONES)[number]["slug"];
