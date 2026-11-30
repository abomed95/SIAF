import type { ReactNode } from "react";
import type { Locale } from "@/i18n/routing";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Illustration } from "./Illustration";

/** En-tête de page intérieure : fil d'Ariane, titre, chapeau, bande illustrée. */
export function PageHeader({
  title,
  lead,
  crumbs,
  locale,
  variant = "salt",
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  locale: Locale;
  variant?: "salt" | "gulf" | "city";
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-ligne bg-sel">
      <Illustration
        variant={variant}
        className="pointer-events-none absolute inset-y-0 end-0 h-full w-[60%] opacity-35 [mask-image:linear-gradient(to_left,black_30%,transparent)] rtl:[mask-image:linear-gradient(to_right,black_30%,transparent)]"
      />
      <div className="conteneur relative py-10 md:py-14">
        <Breadcrumbs items={crumbs} locale={locale} />
        <h1 className="mt-4 max-w-[22ch] text-[clamp(2rem,4.5vw,3.25rem)] font-semibold">
          {title}
        </h1>
        {lead && <p className="mt-4 max-w-[62ch] text-lg text-basalte-700">{lead}</p>}
        {children && <div className="apparition-3 mt-6">{children}</div>}
      </div>
    </div>
  );
}
