"use client";
import type { ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";

/** Lien de navigation qui signale la page courante (aria-current). */
export function NavLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active =
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${className} ${active ? "text-lagon underline decoration-2 underline-offset-[10px]" : ""}`}
    >
      {children}
    </Link>
  );
}
