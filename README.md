# Site web de la SIAF — démonstration

Site vitrine et portail d'information de la **Société Immobilière et d'Aménagement Foncier** (Djibouti), réalisé par **AMD Digital**.

> **Version de démonstration.** Toute information non fournie par la SIAF s'affiche avec le marqueur **`[À remplir]`** (encadré ocre en pointillés). Aucun fait n'est inventé : les contenus publiés proviennent de sources citées (`docs/research/sources.md`).

- **Pile technique** : Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · next-intl (FR / EN / AR en RTL) · MapLibre GL + OpenStreetMap · zod
- **Qualité mesurée** : Lighthouse mobile 99–100 sur les 4 catégories, LCP 0,9 s, pages < 450 Ko, 48 tests Playwright (dont audit d'accessibilité axe WCAG 2.2 AA) — voir `docs/QUALITE.md`

---

## 1. Lancer en local

**Démonstration en un clic** : `demarrer-demo.bat` (Windows, double-clic) ou `demarrer-demo.command` (Mac, clic droit → Ouvrir). Le script vérifie Node.js et Git, télécharge le projet, l'installe, le lance sur le port 3210 (ou le suivant libre) et ouvre le navigateur.

Prérequis : Node.js ≥ 20.9.

```bash
npm ci                 # installe les dépendances (versions exactes du package-lock)
cp .env.example .env.local   # facultatif en local
npm run dev            # http://localhost:3000 (rechargement à chaud)
```

Version de production en local :

```bash
npm run build && npm start
```

| Commande                            | Rôle                                                                       |
| ----------------------------------- | -------------------------------------------------------------------------- |
| `npm run lint`                      | Analyse statique (ESLint)                                                  |
| `npm run typecheck`                 | Vérification des types TypeScript                                          |
| `npm run format`                    | Mise en forme (Prettier)                                                   |
| `npm run test:e2e`                  | Tests de bout en bout Playwright (desktop + mobile, accessibilité incluse) |
| `npm run check:content`             | Liste les marqueurs « À remplir » restants, page par page                  |
| `npm run check:content -- --strict` | Échoue s'il en reste (à utiliser avant la mise en ligne officielle)        |

## 2. Modifier le contenu

Tout le contenu éditorial est dans **`src/content/`** (fichiers TypeScript typés : une erreur de saisie est détectée à la compilation). Les textes d'interface sont dans **`src/messages/{fr,en,ar}.json`**.

| Je veux modifier…                                  | Fichier                                                              |
| -------------------------------------------------- | -------------------------------------------------------------------- |
| Coordonnées, réseaux sociaux, chiffres clés, offre | `src/content/site.ts`                                                |
| Projets (logements, parcelles)                     | `src/content/projects.ts`                                            |
| Procédures (étapes, pièces, délais, coûts)         | `src/content/procedures.ts`                                          |
| Actualités                                         | `src/content/news.ts`                                                |
| Documents téléchargeables                          | `src/content/documents.ts` (+ fichiers PDF dans `public/documents/`) |
| FAQ                                                | `src/content/faq.ts`                                                 |
| Missions, gouvernance, histoire                    | `src/content/institution.ts`                                         |
| Libellés des boutons, menus, formulaires           | `src/messages/*.json`                                                |

**Règles :**

1. Une donnée inconnue vaut **`null`** : le site affiche automatiquement `[À remplir]`. Remplacer `null` par la valeur réelle suffit.
2. Chaque texte existe en 3 langues : `L("français", "english", "العربية")`.
3. Chaque fait public doit avoir une **source** (`sources: [...]`) tant qu'il n'est pas validé par la SIAF.
4. Statuts de projet autorisés : `disponible`, `bientot`, `en-etude`, `livre`, `a-confirmer`.
5. Coordonnées GPS : `[longitude, latitude]` ; `coordsApprox: false` une fois les coordonnées confirmées (elles sont alors publiées dans les données structurées).

Exemple — ajouter le téléphone officiel (`src/content/site.ts`) :

```ts
phone: "+253 21 XX XX XX" as Maybe<string>,
```

> **Évolution recommandée** : brancher un CMS « git-based » (Keystatic ou Decap) sur `src/content/` pour que l'équipe SIAF édite le contenu depuis une interface web, sans toucher au code. La structure typée actuelle est prête pour cette étape.

### Ajouter une langue (ex. somali)

1. `src/i18n/routing.ts` : ajouter `"so"` à `locales` et un nom dans `localeNames`.
2. Créer `src/messages/so.json` (copie de `fr.json` à traduire).
3. `src/lib/i18n.ts` : le type `Localized` exigera alors la clé `so` partout — TypeScript liste chaque contenu à traduire.

## 3. Formulaire de contact

Chaîne de protection côté serveur (`src/app/[locale]/contact/actions.ts`) :

1. **Pot de miel** (_honeypot_) : champ invisible rempli seulement par les robots.
2. **Limitation de débit** : 5 envois / 10 min / IP (`src/lib/rate-limit.ts`).
3. **Cloudflare Turnstile** (anti-robot sans cookie publicitaire) si `TURNSTILE_SECRET_KEY` est défini.
4. **Validation zod** (types, longueurs, téléphone ou e-mail obligatoire).
5. **Transmission** au CRM Odoo (`crm.lead`) si les variables `ODOO_*` sont définies ; sinon, mode démonstration (aucune donnée personnelle journalisée).
6. **Accusé de réception** à l'écran avec un numéro de suivi `SIAF-AAAAMMJJ-XXXXXX` (l'envoi d'un e-mail d'accusé peut être configuré dans Odoo, sur création du prospect).

Le formulaire fonctionne **sans JavaScript** (Server Action, amélioration progressive).

## 4. Variables d'environnement

Voir `.env.example`. **Ne jamais committer de valeurs réelles.** Les définir dans l'interface de l'hébergeur.

| Variable                                                 | Rôle                                                           |
| -------------------------------------------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                                   | URL canonique (ex. `https://siaf.dj`) : SEO, sitemap, hreflang |
| `NEXT_PUBLIC_NOINDEX=1`                                  | Bloque l'indexation (préproduction / démonstration)            |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Anti-robot Cloudflare Turnstile                                |
| `ODOO_URL`, `ODOO_DB`, `ODOO_USER`, `ODOO_API_KEY`       | Pont CRM Odoo (utilisateur dédié, droits limités au CRM)       |
| `NEXT_PUBLIC_CRM_ENABLED=1`                              | Masque la mention « mode démonstration » après envoi           |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`                           | Mesure d'audience sans cookie (facultatif)                     |

## 5. Déployer

Le site est majoritairement statique (pré-généré au build) avec deux parties serveur : le formulaire (Server Action) et le _proxy_ de langue.

**Vercel (le plus simple)** : importer le dépôt GitHub → définir les variables → déployer. Chaque branche obtient une URL de prévisualisation.

**Cloudflare Workers** (performance en Afrique de l'Est, offre gratuite généreuse) : via l'adaptateur [OpenNext pour Cloudflare](https://opennext.js.org/cloudflare) (`@opennextjs/cloudflare`). ⚠️ Vérifier la compatibilité de la version de l'adaptateur avec Next.js 16 avant de migrer, et épingler les versions.

**Serveur classique / conteneur** : `npm ci && npm run build && npm start` derrière un reverse proxy HTTPS (Nginx, Caddy).

Avant la mise en ligne officielle :

- [ ] `npm run check:content -- --strict` passe (plus aucun « À remplir »)
- [ ] Relecture humaine des traductions (`docs/TRADUCTIONS.md`)
- [ ] Logo officiel intégré (`src/components/Wordmark.tsx` à remplacer)
- [ ] Fournisseur de tuiles cartographiques de production (voir §7)
- [ ] Domaine (`siaf.dj` : confirmer qui détient l'accès DNS)
- [ ] Retirer le bandeau « Version de démonstration » (`src/app/[locale]/layout.tsx`)

## 6. Sauvegarder et restaurer

- **Code et contenu** : tout est versionné dans Git (GitHub). Restaurer une version = redéployer un commit antérieur (`git revert` ou bouton _Redeploy_ de l'hébergeur).
- **Demandes reçues** : stockées dans Odoo (le site ne conserve aucune donnée) — suivre la politique de sauvegarde d'Odoo.
- **Médias** : versionnés dans `public/` (ou dans le stockage du futur CMS).

## 7. Limites connues

| Limite                                      | Conséquence                                  | Solution                                                                     |
| ------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------- |
| Tuiles `tile.openstreetmap.org`             | Réservées à un usage modéré (politique OSMF) | Fournisseur de tuiles (MapTiler, Stadia…) ou tuiles auto-hébergées (PMTiles) |
| Limitation de débit en mémoire              | Non partagée entre instances serverless      | Règle WAF de l'hébergeur ou stockage KV/Redis                                |
| CSP avec `'unsafe-inline'` pour les scripts | Protection XSS moins stricte                 | Nonces CSP (impose un rendu dynamique, moins performant)                     |
| Contenu en fichiers                         | Édition par un développeur                   | CMS git-based (Keystatic/Decap)                                              |
| Traductions EN/AR                           | Brouillons                                   | Relecture humaine obligatoire                                                |

## 8. Arborescence

```
src/
  app/[locale]/        pages (une par rubrique), layout, 404
  app/flux/[lang]/     flux RSS des actualités
  app/sitemap.ts, robots.ts
  components/          design system (Header, Footer, ProjectCard, Placeholder, carte, formulaire…)
  content/             CONTENU ÉDITORIAL (à modifier)
  messages/            textes d'interface FR / EN / AR
  i18n/                configuration des langues
  lib/                 SEO, validation, anti-spam, pont Odoo, recherche
  proxy.ts             routage des langues (Next.js 16)
tests/e2e/             tests Playwright
docs/                  recherche, sources, contenus à fournir, qualité, présentation
```

Page **`/design`** : système de design (couleurs et contrastes mesurés, typographies, composants).
