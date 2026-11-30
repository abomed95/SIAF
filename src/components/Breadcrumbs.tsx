import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export type Crumb = { label: string; href?: string };

export async function Breadcrumbs({ items, locale }: { items: Crumb[]; locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "common" });
  const all: Crumb[] = [{ label: t("home"), href: "/" }, ...items];
  return (
    <>
      <nav aria-label={t("breadcrumb")} className="text-sm text-gris">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((c, i) => (
            <li key={i} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="rtl:-scale-x-100">
                  ›
                </span>
              )}
              {c.href && i < all.length - 1 ? (
                <Link href={c.href} className="hover:text-lagon hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={i === all.length - 1 ? "page" : undefined}>{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: absoluteUrl(c.href, locale) } : {}),
          })),
        }}
      />
    </>
  );
}
