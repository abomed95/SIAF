import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { NewsItem } from "@/content/types";
import { formatDate, tl } from "@/lib/i18n";
import { Placeholder } from "./Placeholder";
import { Text } from "./Text";

export function NewsCard({ item, headingLevel = 3 }: { item: NewsItem; headingLevel?: 2 | 3 }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="relative flex h-full flex-col gap-2 rounded-lg border border-ligne bg-sel p-5 hover:border-lagon">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
        <span className="font-semibold text-sable-encre">{t(`news.cat_${item.category}`)}</span>
        {item.date ? (
          <time dateTime={item.date} className="text-gris">
            {formatDate(item.date, locale)}
          </time>
        ) : (
          <Placeholder label={t("documents.date")} />
        )}
      </p>
      <H className="text-lg font-semibold">
        <Link
          href={`/actualites/${item.slug}`}
          className="after:absolute after:inset-0 hover:text-lagon focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:outline-lagon"
        >
          {item.title ? tl(item.title, locale) : <Placeholder label={t("news.untitled")} />}
        </Link>
      </H>
      <p className="text-[0.95rem] text-gris">
        <Text value={item.excerpt} />
      </p>
    </article>
  );
}
