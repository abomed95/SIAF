import { useId } from "react";
/**
 * Illustrations vectorielles originales (réalisées pour ce site, libres de droits).
 * Inspirées des paysages de Djibouti : lac salé, golfe, ville. Décoratives : aria-hidden.
 * Quelques Ko chacune, aucune requête réseau : idéal pour la faible bande passante.
 * ⚠️ À compléter / remplacer par de vraies photos des projets SIAF (voir docs/CREDITS.md).
 */
type Variant = "salt" | "gulf" | "city";

export function Illustration({
  variant,
  className = "",
  animated = false,
}: {
  variant: Variant;
  className?: string;
  animated?: boolean;
}) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg
      viewBox="0 0 1200 520"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`ciel-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={variant === "gulf" ? "#cfe3e6" : "#e9eef0"} />
          <stop offset="1" stopColor="#f7f5f0" />
        </linearGradient>
        <linearGradient id={`eau-${u}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3aa3a3" />
          <stop offset="1" stopColor="#0e6b70" />
        </linearGradient>
        <pattern id={`sel-${u}`} width="14" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 4h7" stroke="#e6e1d6" strokeWidth="1.2" />
        </pattern>
      </defs>
      <rect width="1200" height="520" fill={`url(#ciel-${u})`} />
      <circle cx={variant === "gulf" ? 900 : 260} cy="120" r="46" fill="#f2e4c4" />

      {variant === "salt" && (
        <g>
          <path
            d="M0 300 L140 230 L260 270 L400 190 L560 280 L700 240 L860 290 L1000 220 L1200 280 V360 H0Z"
            fill="#8c9aa3"
            opacity=".55"
          />
          <path
            d="M0 330 L180 270 L330 310 L520 250 L700 320 L900 270 L1200 330 V380 H0Z"
            fill="#3b4348"
          />
          <path d="M0 360 L1200 360 V400 L0 410Z" fill={`url(#eau-${u})`} />
          <path d="M0 405 L1200 395 V520 H0Z" fill="#fbfaf7" />
          <path d="M0 405 L1200 395 V520 H0Z" fill={`url(#sel-${u})`} />
          <g className={animated ? "derive" : undefined}>
            <ellipse cx="300" cy="455" rx="120" ry="9" fill="#e9e3d6" />
            <ellipse cx="820" cy="475" rx="180" ry="11" fill="#e9e3d6" />
            <ellipse cx="1080" cy="440" rx="90" ry="7" fill="#e9e3d6" />
          </g>
        </g>
      )}

      {variant === "gulf" && (
        <g>
          <path
            d="M0 290 L160 240 L300 265 L470 200 L620 255 L800 215 L980 260 L1200 230 V330 H0Z"
            fill="#7d8f99"
            opacity=".5"
          />
          <path d="M0 320 L1200 310 V520 H0Z" fill={`url(#eau-${u})`} />
          <g
            className={animated ? "derive" : undefined}
            stroke="#7fc8c4"
            strokeWidth="2"
            opacity=".7"
          >
            <path d="M80 380h120M300 420h160M620 370h90M820 440h200M1000 390h120M160 480h140M560 490h180" />
          </g>
          <path d="M760 330 l40 -60 l40 60z" fill="#f7f5f0" />
          <path d="M796 330 v-70" stroke="#3b4348" strokeWidth="3" />
          <path d="M700 332 h140 l-14 14 h-112z" fill="#3b4348" />
          <path d="M0 470 Q300 430 600 470 T1200 460 V520 H0Z" fill="#e8dcc2" />
        </g>
      )}

      {variant === "city" && (
        <g>
          <path
            d="M0 300 L200 260 L420 290 L700 240 L980 285 L1200 250 V360 H0Z"
            fill="#8c9aa3"
            opacity=".45"
          />
          <g fill="#3b4348">
            <rect x="60" y="300" width="90" height="120" />
            <rect x="170" y="270" width="70" height="150" />
            <rect x="260" y="320" width="120" height="100" />
            <rect x="400" y="250" width="60" height="170" />
            <rect x="480" y="300" width="140" height="120" />
            <rect x="640" y="280" width="80" height="140" />
            <rect x="740" y="320" width="110" height="100" />
            <rect x="870" y="260" width="70" height="160" />
            <rect x="960" y="300" width="130" height="120" />
            <rect x="1110" y="285" width="80" height="135" />
          </g>
          <g fill="#f2e4c4" opacity=".85">
            {[
              80, 105, 185, 205, 280, 320, 415, 500, 540, 580, 660, 760, 800, 885, 980, 1020, 1060,
              1130,
            ].map((x, i) => (
              <rect key={x} x={x} y={320 + (i % 4) * 22} width="10" height="12" />
            ))}
          </g>
          <path d="M0 420 L1200 420 V520 H0Z" fill="#e8dcc2" />
          <path
            d="M0 440 H1200"
            stroke="#b08a4a"
            strokeWidth="3"
            strokeDasharray="28 18"
            opacity=".6"
          />
        </g>
      )}
    </svg>
  );
}
