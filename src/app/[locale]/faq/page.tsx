import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Arrow, ButtonLink } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Placeholder } from "@/components/Placeholder";
import { Section } from "@/components/Section";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { faq } from "@/content/faq";
import type { FaqItem } from "@/content/types";
import { tl } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faq" });
  return pageMetadata({ locale, path: "/faq", title: t("title"), description: t("lead") });
}

const CATS: FaqItem["category"][] = ["siaf", "acquisition", "paiement", "securite"];

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const answered = faq.filter((f) => f.a && !f.toValidate);
  return (
    <>
      <PageHeader
        title={t("faq.title")}
        lead={t("faq.lead")}
        crumbs={[{ label: t("faq.title") }]}
        locale={locale}
      />
      <Section tone="blanc">
        <div className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <nav aria-label={t("faq.title")} className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-2 lg:grid">
              {CATS.map((c) => (
                <li key={c}>
                  <a href={`#${c}`} className="block rounded-md px-3 py-2 hover:bg-sel-200">
                    {t(`faq.cat_${c}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid gap-10">
            {CATS.map((c) => (
              <section key={c} id={c} aria-labelledby={`${c}-titre`}>
                <h2 id={`${c}-titre`} className="text-2xl font-semibold">
                  {t(`faq.cat_${c}`)}
                </h2>
                <div className="mt-4 divide-y divide-ligne rounded-lg border border-ligne">
                  {faq
                    .filter((f) => f.category === c)
                    .map((f) => (
                      <details key={f.id} id={f.id} className="group p-5">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                          {tl(f.q, locale)}
                          <span
                            aria-hidden="true"
                            className="mt-1 text-lagon transition-transform group-open:rotate-45"
                          >
                            +
                          </span>
                        </summary>
                        <div className="mt-3 max-w-[68ch]">
                          {f.a ? <p>{tl(f.a, locale)}</p> : <Placeholder block />}
                          {f.toValidate && (
                            <p className="mt-2 text-sm font-medium text-ocre">
                              {t("common.toValidate")}
                            </p>
                          )}
                          {f.link && (
                            <Link href={f.link.href} className="lien mt-3 inline-block">
                              {tl(f.link.label, locale)}
                            </Link>
                          )}
                        </div>
                      </details>
                    ))}
                </div>
              </section>
            ))}
            <div className="rounded-lg bg-sel p-6">
              <p className="text-lg font-semibold">{t("faq.more")}</p>
              <ButtonLink href="/contact" className="mt-3">
                {t("nav.contact")} <Arrow />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
      {answered.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: answered.map((f) => ({
              "@type": "Question",
              name: tl(f.q, locale),
              acceptedAnswer: { "@type": "Answer", text: tl(f.a!, locale) },
            })),
          }}
        />
      )}
    </>
  );
}
