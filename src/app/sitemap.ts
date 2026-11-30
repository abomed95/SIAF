import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { news } from "@/content/news";
import { projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/seo";

const STATIC = [
  "/",
  "/a-propos",
  "/projets",
  "/projets/logements",
  "/projets/parcelles",
  "/carte",
  "/procedures",
  "/investisseurs",
  "/actualites",
  "/documents",
  "/faq",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
  "/accessibilite",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...STATIC,
    ...projects.filter((p) => p.name).map((p) => `/projets/${p.slug}`),
    ...news.filter((n) => n.title).map((n) => `/actualites/${n.slug}`),
  ];
  return paths.map((path) => ({
    url: absoluteUrl(path, "fr"),
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(path, l)])) },
    changeFrequency: path === "/" || path === "/actualites" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
