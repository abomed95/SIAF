/**
 * Logo de la SIAF — PROPOSITION d'AMD Digital, NON OFFICIELLE.
 * Symbole : maison, immeuble et tour sous le soleil (aménagement et habitat).
 * Fichiers vectoriels : public/logo/. À remplacer dès réception du logo officiel de la SIAF.
 */
export function Wordmark({
  className = "",
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  const bg = inverse ? "#f7f5f0" : "#0e6b70";
  const fg = inverse ? "#0e6b70" : "#f7f5f0";
  const ground = inverse ? "#0e6b70" : "#7fc8c4";
  const windows: [number, number][] = [
    [30, 34],
    [30, 40],
    [44, 25],
    [44, 31],
    [44, 37],
  ];
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="14" fill={bg} />
        <circle cx="19" cy="18" r="6" fill="#e2b866" />
        <path d="M12.5 51V42.2L18 36.5l5.5 5.7V51z" fill={fg} />
        <rect x="27" y="30" width="10" height="21" rx="1.2" fill={fg} />
        <rect x="41" y="21" width="10" height="30" rx="1.2" fill={fg} />
        {windows.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="4" height="2.4" rx="0.6" fill={bg} />
        ))}
        <rect x="10" y="53" width="44" height="2.6" rx="1.3" fill={ground} />
      </svg>
      <span className="font-display text-[1.35rem] font-semibold tracking-[0.04em]">SIAF</span>
    </span>
  );
}
