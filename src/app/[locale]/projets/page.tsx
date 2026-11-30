import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ButtonLink } from "@/components/Button";
import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { projects, STATUSES, TYPES } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "projects" });
  return pageMetadata({ locale, path: "/projets", title: t("title"), description: t("lead") });
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        title={t("projects.title")}
        lead={t("projects.lead")}
        crumbs={[{ label: t("projects.title") }]}
        locale={locale}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/projets/logements" variant="secondaire" className="bg-white">
            {t("nav.housing")}
          </ButtonLink>
          <ButtonLink href="/projets/parcelles" variant="secondaire" className="bg-white">
            {t("nav.plots")}
          </ButtonLink>
          <ButtonLink href="/carte" variant="secondaire" className="bg-white">
            {t("nav.map")}
          </ButtonLink>
        </div>
      </PageHeader>
      <Section tone="blanc">
        <ProjectExplorer
          types={TYPES}
          statuses={STATUSES}
          items={projects.map((p) => ({
            slug: p.slug,
            type: p.type,
            status: p.status,
            card: <ProjectCard project={p} headingLevel={2} />,
          }))}
        />
      </Section>
    </>
  );
}
