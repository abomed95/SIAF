import { useTranslations } from "next-intl";
import type { ProjectStatus } from "@/content/types";

const styles: Record<ProjectStatus, string> = {
  disponible: "bg-lagon text-white border-lagon",
  bientot: "bg-white text-lagon border-lagon",
  "en-etude": "bg-sel-200 text-basalte border-ligne",
  livre: "bg-basalte text-sel border-basalte",
  "a-confirmer": "bg-ocre-50 text-ocre border-ocre border-dashed",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const t = useTranslations("status");
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-sm font-medium ${styles[status]}`}
    >
      {t(status)}
    </span>
  );
}
