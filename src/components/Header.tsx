import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/content/site";
import { LangSwitcher } from "./LangSwitcher";
import { NavLink } from "./NavLink";
import { Wordmark } from "./Wordmark";

export const mainNav = [
  { href: "/a-propos", key: "about" },
  { href: "/projets", key: "projects" },
  { href: "/carte", key: "map" },
  { href: "/procedures", key: "procedures" },
  { href: "/investisseurs", key: "investors" },
  { href: "/actualites", key: "news" },
  { href: "/contact", key: "contact" },
] as const;

export const utilityNav = [
  { href: "/documents", key: "documents" },
  { href: "/faq", key: "faq" },
] as const;

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M13 13l4.5 4.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function Header() {
  const t = useTranslations();
  return (
    <header
      role="banner"
      className="sticky top-0 z-40 border-b border-ligne bg-sel/95 backdrop-blur supports-[backdrop-filter]:bg-sel/85"
    >
      {/* Barre utilitaire */}
      <div className="hidden border-b border-ligne bg-white md:block">
        <div className="conteneur flex min-h-10 items-center justify-end gap-5 text-sm">
          {utilityNav.map((n) => (
            <NavLink key={n.href} href={n.href} className="hover:text-lagon">
              {t(`nav.${n.key}`)}
            </NavLink>
          ))}
          <Link href="/recherche" className="inline-flex items-center gap-1.5 hover:text-lagon">
            <SearchIcon />
            {t("nav.search")}
          </Link>
          <a href={site.loginUrl} className="hover:text-lagon" rel="noopener">
            {t("nav.login")}
          </a>
          <LangSwitcher />
        </div>
      </div>

      <div className="conteneur flex min-h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0 text-basalte" aria-label={`SIAF — ${t("common.home")}`}>
          <Wordmark />
        </Link>

        <nav aria-label={t("nav.main")} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.97rem] font-medium">
            {mainNav.map((n) => (
              <li key={n.href}>
                <NavLink href={n.href} className="py-2 hover:text-lagon">
                  {t(`nav.${n.key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Menu mobile : <details> natif, fonctionne sans JavaScript */}
        <details className="group lg:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-md border border-ligne bg-white px-3 font-medium [&::-webkit-details-marker]:hidden">
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M3 6h14M3 10h14M3 14h14"
                stroke="currentColor"
                strokeWidth="1.8"
                className="group-open:hidden"
              />
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                className="hidden group-open:block"
              />
            </svg>
            <span>{t("common.menu")}</span>
          </summary>
          <div className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-ligne bg-sel shadow-carte">
            <nav aria-label={t("nav.main")} className="conteneur py-4">
              <ul className="grid gap-1 text-lg font-medium">
                {mainNav.map((n) => (
                  <li key={n.href}>
                    <NavLink
                      href={n.href}
                      className="block rounded-md px-2 py-2.5 hover:bg-sel-200"
                    >
                      {t(`nav.${n.key}`)}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <ul className="mt-3 grid grid-cols-2 gap-1 border-t border-ligne pt-3">
                {utilityNav.map((n) => (
                  <li key={n.href}>
                    <NavLink href={n.href} className="block rounded-md px-2 py-2 hover:bg-sel-200">
                      {t(`nav.${n.key}`)}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <Link href="/recherche" className="block rounded-md px-2 py-2 hover:bg-sel-200">
                    {t("nav.search")}
                  </Link>
                </li>
                <li>
                  <a
                    href={site.loginUrl}
                    className="block rounded-md px-2 py-2 hover:bg-sel-200"
                    rel="noopener"
                  >
                    {t("nav.login")}
                  </a>
                </li>
              </ul>
              <LangSwitcher className="mt-4 border-t border-ligne pt-4" />
            </nav>
          </div>
        </details>
      </div>
    </header>
  );
}
