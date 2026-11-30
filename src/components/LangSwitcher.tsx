"use client";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localeNames, locales, type Locale } from "@/i18n/routing";

export function LangSwitcher({ className = "" }: { className?: string }) {
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("common");
  // Conserve la page courante (y compris /projets/[slug]) lors du changement de langue.
  const href = pathname || "/";
  return (
    <nav aria-label={t("language")} className={className}>
      <ul className="flex items-center gap-1">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={href}
              locale={l}
              lang={l}
              hrefLang={l}
              aria-current={l === current ? "true" : undefined}
              className={`inline-flex min-h-9 items-center rounded-sm px-2 text-sm ${
                l === current ? "bg-basalte font-semibold text-sel" : "hover:bg-sel-200"
              }`}
            >
              {l === "ar" ? localeNames[l] : l.toUpperCase()}
              {l !== "ar" && <span className="sr-only"> — {localeNames[l]}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
