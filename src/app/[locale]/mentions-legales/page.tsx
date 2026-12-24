import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { agency, site } from "@/content/site";
import { tl } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return pageMetadata({
    locale,
    path: "/mentions-legales",
    title: t("mentionsTitle"),
    description: t("mentionsTitle"),
  });
}

export default async function LegalPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const rows: [string, React.ReactNode][] = [
    [
      t("legal.editor"),
      <>
        {tl(site.name, locale)} — {tl(site.legal.statusLine, locale)}
      </>,
    ],
    [
      t("contact.address"),
      site.contact.address ? (
        <>
          {tl(site.contact.address, locale)} ({t("common.toConfirm")})
        </>
      ) : (
        <Placeholder />
      ),
    ],
    [t("legal.director"), site.legal.publicationDirector ?? <Placeholder />],
    [t("legal.host"), site.legal.host ?? <Placeholder />],
    [
      t("legal.design"),
      <a key="amd" href={agency.url} rel="noopener" className="lien">
        {agency.name}
      </a>,
    ],
  ];
  return (
    <>
      <PageHeader
        title={t("legal.mentionsTitle")}
        crumbs={[{ label: t("legal.mentionsTitle") }]}
        locale={locale}
      />
      <Section tone="blanc">
        <dl className="max-w-3xl divide-y divide-ligne">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[14rem_minmax(0,1fr)]">
              <dt className="font-semibold">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <h2 className="mt-10 text-2xl font-semibold">{t("legal.ip")}</h2>
        <p className="mt-3 max-w-[68ch]">{t("legal.ipText")}</p>
      </Section>
    </>
  );
}
