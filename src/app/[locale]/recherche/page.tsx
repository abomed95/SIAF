import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { SearchClient } from "@/components/SearchClient";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { buildSearchIndex } from "@/lib/search-index";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "search" });
  return {
    ...pageMetadata({ locale, path: "/recherche", title: t("title"), description: t("label") }),
    robots: { index: false },
  };
}

export default async function SearchPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("search");
  const index = await buildSearchIndex(locale);
  return (
    <>
      <PageHeader title={t("title")} crumbs={[{ label: t("title") }]} locale={locale} />
      <Section tone="blanc">
        <div className="max-w-3xl">
          <SearchClient index={index} />
        </div>
      </Section>
    </>
  );
}
