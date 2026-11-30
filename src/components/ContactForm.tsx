"use client";
import { useLocale, useTranslations } from "next-intl";
import Script from "next/script";
import { useActionState, useEffect, useRef, useSyncExternalStore } from "react";
import { submitContact } from "@/app/[locale]/contact/actions";
import { Link } from "@/i18n/navigation";
import { REASONS, type ContactState } from "@/lib/contact-schema";

const initial: ContactState = { status: "idle" };

function ErrorText({
  name,
  fields,
  t,
}: {
  name: string;
  fields: Partial<Record<string, string>>;
  t: (k: string) => string;
}) {
  if (!fields[name]) return null;
  return (
    <p id={`err-${name}`} className="mt-1 text-sm font-medium text-ocre">
      {t(`err_${fields[name]}`)}
    </p>
  );
}

export function ContactForm({ projects }: { projects: { slug: string; name: string }[] }) {
  const t = useTranslations("contact");
  const locale = useLocale();
  // Paramètres d'URL (?objet=…&projet=…) lus côté navigateur sans bloquer le rendu serveur :
  // le formulaire reste présent dans le HTML (utilisable sans JavaScript, pas de décalage visuel).
  const search = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );
  const params = new URLSearchParams(search);
  const [state, formAction, pending] = useActionState(submitContact, initial);
  const summaryRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  const defaultReason = REASONS.includes(params.get("objet") as (typeof REASONS)[number])
    ? params.get("objet")!
    : "info";
  const defaultProject = projects.some((p) => p.slug === params.get("projet"))
    ? params.get("projet")!
    : "";

  // Après envoi : le focus va sur le message de résultat (lecteurs d'écran).
  useEffect(() => {
    if (state.status !== "idle") summaryRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={summaryRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg border-2 border-lagon bg-lagon-50 p-6"
      >
        <h2 className="text-2xl font-semibold">{t("successTitle")}</h2>
        <p className="mt-2 text-lg">{t("successText", { ref: state.ref })}</p>
        {!process.env.NEXT_PUBLIC_CRM_ENABLED && (
          <p className="mt-3 text-sm text-gris">{t("demoNote")}</p>
        )}
      </div>
    );
  }

  const fields: Partial<Record<string, string>> =
    state.status === "error" ? (state.fields ?? {}) : {};
  const err = (name: string) => (fields[name] ? `err-${name}` : undefined);
  const input =
    "mt-1 block w-full min-h-11 rounded-md border bg-white px-3 py-2 text-base aria-[invalid=true]:border-ocre aria-[invalid=true]:border-2";
  const req = (
    <span className="text-ocre">
      {" "}
      *<span className="sr-only"> ({t("required")})</span>
    </span>
  );

  return (
    <form action={formAction} noValidate className="grid gap-5" aria-describedby="aide-contact">
      {state.status === "error" && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-md border-2 border-ocre bg-ocre-50 p-4 text-ocre"
        >
          <p className="font-semibold">
            {state.code === "validation"
              ? t("errorTitle")
              : state.code === "rate"
                ? t("errorRate")
                : state.code === "captcha"
                  ? t("errorCaptcha")
                  : t("errorGeneric")}
          </p>
        </div>
      )}

      <input type="hidden" name="locale" value={locale} />
      {/* Pot de miel : invisible pour les humains, rempli par les robots */}
      <div aria-hidden="true" className="absolute -start-[10000px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="name" className="font-medium">
          {t("name")}
          {req}
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={120}
          className={`${input} border-ligne`}
          aria-invalid={!!fields.name}
          aria-describedby={err("name")}
        />
        <ErrorText fields={fields} t={t} name="name" />
      </div>

      <p id="aide-contact" className="-mb-2 text-sm text-gris">
        {t("contactHint")}
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="font-medium">
            {t("phone")}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            dir="ltr"
            autoComplete="tel"
            inputMode="tel"
            maxLength={25}
            className={`${input} border-ligne text-start`}
            aria-invalid={!!fields.phone}
            aria-describedby={err("phone")}
          />
          <ErrorText fields={fields} t={t} name="phone" />
        </div>
        <div>
          <label htmlFor="email" className="font-medium">
            {t("email")}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            maxLength={160}
            className={`${input} border-ligne text-start`}
            aria-invalid={!!fields.email}
            aria-describedby={err("email")}
          />
          <ErrorText fields={fields} t={t} name="email" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="reason" className="font-medium">
            {t("reason")}
            {req}
          </label>
          <select
            id="reason"
            name="reason"
            key={`r-${defaultReason}`}
            defaultValue={defaultReason}
            className={`${input} border-ligne`}
            aria-invalid={!!fields.reason}
            aria-describedby={err("reason")}
          >
            {REASONS.map((r) => (
              <option key={r} value={r}>
                {t(`reason_${r}`)}
              </option>
            ))}
          </select>
          <ErrorText fields={fields} t={t} name="reason" />
        </div>
        <div>
          <label htmlFor="project" className="font-medium">
            {t("project")}
          </label>
          <select
            id="project"
            name="project"
            key={`p-${defaultProject}`}
            defaultValue={defaultProject}
            className={`${input} border-ligne`}
          >
            <option value="">{t("projectNone")}</option>
            {projects.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="font-medium">
          {t("message")}
          {req}
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          minLength={10}
          maxLength={3000}
          className={`${input} border-ligne`}
          aria-invalid={!!fields.message}
          aria-describedby={err("message")}
        />
        <ErrorText fields={fields} t={t} name="message" />
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-1 size-5 shrink-0 accent-lagon"
            aria-invalid={!!fields.consent}
            aria-describedby={err("consent")}
          />
          <span>
            {t("consent")}
            {req}{" "}
            <Link href="/confidentialite" className="lien">
              {t("consentLink")}
            </Link>
          </span>
        </label>
        <ErrorText fields={fields} t={t} name="consent" />
      </div>

      {siteKey && (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="lazyOnload"
          />
          <div className="cf-turnstile" data-sitekey={siteKey} data-language={locale} />
        </>
      )}

      <div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 items-center rounded-md bg-lagon px-6 font-semibold text-white hover:bg-lagon-800 disabled:opacity-60"
        >
          {pending ? t("sending") : t("submit")}
        </button>
      </div>
    </form>
  );
}
