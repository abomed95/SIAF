import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Arrow, ButtonLink } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import { routing, type Locale } from "@/i18n/routing";
import { getNews, news } from "@/content/news";
import { formatDate, tl } from "@/lib/i18n";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => news.map((n) => ({ locale, slug: n.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const n = getNews(slug);
  const t = await getTranslations({ locale, namespace: "news" });
  if (!n) return {};
  return pageMetadata({
    locale,
    path: `/actualites/${slug}`,
    title: n.title ? tl(n.title, locale) : t("untitled"),
    description: n.excerpt ? tl(n.excerpt, locale) : t("lead"),
  });
}

export default async function NewsItemPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const n = getNews(slug);
  if (!n) notFound();
  const t = await getTranslations();
  const title = n.title ? tl(n.title, locale) : null;
  return (
    <>
      <PageHeader
        title={title ?? <Placeholder label={t("news.untitled")} />}
        crumbs={[
          { label: t("news.title"), href: "/actualites" },
          { label: title ?? t("news.untitled") },
        ]}
        locale={locale}
        variant="city"
      >
        <p className="flex flex-wrap gap-3 text-sm">
          <span className="font-semibold text-sable-encre">{t(`news.cat_${n.category}`)}</span>
          {n.date ? (
            <time dateTime={n.date} className="text-gris">
              {formatDate(n.date, locale)}
            </time>
          ) : (
            <Placeholder label={t("documents.date")} />
          )}
        </p>
      </PageHeader>
      <Section tone="blanc">
        <article className="prose-siaf max-w-[68ch] text-lg">
          {n.excerpt ? (
            <p className="font-medium">{tl(n.excerpt, locale)}</p>
          ) : (
            <Placeholder block />
          )}
          {n.body ? n.body.map((p, i) => <p key={i}>{tl(p, locale)}</p>) : <Placeholder block />}
          {n.source && (
            <p className="mt-8 border-t border-ligne pt-4 text-base text-gris">
              {t("common.source")} :{" "}
              <a href={n.source.url} className="lien" rel="noopener noreferrer">
                {n.source.label}
              </a>
            </p>
          )}
        </article>
        <ButtonLink href="/actualites" variant="discret" className="mt-8">
          <span className="rotate-180 rtl:rotate-0">
            <Arrow />
          </span>{" "}
          {t("common.back")}
        </ButtonLink>
      </Section>
      {n.date && title && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "NewsArticle",
            headline: title,
            datePublished: n.date,
            inLanguage: locale,
            url: absoluteUrl(`/actualites/${slug}`, locale),
            publisher: { "@type": "GovernmentOrganization", name: "SIAF" },
          }}
        />
      )}
    </>
  );
}
