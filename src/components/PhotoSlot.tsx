import { useTranslations } from "next-intl";
import { Illustration } from "./Illustration";

/** Emplacement photo en attente d'une vraie photo du projet (marqué « À remplir »). */
export function PhotoSlot({
  label,
  variant = "salt",
  className = "",
}: {
  label: string;
  variant?: "salt" | "gulf" | "city";
  className?: string;
}) {
  const t = useTranslations("common");
  return (
    <figure className={`relative overflow-hidden rounded-md bg-sel-200 ${className}`}>
      <Illustration variant={variant} className="absolute inset-0 h-full w-full opacity-45" />
      <figcaption className="absolute inset-x-0 bottom-0 m-2 rounded-sm border border-dashed border-ocre bg-ocre-50/95 px-2 py-1 text-sm font-medium text-ocre">
        [{label} — {t("toFill")}]
      </figcaption>
    </figure>
  );
}
