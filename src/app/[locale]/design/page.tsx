import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Arrow, ButtonLink } from "@/components/Button";
import { Callout } from "@/components/Callout";
import { Illustration } from "@/components/Illustration";
import { PageHeader } from "@/components/PageHeader";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Placeholder } from "@/components/Placeholder";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { StatusBadge } from "@/components/StatusBadge";
import { Wordmark } from "@/components/Wordmark";
import type { Locale } from "@/i18n/routing";
import { projects, STATUSES } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "design" });
  return {
    ...pageMetadata({ locale, path: "/design", title: t("title"), description: t("lead") }),
    robots: { index: false },
  };
}

const colors = [
  { name: "sel", hex: "#F7F5F0", use: "Fond principal", ratio: "—" },
  { name: "basalte", hex: "#1E2428", use: "Texte, fond sombre", ratio: "14,4:1 sur sel" },
  {
    name: "bleu",
    hex: "#0B3D7A",
    use: "Couleur principale (logo), liens, boutons",
    ratio: "9,8:1 sur sel · blanc dessus 10,7:1",
  },
  {
    name: "bleu-logo",
    hex: "#0A70B8",
    use: "Bleu d'origine du logo (usage décoratif)",
    ratio: "5,2:1 sur blanc",
  },
  {
    name: "bleu-clair",
    hex: "#8DB8E8",
    use: "Accents sur fond sombre",
    ratio: "7,6:1 sur basalte",
  },
  { name: "gris", hex: "#5B6670", use: "Texte secondaire", ratio: "5,4:1 sur sel" },
  {
    name: "sable",
    hex: "#B08A4A",
    use: "DÉCORATIF uniquement",
    ratio: "2,9:1 — jamais pour du texte",
  },
  { name: "sable-encre", hex: "#7A5A24", use: "Petits libellés chauds", ratio: "5,8:1 sur sel" },
  {
    name: "ocre",
    hex: "#A8471F",
    use: "Marqueur « À remplir », alertes",
    ratio: "blanc dessus 5,9:1",
  },
];

export default async function DesignPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        title={t("design.title")}
        lead={t("design.lead")}
        crumbs={[{ label: t("design.title") }]}
        locale={locale}
      />
      <Section title="Couleurs" tone="blanc">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map((c) => (
            <li key={c.name} className="overflow-hidden rounded-lg border border-ligne">
              <div className="h-20" style={{ background: c.hex }} />
              <div className="p-3 text-sm">
                <p className="font-semibold">
                  {c.name} <code dir="ltr">{c.hex}</code>
                </p>
                <p className="text-gris">{c.use}</p>
                <p className="text-gris">{c.ratio}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Typographie">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-ligne bg-white p-6">
            <p className="text-sm text-gris">Titres — Readex Pro (OFL), latin + arabe</p>
            <p className="mt-2 font-display text-4xl font-semibold">Aménager Djibouti</p>
            <p className="mt-2 font-display text-4xl font-semibold" lang="ar" dir="rtl">
              تهيئة جيبوتي
            </p>
          </div>
          <div className="rounded-lg border border-ligne bg-white p-6">
            <p className="text-sm text-gris">Texte — IBM Plex Sans + IBM Plex Sans Arabic (OFL)</p>
            <p className="mt-2 text-lg">
              Des terrains viabilisés et des logements, avec des règles claires.
            </p>
            <p
              className="mt-2 text-lg"
              lang="ar"
              dir="rtl"
              style={{ fontFamily: "'IBM Plex Sans Arabic', sans-serif" }}
            >
              أراضٍ مهيأة ومساكن، بقواعد واضحة.
            </p>
          </div>
        </div>
        <p className="mt-4 text-sm text-gris">
          Polices auto-hébergées (paquets @fontsource), aucun appel à Google Fonts. Espacements :
          multiples de 4 px. Rayons : 4 / 8 / 14 px. Une seule ombre (« carte »).
        </p>
      </Section>
      <Section title="Composants" tone="blanc">
        <div className="grid gap-10">
          <div>
            <h3 className="mb-3 text-lg font-semibold">1. Boutons</h3>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/design">
                Primaire <Arrow />
              </ButtonLink>
              <ButtonLink href="/design" variant="secondaire">
                Secondaire
              </ButtonLink>
              <ButtonLink href="/design" variant="discret">
                Discret <Arrow />
              </ButtonLink>
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">2. Statuts de projet</h3>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map((s) => (
                <StatusBadge key={s} status={s} />
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">3. Marqueur « À remplir »</h3>
            <p>
              Texte avec une donnée manquante : <Placeholder label="Téléphone" />
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="mb-3 text-lg font-semibold">4. Encadrés</h3>
              <div className="grid gap-3">
                <Callout title="Information">Encadré d&apos;information.</Callout>
                <Callout tone="attention" title="Attention">
                  Contenu à valider par la SIAF.
                </Callout>
              </div>
            </div>
            <div>
              <h3 className="mb-3 text-lg font-semibold">5. Emplacement photo</h3>
              <PhotoSlot label="Photo du projet" className="aspect-[16/9]" />
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">6. Carte projet</h3>
            <div className="max-w-sm">
              <ProjectCard project={projects[0]} />
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">
              7. Illustrations (originales, vectorielles)
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {(["salt", "gulf", "city"] as const).map((v) => (
                <div
                  key={v}
                  className="aspect-[16/9] overflow-hidden rounded-md border border-ligne"
                >
                  <Illustration variant={v} className="h-full w-full" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">8. Logo officiel (version vectorisée)</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["/logo/siaf-logo.svg", "bg-white", "Logo SIAF, bleu foncé"],
                ["/logo/siaf-logo-blanc.svg", "bg-bleu", "Logo SIAF, version blanche"],
                ["/logo/siaf-logo-bleu-origine.svg", "bg-white", "Logo SIAF, bleu d'origine"],
              ].map(([src, bg, label]) => (
                <figure key={src} className={`rounded-lg border border-ligne p-5 ${bg}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- SVG statique */}
                  <img
                    src={src}
                    alt={label}
                    width={300}
                    height={250}
                    className="mx-auto h-auto w-full max-w-[260px]"
                  />
                  <figcaption
                    className={`mt-3 text-center text-sm ${bg === "bg-bleu" ? "text-white" : "text-gris"}`}
                  >
                    {label}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <Wordmark alt="Logo SIAF horizontal" />
              <span className="rounded-md bg-basalte p-3">
                <Wordmark inverse alt="Logo SIAF horizontal, version blanche" />
              </span>
            </div>
            <p className="mt-3 text-sm text-gris">
              Vectorisé à partir de l&apos;image de profil Instagram de la SIAF, à valider par la
              SIAF. Fichiers : <code>/logo/siaf-logo.svg</code>, <code>-blanc</code>,{" "}
              <code>-bleu-origine</code>, <code>siaf-logo-horizontal(-blanc).svg</code>,{" "}
              <code>siaf-symbole(-blanc).svg</code>.
            </p>
          </div>
          <p className="text-sm text-gris">
            Autres composants : en-tête, pied de page, fil d&apos;Ariane, carte d&apos;actualité,
            filtres de projets, parcours de procédure, formulaire, carte interactive, recherche.
          </p>
        </div>
      </Section>
    </>
  );
}
