import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Arrow, ButtonLink } from "@/components/Button";
import { Callout } from "@/components/Callout";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import { StatusBadge } from "@/components/StatusBadge";
import { routing, type Locale } from "@/i18n/routing";
import { getProject, projects } from "@/content/projects";
import { formatDate, tl } from "@/lib/i18n";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProject(slug);
  const t = await getTranslations({ locale, namespace: "projects" });
  if (!p) return {};
  const title = p.name ? tl(p.name, locale) : `${t("unnamed")} (${t("title")})`;
  return pageMetadata({
    locale,
    path: `/projets/${slug}`,
    title,
    description: p.summary ? tl(p.summary, locale) : t("lead"),
  });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const p = getProject(slug);
  if (!p) notFound();
  const t = await getTranslations();
  const name = p.name ? tl(p.name, locale) : null;
  const listHref = p.type === "logements" ? "/projets/logements" : "/projets/parcelles";

  return (
    <>
      <PageHeader
        title={name ?? <Placeholder label={t("projects.unnamed")} />}
        lead={p.summary ? tl(p.summary, locale) : <Placeholder label={t("projects.title")} />}
        crumbs={[
          { label: t("projects.title"), href: "/projets" },
          { label: t(`type.${p.type}`), href: listHref },
          { label: name ?? t("projects.unnamed") },
        ]}
        locale={locale}
        variant={p.illustration}
      >
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={p.status} />
          <span className="rounded-full border border-ligne bg-white px-2.5 py-0.5 text-sm font-medium">
            {t(`type.${p.type}`)}
          </span>
          <span className="text-sm text-gris">
            {t("projects.zone")} : {p.zone ? tl(p.zone, locale) : <Placeholder />}
          </span>
        </div>
      </PageHeader>

      {/* Galerie */}
      <section aria-labelledby="galerie-titre" className="bg-white py-10">
        <div className="conteneur">
          <h2 id="galerie-titre" className="sr-only">
            {t("projects.gallery")}
          </h2>
          <div className="grid gap-3 md:grid-cols-[2fr_1fr] md:grid-rows-2">
            {Array.from({ length: Math.max(p.galleryCount, 1) }).map((_, i) => (
              <PhotoSlot
                key={i}
                label={t("projects.photo", { n: i + 1 })}
                variant={p.illustration}
                className={
                  i === 0
                    ? "aspect-[16/10] md:row-span-2 md:aspect-auto md:min-h-[360px]"
                    : "aspect-[16/10]"
                }
              />
            ))}
          </div>
        </div>
      </section>

      <Section tone="clair">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="min-w-0">
            {p.description ? (
              <div className="prose-siaf max-w-[65ch] text-lg">
                {p.description.map((para, i) => (
                  <p key={i}>{tl(para, locale)}</p>
                ))}
              </div>
            ) : (
              <Placeholder block label={t("common.readMore")} />
            )}

            {p.equipments ? (
              <div className="mt-10">
                <h2 className="text-2xl font-semibold">{t("projects.equipments")}</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {p.equipments.map((e, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        className="mt-2 size-2 shrink-0 rounded-full bg-lagon"
                        aria-hidden="true"
                      />
                      {tl(e, locale)}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-10">
              <h2 className="text-2xl font-semibold">{t("projects.masterPlan")}</h2>
              <PhotoSlot
                label={t("projects.masterPlan")}
                variant="city"
                className="mt-4 aspect-[16/9]"
              />
            </div>

            <div className="mt-10">
              <h2 className="text-2xl font-semibold">{t("projects.documents")}</h2>
              {p.documents ? (
                <ul className="mt-4 grid gap-2">
                  {p.documents.map((d) => (
                    <li key={d.url}>
                      <a href={d.url} className="lien">
                        {tl(d.title, locale)}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4">
                  <Placeholder block label={t("projects.documents")} />
                </div>
              )}
            </div>
          </div>

          <aside className="grid content-start gap-6">
            <div className="rounded-lg border border-ligne bg-white p-5">
              <h2 className="text-xl font-semibold">{t("projects.facts")}</h2>
              <dl className="mt-3 divide-y divide-ligne">
                {p.facts.map((f, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-3 py-2.5"
                  >
                    <dt className="text-sm text-gris">{tl(f.label, locale)}</dt>
                    <dd className="font-medium">
                      {f.value ? tl(f.value, locale) : <Placeholder />}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-lg border border-ligne bg-white p-5">
              <h2 className="text-xl font-semibold">{t("projects.location")}</h2>
              {p.coords ? (
                <>
                  <p className="mt-2 text-sm text-gris" dir="ltr">
                    {p.coords[1].toFixed(3)}° N, {p.coords[0].toFixed(3)}° E
                  </p>
                  {p.coordsApprox && (
                    <p className="mt-2 text-sm">
                      <Placeholder label={t("common.approx")} />
                    </p>
                  )}
                  <ButtonLink href={`/carte#${p.slug}`} variant="discret" className="mt-2">
                    {t("projects.openMap")} <Arrow />
                  </ButtonLink>
                </>
              ) : (
                <p className="mt-2">
                  <Placeholder label={t("projects.location")} />
                </p>
              )}
            </div>

            <div className="sur-sombre rounded-lg bg-lagon p-5 text-white">
              <h2 className="text-xl font-semibold">{t("projects.interestTitle")}</h2>
              <p className="mt-2 text-white/90">{t("projects.interestText")}</p>
              <ButtonLink
                href={{ pathname: "/contact", query: { objet: "preinscription", projet: p.slug } }}
                variant="inverse"
                className="mt-4"
              >
                {t("projects.interestCta")} <Arrow />
              </ButtonLink>
            </div>

            {p.sources.length > 0 && (
              <Callout title={t("common.sources")}>
                <ul className="grid gap-1">
                  {p.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} className="lien" rel="noopener noreferrer">
                        {s.label}
                      </a>{" "}
                      ({formatDate(s.date, locale)})
                    </li>
                  ))}
                </ul>
              </Callout>
            )}
          </aside>
        </div>
      </Section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          name: name ?? slug,
          description: p.summary ? tl(p.summary, locale) : undefined,
          url: absoluteUrl(`/projets/${slug}`, locale),
          provider: { "@type": "GovernmentOrganization", name: "SIAF" },
          // Coordonnées publiées seulement si elles sont confirmées (pas de position indicative)
          ...(p.coords && !p.coordsApprox
            ? {
                contentLocation: {
                  "@type": "Place",
                  name: p.zone ? tl(p.zone, locale) : undefined,
                  geo: { "@type": "GeoCoordinates", latitude: p.coords[1], longitude: p.coords[0] },
                },
              }
            : {}),
        }}
      />
    </>
  );
}
