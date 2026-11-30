import type { Metadata } from "next";
import { locales, routing, type Locale } from "@/i18n/routing";
import { site } from "@/content/site";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://siaf.dj").replace(/\/$/, "");

/** Chemin localisé : FR sans préfixe, EN/AR préfixés. */
export const localizedPath = (path: string, locale: Locale) => {
  const clean = path === "/" ? "" : path;
  return locale === routing.defaultLocale ? clean || "/" : `/${locale}${clean}`;
};

export const absoluteUrl = (path: string, locale: Locale) =>
  `${SITE_URL}${localizedPath(path, locale)}`;

/** Métadonnées de page : titre, description, URL canonique, hreflang, Open Graph. */
export function pageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = absoluteUrl(path, l);
  languages["x-default"] = absoluteUrl(path, routing.defaultLocale);
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path, locale), languages },
    openGraph: {
      type: "website",
      siteName: "SIAF",
      title,
      description,
      url: absoluteUrl(path, locale),
      locale: locale === "ar" ? "ar_DJ" : `${locale}_DJ`,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function organizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "GovernmentOrganization",
    name: site.name[locale],
    alternateName: ["SIAF", "Société Immobilière de Djibouti (SID)"],
    url: absoluteUrl("/", locale),
    foundingDate: "1956",
    description: site.slogan[locale],
    areaServed: { "@type": "Country", name: "Djibouti" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Djibouti",
      addressCountry: "DJ",
    },
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    sameAs: site.social.map((s) => s.url),
  };
}
