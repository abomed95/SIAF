import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { documents } from "@/content/documents";
import type { DocumentItem } from "@/content/types";
import { formatDate, tl } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "documents" });
  return pageMetadata({ locale, path: "/documents", title: t("title"), description: t("lead") });
}

const ORDER: DocumentItem["category"][] = [
  "texte-officiel",
  "budget",
  "formulaire",
  "brochure",
  "rapport",
];

export default async function DocumentsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        title={t("documents.title")}
        lead={t("documents.lead")}
        crumbs={[{ label: t("documents.title") }]}
        locale={locale}
        variant="city"
      />
      <Section tone="blanc">
        <div className="grid gap-10">
          {ORDER.map((cat) => {
            const items = documents.filter((d) => d.category === cat);
            if (!items.length) return null;
            return (
              <section key={cat} aria-labelledby={`cat-${cat}`}>
                <h2 id={`cat-${cat}`} className="text-2xl font-semibold">
                  {t(`documents.cat_${cat}`)}
                </h2>
                <ul className="mt-4 divide-y divide-ligne rounded-lg border border-ligne">
                  {items.map((d) => (
                    <li
                      key={d.id}
                      className="grid gap-2 p-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center"
                    >
                      <div>
                        <p className="font-semibold">
                          {d.url ? (
                            <a
                              href={d.url}
                              className="lien"
                              rel={d.external ? "noopener noreferrer" : undefined}
                            >
                              {tl(d.title, locale)}
                              {d.external && (
                                <span className="sr-only"> ({t("common.external")})</span>
                              )}
                            </a>
                          ) : (
                            tl(d.title, locale)
                          )}
                        </p>
                        <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gris">
                          <span>
                            {t("documents.ref")} : {d.ref ?? <Placeholder />}
                          </span>
                          <span>
                            {t("documents.date")} :{" "}
                            {d.date ? formatDate(d.date, locale) : <Placeholder />}
                          </span>
                          {d.format && (
                            <span>
                              {t("documents.format")} : {d.format}
                            </span>
                          )}
                          {d.external && <span>↗ {t("common.external")}</span>}
                        </p>
                      </div>
                      {!d.url && <Placeholder label={t("common.download")} />}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Section>
    </>
  );
}
