"use client";
import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import type { MapPoint } from "./types";

const MapCanvas = dynamic(() => import("./MapCanvas"), {
  ssr: false,
  loading: () => <MapLoading />,
});

function MapLoading() {
  const t = useTranslations("map");
  return (
    <div
      className="grid h-[min(70svh,560px)] place-items-center rounded-lg border border-ligne bg-sel-200"
      role="status"
    >
      {t("loading")}
    </div>
  );
}

/**
 * Carte chargée À LA DEMANDE (≈ 500 Ko) : économise la data mobile.
 * Chargement automatique seulement si une ancre #projet est demandée et que
 * l'utilisateur n'a pas activé le mode « économie de données ».
 */
export function ProjectMap({
  points,
  types,
}: {
  points: MapPoint[];
  types: { value: string; label: string }[];
}) {
  const t = useTranslations("map");
  const tp = useTranslations("projects");
  const [show, setShow] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState<Set<string>>(() => new Set(types.map((x) => x.value)));
  const onError = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    // Lecture post-hydratation (ancre d'URL, mode économie de données) : propre au navigateur.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (window.location.hash && !conn?.saveData) setShow(true);
  }, []);

  const toggle = (v: string) =>
    setVisible((prev) => {
      const next = new Set(prev);
      if (next.has(v)) next.delete(v);
      else next.add(v);
      return next;
    });

  if (failed) {
    return (
      <p className="rounded-lg border border-ocre bg-ocre-50 p-4 text-ocre" role="alert">
        {t("error")}
      </p>
    );
  }

  if (!show) {
    return (
      <div className="grid min-h-64 place-items-center rounded-lg border border-dashed border-lagon bg-lagon-50 p-8 text-center">
        <div>
          <button
            type="button"
            onClick={() => setShow(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-lagon px-5 font-medium text-white hover:bg-lagon-800"
          >
            {t("load")}
          </button>
          <p className="mt-3 text-sm text-gris">{t("loadNote")}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <fieldset className="mb-3 flex flex-wrap gap-2">
        <legend className="sr-only">{tp("filterType")}</legend>
        {types.map((ty) => (
          <label
            key={ty.value}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-ligne bg-white px-3"
          >
            <input
              type="checkbox"
              checked={visible.has(ty.value)}
              onChange={() => toggle(ty.value)}
              className="size-4 accent-lagon"
            />
            {ty.label}
          </label>
        ))}
      </fieldset>
      <MapCanvas
        points={points}
        visibleTypes={visible}
        label={t("label")}
        approxLabel={t("approxNote")}
        onError={onError}
      />
    </div>
  );
}
