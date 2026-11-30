import type { Localized, Maybe } from "@/lib/i18n";

/** Source d'une information publiée (règle : aucun fait sans source). */
export interface Source {
  label: string;
  url: string;
  date: string; // AAAA-MM-JJ
}

export type ProjectStatus = "disponible" | "bientot" | "en-etude" | "livre" | "a-confirmer";
export type ProjectType = "parcelles" | "logements" | "mixte";

export interface Fact {
  label: Localized;
  value: Maybe<Localized>;
}

export interface Project {
  slug: string;
  type: ProjectType;
  name: Maybe<Localized>;
  zone: Maybe<Localized>;
  status: ProjectStatus;
  summary: Maybe<Localized>;
  description: Maybe<Localized[]>;
  facts: Fact[];
  equipments: Maybe<Localized[]>;
  /** [longitude, latitude] */
  coords: Maybe<[number, number]>;
  /** true = position indicative, à remplacer par les coordonnées SIAF */
  coordsApprox: boolean;
  /** Nombre d'emplacements photo prévus dans la galerie */
  galleryCount: number;
  hasMasterPlan: boolean;
  documents: Maybe<{ title: Localized; url: string }[]>;
  illustration: "salt" | "gulf" | "city";
  sources: Source[];
}

export interface NewsItem {
  slug: string;
  date: Maybe<string>;
  category: "institutionnel" | "presse" | "communique";
  title: Maybe<Localized>;
  excerpt: Maybe<Localized>;
  body: Maybe<Localized[]>;
  source?: Source;
}

export interface DocumentItem {
  id: string;
  category: "texte-officiel" | "budget" | "brochure" | "rapport" | "formulaire";
  title: Localized;
  ref: Maybe<string>;
  date: Maybe<string>;
  url: Maybe<string>;
  format: Maybe<string>;
  size: Maybe<string>;
  external: boolean;
}

export interface FaqItem {
  id: string;
  category: "siaf" | "acquisition" | "paiement" | "securite";
  q: Localized;
  a: Maybe<Localized>;
  /** Réponse issue d'une source non officielle : à valider */
  toValidate?: boolean;
  link?: { href: string; label: Localized };
}

export interface ProcedureStep {
  title: Localized;
  actor: Localized;
  description: Localized;
  documents: Maybe<Localized[]>;
  delay: Maybe<Localized>;
  cost: Maybe<Localized>;
}

export interface Procedure {
  id: "parcelle" | "logement";
  title: Localized;
  intro: Localized;
  steps: ProcedureStep[];
}
