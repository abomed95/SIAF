/**
 * Wordmark textuel PROVISOIRE « SIAF ».
 * ⚠️ Ce n'est pas le logo officiel : à remplacer dès réception du logo vectoriel de la SIAF.
 */
export function Wordmark({
  className = "",
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`} dir="ltr">
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" focusable="false">
        <rect x="1" y="1" width="28" height="28" rx="6" fill={inverse ? "#f7f5f0" : "#0e6b70"} />
        <path d="M6 20h18" stroke={inverse ? "#0e6b70" : "#f7f5f0"} strokeWidth="2" />
        <path d="M6 15h11" stroke={inverse ? "#0e6b70" : "#f7f5f0"} strokeWidth="2" />
        <path d="M6 10h6" stroke={inverse ? "#0e6b70" : "#f7f5f0"} strokeWidth="2" />
        <circle cx="21" cy="10" r="3" fill="#b08a4a" />
      </svg>
      <span className="font-display text-[1.35rem] font-semibold tracking-[0.04em]">SIAF</span>
    </span>
  );
}
