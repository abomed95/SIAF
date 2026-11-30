"use client";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { SearchDoc } from "@/lib/search-index";

/** Normalisation : minuscules, sans accents latins ni voyelles/variantes arabes. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");

export function SearchClient({ index }: { index: SearchDoc[] }) {
  const t = useTranslations("search");
  const [q, setQ] = useState("");
  const prepared = useMemo(
    () => index.map((d) => ({ ...d, nt: norm(d.title), nx: norm(d.text) })),
    [index],
  );
  const results = useMemo(() => {
    const terms = norm(q)
      .split(/\s+/)
      .filter((x) => x.length > 1);
    if (!terms.length) return [];
    return prepared
      .map((d) => {
        let score = 0;
        for (const term of terms) {
          if (d.nt.includes(term)) score += 3;
          else if (d.nx.includes(term)) score += 1;
          else return { d, score: 0 };
        }
        return { d, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
  }, [q, prepared]);

  return (
    <div role="search">
      <label htmlFor="q" className="font-medium">
        {t("label")}
      </label>
      <input
        id="q"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={t("placeholder")}
        autoComplete="off"
        className="mt-2 block min-h-12 w-full rounded-md border-2 border-ligne bg-white px-4 text-lg focus:border-lagon"
      />
      <p className="mt-3 text-sm text-gris" role="status" aria-live="polite">
        {q.trim().length < 2 ? t("hint") : t("results", { count: results.length })}
      </p>
      <ul className="mt-4 divide-y divide-ligne">
        {results.map(({ d }) => (
          <li key={`${d.href}-${d.title}`} className="py-4">
            <p className="text-sm font-semibold text-sable-encre">{d.kind}</p>
            <Link href={d.href} className="lien text-lg font-semibold">
              {d.title}
            </Link>
            {d.text && <p className="mt-1 line-clamp-2 text-gris">{d.text}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
