"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Camera, Check, ChevronLeft, ChevronRight, Phone, Upload, X } from "lucide-react";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { BUSINESS } from "@/lib/data/business";

const SESSION_KEY = "vitrerie-klein:devis-draft:v1";

const step1Schema = z.object({
  type: z.enum(["depannage", "miroiterie", "verriere", "vitrine", "double-vitrage", "vitroceramique", "autre"]),
});

const step2Schema = z.object({
  largeur: z.number().int().min(10).max(500),
  hauteur: z.number().int().min(10).max(500),
  chassis: z.enum(["bois", "pvc", "alu", "mixte", "je-ne-sais-pas"]),
});

const step3Schema = z.object({
  contexte: z.string().min(10).max(800),
});

const step4Schema = z.object({
  prenom: z.string().min(2, "Prénom requis"),
  nom: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  telephone: z.string().regex(/^[\d\s+]{8,}$/, "Numéro LU ou international"),
  commune: z.string().min(2),
  urgence: z.enum(["urgence", "semaine", "mois"]),
  rgpd: z.literal(true, { message: "Acceptation requise" }),
});

type DrawerState = {
  step: 1 | 2 | 3 | 4;
  type?: z.infer<typeof step1Schema>["type"];
  largeur?: number;
  hauteur?: number;
  chassis?: z.infer<typeof step2Schema>["chassis"];
  contexte?: string;
  prenom?: string;
  nom?: string;
  email?: string;
  telephone?: string;
  commune?: string;
  urgence?: z.infer<typeof step4Schema>["urgence"];
  rgpd?: boolean;
  fileName?: string;
};

const initialState: DrawerState = { step: 1 };

const TYPE_OPTIONS = [
  { value: "depannage" as const, label: "Dépannage / vitre cassée", helper: "Sécurisation sous 24-48 h" },
  { value: "miroiterie" as const, label: "Miroiterie sur mesure", helper: "Miroir découpé ou façonné" },
  { value: "verriere" as const, label: "Vérrière acier", helper: "Séparation intérieure, loft" },
  { value: "vitrine" as const, label: "Vitrine de magasin", helper: "Pose ou dépannage commercial" },
  { value: "double-vitrage" as const, label: "Double vitrage", helper: "Remplacement ou amélioration Ug" },
  { value: "vitroceramique" as const, label: "Vitrocéramique / table verre", helper: "Plaque de cuisson, plateau" },
  { value: "autre" as const, label: "Autre", helper: "On vous réoriente" },
];

const CHASSIS_OPTIONS = [
  { value: "bois" as const, label: "Bois" },
  { value: "pvc" as const, label: "PVC" },
  { value: "alu" as const, label: "Aluminium" },
  { value: "mixte" as const, label: "Mixte" },
  { value: "je-ne-sais-pas" as const, label: "Je ne sais pas" },
];

const URGENCE_OPTIONS = [
  { value: "urgence" as const, label: "Urgence 24-48 h" },
  { value: "semaine" as const, label: "Cette semaine" },
  { value: "mois" as const, label: "Ce mois-ci" },
];

export function MultistepQuoteDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduced = useReducedMotion();
  const [state, setState] = useState<DrawerState>(initialState);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState(false);

  // Hydrate depuis sessionStorage
  useEffect(() => {
    if (!open) return;
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DrawerState>;
        setState((s) => ({ ...s, ...parsed }));
      }
    } catch {
      /* noop */
    }
  }, [open]);

  // Persiste à chaque changement
  useEffect(() => {
    try {
      const { fileName, ...light } = state;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(light));
    } catch {
      /* noop */
    }
  }, [state]);

  // Notifier le sticky CTA que le drawer est ouvert/fermé
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("vitrerie-klein:drawer", { detail: { open } }));
  }, [open]);

  // Fermer sur ESC
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  // Bloquer scroll body quand ouvert
  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  const stepSchemas = useMemo(() => [step1Schema, step2Schema, step3Schema, step4Schema] as const, []);

  const validateStep = (s: 1 | 2 | 3 | 4): boolean => {
    try {
      if (s === 1) step1Schema.parse({ type: state.type });
      if (s === 2) step2Schema.parse({ largeur: state.largeur, hauteur: state.hauteur, chassis: state.chassis });
      if (s === 3) step3Schema.parse({ contexte: state.contexte });
      if (s === 4)
        step4Schema.parse({
          prenom: state.prenom,
          nom: state.nom,
          email: state.email,
          telephone: state.telephone,
          commune: state.commune,
          urgence: state.urgence,
          rgpd: state.rgpd,
        });
      setErrors({});
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        const next: Record<string, string> = {};
        for (const issue of err.issues) {
          next[issue.path.join(".")] = issue.message;
        }
        setErrors(next);
      }
      return false;
    }
  };

  const next = () => {
    if (!validateStep(state.step)) return;
    if (state.step < 4) {
      setDirection(1);
      setState((s) => ({ ...s, step: (s.step + 1) as DrawerState["step"] }));
    } else {
      // Soumettre
      void submit();
    }
  };

  const back = () => {
    if (state.step > 1) {
      setDirection(-1);
      setState((s) => ({ ...s, step: (s.step - 1) as DrawerState["step"] }));
    }
  };

  const submit = async () => {
    try {
      await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
    } catch {
      /* on confirme quand même — démo */
    }
    setConfirmation(true);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* noop */
    }
    setTimeout(() => {
      setConfirmation(false);
      setState(initialState);
      onClose();
    }, 3200);
  };

  if (!open) return null;

  const progress = (state.step / 4) * 100;

  return (
    <div className="fixed inset-0 z-[400]" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      {/* Backdrop */}
      <motion.button
        type="button"
        aria-label="Fermer le drawer"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.32 }}
        className="absolute inset-0 bg-primary-600"
      />

      {/* Drawer */}
      <motion.aside
        initial={reduced ? { opacity: 0 } : { x: "100%" }}
        animate={reduced ? { opacity: 1 } : { x: 0 }}
        exit={reduced ? { opacity: 0 } : { x: "100%" }}
        transition={{ duration: 0.32, ease: [0.65, 0, 0.35, 1] as const }}
        className={cn(
          "absolute right-0 top-0 bottom-0 w-full md:w-[560px]",
          "bg-secondary-100 border-l border-hairline",
          "flex flex-col",
          "shadow-2xl"
        )}
      >
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-hairline bg-secondary-100">
          <button
            type="button"
            onClick={back}
            disabled={state.step === 1}
            className="inline-flex items-center gap-1 text-primary-700 hover:text-primary-600 disabled:opacity-30 disabled:pointer-events-none text-body-sm font-body"
          >
            <ChevronLeft className="h-4 w-4" />
            Retour
          </button>
          <h2 id="drawer-title" className="font-heading text-h4 font-semibold text-primary-700">
            Demande de devis
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="p-2 rounded-md hover:bg-secondary-200 text-primary-700"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Progress */}
        <div className="px-6 pt-3 pb-2 border-b border-hairline bg-secondary-200">
          <div className="flex items-center justify-between mb-2 font-body text-caption text-neutral-600">
            <span>
              Étape {state.step} / 4
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div
            className="h-[2px] w-full bg-secondary-500 overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <motion.div
              className="h-full bg-primary-600 origin-left"
              animate={{ scaleX: progress / 100 }}
              transition={{ duration: 0.32, ease: [0.65, 0, 0.35, 1] as const }}
              style={{ transformOrigin: "left center" }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          {confirmation ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <div className="w-14 h-14 rounded-full bg-success-500/10 text-success-500 flex items-center justify-center mb-4">
                <Check className="h-7 w-7" />
              </div>
              <h3 className="font-heading text-h3 font-semibold text-primary-700">Demande reçue</h3>
              <p className="mt-3 font-body text-body text-neutral-700 max-w-sm">
                On vous rappelle sous 24 h ouvrées. Pour une urgence, appelez le{" "}
                <a href={`tel:${BUSINESS.phoneTel}`} className="text-primary-700 font-medium">
                  {BUSINESS.phone}
                </a>
                .
              </p>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={state.step}
                custom={direction}
                initial={reduced ? { opacity: 0 } : { x: direction * 24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { x: -direction * 24, opacity: 0 }}
                transition={{ duration: 0.32, ease: [0.65, 0, 0.35, 1] as const }}
              >
                {state.step === 1 && <Step1 state={state} setState={setState} errors={errors} />}
                {state.step === 2 && <Step2 state={state} setState={setState} errors={errors} />}
                {state.step === 3 && <Step3 state={state} setState={setState} errors={errors} />}
                {state.step === 4 && <Step4 state={state} setState={setState} errors={errors} />}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* Footer : preuves + CTA */}
        {!confirmation && (
          <footer className="px-6 py-5 border-t border-hairline bg-secondary-200">
            <ul className="grid grid-cols-3 gap-3 mb-4 font-body text-caption text-neutral-700">
              <li className="border-emphasis-v pl-2">
                <span className="font-heading text-h4 text-primary-700 tabular-nums">24 h</span>
                <div className="mt-0.5 uppercase tracking-wider text-overline text-primary-700">
                  Devis sous
                </div>
              </li>
              <li className="border-emphasis-v pl-2">
                <span className="font-heading text-h4 text-primary-700 tabular-nums">0 €</span>
                <div className="mt-0.5 uppercase tracking-wider text-overline text-primary-700">
                  Sans engagement
                </div>
              </li>
              <li className="border-emphasis-v pl-2">
                <span className="font-heading text-h4 text-primary-700 tabular-nums">10 ans</span>
                <div className="mt-0.5 uppercase tracking-wider text-overline text-primary-700">
                  Décennale
                </div>
              </li>
            </ul>
            <button
              type="button"
              onClick={next}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary-600 text-secondary-100 font-body font-medium hover:bg-primary-700 transition-colors"
            >
              {state.step === 4 ? "Envoyer ma demande" : "Continuer"}
              {state.step < 4 && <ChevronRight className="h-4 w-4" />}
            </button>
            <div className="mt-3 flex items-center justify-center gap-2 font-body text-caption text-neutral-600">
              <Phone className="h-3.5 w-3.5" />
              Urgence ?{" "}
              <a href={`tel:${BUSINESS.phoneTel}`} className="text-primary-700 link-underline font-medium">
                {BUSINESS.phone}
              </a>
            </div>
          </footer>
        )}
      </motion.aside>
    </div>
  );
}

/* ─── Étapes ──────────────────────────────────────────────────────── */

function Step1({
  state,
  setState,
  errors,
}: {
  state: DrawerState;
  setState: React.Dispatch<React.SetStateAction<DrawerState>>;
  errors: Record<string, string>;
}) {
  return (
    <fieldset>
      <legend className="font-heading text-h3 font-semibold text-primary-700 mb-2">
        Quel type d&apos;intervention ?
      </legend>
      <p className="font-body text-body-sm text-neutral-600 mb-6">
        Choisissez la catégorie qui correspond le mieux à votre besoin. Vous pourrez préciser à l&apos;étape suivante.
      </p>
      <div className="space-y-3">
        {TYPE_OPTIONS.map((opt) => {
          const selected = state.type === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "flex items-start gap-3 p-4 rounded-md border bg-secondary-50 cursor-pointer transition-all",
                selected ? "border-primary-600 bg-secondary-100 shadow-sm" : "border-hairline hover:border-primary-600"
              )}
            >
              <input
                type="radio"
                name="type"
                value={opt.value}
                checked={selected}
                onChange={() => setState((s) => ({ ...s, type: opt.value }))}
                className="mt-1 h-4 w-4 accent-primary-600"
              />
              <div>
                <div className="font-body font-medium text-primary-700">{opt.label}</div>
                <div className="font-body text-caption text-neutral-600 mt-0.5">{opt.helper}</div>
              </div>
            </label>
          );
        })}
      </div>
      {errors.type && <p className="mt-3 font-body text-caption text-danger-500">{errors.type}</p>}
    </fieldset>
  );
}

function Step2({
  state,
  setState,
  errors,
}: {
  state: DrawerState;
  setState: React.Dispatch<React.SetStateAction<DrawerState>>;
  errors: Record<string, string>;
}) {
  return (
    <fieldset>
      <legend className="font-heading text-h3 font-semibold text-primary-700 mb-2">
        Dimensions et châssis
      </legend>
      <p className="font-body text-body-sm text-neutral-600 mb-6">
        Mesures approximatives en centimètres. Le vitrier reprendra la cote précise sur place.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <label className="block">
          <span className="font-body text-caption uppercase tracking-wider text-primary-700">Largeur (cm)</span>
          <input
            type="number"
            min={10}
            max={500}
            value={state.largeur ?? ""}
            onChange={(e) =>
              setState((s) => ({ ...s, largeur: e.target.value ? Number(e.target.value) : undefined }))
            }
            className="mt-2 w-full px-4 py-3 rounded-md border border-hairline bg-secondary-50 font-body focus:border-primary-600 focus-institutional"
            placeholder="80"
          />
          {errors.largeur && <span className="block mt-1 font-body text-caption text-danger-500">{errors.largeur}</span>}
        </label>
        <label className="block">
          <span className="font-body text-caption uppercase tracking-wider text-primary-700">Hauteur (cm)</span>
          <input
            type="number"
            min={10}
            max={500}
            value={state.hauteur ?? ""}
            onChange={(e) =>
              setState((s) => ({ ...s, hauteur: e.target.value ? Number(e.target.value) : undefined }))
            }
            className="mt-2 w-full px-4 py-3 rounded-md border border-hairline bg-secondary-50 font-body focus:border-primary-600 focus-institutional"
            placeholder="120"
          />
          {errors.hauteur && <span className="block mt-1 font-body text-caption text-danger-500">{errors.hauteur}</span>}
        </label>
      </div>

      <div className="space-y-2">
        <span className="font-body text-caption uppercase tracking-wider text-primary-700">Type de châssis</span>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {CHASSIS_OPTIONS.map((opt) => {
            const selected = state.chassis === opt.value;
            return (
              <label
                key={opt.value}
                className={cn(
                  "px-4 py-3 rounded-md border bg-secondary-50 cursor-pointer text-body-sm font-body text-primary-700 transition-all",
                  selected ? "border-primary-600 bg-secondary-100" : "border-hairline hover:border-primary-600"
                )}
              >
                <input
                  type="radio"
                  name="chassis"
                  value={opt.value}
                  checked={selected}
                  onChange={() => setState((s) => ({ ...s, chassis: opt.value }))}
                  className="sr-only"
                />
                {opt.label}
              </label>
            );
          })}
        </div>
        {errors.chassis && <p className="mt-3 font-body text-caption text-danger-500">{errors.chassis}</p>}
      </div>
    </fieldset>
  );
}

function Step3({
  state,
  setState,
  errors,
}: {
  state: DrawerState;
  setState: React.Dispatch<React.SetStateAction<DrawerState>>;
  errors: Record<string, string>;
}) {
  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setState((s) => ({ ...s, fileName: file.name }));
  };

  return (
    <fieldset>
      <legend className="font-heading text-h3 font-semibold text-primary-700 mb-2">
        Photo et contexte
      </legend>
      <p className="font-body text-body-sm text-neutral-600 mb-6">
        Une photo du châssis ou de la vitre (JPG, PNG, jusqu&apos;à 10 MB) accélère le devis. Décrivez la situation en 1 ou 2 phrases.
      </p>

      <label className="block mb-6">
        <span className="font-body text-caption uppercase tracking-wider text-primary-700">Photo (optionnel)</span>
        <div className="mt-2 flex flex-col items-center justify-center gap-2 px-6 py-10 rounded-md border border-dashed border-secondary-500 bg-secondary-50 text-center">
          <Camera className="h-7 w-7 text-primary-700" />
          <span className="font-body text-body-sm text-primary-700">
            {state.fileName ?? "Cliquez ou glissez votre photo"}
          </span>
          <span className="font-body text-caption text-neutral-600">JPG, PNG · max 10 MB</span>
          <input type="file" accept="image/*" onChange={onFile} className="sr-only" />
          <span className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-md border border-primary-600 text-primary-700 text-body-sm font-body">
            <Upload className="h-4 w-4" />
            Choisir un fichier
          </span>
        </div>
      </label>

      <label className="block">
        <span className="font-body text-caption uppercase tracking-wider text-primary-700">Contexte</span>
        <textarea
          value={state.contexte ?? ""}
          onChange={(e) => setState((s) => ({ ...s, contexte: e.target.value }))}
          rows={5}
          maxLength={800}
          placeholder="Ex. : double vitrage de la chambre buée depuis 2 ans, châssis PVC blanc, maison de rangée à Differdange."
          className="mt-2 w-full px-4 py-3 rounded-md border border-hairline bg-secondary-50 font-body focus:border-primary-600 focus-institutional"
        />
        {errors.contexte && (
          <span className="block mt-1 font-body text-caption text-danger-500">{errors.contexte}</span>
        )}
        <span className="block mt-1 font-body text-caption text-neutral-600">
          {(state.contexte?.length ?? 0)} / 800
        </span>
      </label>
    </fieldset>
  );
}

function Step4({
  state,
  setState,
  errors,
}: {
  state: DrawerState;
  setState: React.Dispatch<React.SetStateAction<DrawerState>>;
  errors: Record<string, string>;
}) {
  return (
    <fieldset>
      <legend className="font-heading text-h3 font-semibold text-primary-700 mb-2">
        Vos coordonnées
      </legend>
      <p className="font-body text-body-sm text-neutral-600 mb-6">
        On vous répond sous 24 h ouvrées. Pas de relance commerciale.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <Field
          label="Prénom"
          value={state.prenom ?? ""}
          onChange={(v) => setState((s) => ({ ...s, prenom: v }))}
          error={errors.prenom}
        />
        <Field
          label="Nom"
          value={state.nom ?? ""}
          onChange={(v) => setState((s) => ({ ...s, nom: v }))}
          error={errors.nom}
        />
      </div>

      <div className="space-y-4 mb-4">
        <Field
          label="Email"
          type="email"
          value={state.email ?? ""}
          onChange={(v) => setState((s) => ({ ...s, email: v }))}
          error={errors.email}
        />
        <Field
          label="Téléphone"
          type="tel"
          value={state.telephone ?? ""}
          onChange={(v) => setState((s) => ({ ...s, telephone: v }))}
          error={errors.telephone}
        />
        <Field
          label="Commune"
          value={state.commune ?? ""}
          onChange={(v) => setState((s) => ({ ...s, commune: v }))}
          error={errors.commune}
          placeholder="Ex. : Differdange"
        />
      </div>

      <div className="mb-6">
        <span className="font-body text-caption uppercase tracking-wider text-primary-700">Délai souhaité</span>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {URGENCE_OPTIONS.map((opt) => {
            const selected = state.urgence === opt.value;
            return (
              <label
                key={opt.value}
                className={cn(
                  "px-3 py-3 rounded-md border bg-secondary-50 cursor-pointer text-body-sm font-body text-center transition-all",
                  selected ? "border-primary-600 bg-secondary-100 text-primary-700" : "border-hairline text-primary-700 hover:border-primary-600"
                )}
              >
                <input
                  type="radio"
                  name="urgence"
                  value={opt.value}
                  checked={selected}
                  onChange={() => setState((s) => ({ ...s, urgence: opt.value }))}
                  className="sr-only"
                />
                {opt.label}
              </label>
            );
          })}
        </div>
        {errors.urgence && <p className="mt-2 font-body text-caption text-danger-500">{errors.urgence}</p>}
      </div>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={state.rgpd ?? false}
          onChange={(e) => setState((s) => ({ ...s, rgpd: e.target.checked }))}
          className="mt-1 h-4 w-4 accent-primary-600"
        />
        <span className="font-body text-body-sm text-neutral-700">
          J&apos;accepte que Klein utilise mes coordonnées pour me recontacter au sujet de cette demande. Conservation 12 mois, suppression sur demande à{" "}
          <a href={`mailto:${BUSINESS.dpo}`} className="text-primary-700 link-underline">
            {BUSINESS.dpo}
          </a>
          .
        </span>
      </label>
      {errors.rgpd && <p className="mt-2 font-body text-caption text-danger-500">{errors.rgpd}</p>}
    </fieldset>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  error,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="font-body text-caption uppercase tracking-wider text-primary-700">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full px-4 py-3 rounded-md border border-hairline bg-secondary-50 font-body focus:border-primary-600 focus-institutional"
      />
      {error && <span className="block mt-1 font-body text-caption text-danger-500">{error}</span>}
    </label>
  );
}
