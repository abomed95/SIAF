import type { Metadata } from "next";
import { useLocale, useTranslations } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Arrow, ButtonLink } from "@/components/Button";
import { Illustration } from "@/components/Illustration";
import { NewsCard } from "@/components/NewsCard";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { news } from "@/content/news";
import { projects } from "@/content/projects";
import { keyFigures, offers, SOURCES } from "@/content/site";
import { formatDate, tl } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    ...pageMetadata({
      locale,
      path: "/",
      title: t("siteTitle"),
      description: t("siteDescription"),
    }),
    title: { absolute: t("siteTitle") },
  };
}

const pathIcons = {
  housing: (
    <path
      d="M4 13 14 5l10 8v10H4z M11 23v-6h6v6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  ),
  plots: (
    <path
      d="M3 8h22v14H3z M3 15h22 M12 8v14 M19 15v7"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
  ),
  procedures: (
    <path
      d="M7 4h14v20H7z M10 10h8 M10 14h8 M10 18h5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
  ),
  invest: (
    <path
      d="M4 22h20 M7 22V14 M12 22V10 M17 22V12 M22 22V6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    />
  ),
};

export default function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return <Home />;
}

function Home() {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const paths = [
    {
      href: "/projets/logements",
      icon: pathIcons.housing,
      title: t("home.pathHousing"),
      text: t("home.pathHousingText"),
    },
    {
      href: "/projets/parcelles",
      icon: pathIcons.plots,
      title: t("home.pathPlots"),
      text: t("home.pathPlotsText"),
    },
    {
      href: "/procedures",
      icon: pathIcons.procedures,
      title: t("home.pathProcedures"),
      text: t("home.pathProceduresText"),
    },
    {
      href: "/investisseurs",
      icon: pathIcons.invest,
      title: t("home.pathInvest"),
      text: t("home.pathInvestText"),
    },
  ];
  const latest = [...news]
    .sort((a, b) => (b.date ?? "9999").localeCompare(a.date ?? "9999"))
    .slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-sel" aria-labelledby="hero-titre">
        <Illustration
          variant="salt"
          animated
          className="absolute inset-x-0 bottom-0 h-[42%] w-full md:h-[48%]"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-b from-sel to-transparent"
          aria-hidden="true"
        />
        <div className="conteneur relative pb-40 pt-14 md:pb-56 md:pt-24">
          <p className="apparition text-sm font-semibold text-lagon">{t("home.eyebrow")}</p>
          <h1
            id="hero-titre"
            className="mt-3 max-w-[18ch] text-[clamp(2.25rem,6vw,4.25rem)] font-semibold"
          >
            {t("home.title")}
          </h1>
          <p className="mt-5 max-w-[52ch] text-lg text-basalte-700 md:text-xl">{t("home.lead")}</p>
          <div className="apparition-3 mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/projets">
              {t("nav.projects")} <Arrow />
            </ButtonLink>
            <ButtonLink href="/procedures" variant="secondaire" className="bg-white/80">
              {t("home.pathProcedures")}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 4 PORTES D'ENTRÉE */}
      <section aria-labelledby="chemins-titre" className="relative z-10 -mt-24 md:-mt-32">
        <div className="conteneur">
          <h2 id="chemins-titre" className="sr-only">
            {t("home.paths")}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {paths.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="group flex h-full flex-col gap-3 rounded-lg border border-ligne bg-white p-5 shadow-carte transition hover:-translate-y-0.5 hover:border-lagon motion-reduce:transform-none"
                >
                  <span className="grid size-12 place-items-center rounded-md bg-lagon-50 text-lagon">
                    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                      {p.icon}
                    </svg>
                  </span>
                  <span className="font-display text-lg font-semibold group-hover:text-lagon">
                    {p.title}
                  </span>
                  <span className="text-[0.95rem] text-gris">{p.text}</span>
                  <span className="mt-auto text-lagon">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CHIFFRES CLÉS */}
      <Section title={t("home.figuresTitle")} id="chiffres">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-ligne bg-ligne lg:grid-cols-4">
          {keyFigures.map((f) => (
            <div key={f.value} className="flex flex-col bg-white p-5 md:p-6">
              <dt className="order-2 mt-1 text-[0.95rem] text-gris">{tl(f.label, locale)}</dt>
              <dd
                className="font-display text-[clamp(2rem,4vw,2.75rem)] font-semibold text-lagon"
                dir="ltr"
              >
                {f.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-gris">
          {t("common.source")} :{" "}
          <a href={SOURCES.nation2023.url} className="lien" rel="noopener noreferrer">
            La Nation
          </a>{" "}
          — {t("home.figuresNote")}
        </p>
      </Section>

      {/* PROJETS */}
      <Section
        title={t("home.projectsTitle")}
        id="projets"
        tone="blanc"
        action={
          <ButtonLink href="/projets" variant="discret">
            {t("common.seeAll")} <Arrow />
          </ButtonLink>
        }
      >
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Section>

      {/* OFFRE */}
      <Section title={t("home.offersTitle")} id="offre">
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map((o) => (
            <li key={o.key} className="border-t-2 border-lagon pt-4">
              <h3 className="text-lg font-semibold">{tl(o.title, locale)}</h3>
              <p className="mt-1 text-gris">{tl(o.text, locale)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-gris">
          {t("common.source")} :{" "}
          <a href={SOURCES.nation2023.url} className="lien" rel="noopener noreferrer">
            La Nation, {formatDate(SOURCES.nation2023.date, locale)}
          </a>
        </p>
      </Section>

      {/* ANTI-FRAUDE */}
      <section className="sur-sombre bg-lagon text-white" aria-labelledby="fraude-titre">
        <div className="conteneur flex flex-wrap items-center justify-between gap-6 py-10">
          <div className="max-w-[60ch]">
            <h2 id="fraude-titre" className="text-2xl font-semibold">
              {t("home.fraudTitle")}
            </h2>
            <p className="mt-2 text-white/90">{t("home.fraudText")}</p>
          </div>
          <ButtonLink href="/contact" variant="inverse">
            {t("home.fraudCta")} <Arrow />
          </ButtonLink>
        </div>
      </section>

      {/* ACTUALITÉS */}
      <Section
        title={t("home.newsTitle")}
        id="actualites"
        tone="blanc"
        action={
          <ButtonLink href="/actualites" variant="discret">
            {t("common.seeAll")} <Arrow />
          </ButtonLink>
        }
      >
        <ul className="grid gap-5 md:grid-cols-3">
          {latest.map((n) => (
            <li key={n.slug}>
              <NewsCard item={n} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
