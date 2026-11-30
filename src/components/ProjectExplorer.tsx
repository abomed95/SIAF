"use client";
import { useTranslations } from "next-intl";
import { useMemo, useState, type ReactNode } from "react";
import type { ProjectStatus, ProjectType } from "@/content/types";

export interface ExplorerItem {
  slug: string;
  type: ProjectType;
  status: ProjectStatus;
  card: ReactNode;
}

/**
 * Filtres légers (type, statut) côté client. Les cartes sont rendues côté serveur
 * et passées en props : sans JavaScript, toute la liste reste visible.
 */
export function ProjectExplorer({
  items,
  types,
  statuses,
}: {
  items: ExplorerItem[];
  types: ProjectType[];
  statuses: ProjectStatus[];
}) {
  const t = useTranslations();
  const [type, setType] = useState<ProjectType | "all">("all");
  const [status, setStatus] = useState<ProjectStatus | "all">("all");

  const visible = useMemo(
    () =>
      items.filter(
        (i) => (type === "all" || i.type === type) && (status === "all" || i.status === status),
      ),
    [items, type, status],
  );

  const select = "min-h-11 rounded-md border border-ligne bg-white px-3 text-base";
  return (
    <div>
      <form
        className="flex flex-wrap items-end gap-4"
        onSubmit={(e) => e.preventDefault()}
        role="search"
      >
        <div className="grid gap-1">
          <label htmlFor="filtre-type" className="text-sm font-medium">
            {t("projects.filterType")}
          </label>
          <select
            id="filtre-type"
            className={select}
            value={type}
            onChange={(e) => setType(e.target.value as ProjectType | "all")}
          >
            <option value="all">{t("projects.all")}</option>
            {types.map((v) => (
              <option key={v} value={v}>
                {t(`type.${v}`)}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-1">
          <label htmlFor="filtre-statut" className="text-sm font-medium">
            {t("projects.filterStatus")}
          </label>
          <select
            id="filtre-statut"
            className={select}
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus | "all")}
          >
            <option value="all">{t("projects.all")}</option>
            {statuses.map((v) => (
              <option key={v} value={v}>
                {t(`status.${v}`)}
              </option>
            ))}
          </select>
        </div>
        {(type !== "all" || status !== "all") && (
          <button
            type="button"
            className="min-h-11 px-1 text-lagon underline underline-offset-4"
            onClick={() => {
              setType("all");
              setStatus("all");
            }}
          >
            {t("projects.reset")}
          </button>
        )}
      </form>

      <p className="mt-6 text-sm font-medium text-gris" role="status" aria-live="polite">
        {t("projects.count", { count: visible.length })}
      </p>

      {visible.length === 0 ? (
        <p className="mt-4 rounded-lg border border-dashed border-ligne bg-white p-8 text-center">
          {t("projects.empty")}
        </p>
      ) : (
        <ul className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((i) => (
            <li key={i.slug}>{i.card}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
