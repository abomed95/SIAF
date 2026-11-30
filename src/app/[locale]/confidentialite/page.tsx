import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return pageMetadata({
    locale,
    path: "/confidentialite",
    title: t("privacyTitle"),
    description: t("privacyLead"),
  });
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  const blocks: [string, React.ReactNode][] = [
    [t("privacyData"), t("privacyDataText")],
    [t("privacyPurpose"), t("privacyPurposeText")],
    [t("privacyRetention"), <Placeholder key="r" />],
    [t("privacyController"), <Placeholder key="c" />],
    [t("privacyCookies"), t("privacyCookiesText")],
    [t("privacyRights"), t("privacyRightsText")],
  ];
  return (
    <>
      <PageHeader
        title={t("privacyTitle")}
        lead={t("privacyLead")}
        crumbs={[{ label: t("privacyTitle") }]}
        locale={locale}
      />
      <Section tone="blanc">
        <div className="grid max-w-3xl gap-8">
          {blocks.map(([h, body]) => (
            <section key={h}>
              <h2 className="text-xl font-semibold">{h}</h2>
              <div className="mt-2">{body}</div>
            </section>
          ))}
        </div>
      </Section>
    </>
  );
}
