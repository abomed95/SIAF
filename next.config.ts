import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const isDev = process.env.NODE_ENV !== "production";

// Content Security Policy : liste blanche des origines autorisées.
// - tile.openstreetmap.org : tuiles de la carte (MapLibre, chargée à la demande)
// - challenges.cloudflare.com : Turnstile (anti-spam), seulement si activé
// - plausible.io : analytics sans cookie, seulement si activé
// 'unsafe-inline' pour les scripts : requis par l'hydratation Next.js en rendu statique.
// Limite connue : passer à des nonces imposerait un rendu dynamique de chaque page (moins performant).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://challenges.cloudflare.com https://plausible.io`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://tile.openstreetmap.org",
  "font-src 'self'",
  "connect-src 'self' https://tile.openstreetmap.org https://plausible.io",
  "worker-src 'self' blob:",
  "child-src blob:",
  "frame-src https://challenges.cloudflare.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    // Plan de redirection depuis les anciennes URL Odoo (si le domaine pointe ici).
    return [
      { source: "/contactus", destination: "/contact", permanent: true },
      { source: "/helpdesk", destination: "/faq", permanent: true },
      { source: "/helpdesk/:path*", destination: "/faq", permanent: true },
      { source: "/en/contactus", destination: "/en/contact", permanent: true },
      { source: "/en/helpdesk/:path*", destination: "/en/faq", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
