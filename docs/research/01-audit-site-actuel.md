# 01 — Audit du site actuel (siaf2.odoo.com)

> Audit réalisé le 2026-11-30, lecture des pages et analyse du HTML brut (`curl`).
> Légende : ✅ fait vérifié · ⚠️ à vérifier avec la SIAF

## 1. Inventaire des pages

| URL          | Statut                                   | `<title>`                           | Remarque                                                             |
| ------------ | ---------------------------------------- | ----------------------------------- | -------------------------------------------------------------------- |
| `/`          | 200                                      | `Home \| My Website`                | Seule page avec du contenu éditorial                                 |
| `/en`        | 200                                      | `Home \| My Website`                | Interface en anglais, **contenu resté en français**                  |
| `/contactus` | 200                                      | `Contact Us \| My Website`          | Formulaire + coordonnées                                             |
| `/helpdesk`  | 302 → `/helpdesk/service-informatique-1` | `Soumettre un ticket \| My Website` | Formulaire de ticket Odoo Helpdesk (équipe « Service informatique ») |
| `/web/login` | 200                                      | `Login \| My Website`               | Connexion Odoo standard                                              |

Entrées de menu **sans page** : « Nos projets » (`#`), « Logements » et « Parcelles » (→ `/`), « Procédures » (→ `/`), « Rechercher » (`#`), « Actualité » (→ `/contactus`).

## 2. Balises techniques (HTML brut) ✅

- `lang="fr-FR"` sur `/`, `lang="en-US"` sur `/en` : correct.
- `meta description` : texte de démonstration Odoo (« This is the homepage of the website », « Voici la page contact du site web »).
- Open Graph présents, mais `og:title = "Home | My Website"` et `og:image` = logo générique : un partage sur WhatsApp ou Facebook affichera « My Website ».
- Deux `<h1>` sur la page d'accueil, dont un bloc `o_default_snippet_text` (texte d'exemple du modèle Odoo).
- Poids HTML ≈ 22 Ko, 5 scripts et 1 feuille CSS (bundle Odoo). Temps de réponse ≈ 1,5 s depuis notre conteneur (mesure indicative, non représentative de Djibouti).
- Aucune donnée structurée JSON-LD propre à la SIAF, et aucun sitemap personnalisé n'a été vu.

## 3. Contenu réutilisable (page d'accueil) ✅

Texte de présentation en 4 paragraphes (à reprendre et réécrire) :

1. Depuis 1956, sous le nom de SID, la SIAF transforme le paysage urbain de Djibouti.
2. Devenue SIAF en 2018, établissement public dont la mission dépasse la promotion de l'habitat.
3. Ambition de « concevoir des environnements intégrés, centrés sur l'individu » et de créer des communautés prospères, en lien avec la vision d'un Djibouti où chaque citoyen dispose d'un logement digne.
4. Positionnement d'« opérateur urbain public de référence », avec de vastes lotissements fonciers et un rôle de régulation du marché immobilier.

Slogan : « Acteur Principal de l'Aménagement Foncier et de la Promotion Immobilière ».

## 4. Coordonnées affichées ⚠️

| Élément             | Valeur affichée                            | Problème                                                                                      |
| ------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------- |
| Téléphone (en-tête) | `+1 (650) 555-0111`                        | **Numéro de démonstration Odoo** (indicatif US, plage 555 fictive)                            |
| Téléphone (contact) | `+ 21 35 02 29`                            | Indicatif incomplet ; Djibouti = **+253**. Probablement `+253 21 35 02 29` ⚠️                 |
| Adresse             | « Plateau Di Serpent-Résidence Francolin » | Coquille probable : « Plateau **du** Serpent » ⚠️                                             |
| E-mail              | `siaf.communication@siaf-dj.com`           | Le domaine `siaf-dj.com` ne répond pas en HTTPS (le courriel peut fonctionner malgré tout) ⚠️ |
| Horaires            | absents                                    | —                                                                                             |

## 5. Problèmes relevés

**Crédibilité et gabarit (priorité haute)**

- « My Website » dans tous les titres, l'OG et l'`alt` du logo ; logo générique.
- Pied de page « Généré par Odoo — Créer un site web gratuit ».
- Numéro de téléphone fictif dans l'en-tête.

**Contenu**

- Aucun projet, aucune parcelle, aucune procédure, aucun document, aucune actualité.
- Version anglaise non traduite, menu mixte FR/EN (« Nos projets », « Aide » non traduits).
- Fautes : « Votre companie », « Vos Question », « d Aménagement ».
- Formulaire de contact : champ « Votre companie » **obligatoire** (bloquant pour un particulier) et champ « Propriété » ambigu.

**Accessibilité**

- ✅ Lien d'évitement « Se rendre au contenu » présent.
- Liens réduits à une icône (recherche, téléphone) sans nom accessible.
- Deux `<h1>` sur la page d'accueil.

**Sécurité et image**

- Page de connexion Odoo exposée sans explication (qui doit se connecter ?).
- Le domaine **`siaf.dj`** répond, mais affiche une liste de répertoire vide (« Index of / », serveur LiteSpeed, dossier `cgi-bin` daté du 2022-11-07). Désactiver le _directory listing_ (affichage automatique du contenu d'un dossier) est une correction rapide côté hébergeur. ⚠️ Confirmer que `siaf.dj` appartient bien à la SIAF : c'est le domaine cible naturel du nouveau site.

## 6. Conclusion

Le site actuel est un modèle Odoo à peine personnalisé. Seuls le texte de présentation et les coordonnées (à corriger) sont réutilisables. Le nouveau site doit être écrit presque entièrement à partir de contenus fournis par la SIAF. La migration ne nécessite pas de plan de redirection complexe, puisque seulement 4 URL publiques existent (voir Phase 5).
