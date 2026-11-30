import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Callout } from "@/components/Callout";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { board, directorates, missions, timeline } from "@/content/institution";
import { site, SOURCES } from "@/content/site";
import { formatDate, tl } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata({ locale, path: "/a-propos", title: t("title"), description: t("lead") });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <>
      <PageHeader
        title={t("about.title")}
        lead={t("about.lead")}
        crumbs={[{ label: t("about.title") }]}
        locale={locale}
      />

      <Section title={t("about.statusTitle")} id="statut" tone="blanc">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="prose-siaf max-w-[65ch] text-lg">
            <p>{tl(site.legal.statusLine, locale)}</p>
            <p className="text-basalte-700">{t("about.vision")}</p>
          </div>
          <Callout title={t("about.directorTitle")}>
            <Placeholder block label={t("about.directorTitle")} />
          </Callout>
        </div>
      </Section>

      <Section title={t("about.missionsTitle")} id="missions">
        <ol className="grid gap-4 md:grid-cols-2">
          {missions.map((m, i) => (
            <li key={i} className="flex gap-4 rounded-lg border border-ligne bg-white p-5">
              <span className="font-display text-2xl font-semibold text-lagon" aria-hidden="true">
                {i + 1}
              </span>
              <p>{tl(m, locale)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-sm text-gris">
          {t("common.source")} : {t("about.missionsSource")} —{" "}
          <a href={SOURCES.decret2019.url} className="lien" rel="noopener noreferrer">
            Journal officiel
          </a>
        </p>
      </Section>

      <Section title={t("about.historyTitle")} id="histoire" tone="blanc">
        <ol className="relative grid gap-8 border-s-2 border-lagon ps-6">
          {timeline.map((e) => (
            <li key={e.year} className="relative">
              <span
                className="absolute -start-[33px] top-1.5 size-4 rounded-full border-4 border-white bg-lagon"
                aria-hidden="true"
              />
              <p className="font-display text-xl font-semibold text-lagon" dir="ltr">
                <span className="inline-block">{e.year}</span>
              </p>
              <p className="mt-1 max-w-[60ch]">{tl(e.text, locale)}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-gris">
          {t("common.sources")} :{" "}
          <a href={SOURCES.nation2023.url} className="lien" rel="noopener noreferrer">
            La Nation ({formatDate(SOURCES.nation2023.date, locale)})
          </a>{" "}
          ·{" "}
          <a href={SOURCES.decret2019.url} className="lien" rel="noopener noreferrer">
            Journal officiel
          </a>
        </p>
      </Section>

      <Section title={t("about.governanceTitle")} id="gouvernance">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold">{t("about.boardTitle")}</h3>
            <p className="mt-2 text-gris">{t("about.boardLead")}</p>
            <ul className="mt-4 divide-y divide-ligne rounded-lg border border-ligne bg-white">
              {board.map((m, i) => (
                <li key={i} className="px-4 py-3">
                  {tl(m, locale)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold">{t("about.managementTitle")}</h3>
            <p className="mt-2 text-gris">{t("about.managementText")}</p>
            <h3 className="mt-8 text-xl font-semibold">{t("about.directoratesTitle")}</h3>
            <ul className="mt-4 grid gap-3">
              {directorates.map((d, i) => (
                <li key={i} className="rounded-lg border border-ligne bg-white p-4">
                  <p className="font-semibold">{tl(d.name, locale)}</p>
                  <p className="mt-1 text-sm text-gris">{tl(d.services, locale)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-6 text-sm text-gris">
          {t("common.source")} :{" "}
          <a href={SOURCES.decret2019.url} className="lien" rel="noopener noreferrer">
            Décret n°2019-010/PR/MDMHUEL
          </a>
        </p>
      </Section>

      <Section title={t("about.partnersTitle")} id="partenaires" tone="blanc">
        <Placeholder block label={t("about.partnersTitle")} />
      </Section>
    </>
  );
}
