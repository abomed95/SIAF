import type { Locale } from "@/i18n/routing";

/** Texte disponible dans chaque langue du site. */
export type Localized = Record<Locale, string>;

/**
 * Donnée manquante = `null`. Elle s'affiche automatiquement avec le marqueur
 * « À remplir » (composant <Placeholder />) et est comptée par `npm run check:content`.
 */
export type Maybe<T> = T | null;

export const tl = (value: Localized, locale: Locale) => value[locale] ?? value.fr;

/** Raccourci pour écrire un texte trilingue. */
export const L = (fr: string, en: string, ar: string): Localized => ({ fr, en, ar });

export const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(locale === "ar" ? "ar-DJ" : `${locale}-DJ`, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));

export const formatNumber = (n: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "ar" ? "ar-DJ-u-nu-latn" : `${locale}-DJ`).format(n);
