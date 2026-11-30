import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { tl, type Localized, type Maybe } from "@/lib/i18n";
import { Placeholder } from "./Placeholder";

/** Affiche un texte localisé, ou le marqueur « À remplir » s'il manque. */
export function Text({ value, label }: { value: Maybe<Localized>; label?: string }) {
  const locale = useLocale() as Locale;
  if (!value) return <Placeholder label={label} />;
  return <>{tl(value, locale)}</>;
}
