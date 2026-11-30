import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { NewsCard } from "@/components/NewsCard";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { news } from "@/content/news";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "news" });
  return pageMetadata({ locale, path: "/actualites", title: t("title"), description: t("lead") });
}

export default async function NewsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("news");
  return (
    <>
      <PageHeader
        title={t("title")}
        lead={t("lead")}
        crumbs={[{ label: t("title") }]}
        locale={locale}
        variant="city"
      >
        <a href={`/flux/${locale}`} className="lien inline-flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="3" cy="13" r="2" fill="currentColor" />
            <path
              d="M1 7a8 8 0 0 1 8 8M1 2a13 13 0 0 1 13 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
          {t("rss")}
        </a>
      </PageHeader>
      <Section tone="blanc">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {news.map((n) => (
            <li key={n.slug}>
              <NewsCard item={n} headingLevel={2} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
