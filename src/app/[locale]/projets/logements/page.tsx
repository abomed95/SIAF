import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { projectsByType } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return pageMetadata({
    locale,
    path: "/projets/logements",
    title: t("housingTitle"),
    description: t("housingLead"),
  });
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const list = projectsByType("logements");
  return (
    <>
      <PageHeader
        title={t("projects.housingTitle")}
        lead={t("projects.housingLead")}
        crumbs={[
          { label: t("projects.title"), href: "/projets" },
          { label: t("projects.housingTitle") },
        ]}
        locale={locale}
        variant="city"
      />
      <Section tone="blanc">
        <p className="mb-4 text-sm font-medium text-gris">
          {t("projects.count", { count: list.length })}
        </p>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} headingLevel={2} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
