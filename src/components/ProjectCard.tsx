import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/content/types";
import { tl } from "@/lib/i18n";
import { Illustration } from "./Illustration";
import { Placeholder } from "./Placeholder";
import { StatusBadge } from "./StatusBadge";
import { Text } from "./Text";

export function ProjectCard({
  project,
  headingLevel = 3,
}: {
  project: Project;
  headingLevel?: 2 | 3;
}) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const H = headingLevel === 2 ? "h2" : "h3";
  const name = project.name ? tl(project.name, locale) : null;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-ligne bg-white shadow-carte transition-shadow hover:shadow-lg">
      <div className="relative aspect-[16/9] overflow-hidden bg-sel-200">
        <Illustration variant={project.illustration} className="absolute inset-0 h-full w-full" />
        <div className="absolute start-3 top-3 flex flex-wrap gap-2">
          <StatusBadge status={project.status} />
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-sm font-medium text-basalte">
            {t(`type.${project.type}`)}
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <H className="text-xl font-semibold">
          <Link
            href={`/projets/${project.slug}`}
            className="after:absolute after:inset-0 hover:text-lagon focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:outline-lagon"
          >
            {name ?? <Placeholder label={t("projects.unnamed")} />}
          </Link>
        </H>
        <p className="text-sm text-gris">
          {t("projects.zone")} : <Text value={project.zone} />
        </p>
        <p className="text-[0.97rem]">
          <Text value={project.summary} />
        </p>
      </div>
    </article>
  );
}
