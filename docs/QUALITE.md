# Rapport qualité (2026-11-30)

## Lighthouse 13.6 — profil mobile (réseau et processeur bridés)

Build de production servi en local, `NEXT_PUBLIC_SITE_URL` réglé sur l'URL testée. Rapports complets : `docs/lighthouse/*.report.html`.

| Page                     | Performance | Accessibilité | Bonnes pratiques | SEO | LCP   | CLS   | TBT    | Poids total |
| ------------------------ | ----------- | ------------- | ---------------- | --- | ----- | ----- | ------ | ----------- |
| Accueil (FR)             | 99          | 100           | 100              | 100 | 0,9 s | 0,049 | 100 ms | 321 Ko      |
| Accueil (AR, RTL)        | 99          | 100           | 100              | 100 | 0,9 s | 0,001 | 130 ms | 385 Ko      |
| Fiche Nagad              | 99          | 100           | 100              | 100 | 0,9 s | 0,038 | 140 ms | 319 Ko      |
| Procédures               | 99          | 100           | 100              | 100 | 0,9 s | 0,051 | 80 ms  | 321 Ko      |
| Contact                  | 99          | 100           | 96               | 100 | 0,9 s | 0,038 | 120 ms | 352 Ko      |
| Carte (avant chargement) | 99          | 100           | 100              | 100 | 0,9 s | 0,038 | 110 ms | 319 Ko      |

**Cibles du brief** (≥ 90 / ≥ 95 / ≥ 95 / ≥ 95 ; LCP < 2,5 s ; CLS < 0,1 ; accueil < 1 Mo) : **atteintes**.

Réserves :

- Mesures en local : refaire l'audit sur l'hébergement final (latence réseau réelle depuis Djibouti).
- Contact, Bonnes pratiques 96 : remarque « Content Security Policy » remontée par l'inspecteur Chrome sans détail exploitable ; aucune erreur console. À réexaminer sur l'environnement de production.
- La carte interactive (≈ 500 Ko) n'est chargée qu'au clic : la page reste légère par défaut.
- **Préchargement des liens désactivé** (`src/i18n/navigation.tsx`) : une boucle de préchargement (1 784 requêtes en 5 s sur l'accueil) a été détectée puis corrigée ; l'accueil fait désormais ~15 requêtes. Un test de non-régression le vérifie.
- INP : non mesurable en laboratoire ; le TBT (≤ 110 ms) est un bon indicateur.

## Tests automatisés — Playwright

`npm run test:e2e` : **50 tests, 50 réussis** (25 scénarios × desktop Chrome + mobile Pixel 7).

- Navigation, langue FR / AR (RTL vérifié `dir="rtl"`), changement de langue en conservant la page
- Marqueurs « À remplir » présents sur les données manquantes
- Filtres de projets, parcours de procédure (onglets, progression)
- Formulaire : refus d'un envoi incomplet (validation serveur), envoi valide avec numéro de suivi, préremplissage depuis une fiche projet
- Redirection `/contactus` → `/contact` (308), sitemap, robots, RSS, `hreflang`
- En-têtes de sécurité (CSP, X-Frame-Options, nosniff, pas de `X-Powered-By`)
- **Accessibilité axe-core WCAG 2.0/2.1/2.2 A et AA** sur 13 pages : 0 violation grave ou critique

## Autres contrôles

| Contrôle                                   | Résultat                                |
| ------------------------------------------ | --------------------------------------- |
| `npm audit`                                | 0 vulnérabilité                         |
| ESLint (règles Next.js, React, TypeScript) | 0 erreur, 0 avertissement               |
| TypeScript strict                          | OK                                      |
| Prettier                                   | OK                                      |
| Débordement horizontal à 390 px            | 0 px sur les pages testées              |
| Contrastes (calcul WCAG)                   | voir `/design` et `src/app/globals.css` |
