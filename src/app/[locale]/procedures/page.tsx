import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Arrow, ButtonLink } from "@/components/Button";
import { Callout } from "@/components/Callout";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { ProcedureJourney } from "@/components/ProcedureJourney";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { pressConditions, procedures } from "@/content/procedures";
import { SOURCES } from "@/content/site";
import { formatDate, tl } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "procedures" });
  return pageMetadata({ locale, path: "/procedures", title: t("title"), description: t("lead") });
}

export default async function ProceduresPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const journeys = procedures.map((p) => ({
    id: p.id,
    title: tl(p.title, locale),
    intro: tl(p.intro, locale),
    steps: p.steps.map((s) => ({
      title: tl(s.title, locale),
      actor: tl(s.actor, locale),
      description: tl(s.description, locale),
      documents: s.documents ? s.documents.map((d) => tl(d, locale)) : null,
      delay: s.delay ? tl(s.delay, locale) : null,
      cost: s.cost ? tl(s.cost, locale) : null,
    })),
  }));

  return (
    <>
      <PageHeader
        title={t("procedures.title")}
        lead={t("procedures.lead")}
        crumbs={[{ label: t("procedures.title") }]}
        locale={locale}
        variant="city"
      />
      <Section tone="blanc">
        <div className="mb-8">
          <Callout tone="attention" title={t("procedures.indicativeTitle")}>
            {t("procedures.indicativeText")}
          </Callout>
        </div>
        <ProcedureJourney journeys={journeys} />
      </Section>

      <Section title={t("procedures.eligibilityTitle")} id="eligibilite">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <Placeholder block label={t("procedures.eligibilityTitle")} />
            <div className="mt-8 rounded-lg border border-ligne bg-white p-6">
              <h3 className="text-xl font-semibold">{t("procedures.helpTitle")}</h3>
              <p className="mt-2 text-gris">{t("procedures.helpText")}</p>
              <ButtonLink href="/contact" className="mt-4">
                {t("nav.contact")} <Arrow />
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-lg border border-dashed border-ocre bg-white p-6">
            <h3 className="text-xl font-semibold">{t("procedures.pressTitle")}</h3>
            <p className="mt-2 text-sm text-gris">{t("procedures.pressText")}</p>
            <ul className="mt-4 grid gap-2">
              {pressConditions.map((c, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 size-2 shrink-0 rounded-full bg-ocre" aria-hidden="true" />
                  {tl(c, locale)}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm">
              <span className="font-semibold text-ocre">{t("common.toValidate")}</span> —{" "}
              {t("common.source")} :{" "}
              <a href={SOURCES.nation2022.url} className="lien" rel="noopener noreferrer">
                La Nation, {formatDate(SOURCES.nation2022.date, locale)}
              </a>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
