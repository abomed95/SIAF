"use client";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Placeholder } from "./Placeholder";

export interface JourneyStep {
  title: string;
  actor: string;
  description: string;
  documents: string[] | null;
  delay: string | null;
  cost: string | null;
}
export interface Journey {
  id: string;
  title: string;
  intro: string;
  steps: JourneyStep[];
}

const STORAGE_KEY = "siaf-parcours";

/**
 * Parcours d'acquisition interactif : choix du projet (parcelle / logement), étapes
 * dépliables, suivi de progression mémorisé sur l'appareil (localStorage, facultatif).
 * Sans JavaScript, le premier parcours reste entièrement lisible.
 */
export function ProcedureJourney({ journeys }: { journeys: Journey[] }) {
  const t = useTranslations("procedures");
  const tc = useTranslations("common");
  const [active, setActive] = useState(journeys[0].id);
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // Lecture post-hydratation d'un état propre au navigateur (évite un écart serveur/client).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setDone(JSON.parse(saved));
    } catch {
      /* stockage indisponible : on continue sans mémoriser */
    }
    if (window.location.hash === "#logement") setActive("logement");
  }, []);

  const toggle = (key: string) =>
    setDone((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* ignoré */
      }
      return next;
    });

  const journey = journeys.find((j) => j.id === active) ?? journeys[0];
  const doneCount = journey.steps.filter((_, i) => done[`${journey.id}-${i}`]).length;

  return (
    <div>
      <div
        role="tablist"
        aria-label={t("choose")}
        className="no-print inline-flex rounded-lg border border-ligne bg-white p-1"
      >
        {journeys.map((j) => (
          <button
            key={j.id}
            role="tab"
            type="button"
            id={`onglet-${j.id}`}
            aria-selected={j.id === active}
            aria-controls={`panneau-${j.id}`}
            onClick={() => setActive(j.id)}
            className={`min-h-11 rounded-md px-4 font-medium ${j.id === active ? "bg-lagon text-white" : "hover:bg-sel-200"}`}
          >
            {j.title}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panneau-${journey.id}`}
        aria-labelledby={`onglet-${journey.id}`}
        className="mt-6"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="text-lg">{journey.intro}</p>
          <div className="no-print flex items-center gap-4">
            <p className="text-sm font-medium text-gris" aria-live="polite">
              {t("progress", { done: doneCount, total: journey.steps.length })}
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-11 rounded-md border border-ligne bg-white px-4 text-sm font-medium hover:bg-sel-200"
            >
              {tc("print")}
            </button>
          </div>
        </div>
        <div
          className="no-print mt-3 h-2 overflow-hidden rounded-full bg-sel-200"
          aria-hidden="true"
        >
          <div
            className="h-full bg-lagon transition-[width]"
            style={{ width: `${(doneCount / journey.steps.length) * 100}%` }}
          />
        </div>

        <ol className="mt-8 grid gap-4">
          {journey.steps.map((s, i) => {
            const key = `${journey.id}-${i}`;
            const isDone = !!done[key];
            return (
              <li
                key={key}
                className={`rounded-lg border bg-white ${isDone ? "border-lagon" : "border-ligne"}`}
              >
                <details open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-4 p-5 [&::-webkit-details-marker]:hidden">
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full font-display text-lg font-semibold ${isDone ? "bg-lagon text-white" : "bg-lagon-50 text-lagon"}`}
                      aria-hidden="true"
                    >
                      {isDone ? "✓" : i + 1}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm text-gris">{t("step", { n: i + 1 })}</span>
                      <span className="block font-display text-xl font-semibold">{s.title}</span>
                      <span className="mt-1 block text-sm">
                        <span className="text-gris">{t("actor")} :</span> {s.actor}
                      </span>
                    </span>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      className="mt-2 shrink-0 transition-transform group-open:rotate-180"
                    >
                      <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    </svg>
                  </summary>
                  <div className="border-t border-ligne px-5 pb-5 pt-4 md:ps-[4.75rem]">
                    <p>{s.description}</p>
                    <dl className="mt-4 grid gap-4 sm:grid-cols-3">
                      <div>
                        <dt className="text-sm font-semibold">{t("documents")}</dt>
                        <dd className="mt-1">
                          {s.documents ? (
                            <ul className="list-disc ps-5">
                              {s.documents.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          ) : (
                            <Placeholder />
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold">{t("delay")}</dt>
                        <dd className="mt-1">{s.delay ?? <Placeholder />}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold">{t("cost")}</dt>
                        <dd className="mt-1">{s.cost ?? <Placeholder />}</dd>
                      </div>
                    </dl>
                    <label className="no-print mt-5 inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-md border border-ligne px-3">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggle(key)}
                        className="size-5 accent-lagon"
                      />
                      <span>✓ {s.title}</span>
                    </label>
                  </div>
                </details>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
