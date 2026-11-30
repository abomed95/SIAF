import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

type Variant = "primaire" | "secondaire" | "discret" | "inverse";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-5 min-h-11 font-medium transition-colors text-[0.98rem] no-underline";
const variants: Record<Variant, string> = {
  primaire: "bg-lagon text-white hover:bg-lagon-800",
  secondaire: "border-[1.5px] border-lagon text-lagon hover:bg-lagon-50",
  discret: "text-lagon underline underline-offset-4 hover:text-lagon-800 px-0",
  inverse: "bg-sel text-basalte hover:bg-white",
};

export const buttonClass = (v: Variant = "primaire") => `${base} ${variants[v]}`;

export function ButtonLink({
  variant = "primaire",
  children,
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; children: ReactNode }) {
  return (
    <Link className={`${buttonClass(variant)} ${className}`} {...props}>
      {children}
    </Link>
  );
}

/** Flèche orientée selon le sens de lecture (s'inverse en arabe). */
export function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true" className="rtl:-scale-x-100">
      <path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
