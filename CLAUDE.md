# CLAUDE.md — Refonte du site web de la SIAF (Djibouti)

> Brief de projet pour Claude Code. Lis ce fichier en entier avant d'écrire la moindre ligne de code.
> Langue de travail avec moi : **français**. Si tu emploies un terme technique anglais, explique-le en une phrase.

---

## 1. Contexte

- **Client** : SIAF — _Société Immobilière et d'Aménagement Foncier de Djibouti_ (établissement public, anciennement SID depuis 1956, renommée SIAF en 2018).
- **Activité** : aménagement foncier, promotion immobilière, habitat, urbanisme. Offre : **logements** et **parcelles** ; grands lotissements fonciers prévus.
- **Slogan actuel** : « Acteur Principal de l'Aménagement Foncier et de la Promotion Immobilière ».
- **Site actuel** : https://siaf2.odoo.com/ (Odoo Website, titre resté en modèle « My Website », logo générique, aucune actualité, aucun contact affiché). Menu actuel : Accueil, Nos projets (Logements, Parcelles), Procédures, Contactez-nous, Aide, Connexion, sélecteur de langue (FR / EN).
- **Livré par** : AMD Digital (Djibouti).

## 2. Objectif

Construire un site vitrine + portail d'information **au niveau d'un projet à ~1 M USD** : le niveau de finition, de rigueur et de crédibilité d'un grand aménageur public/privé international (type Emaar, Aldar, Masdar City, ROSHN, Al Omrane, HDB Singapour). Ce chiffre est une **barre de qualité**, pas un budget de fonctionnalités gadget.

Le site doit :

1. Inspirer confiance à des citoyens, investisseurs, bailleurs (Banque mondiale, BAD, fonds du Golfe) et partenaires publics.
2. Rendre l'offre (logements, parcelles) et les **procédures d'acquisition** claires, en quelques clics.
3. Capter des demandes qualifiées (contact, pré-inscription, demande d'information).
4. Être rapide, accessible, bilingue (voire trilingue) et facile à maintenir par une petite équipe.

## 3. Règles non négociables (honnêteté du contenu)

- **N'invente aucun fait** : pas de faux chiffres, faux projets, faux prix, faux témoignages, fausses adresses, faux téléphones, fausses certifications.
- Tout contenu non fourni par la SIAF est un **placeholder visiblement marqué** (`[À CONFIRMER SIAF]`) et listé dans `docs/CONTENU_A_FOURNIR.md`.
- Toute information issue du web est **sourcée** (URL + date) dans `docs/research/sources.md`. Sépare clairement « fait vérifié » et « hypothèse ».
- Images : uniquement libres de droits (Unsplash/Pexels/Wikimedia avec licence notée) ou générées/illustrées par nous. Aucune photo de personnalité publique. Liste les crédits dans `docs/CREDITS.md`. Dis-moi quelles images doivent être remplacées par de vraies photos des projets SIAF.
- N'imite pas la marque d'un concurrent (logo, charte, textes). On s'**inspire** de la structure et de la qualité, on ne copie pas.
- Aucun secret, clé d'API ou donnée personnelle dans le dépôt.

## 4. Phase 0 — Recherche web (OBLIGATOIRE, avant tout code)

Utilise la recherche web et la lecture de pages. Produis des notes dans `docs/research/`.

1. **Audit du site actuel** (siaf2.odoo.com) : structure, contenus, manques, problèmes SEO/a11y/perf. Récupère le texte existant à réutiliser.
2. **La SIAF dans la réalité** : historique, mission, textes officiels (Journal Officiel de Djibouti, décrets de création/statuts, budget), projets connus (logements, lotissements, quartiers), partenaires, actualités récentes, adresse et contacts publics. Cherche aussi son éventuelle page LinkedIn/Facebook et son éventuel logo officiel.
3. **Benchmark de 8 à 10 sites de référence** (aménageurs/promoteurs publics et privés, Afrique, Golfe, international). Pour chacun : ce qui est excellent (navigation, hero, carte, fiches projet, procédures, ton), ce qu'on évite, 3 idées à adapter.
4. **Contexte djiboutien** : cadre foncier et procédures d'acquisition (qui fait quoi : SIAF, cadastre, notaire, conservation foncière…), langues d'usage (français, arabe, somali, afar), connectivité mobile (priorité mobile + faible bande passante), moyens de paiement locaux (ex. WaafiPay, D-Money) **uniquement si pertinent et confirmé**.
5. **Synthèse** : `docs/research/SYNTHESE.md` (≤ 2 pages) avec recommandations de positionnement, de structure et de direction artistique.

➡️ **Arrête-toi à la fin de la Phase 0** et présente-moi la synthèse + le plan d'architecture. Attends ma validation avant la Phase 1.

## 5. Décisions d'architecture (à confirmer avec moi)

Propose et justifie, avec limites et risques, deux options :

- **Option A (recommandée par défaut)** : site statique/hybride moderne — **Next.js (App Router) + TypeScript + Tailwind CSS**, contenu en Markdown/MDX ou CMS headless léger, déploiement sur **Cloudflare Pages** ou Vercel. Avantages : performance, SEO, contrôle du design. Risque : l'équipe SIAF doit pouvoir modifier le contenu → prévoir un CMS (ex. Decap, Sanity, Payload) ou une doc claire.
- **Option B** : rester sur **Odoo Website** (thème personnalisé, snippets, QWeb). Avantages : intégré à l'ERP/CRM Odoo existant. Risque : design et performance plus limités.
- **Pont possible** : site en Option A, formulaires envoyés vers le **CRM Odoo** via API (_webhook_ = appel HTTP automatique envoyé quand un événement se produit).

Ne choisis pas seul : présente la comparaison et ma décision conditionne la suite.

## 6. Architecture de l'information

```
/                      Accueil
/a-propos              Mission, histoire (SID 1956 → SIAF 2018), gouvernance, chiffres vérifiés
/projets               Hub : filtres (type, zone, statut)
  /projets/logements   Liste + fiches
  /projets/parcelles   Liste + fiches
  /projets/[slug]      Fiche projet (galerie, plan, caractéristiques, statut, localisation, documents)
/carte                 Carte interactive des projets et parcelles
/procedures            Parcours d'acquisition pas à pas (logement / parcelle), documents requis, délais, coûts
/investisseurs         Opportunités, partenariats, appels d'offres / marchés publics
/actualites            Actualités, communiqués, événements
/documents             Textes officiels, rapports, brochures PDF
/faq                   Aide / questions fréquentes
/contact               Formulaire, coordonnées, plan d'accès, horaires
/mentions-legales, /confidentialite, /accessibilite
```

Fonctions clés (priorité décroissante) :

1. **Hero** institutionnel fort + 3 chemins clairs : « Trouver un logement », « Acquérir une parcelle », « Comprendre la procédure ».
2. **Parcours procédures interactif** (étapes, checklist de documents, estimation de délais — uniquement avec données validées).
3. **Carte interactive** (MapLibre GL + tuiles OpenStreetMap ; marqueurs projets, filtres, fiche au clic). Données géographiques en placeholder tant que non fournies.
4. **Fiches projet** riches (galerie, plan de masse, statut d'avancement, caractéristiques).
5. **Formulaires** (contact, pré-inscription, demande d'information) avec anti-spam (honeypot + Turnstile/hCaptcha), validation côté serveur, accusé de réception.
6. **Recherche** plein texte légère.
7. **Actualités** + flux RSS.
8. **Espace de connexion** : lien vers l'espace Odoo existant (ne pas réimplémenter l'authentification).

## 7. Direction artistique

- Ton : **institutionnel, sobre, premium, humain** (« environnements intégrés, centrés sur l'individu »). Pas de style startup tape-à-l'œil.
- Propose **2 pistes de direction artistique** (palette, typographies, style photo) dans la Phase 0, inspirées de la géographie et de la lumière de Djibouti (mer, sel, basalte, ciel), puis attends mon choix.
- Système de design formalisé : tokens (couleurs, espacements, rayons, ombres), 8–10 composants réutilisables, documentés (Storybook ou page `/design`).
- Typographie : 1 police titre + 1 police texte, avec support **latin et arabe**. Auto-hébergées (pas de Google Fonts à l'exécution, pour la perf et la vie privée).
- Mouvements : animations discrètes (apparition, parallaxe légère), **respect de `prefers-reduced-motion`**.
- Logo : le logo actuel est générique. Propose une **proposition de wordmark SIAF** uniquement comme suggestion, clairement distincte d'un logo officiel ; utilise le logo officiel s'il existe.

## 8. Langues et accessibilité

- **FR** (langue principale), **EN**, et **AR** avec mise en page **RTL** (_right-to-left_, de droite à gauche) complète. Somali en option ultérieure (préparer l'i18n pour l'ajouter sans refonte).
- Internationalisation propre (`next-intl` ou équivalent), URL par langue, balises `hreflang`.
- Traductions : fournis-les en brouillon, signale celles qui exigent une **relecture humaine** (surtout arabe et vocabulaire juridique).
- **WCAG 2.2 AA** : contrastes, navigation clavier, focus visible, textes alternatifs, formulaires étiquetés, lecteurs d'écran. Teste avec axe/Lighthouse.

## 9. Qualité technique (critères mesurables)

| Critère                                                                  | Cible                                                                                                                                      |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Lighthouse (mobile) Performance / Accessibilité / SEO / Bonnes pratiques | ≥ 90 / ≥ 95 / ≥ 95 / ≥ 95                                                                                                                  |
| LCP / CLS / INP                                                          | < 2,5 s / < 0,1 / < 200 ms                                                                                                                 |
| Poids page d'accueil                                                     | < 1 Mo hors vidéo (images AVIF/WebP, `srcset`, chargement différé)                                                                         |
| Compatibilité                                                            | Mobile d'abord, 360 px minimum ; Chrome, Safari, Firefox, Edge récents                                                                     |
| SEO                                                                      | Métadonnées, Open Graph, sitemap, `robots.txt`, données structurées JSON-LD (Organization, RealEstateListing, BreadcrumbList), URL propres |
| Sécurité                                                                 | HTTPS, en-têtes CSP/HSTS/X-Frame, validation serveur, limitation de débit des formulaires, dépendances auditées (`npm audit`)              |
| Vie privée                                                               | Pas de traceur sans consentement ; analytics respectueux (Plausible/Umami)                                                                 |

Pense **faible bande passante** : le site doit rester utilisable sur une connexion mobile lente.

## 10. Plan de travail (phases)

0. **Recherche + synthèse + propositions d'architecture et de DA** → validation par moi.
1. **Fondations** : dépôt, outillage (lint, format, tests, CI), design system, i18n, squelette des pages.
2. **Pages et composants** : accueil, projets, fiches, procédures, carte, contact.
3. **Contenu** : intégration du contenu réel/placeholders, images optimisées, traductions.
4. **Qualité** : a11y, perf, SEO, sécurité, tests (Playwright pour les parcours clés).
5. **Déploiement** : environnement de prévisualisation, domaine, redirections depuis l'ancien site, documentation d'exploitation.

À chaque fin de phase : résumé court, ce qui reste, risques identifiés, et ce que tu attends de moi.

## 11. Définition de « terminé »

- [ ] Toutes les pages de la section 6 existent, responsive, en FR/EN/AR (RTL vérifié).
- [ ] Aucun fait inventé ; tous les placeholders listés dans `docs/CONTENU_A_FOURNIR.md`.
- [ ] Sources et crédits documentés.
- [ ] Cibles de la section 9 atteintes (rapport Lighthouse joint).
- [ ] Formulaires testés de bout en bout (envoi, anti-spam, accusé de réception).
- [ ] README d'exploitation : lancer en local, modifier le contenu, déployer, restaurer.
- [ ] Plan de redirection de siaf2.odoo.com vers le nouveau site.

## 12. Ce que je veux de toi dans tes réponses

- Va droit au but, en français, niveau ingénieur IA/logiciel.
- Pour chaque solution proposée, indique **ses limites et ses risques**.
- Si une information me manque (logo officiel, photos, coordonnées, liste des projets, données de prix/parcelles, procédures exactes), **liste-la** plutôt que de la deviner.
- Avant toute action lourde ou irréversible (suppression, déploiement, achat de domaine/service payant), demande-moi confirmation.

## 13. Premier message à exécuter

> Commence la **Phase 0** : audite https://siaf2.odoo.com/, recherche la SIAF et son contexte sur le web, fais le benchmark, puis présente-moi la synthèse, les deux options d'architecture et deux pistes de direction artistique. Ne code rien avant ma validation.
