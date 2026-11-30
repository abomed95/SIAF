import { defineRouting } from "next-intl/routing";

/**
 * Langues du site. Pour ajouter le somali plus tard :
 * 1. ajouter "so" ici,
 * 2. créer src/messages/so.json,
 * 3. ajouter la clé "so" dans le type Localized (src/lib/i18n.ts) — TypeScript signalera
 *    alors chaque contenu à traduire.
 */
export const locales = ["fr", "en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const routing = defineRouting({
  locales,
  defaultLocale: "fr",
  // Français sans préfixe (/projets), autres langues préfixées (/en/projets, /ar/projets)
  localePrefix: "as-needed",
  // Pas de redirection automatique selon la langue du navigateur : un lien partagé
  // affiche la même page pour tous ; le visiteur choisit sa langue avec le sélecteur.
  localeDetection: false,
});

export const rtlLocales: readonly Locale[] = ["ar"];
export const dirOf = (l: Locale) => (rtlLocales.includes(l) ? "rtl" : "ltr");

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};
