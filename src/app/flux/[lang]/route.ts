import { locales, type Locale } from "@/i18n/routing";
import { news } from "@/content/news";
import { tl } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

/** Flux RSS 2.0 des actualités : /flux/fr, /flux/en, /flux/ar */
export async function GET(_req: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) return new Response("Not found", { status: 404 });
  const locale = lang as Locale;
  const items = news
    .filter((n) => n.title && n.date)
    .map(
      (n) => `    <item>
      <title>${esc(tl(n.title!, locale))}</title>
      <link>${absoluteUrl(`/actualites/${n.slug}`, locale)}</link>
      <guid isPermaLink="true">${absoluteUrl(`/actualites/${n.slug}`, locale)}</guid>
      <pubDate>${new Date(n.date!).toUTCString()}</pubDate>
      ${n.excerpt ? `<description>${esc(tl(n.excerpt, locale))}</description>` : ""}
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>SIAF — Actualités</title>
    <link>${absoluteUrl("/actualites", locale)}</link>
    <description>Actualités de la Société Immobilière et d'Aménagement Foncier (Djibouti)</description>
    <language>${locale}</language>
${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
