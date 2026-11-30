import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { documents } from "@/content/documents";
import { faq } from "@/content/faq";
import { news } from "@/content/news";
import { projects } from "@/content/projects";
import { tl } from "./i18n";

export interface SearchDoc {
  href: string;
  title: string;
  text: string;
  kind: string;
}

/** Index de recherche généré au build (quelques Ko) : pas de service externe. */
export async function buildSearchIndex(locale: Locale): Promise<SearchDoc[]> {
  const t = await getTranslations({ locale });
  const pages: SearchDoc[] = [
    {
      href: "/a-propos",
      title: t("about.title"),
      text: `${t("about.lead")} ${t("about.vision")}`,
      kind: t("common.home"),
    },
    {
      href: "/procedures",
      title: t("procedures.title"),
      text: `${t("procedures.lead")} ${t("procedures.pressTitle")}`,
      kind: t("nav.procedures"),
    },
    {
      href: "/investisseurs",
      title: t("investors.title"),
      text: `${t("investors.lead")} ${t("investors.tendersTitle")}`,
      kind: t("nav.investors"),
    },
    { href: "/carte", title: t("map.title"), text: t("map.lead"), kind: t("nav.map") },
    {
      href: "/contact",
      title: t("contact.title"),
      text: t("contact.lead"),
      kind: t("nav.contact"),
    },
    {
      href: "/documents",
      title: t("documents.title"),
      text: t("documents.lead"),
      kind: t("nav.documents"),
    },
  ];
  return [
    ...pages,
    ...projects.map((p) => ({
      href: `/projets/${p.slug}`,
      title: p.name ? tl(p.name, locale) : t("projects.unnamed"),
      text: [p.summary, ...(p.description ?? []), p.zone]
        .filter(Boolean)
        .map((x) => tl(x!, locale))
        .join(" "),
      kind: t("nav.projects"),
    })),
    ...news
      .filter((n) => n.title)
      .map((n) => ({
        href: `/actualites/${n.slug}`,
        title: tl(n.title!, locale),
        text: [n.excerpt, ...(n.body ?? [])]
          .filter(Boolean)
          .map((x) => tl(x!, locale))
          .join(" "),
        kind: t("nav.news"),
      })),
    ...faq.map((f) => ({
      href: `/faq#${f.id}`,
      title: tl(f.q, locale),
      text: f.a ? tl(f.a, locale) : "",
      kind: t("nav.faq"),
    })),
    ...documents.map((d) => ({
      href: "/documents",
      title: tl(d.title, locale),
      text: d.ref ?? "",
      kind: t("nav.documents"),
    })),
  ];
}
