import "@fontsource-variable/readex-pro/wght.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "../globals.css";

import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { dirOf, routing, type Locale } from "@/i18n/routing";
import { organizationJsonLd, SITE_URL } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#0e6b70",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as Locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("siteTitle"), template: `%s — SIAF` },
    description: t("siteDescription"),
    icons: { icon: "/favicon.svg" },
    alternates: {
      types: { "application/rss+xml": `/flux/${locale}` },
    },
    robots: process.env.NEXT_PUBLIC_NOINDEX === "1" ? { index: false, follow: false } : undefined,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html lang={locale} dir={dirOf(locale)}>
      <head>
        {plausible && (
          <script defer data-domain={plausible} src="https://plausible.io/js/script.js" />
        )}
      </head>
      <body className="flex min-h-svh flex-col">
        <a
          href="#contenu"
          className="sr-only z-50 rounded-md bg-basalte px-4 py-3 text-sel focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t("skip")}
        </a>
        <NextIntlClientProvider>
          <div role="note" className="no-print bg-ocre-50 text-ocre">
            <p className="conteneur py-1.5 text-center text-sm font-medium">{t("demo")}</p>
          </div>
          <Header />
          <main id="contenu" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
        <JsonLd data={organizationJsonLd(locale)} />
      </body>
    </html>
  );
}
