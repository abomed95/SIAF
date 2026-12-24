import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { agency, site } from "@/content/site";
import { tl } from "@/lib/i18n";
import { mainNav, utilityNav } from "./Header";
import { Placeholder } from "./Placeholder";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const year = new Date().getFullYear();
  return (
    <footer role="contentinfo" className="sur-sombre bg-basalte text-sel">
      <div className="conteneur grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Wordmark inverse alt={tl(site.name, locale)} />
          <p className="mt-2 text-sm text-sel/70">{t("footer.about")}</p>
        </div>
        <div>
          <h2 className="text-base font-semibold">{t("footer.explore")}</h2>
          <ul className="mt-3 grid gap-2 text-sel/85">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white hover:underline">
                  {t(`nav.${n.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-base font-semibold">{t("footer.info")}</h2>
          <ul className="mt-3 grid gap-2 text-sel/85">
            {utilityNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white hover:underline">
                  {t(`nav.${n.key}`)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/mentions-legales" className="hover:text-white hover:underline">
                {t("legal.mentionsTitle")}
              </Link>
            </li>
            <li>
              <Link href="/confidentialite" className="hover:text-white hover:underline">
                {t("legal.privacyTitle")}
              </Link>
            </li>
            <li>
              <Link href="/accessibilite" className="hover:text-white hover:underline">
                {t("legal.a11yTitle")}
              </Link>
            </li>
            <li>
              <Link href="/design" className="hover:text-white hover:underline">
                {t("footer.design")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-base font-semibold">{t("contact.channelsTitle")}</h2>
          <dl className="mt-3 grid gap-2 text-sel/85">
            <div>
              <dt className="sr-only">{t("contact.address")}</dt>
              <dd>
                {site.contact.address ? (
                  tl(site.contact.address, locale)
                ) : (
                  <Placeholder label={t("contact.address")} />
                )}
              </dd>
            </div>
            <div>
              <dt className="sr-only">{t("contact.phone")}</dt>
              <dd dir="ltr" className="text-start">
                {site.contact.phone ?? <Placeholder label={t("contact.phone")} />}
              </dd>
            </div>
            <div>
              <dt className="sr-only">{t("contact.email")}</dt>
              <dd>
                {site.contact.email ? (
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="break-all hover:text-white hover:underline"
                  >
                    {site.contact.email}
                  </a>
                ) : (
                  <Placeholder label={t("contact.email")} />
                )}
              </dd>
            </div>
          </dl>
          <ul className="mt-4 flex gap-4">
            {site.social.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {s.name} <span className="sr-only">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="conteneur flex flex-wrap justify-between gap-3 py-5 text-sm text-sel/75">
          <p>{t("footer.rights", { year })}</p>
          <p>
            {t("footer.madeBy")} <span className="font-semibold text-sel">{agency.name}</span> ·{" "}
            {agency.address} ·{" "}
            <a
              href={`tel:${agency.phone.replace(/\s/g, "")}`}
              dir="ltr"
              className="hover:text-white hover:underline"
            >
              {agency.phone}
            </a>{" "}
            ·{" "}
            <a
              href={`mailto:${agency.email}`}
              className="break-all hover:text-white hover:underline"
            >
              {agency.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
