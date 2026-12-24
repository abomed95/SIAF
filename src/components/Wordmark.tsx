/**
 * Logo officiel de la SIAF, vectorisé par AMD Digital à partir de l'image de profil
 * Instagram @siaf.djibouti (fichiers dans public/logo/). Couleur principale : bleu foncé.
 * À remplacer par le fichier vectoriel original de la SIAF s'il existe.
 *
 * Le texte alternatif est vide par défaut : là où le logo est dans un lien, le lien porte
 * déjà un nom accessible (« SIAF — Accueil »).
 */
export function Wordmark({
  className = "",
  inverse = false,
  alt = "",
}: {
  className?: string;
  inverse?: boolean;
  alt?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG statique léger, pas d'optimisation utile
    <img
      src={inverse ? "/logo/siaf-logo-horizontal-blanc.svg" : "/logo/siaf-logo-horizontal.svg"}
      alt={alt}
      width={222}
      height={44}
      className={`h-10 w-auto sm:h-[52px] ${className}`}
    />
  );
}
