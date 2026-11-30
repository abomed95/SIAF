import type { ReactNode } from "react";

export function Section({
  title,
  id,
  children,
  tone = "clair",
  action,
}: {
  title?: ReactNode;
  id?: string;
  children: ReactNode;
  tone?: "clair" | "blanc" | "sombre";
  action?: ReactNode;
}) {
  const bg =
    tone === "sombre" ? "bg-basalte text-sel sur-sombre" : tone === "blanc" ? "bg-white" : "bg-sel";
  const headingId = id ? `${id}-titre` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={title ? headingId : undefined}
      className={`${bg} py-12 md:py-16`}
    >
      <div className="conteneur">
        {(title || action) && (
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            {title && (
              <h2
                id={headingId}
                className="max-w-[28ch] text-[clamp(1.6rem,3vw,2.25rem)] font-semibold"
              >
                {title}
              </h2>
            )}
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
