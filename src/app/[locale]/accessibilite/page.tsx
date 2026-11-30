import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Arrow, ButtonLink } from "@/components/Button";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return pageMetadata({
    locale,
    path: "/accessibilite",
    title: t("a11yTitle"),
    description: t("a11yLead"),
  });
}

export default async function A11yPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        title={t("legal.a11yTitle")}
        lead={t("legal.a11yLead")}
        crumbs={[{ label: t("legal.a11yTitle") }]}
        locale={locale}
      />
      <Section tone="blanc">
        <div className="grid max-w-3xl gap-8">
          <section>
            <h2 className="text-xl font-semibold">{t("legal.a11yStatus")}</h2>
            <p className="mt-2">{t("legal.a11yStatusText")}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">{t("legal.a11yLimits")}</h2>
            <p className="mt-2">{t("legal.a11yLimitsText")}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold">{t("legal.a11yContact")}</h2>
            <p className="mt-2">{t("legal.a11yContactText")}</p>
            <ButtonLink href="/contact" className="mt-4">
              {t("nav.contact")} <Arrow />
            </ButtonLink>
          </section>
        </div>
      </Section>
    </>
  );
}
