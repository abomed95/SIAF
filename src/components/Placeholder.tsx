import { useTranslations } from "next-intl";

/**
 * Marqueur visible d'information manquante (« À remplir »).
 * Toute donnée `null` du contenu s'affiche avec ce composant.
 */
export function Placeholder({ label, block = false }: { label?: string; block?: boolean }) {
  const t = useTranslations("common");
  const text = label ? `${label} — ${t("toFill")}` : t("toFill");
  const cls =
    "border border-dashed border-ocre bg-ocre-50 text-ocre font-medium rounded-sm px-1.5 py-0.5 text-[0.92em] whitespace-normal";
  return block ? (
    <p className={`${cls} block px-3 py-2`} title={t("toFillTitle")} data-placeholder="">
      [{text}]
    </p>
  ) : (
    <span className={cls} title={t("toFillTitle")} data-placeholder="">
      [{text}]
    </span>
  );
}
