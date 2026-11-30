import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/Button";
import { Illustration } from "@/components/Illustration";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="relative overflow-hidden">
      <Illustration variant="salt" className="absolute inset-0 h-full w-full opacity-40" />
      <div className="conteneur relative py-24 text-center">
        <p className="font-display text-7xl font-semibold text-lagon">404</p>
        <h1 className="mt-4 text-3xl font-semibold">{t("title")}</h1>
        <p className="mt-3 text-lg">{t("text")}</p>
        <ButtonLink href="/" className="mt-8">
          {t("cta")}
        </ButtonLink>
      </div>
    </section>
  );
}
