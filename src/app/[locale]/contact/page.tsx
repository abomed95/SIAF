import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/ContactForm";
import { PageHeader } from "@/components/PageHeader";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/content/projects";
import { site, SOURCES } from "@/content/site";
import { tl } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return pageMetadata({ locale, path: "/contact", title: t("title"), description: t("lead") });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const options = projects.map((p) => ({
    slug: p.slug,
    name: p.name ? tl(p.name, locale) : `${t("projects.unnamed")} (${p.slug})`,
  }));
  const c = site.contact;

  return (
    <>
      <PageHeader
        title={t("contact.title")}
        lead={t("contact.lead")}
        crumbs={[{ label: t("contact.title") }]}
        locale={locale}
        variant="gulf"
      />
      <Section tone="blanc">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="mb-6 text-2xl font-semibold">{t("contact.formTitle")}</h2>
            <ContactForm projects={options} />
          </div>

          <aside className="grid content-start gap-6">
            <div className="rounded-lg border border-ligne bg-sel p-6">
              <h2 className="text-xl font-semibold">{t("contact.channelsTitle")}</h2>
              <dl className="mt-4 grid gap-4">
                <div>
                  <dt className="text-sm font-semibold text-gris">{t("contact.headOffice")}</dt>
                  <dd>
                    {c.address ? tl(c.address, locale) : <Placeholder />}
                    {c.addressToConfirm && (
                      <span className="block text-sm text-ocre">({t("common.toConfirm")})</span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-gris">
                    {t("contact.commercialOffice")}
                  </dt>
                  <dd>
                    {c.commercialAddress ? tl(c.commercialAddress, locale) : <Placeholder />}
                    <span className="block text-sm text-ocre">
                      {t("contact.addressSource")}{" "}
                      <a
                        href={SOURCES.siteOdoo.url}
                        className="underline"
                        rel="noopener noreferrer"
                      >
                        siaf2.odoo.com
                      </a>
                    </span>
                  </dd>
                </div>
                {c.phones.map((group) => (
                  <div key={group.label.fr}>
                    <dt className="text-sm font-semibold text-gris">{tl(group.label, locale)}</dt>
                    <dd dir="ltr" className="flex flex-wrap gap-x-4 text-start">
                      {group.numbers.map((n) => (
                        <a key={n} href={`tel:${n.replace(/\s/g, "")}`} className="lien">
                          {n}
                        </a>
                      ))}
                    </dd>
                  </div>
                ))}
                <div>
                  <dt className="text-sm font-semibold text-gris">{t("contact.whatsapp")}</dt>
                  <dd dir="ltr" className="text-start">
                    {c.whatsapp ?? <Placeholder />}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-gris">{t("contact.email")}</dt>
                  <dd>
                    {c.email ? (
                      <a href={`mailto:${c.email}`} className="lien break-all">
                        {c.email}
                      </a>
                    ) : (
                      <Placeholder />
                    )}
                    {c.emailToConfirm && (
                      <span className="block text-sm text-ocre">({t("common.toConfirm")})</span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-gris">{t("contact.hours")}</dt>
                  <dd>{c.hours ? tl(c.hours, locale) : <Placeholder />}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-gris">{t("contact.social")}</dt>
                  <dd className="flex flex-wrap gap-x-4">
                    {site.social.map((s) => (
                      <a key={s.name} href={s.url} className="lien" rel="noopener noreferrer">
                        {s.name} <span dir="ltr">{s.handle}</span>
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
              {c.phoneToConfirm && (
                <p className="mt-4 text-sm text-ocre">{t("contact.phonesToConfirm")}</p>
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold">{t("contact.accessTitle")}</h2>
              <PhotoSlot
                label={t("contact.accessTitle")}
                variant="city"
                className="mt-3 aspect-[4/3]"
              />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
