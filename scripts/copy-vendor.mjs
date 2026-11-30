// Copie le worker MapLibre dans public/vendor (servi depuis notre domaine : CSP 'self').
// Lancé automatiquement avant `dev` et `build` (scripts predev / prebuild).
import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public/vendor", { recursive: true });
copyFileSync(
  "node_modules/maplibre-gl/dist/maplibre-gl-worker.mjs",
  "public/vendor/maplibre-gl-worker.mjs",
);
console.log("✓ maplibre-gl-worker.mjs copié dans public/vendor/");
