// Rapport des informations « À remplir » restantes, page par page (après `npm run build`).
// Usage : npm run check:content  — option --strict : code de sortie 1 s'il en reste (avant mise en ligne).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = ".next/server/app/fr";
const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
};
try {
  walk(root);
  files.push(".next/server/app/fr.html");
} catch {
  console.error("Lancez d'abord `npm run build`.");
  process.exit(2);
}

let total = 0;
const rows = [];
for (const f of files) {
  let html;
  try {
    html = readFileSync(f, "utf8");
  } catch {
    continue;
  }
  const n = (html.match(/data-placeholder=""/g) || []).length;
  total += n;
  if (n)
    rows.push([("/" + relative(root, f)).replace(/\.html$/, "").replace(/^\/\.\.\/fr$/, "/"), n]);
}
rows.sort((a, b) => b[1] - a[1]);
console.log("Marqueurs « À remplir » par page (version FR) :\n");
for (const [p, n] of rows) console.log(`  ${String(n).padStart(3)}  ${p}`);
console.log(`\nTotal : ${total} marqueur(s) sur ${rows.length} page(s).`);
console.log("Liste des contenus attendus : docs/CONTENU_A_FOURNIR.md");
if (process.argv.includes("--strict") && total > 0) process.exit(1);
