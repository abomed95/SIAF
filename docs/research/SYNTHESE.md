# SYNTHÈSE — Phase 0 (refonte du site de la SIAF)

> 2026-11-30 · Détails : `01-audit` · `02-siaf-realite` · `03-benchmark` · `04-contexte-djibouti` · `sources.md` · `../CONTENU_A_FOURNIR.md`

## 1. Constats clés

1. **Le site actuel n'est pas crédible.** C'est un modèle Odoo : « My Website » partout, numéro de téléphone fictif (+1 650 555…), aucun projet, aucune procédure, version anglaise non traduite. Seuls le texte de présentation et les coordonnées (à corriger) sont réutilisables.
2. **Le domaine `siaf.dj` existe** mais affiche une liste de répertoire vide. C'est le domaine cible naturel, à confirmer, et le _directory listing_ est à désactiver dès maintenant.
3. **La SIAF a une histoire et un contenu solides, mais invisibles en ligne.** On dispose d'un statut légal clair (loi 8/AN/18, décret 2019-010), d'une gouvernance formalisée, d'une offre en 6 familles (dont SIAF-MIX), d'un chiffre fort (**6 000+ ménages propriétaires depuis 1956**, chiffre de 2023), d'un projet phare documenté (**Nagad : 100 ha, 1 391 parcelles, environ 18 000 habitants**) et d'un projet d'image (**Corniche du Héron, 70 ha**).
4. **Le maillon faible est la procédure.** Aucune source officielle ne décrit le parcours complet (pièces, frais, délais, rôle du notaire et de la Conservation foncière). C'est pourtant le besoin n°1 des citoyens. **Ce contenu doit venir de la SIAF** : c'est le principal risque de planning.
5. **Contraintes d'usage** : 65 % d'internautes, accès surtout mobile, data chère, opérateur unique. FR et AR sont les langues officielles, le somali la langue parlée. Le cash et le guichet dominent. Il existe un risque d'**usurpation** (faux vendeurs de parcelles).

## 2. Positionnement recommandé

> **« L'aménageur public de référence : des terrains viabilisés et des logements accessibles, avec des règles claires. »**

Il s'agit d'un service public **fiable et transparent**, pas d'un promoteur de luxe. La crédibilité premium viendra de la **rigueur** (statuts officiels, données datées, procédures claires, documents téléchargeables) et d'une **esthétique sobre**. On évite l'effet vitrine. Le public bailleur et investisseur est servi par des pages dédiées (gouvernance, marchés publics, projets structurants), sans alourdir le parcours citoyen.

## 3. Structure recommandée (ajustements à l'arborescence du brief)

- Accueil avec **4 portes d'entrée** : _Trouver un logement_ · _Acquérir une parcelle_ · _Comprendre la procédure_ · _Investir / Partenaires_. On ajoute un chiffre clé daté, les projets en cours, les actualités et un encart **« Canaux officiels / anti-fraude »**.
- **Statuts normalisés** partout (liste, carte, fiche) : `Disponible · Réservé · Attribué · Bientôt · En étude`.
- `/projets` : **liste par défaut**, carte en option (chargée à la demande), 3 filtres au plus.
- `/procedures` : parcours **par profil** (« Suis-je éligible ? » en questions oui/non), étapes avec l'acteur responsable, checklist imprimable et PDF léger.
- Ajouts proposés : `/marches-publics` (dans Investisseurs), `/siaf-mix` (optionnel, à valider), et un **bouton WhatsApp et téléphone** sur chaque fiche (à valider).
- Pas de paiement en ligne en V1. « Connexion » renvoie vers l'espace Odoo existant.

## 4. Options d'architecture

|                                | **Option A : Next.js (App Router) + TS + Tailwind, statique/hybride**     | **Option B : Odoo Website personnalisé**                           |
| ------------------------------ | ------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Performance / bande passante   | ✅ Excellente : pages pré-générées, AVIF, JS minimal                      | ⚠️ Bundle Odoo lourd, contrôle limité                              |
| Design premium, RTL fin        | ✅ Contrôle total                                                         | ⚠️ Possible en QWeb/SCSS, mais coûteux et fragile aux mises à jour |
| i18n FR/EN/AR (+ SO plus tard) | ✅ `next-intl`, URL par langue, `hreflang`                                | ✅ Natif Odoo (traduction intégrée)                                |
| Édition par l'équipe SIAF      | ⚠️ Nécessite un CMS (voir ci-dessous)                                     | ✅ Éditeur visuel familier                                         |
| Intégration CRM                | Pont : formulaire → API Odoo (`crm.lead`) **ou** e-mail vers un alias CRM | ✅ Natif                                                           |
| Coût d'exploitation            | Hébergement quasi gratuit (Cloudflare / Vercel) + CMS                     | Abonnement Odoo existant                                           |
| Dépendance                     | Compétences JS (AMD Digital)                                              | Plateforme Odoo et ses versions                                    |

**Recommandation : Option A, avec pont vers Odoo.**

- **CMS** : **Keystatic** ou **Decap**, deux CMS _git-based_ (le contenu est stocké sous forme de fichiers dans le dépôt). Ils sont gratuits, n'ont pas de base de données et offrent une interface web d'édition pour la SIAF. Alternative si l'équipe veut une vraie base et des rôles : **Payload** (auto-hébergé, plus lourd à exploiter).
- **Hébergement** : Cloudflare (Next.js via l'adaptateur OpenNext sur Workers) ou Vercel. Formulaires en _route handlers_ (fonctions serveur), protégés par Turnstile, _honeypot_ (champ caché piège à robots) et limitation de débit.
- **Pont CRM** : créer des _leads_ (prospects) par l'API externe d'Odoo **si la formule Odoo le permet**. ⚠️ Sur Odoo Online, l'API externe semble réservée à la formule « Custom », à vérifier. Sinon : **alias e-mail du CRM**, qui transforme chaque e-mail reçu en prospect et fonctionne sur toutes les formules.

**Limites et risques de l'option A**

- Si personne n'est formé au CMS, le site se fige. Il faut prévoir une formation et un guide d'édition.
- Les données des formulaires transitent par un hébergeur étranger, et la souveraineté des données est à valider avec la SIAF. On peut mitiger en ne stockant rien côté site (envoi direct vers Odoo ou par e-mail).
- Le ciblage de Cloudflare par Next.js évolue vite (adaptateur OpenNext) : il faut épingler les versions.
- Il faut deux outils (site + Odoo) au lieu d'un.

**Limites de l'option B** : le niveau « grand aménageur » serait difficile à atteindre, la performance mobile inférieure, et le RTL et les animations fines laborieux. Elle reste pertinente si la SIAF n'a **aucune** capacité de maintenance externe.

## 5. Deux pistes de direction artistique

Couleurs vérifiées WCAG (contraste texte ≥ 4,5:1, sauf mention).

### Piste 1 — « Sel & Lagon » (clair, lumineux, apaisé)

Inspiration : lac Assal, banquise de sel, eau turquoise, lumière du matin.

- Palette : fond **sel** `#F7F5F0` · texte **basalte** `#1E2428` (14,4:1) · primaire **lagon** `#0E6B70` (5,7:1 sur sel, texte blanc dessus 6,3:1) · accent **sable** `#B08A4A`, **décoratif uniquement** (2,9:1) et `#7A5A24` pour le texte (5,8:1) · gris `#5B6670` (5,4:1).
- Typographie : titres **Readex Pro** (latin + arabe, géométrique, chaleureux) ; texte **IBM Plex Sans / IBM Plex Sans Arabic**.
- Photo : grands horizons, lumière rasante, matières (sel, sable, béton clair), personnes de dos ou en situation, jamais posées.
- Ressenti : moderne, ouvert, accessible. **Risque** : peut sembler « tourisme » si les photos ne montrent pas le terrain.

### Piste 2 — « Basalte & Golfe » (institutionnel, éditorial, solide)

Inspiration : coulées de basalte, golfe de Tadjourah, ocre des falaises, nuit sur le port.

- Palette : **nuit** `#121619` · primaire **golfe** `#0B3A5B` (10,5:1 sur sel, texte blanc dessus 11,9:1) · accent **ocre** `#A8471F` (5,2:1 ; texte blanc dessus 5,9:1) · fond **sel** `#F4F1EA` · brume `#C9D3D9`.
- Typographie : titres serif **Noto Serif / Noto Naskh Arabic** (registre institutionnel) ; texte **Noto Sans / Noto Sans Arabic** (couverture la plus large, somali compris).
- Photo : vues aériennes et plans de masse, contrastes forts, cadrage architectural.
- Ressenti : sérieux, pérenne, « établissement public de premier rang ». **Risque** : plus austère ; le serif arabe Naskh demande une relecture typographique attentive.

> Les deux pistes reposent sur les mêmes tokens (variables de design) et peuvent être mises en maquette côte à côte en Phase 1. La **proposition de wordmark** (logo typographique) « SIAF » ne sera produite qu'**en suggestion**, si aucun logo officiel n'est fourni.

## 6. Décisions attendues de toi

1. **Architecture** : A (recommandée) ou B ? Si A, CMS Keystatic/Decap ou Payload ?
2. **Direction artistique** : piste 1 ou piste 2 (ou un mélange) ?
3. **Domaine** : `siaf.dj` confirmé ?
4. **Pages ajoutées** : marchés publics, SIAF-MIX, WhatsApp : oui ou non ?
5. Transmission à la SIAF des éléments **P0** de `CONTENU_A_FOURNIR.md` (logo, coordonnées, projets, procédures).
