import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Arrow, ButtonLink } from "@/components/Button";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { SOURCES } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "investors" });
  return pageMetadata({
    locale,
    path: "/investisseurs",
    title: t("title"),
    description: t("lead"),
  });
}

export default async function InvestorsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("investors");
  const tc = await getTranslations("common");
  const opps = [
    { title: t("opp1Title"), text: t("opp1Text"), href: "/projets/parcelles" },
    { title: t("opp2Title"), text: t("opp2Text"), href: "/projets/nagad" },
    { title: t("opp3Title"), text: t("opp3Text"), href: "/projets/corniche-du-heron" },
    { title: t("opp4Title"), text: t("opp4Text"), href: "/a-propos#missions" },
  ];
  return (
    <>
      <PageHeader
        title={t("title")}
        lead={t("lead")}
        crumbs={[{ label: t("title") }]}
        locale={locale}
        variant="gulf"
      />
      <Section title={t("opportunitiesTitle")} tone="blanc" id="opportunites">
        <ul className="grid gap-5 md:grid-cols-2">
          {opps.map((o) => (
            <li key={o.title} className="flex flex-col rounded-lg border border-ligne bg-sel p-6">
              <h3 className="text-xl font-semibold">{o.title}</h3>
              <p className="mt-2 flex-1 text-gris">{o.text}</p>
              <ButtonLink href={o.href} variant="discret" className="mt-4 self-start">
                {tc("readMore")} <Arrow />
              </ButtonLink>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gris">
          {tc("sources")} :{" "}
          <a href={SOURCES.nation2023.url} className="lien" rel="noopener noreferrer">
            La Nation (2023)
          </a>{" "}
          ·{" "}
          <a href={SOURCES.decret2019.url} className="lien" rel="noopener noreferrer">
            Décret n°2019-010
          </a>
        </p>
      </Section>
      <Section title={t("tendersTitle")} id="marches">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-ligne bg-white p-6">
            <p>{t("tendersEmpty")}</p>
            <div className="mt-4">
              <Placeholder block label={t("tendersTitle")} />
            </div>
          </div>
          <div className="rounded-lg border border-ligne bg-white p-6">
            <h3 className="text-lg font-semibold">{t("tendersProcedure")}</h3>
            <div className="mt-3">
              <Placeholder block label={t("tendersProcedure")} />
            </div>
          </div>
        </div>
      </Section>
      <Section title={t("partnersTitle")} tone="blanc" id="partenaires">
        <Placeholder block label={t("partnersTitle")} />
        <ButtonLink
          href={{ pathname: "/contact", query: { objet: "investisseur" } }}
          className="mt-8"
        >
          {t("contactCta")} <Arrow />
        </ButtonLink>
      </Section>
    </>
  );
}
