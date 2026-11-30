import { createNavigation } from "next-intl/navigation";
import type { ComponentProps } from "react";
import { routing } from "./routing";

const nav = createNavigation(routing);

export const { redirect, usePathname, useRouter, getPathname } = nav;

/**
 * Lien localisé SANS préchargement automatique.
 * Par défaut, Next.js précharge chaque lien visible à l'écran : sur un forfait mobile
 * limité (contexte djiboutien), cela consomme des données pour des pages jamais ouvertes.
 * Ici, une page n'est téléchargée qu'au clic. Passer prefetch={true} au cas par cas si utile.
 */
export function Link({ prefetch = false, ...props }: ComponentProps<typeof nav.Link>) {
  return <nav.Link prefetch={prefetch} {...props} />;
}
