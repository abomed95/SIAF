import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Callout } from "@/components/Callout";
import { ProjectMap } from "@/components/map/ProjectMap";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { projects, TYPES } from "@/content/projects";
import { tl } from "@/lib/i18n";
import { localizedPath, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "map" });
  return pageMetadata({ locale, path: "/carte", title: t("title"), description: t("lead") });
}

export default async function MapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const located = projects.filter((p) => p.coords);
  const unlocated = projects.filter((p) => !p.coords);
  const points = located.map((p) => ({
    slug: p.slug,
    name: p.name ? tl(p.name, locale) : t("projects.unnamed"),
    type: p.type,
    typeLabel: t(`type.${p.type}`),
    statusLabel: t(`status.${p.status}`),
    href: localizedPath(`/projets/${p.slug}`, locale),
    coords: p.coords as [number, number],
    approx: p.coordsApprox,
  }));

  return (
    <>
      <PageHeader
        title={t("map.title")}
        lead={t("map.lead")}
        crumbs={[{ label: t("map.title") }]}
        locale={locale}
        variant="gulf"
      />
      <Section tone="blanc">
        <div className="mb-5">
          <Callout tone="attention" title={t("common.approx")}>
            {t("map.approxNote")}
          </Callout>
        </div>
        <ProjectMap
          points={points}
          types={TYPES.map((v) => ({ value: v, label: t(`type.${v}`) }))}
        />

        <h2 className="mt-10 text-2xl font-semibold">{t("map.list")}</h2>
        <ul className="mt-4 divide-y divide-ligne rounded-lg border border-ligne">
          {located.map((p) => (
            <li
              key={p.slug}
              id={p.slug}
              className="flex flex-wrap items-center justify-between gap-3 p-4"
            >
              <div>
                <Link href={`/projets/${p.slug}`} className="lien font-semibold">
                  {p.name ? tl(p.name, locale) : t("projects.unnamed")}
                </Link>
                <p className="text-sm text-gris">
                  {p.zone ? tl(p.zone, locale) : <Placeholder />} ·{" "}
                  <span dir="ltr">
                    {p.coords![1].toFixed(3)}° N, {p.coords![0].toFixed(3)}° E
                  </span>
                  {p.coordsApprox && <> · {t("common.approx")}</>}
                </p>
              </div>
              <StatusBadge status={p.status} />
            </li>
          ))}
        </ul>

        {unlocated.length > 0 && (
          <>
            <h2 className="mt-10 text-xl font-semibold">{t("map.noCoords")}</h2>
            <ul className="mt-3 grid gap-2">
              {unlocated.map((p) => (
                <li key={p.slug}>
                  <Link href={`/projets/${p.slug}`} className="lien">
                    {p.name ? tl(p.name, locale) : t("projects.unnamed")}
                  </Link>{" "}
                  <Placeholder label={t("projects.location")} />
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>
    </>
  );
}
