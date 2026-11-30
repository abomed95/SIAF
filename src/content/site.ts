import { L, type Localized, type Maybe } from "@/lib/i18n";
import type { Source } from "./types";

export const SOURCES = {
  decret2019: {
    label: "Décret n°2019-010/PR/MDMHUEL — Journal officiel de Djibouti",
    url: "https://www.journalofficiel.dj/texte-juridique/decret-n2019-010-pr-mdmhuel-portant-organisation-et-fonctionnement-de-la-societe-immobiliere-et-damenagement-foncier-siaf/",
    date: "2019-01-21",
  },
  nation2023: {
    label: "La Nation — « La SIAF, 66 ans au service de l'Habitat »",
    url: "https://www.lanation.dj/la-siaf-66-ans-au-service-de-lhabitat/",
    date: "2023-05-11",
  },
  nation2022: {
    label: "La Nation — « La location-vente immobilière : une aubaine pour devenir propriétaire »",
    url: "https://www.lanation.dj/politique-du-logement-la-location-vente-immobiliere-une-aubaine-pour-devenir-proprietaire/",
    date: "2022-08-25",
  },
  siteOdoo: {
    label: "Site actuel de la SIAF (siaf2.odoo.com)",
    url: "https://siaf2.odoo.com/contactus",
    date: "2026-11-30",
  },
} satisfies Record<string, Source>;

export const site = {
  shortName: "SIAF",
  name: L(
    "Société Immobilière et d'Aménagement Foncier",
    "Société Immobilière et d'Aménagement Foncier (Real Estate and Land Development Company)",
    "الشركة العقارية وتهيئة الأراضي",
  ),
  slogan: L(
    "Acteur principal de l'aménagement foncier et de la promotion immobilière",
    "The leading public player in land development and real estate",
    "الفاعل الرئيسي في تهيئة الأراضي والترقية العقارية",
  ),
  /** Logo officiel : non fourni. Le site affiche un wordmark textuel provisoire. */
  officialLogo: null as Maybe<string>,
  contact: {
    // Adresse reprise du site actuel (orthographe corrigée « Di » → « du »), à confirmer.
    address: L(
      "Plateau du Serpent, Résidence Francolin, Djibouti",
      "Plateau du Serpent, Résidence Francolin, Djibouti",
      "هضبة الثعبان (Plateau du Serpent)، إقامة فرانكولان، جيبوتي",
    ) as Maybe<Localized>,
    addressToConfirm: true,
    // Le site actuel affiche « + 21 35 02 29 » (indicatif incomplet) et un faux numéro +1 (650) 555-0111.
    phone: null as Maybe<string>,
    whatsapp: null as Maybe<string>,
    email: "siaf.communication@siaf-dj.com" as Maybe<string>,
    emailToConfirm: true,
    hours: null as Maybe<Localized>,
    /** [longitude, latitude] du siège */
    coords: null as Maybe<[number, number]>,
  },
  social: [
    { name: "X", handle: "@SIAF_Djibouti", url: "https://x.com/SIAF_Djibouti" },
    {
      name: "Instagram",
      handle: "@siaf.djibouti",
      url: "https://www.instagram.com/siaf.djibouti/",
    },
  ],
  /** Espace client existant (ne pas réimplémenter l'authentification). */
  loginUrl: "https://siaf2.odoo.com/web/login",
  legal: {
    publicationDirector: null as Maybe<string>,
    host: null as Maybe<string>,
    statusLine: L(
      "Établissement public à caractère industriel et commercial, créé par la loi n°8/AN/18/8ème L du 25 juin 2018.",
      "Public industrial and commercial institution, established by Law No. 8/AN/18/8th L of 25 June 2018.",
      "مؤسسة عمومية ذات طابع صناعي وتجاري، أُنشئت بموجب القانون رقم 8/AN/18/8ème L بتاريخ 25 يونيو 2018.",
    ),
  },
};

/** Chiffres clés : uniquement des faits sourcés, avec leur date. */
export const keyFigures: {
  value: string;
  label: Localized;
  source: Source;
}[] = [
  {
    value: "1956",
    label: L(
      "création de la Société Immobilière de Djibouti (SID)",
      "Société Immobilière de Djibouti (SID) founded",
      "تأسيس الشركة العقارية لجيبوتي (SID)",
    ),
    source: SOURCES.nation2023,
  },
  {
    value: "2018",
    label: L(
      "la SID devient la SIAF (loi n°8/AN/18)",
      "SID becomes SIAF (Law No. 8/AN/18)",
      "تحوّل SID إلى SIAF (القانون رقم 8/AN/18)",
    ),
    source: SOURCES.nation2023,
  },
  {
    value: "6 000+",
    label: L(
      "ménages devenus propriétaires depuis 1956",
      "households became homeowners since 1956",
      "أسرة أصبحت مالكة منذ 1956",
    ),
    source: SOURCES.nation2023,
  },
  {
    value: "100 ha",
    label: L(
      "pour la future cité résidentielle de Nagad",
      "for the future Nagad residential city",
      "لمدينة نقد السكنية المستقبلية",
    ),
    source: SOURCES.nation2023,
  },
];

/** Offre (source : La Nation, 11/05/2023). */
export const offers: { key: string; title: Localized; text: Localized }[] = [
  {
    key: "individuel",
    title: L(
      "Parcelles pour habitat individuel",
      "Plots for individual homes",
      "قطع أرض للسكن الفردي",
    ),
    text: L(
      "Lots viabilisés destinés aux ménages à revenus moyens et élevés.",
      "Serviced lots for middle- and higher-income households.",
      "قطع مهيأة موجهة للأسر ذات الدخل المتوسط والمرتفع.",
    ),
  },
  {
    key: "promoteurs",
    title: L("Parcelles pour promoteurs", "Plots for developers", "قطع أرض للمرقين العقاريين"),
    text: L(
      "Lots collectifs et polyfonctionnels pour les promoteurs publics et privés.",
      "Multi-unit and mixed-use lots for public and private developers.",
      "قطع للسكن الجماعي ومتعددة الوظائف للمرقين العموميين والخواص.",
    ),
  },
  {
    key: "commerce",
    title: L("Parcelles à vocation commerciale", "Commercial plots", "قطع أرض تجارية"),
    text: L(
      "Lots destinés aux commerces et aux services dans les zones urbaines.",
      "Lots for shops and services in urban areas.",
      "قطع مخصصة للتجارة والخدمات داخل المناطق الحضرية.",
    ),
  },
  {
    key: "equipements",
    title: L(
      "Parcelles pour équipements publics",
      "Plots for public facilities",
      "قطع أرض للمرافق العمومية",
    ),
    text: L(
      "Écoles, centres de santé, équipements sportifs et culturels, administrations.",
      "Schools, health centres, sports and cultural facilities, public offices.",
      "مدارس ومراكز صحية ومنشآت رياضية وثقافية وإدارات.",
    ),
  },
  {
    key: "logements",
    title: L("Logements", "Housing", "مساكن"),
    text: L(
      "Logements de moyen et haut standing.",
      "Mid-range and high-end housing.",
      "مساكن من المستوى المتوسط والراقي.",
    ),
  },
  {
    key: "siafmix",
    title: L("Matériaux — SIAF-MIX", "Building materials — SIAF-MIX", "مواد البناء — SIAF-MIX"),
    text: L(
      "Produits préfabriqués en béton : béton, parpaings, pavés.",
      "Precast concrete products: concrete, blocks, paving stones.",
      "منتجات خرسانية مسبقة الصنع: خرسانة، طوب، بلاط.",
    ),
  },
];
