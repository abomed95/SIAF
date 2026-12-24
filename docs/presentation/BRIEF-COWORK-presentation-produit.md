# Brief pour Claude Cowork — Présentation « Le site web de la SIAF, un outil indispensable »

> **À l'attention de Claude Cowork.** Lis ce brief en entier avant de commencer. Crée une présentation (PowerPoint 16:9, en **français**) qui présente le nouveau site web de la SIAF **comme un produit indispensable** pour l'établissement : ce qu'il rapporte **économiquement**, ce qu'il change en **communication**, et comment il **attire et convertit** de nouveaux clients.
> Commanditaire : AMD Digital (Djibouti), prestataire qui a réalisé le site.

---

## 1. Objectif et public

| Élément | Consigne |
| --- | --- |
| **But de la présentation** | Convaincre la direction de la SIAF d'adopter le site, de fournir les contenus manquants et de lancer la mise en ligne |
| **Décision attendue en fin de présentation** | Validation du site + désignation d'un interlocuteur SIAF + calendrier de remise des contenus |
| **Public principal** | Direction générale de la SIAF, directeurs (Aménagement foncier, Gestion du patrimoine / Commercial, Administratif et financier) |
| **Public secondaire** | Ministère de tutelle, conseil d'administration, bailleurs (Banque mondiale, BAD, fonds du Golfe) |
| **Format** | 14 à 16 diapositives, présentation orale d'environ 25 minutes, notes de l'orateur sur chaque diapositive |
| **Ton** | Institutionnel, confiant, orienté résultats. Persuasif **sans exagération** : un établissement public n'achète pas un slogan, il achète des bénéfices crédibles |

## 2. Règles non négociables

1. **Aucun chiffre inventé.** Pas de « +40 % de ventes », pas de « 10 000 visiteurs par mois », pas de retour sur investissement chiffré sans données SIAF. Utilise uniquement les faits de la section 6. Pour tout gain économique, présente le **mécanisme** et la **formule de calcul**, avec les valeurs à fournir marquées **`[À remplir]`**.
2. **Aucun faux témoignage**, aucune fausse citation, aucune photo de personnalité. N'attribue aucune déclaration à la direction de la SIAF.
3. **Ne parle pas de modifier, rediriger ou remplacer l'ancien site Odoo.** Ce sujet est hors du périmètre de cette présentation. Le site est présenté pour ce qu'il apporte, pas par opposition à l'existant.
4. **N'imite aucune marque concurrente.** Tu peux citer des références internationales comme exemples de bonnes pratiques (HDB Singapour, Al Omrane au Maroc, Grand Paris Aménagement), sans reprendre leurs logos ni leurs visuels.
5. Le logo SIAF officiel n'est pas encore fourni : écris simplement « SIAF » en texte, sans dessiner de faux logo.
6. Distingue toujours **ce qui est déjà construit** (démo fonctionnelle) de **ce qui dépend de la SIAF** (contenus, données, décisions).

## 3. Identité visuelle

Reprends l'identité du site : **logo officiel de la SIAF** (version vectorisée) et **bleu foncé** comme couleur principale.

| Rôle | Couleur | Hex |
| --- | --- | --- |
| Couleur dominante (logo, titres, boutons) | Bleu foncé SIAF | `0B3D7A` |
| Bleu d'origine du logo (décoratif) | Bleu logo | `0A70B8` |
| Texte, fonds sombres | Basalte | `1E2428` |
| Fond clair secondaire | Sel | `F7F5F0` |
| Accent (ce que la SIAF doit fournir, alertes) | Ocre | `A8471F` |
| Accent clair sur fond sombre | Bleu clair | `8DB8E8` |
| Gris des dalles du logo | Gris | `A7A9AC` |

- **Logos** (dossier `public/logo/` du dépôt, ou PNG dans `docs/presentation/assets/`) : `siaf-logo.svg` (complet, bleu foncé), `siaf-logo-blanc.svg` (fonds sombres), `siaf-logo-horizontal.svg` (bandeau), `siaf-symbole.svg` (symbole seul). Ne pas déformer ni recolorer le logo.
- Polices : Calibri (titres en gras, texte courant). Aligner le texte à gauche.
- Structure « sandwich » : diapositives de titre et de conclusion sur fond bleu foncé avec le logo blanc, contenu sur fond blanc avec le petit logo en pied de page.
- Motif récurrent : icônes blanches dans des pastilles rondes bleu foncé.
- Sobre et premium, pas de style « start-up ».

### Captures d'écran disponibles

Toutes dans le dépôt, dossier `docs/captures/` (format 2732 × 1800 px, sauf mobile) :

| Fichier | Contenu |
| --- | --- |
| `01-accueil.png` | Page d'accueil, ordinateur |
| `02-accueil-mobile.png` | Page d'accueil, téléphone (780 × 1688 px) |
| `03-accueil-arabe.png` | Page d'accueil en arabe (mise en page de droite à gauche) |
| `04-fiche-nagad.png` | Fiche du projet Nagad (pleine page, à recadrer en haut) |
| `05-procedures.png` | Parcours d'acquisition interactif |
| `06-carte.png` | Carte interactive des projets |
| `07-contact-envoye.png` | Formulaire de contact envoyé, avec numéro de suivi |

## 4. Fil conducteur (une idée par diapositive)

Structure pyramidale : le message principal d'abord, puis les preuves, puis la décision.

| # | Titre proposé (à affiner) | Message clé | Contenu et visuel |
| --- | --- | --- | --- |
| 1 | Le site web de la SIAF : votre guichet ouvert en permanence | Titre | Fond basalte, sous-titre « Proposition AMD Digital » |
| 2 | Pourquoi c'est indispensable maintenant | Le site travaille pour la SIAF même quand les bureaux sont fermés | 3 grands bénéfices en cartes : **économie**, **communication**, **clients** |
| 3 | Vos futurs clients sont déjà en ligne | Djibouti est connectée, surtout sur mobile | Chiffres DataReportal 2025 (section 6) en grands nombres ; capture mobile |
| 4 | La SIAF a une histoire forte à montrer | Crédibilité : 1956, plus de 6 000 ménages propriétaires, Nagad | Frise 1956 → 2018 → 2019 → 2023 ; encart Nagad |
| 5 | Bénéfice 1 — Vendre plus vite les parcelles et les logements | Le site présente l'offre 24 h/24 et capte des demandes qualifiées | Mécanismes (section 5.1) ; capture de la fiche Nagad |
| 6 | Bénéfice 1 (suite) — Moins de temps perdu au guichet | Les questions répétitives trouvent leur réponse en ligne | Procédures, FAQ, documents ; formule de gain de temps (section 5.1) |
| 7 | Bénéfice 2 — Une image digne d'un grand aménageur public | La crédibilité attire bailleurs et investisseurs | Captures accueil FR + AR ; chiffres de qualité (section 6.3) |
| 8 | Bénéfice 2 (suite) — Une seule source officielle, contre la fraude | Le site protège les citoyens et la réputation de la SIAF | Encart « canaux officiels » ; actualités et communiqués |
| 9 | Bénéfice 3 — Attirer chaque type de client | Quatre portes d'entrée, un parcours par profil | 4 cartes : ménages, promoteurs, investisseurs, institutions |
| 10 | Bénéfice 3 (suite) — Transformer un visiteur en prospect | Du clic à la demande enregistrée dans le CRM | Parcours visiteur → fiche → « Je suis intéressé » → demande avec numéro de suivi ; capture contact |
| 11 | Visible partout, sur tout appareil, en trois langues | Français, anglais, arabe ; mobile d'abord ; référencement Google | Capture arabe ; icônes langues, mobile, Google |
| 12 | Un produit déjà prêt et mesuré | Le site existe, il est testé, ses performances sont prouvées | Tableau qualité (section 6.3) |
| 13 | Ce que la SIAF gagne, en résumé | Récapitulatif chiffrable une fois les données SIAF fournies | Tableau « Bénéfice / Indicateur / Valeur » avec les valeurs `[À remplir]` (section 5.4) |
| 14 | Ce qu'il nous faut de la SIAF | 6 contenus pour lancer | Logo, coordonnées, projets et prix, procédures officielles, photos, mentions légales |
| 15 | Prochaines étapes | Valider, fournir, intégrer, mettre en ligne, former | Frise en 5 étapes, sans dates inventées |
| 16 | Merci — vos questions | Conclusion | Fond basalte |

## 5. Argumentaire détaillé

### 5.1 Bénéfices économiques

Présente des **mécanismes** et des **formules**, jamais de montants inventés.

| Mécanisme | Explication | Comment le chiffrer (données SIAF) |
| --- | --- | --- |
| **Commercialisation plus rapide** | L'offre (lotissements, logements, parcelles commerciales et pour promoteurs) est visible en permanence, avec statut des lots et bouton « Je suis intéressé » | Délai moyen de commercialisation d'un lot aujourd'hui `[À remplir]` ; nombre de lots disponibles `[À remplir]` |
| **Réduction de la charge au guichet et au téléphone** | Procédures pas à pas, liste des pièces, FAQ, documents téléchargeables : moins de déplacements et d'appels pour des questions simples | Gain mensuel = nombre de demandes simples par mois `[À remplir]` × part pouvant être traitée en ligne `[À remplir]` × temps moyen par demande `[À remplir]` |
| **Dossiers plus complets** | Le demandeur arrive avec les bonnes pièces : moins d'allers-retours et d'instructions interrompues | Part des dossiers incomplets aujourd'hui `[À remplir]` |
| **Prospects qualifiés et suivis** | Chaque demande arrive dans le CRM Odoo, avec objet, projet concerné et numéro de suivi : aucune demande perdue | Nombre de demandes reçues par mois `[À remplir]` |
| **Attraction d'investisseurs et de promoteurs** | Rubrique dédiée : parcelles pour promoteurs, 28 parcelles commerciales à Nagad, Corniche du Héron (70 ha, à l'étude), maîtrise d'ouvrage déléguée | Surface commerciale disponible `[À remplir]` |
| **Ventes B2B de matériaux (SIAF-MIX)** | Le site peut présenter l'offre de béton, parpaings et pavés aux entreprises | Décision de la SIAF de présenter SIAF-MIX `[À remplir]` |
| **Coût d'exploitation faible** | Site pré-généré, hébergement à coût faible, aucune licence logicielle propriétaire pour le site | Coût annuel d'hébergement `[À remplir]` selon l'offre choisie |

### 5.2 Bénéfices en communication

- **Crédibilité institutionnelle** : un site au niveau des grands aménageurs publics internationaux rassure citoyens, bailleurs et partenaires.
- **Source officielle unique** : actualités, communiqués, textes officiels (loi n°8/AN/18, décret n°2019-010), budget, rapports.
- **Lutte contre la fraude** : un encart rappelle que la SIAF ne demande aucun paiement par le site ni par un intermédiaire non mandaté.
- **Trois langues** : français et arabe (langues officielles), anglais pour les bailleurs et investisseurs. Le somali peut être ajouté plus tard sans refonte.
- **Actualités et flux RSS** : chaque communiqué est publié une fois et peut être relayé sur X (@SIAF_Djibouti), Instagram (@siaf.djibouti) et par la presse.
- **Transparence** : procédures, conditions et documents accessibles à tous, avec leurs sources.

### 5.3 Attirer et convertir des clients

| Profil | Ce que le site lui apporte | Appel à l'action |
| --- | --- | --- |
| **Ménages djiboutiens** | Trouver un logement ou une parcelle, comprendre la procédure, préparer son dossier depuis son téléphone | « Je suis intéressé » (pré-inscription) |
| **Promoteurs immobiliers** | Parcelles collectives et polyfonctionnelles, informations de lotissement | Demande d'information |
| **Investisseurs et bailleurs** | Projets structurants, gouvernance, textes officiels, marchés publics | Contact investisseur / partenaire |
| **Institutions publiques** | Parcelles pour équipements, maîtrise d'ouvrage déléguée | Contact |
| **Diaspora djiboutienne** | *Hypothèse à valider avec la SIAF* : accès à l'offre depuis l'étranger, en français ou en anglais | Pré-inscription |

Leviers d'attraction déjà construits : référencement Google (pages optimisées, sitemap, données structurées), site rapide même en connexion mobile lente, recherche interne, carte interactive des projets, partage simple des fiches projet sur WhatsApp et les réseaux sociaux.

### 5.4 Indicateurs à suivre après la mise en ligne (diapositive 13)

| Bénéfice | Indicateur | Valeur de départ | Objectif |
| --- | --- | --- | --- |
| Clients | Demandes reçues par le formulaire, par mois | `[À remplir]` | `[À remplir]` |
| Clients | Pré-inscriptions par projet | `[À remplir]` | `[À remplir]` |
| Économie | Appels et visites au guichet pour des questions simples | `[À remplir]` | `[À remplir]` |
| Économie | Délai moyen de commercialisation d'un lot | `[À remplir]` | `[À remplir]` |
| Communication | Visiteurs mensuels (mesure d'audience sans cookie) | `[À remplir]` | `[À remplir]` |
| Communication | Signalements de fraude | `[À remplir]` | `[À remplir]` |

## 6. Faits utilisables (vérifiés, avec source)

### 6.1 La SIAF

| Fait | Source |
| --- | --- |
| Établissement public à caractère industriel et commercial, créé par la loi n°8/AN/18 du 25 juin 2018, qui remplace la Société Immobilière de Djibouti (SID) | Décret n°2019-010/PR/MDMHUEL, Journal officiel ; La Nation, 11/05/2023 |
| SID créée en 1956 | La Nation, 11/05/2023 |
| Plus de 6 000 ménages ont accédé à la propriété depuis 1956 | La Nation, 11/05/2023 (chiffre de 2023, à actualiser) |
| Ambition annoncée en 2023 : plus de 7 000 ménages sur 5 ans | La Nation, 11/05/2023 |
| Lotissement de Nagad : 100 ha à Balbala Sud, 1 391 parcelles individuelles (200 à 500 m²), 11 parcelles d'habitat collectif, 28 parcelles commerciales (plus de 162 000 m²), près de 18 000 habitants à terme | La Nation, 11/05/2023 |
| Corniche du Héron : 70 ha en centre-ville, port de plaisance, pôle touristique, habitat très haut standing ; projet à l'étude en 2023 | La Nation, 11/05/2023 |
| Offre : parcelles individuelles, pour promoteurs, commerciales, pour équipements publics ; logements de moyen et haut standing ; matériaux SIAF-MIX | La Nation, 11/05/2023 |
| Gouvernance : conseil d'administration de 9 membres, direction générale, 4 directions | Décret n°2019-010, Journal officiel |

URL des sources :
- Décret n°2019-010 : https://www.journalofficiel.dj/texte-juridique/decret-n2019-010-pr-mdmhuel-portant-organisation-et-fonctionnement-de-la-societe-immobiliere-et-damenagement-foncier-siaf/
- La Nation, 11/05/2023 : https://www.lanation.dj/la-siaf-66-ans-au-service-de-lhabitat/

### 6.2 Contexte numérique de Djibouti

| Fait | Source |
| --- | --- |
| Environ 765 000 internautes, soit 65 % de la population (janvier 2025) | DataReportal, *Digital 2025: Djibouti* — https://datareportal.com/reports/digital-2025-djibouti |
| Environ 618 000 connexions mobiles, soit 52,5 % de la population (début 2025) | Même source |
| Français et arabe : langues officielles ; somali : langue la plus parlée | Université Laval (CEFAN) — https://axl.cefan.ulaval.ca/afrique/djibouti.htm |

### 6.3 Le site (mesures de la démonstration, 30 novembre 2026)

| Mesure | Résultat |
| --- | --- |
| Rubriques | 17 (accueil, la SIAF, projets, fiches projet, carte, procédures, investisseurs, actualités, documents, FAQ, contact, recherche, pages légales…) |
| Langues | Français, anglais, arabe (de droite à gauche) |
| Score Lighthouse mobile (Google) | Performance 99, Accessibilité 100, Bonnes pratiques 96 à 100, Référencement 100 |
| Affichage du contenu principal | 0,9 seconde (cible : moins de 2,5 s) |
| Poids de la page d'accueil | 321 Ko (cible : moins de 1 Mo) |
| Tests automatisés | 48 sur 48 réussis, sur ordinateur et mobile |
| Accessibilité | Norme WCAG 2.2 AA, audit automatisé sur 13 pages : aucune violation grave |
| Sécurité | En-têtes de sécurité, protection anti-robots du formulaire, 0 vulnérabilité connue dans les dépendances |

Réserve à mentionner en note de l'orateur : mesures faites en local, à confirmer sur l'hébergement final.

## 7. Objections probables et réponses (notes de l'orateur)

| Objection | Réponse |
| --- | --- |
| « Nous avons déjà un site. » | Présenter ce que le nouveau site apporte (offre, procédures, prospects, image), sans dénigrer l'existant. |
| « Combien ça va nous rapporter ? » | Montrer les formules de la section 5.1 : la SIAF fournit ses chiffres, le gain se calcule ensemble. Ne jamais avancer de montant. |
| « Qui va le mettre à jour ? » | Contenu structuré, prêt pour un outil d'édition simple ; formation de l'équipe prévue (étape 5). |
| « Nos clients ne sont pas sur Internet. » | 65 % de la population est internaute (DataReportal 2025) ; le site est conçu pour le mobile et les connexions lentes ; le guichet reste ouvert. |
| « Et la sécurité des données ? » | Formulaire protégé, aucune donnée stockée par le site lui-même, demandes transmises au CRM de la SIAF, aucun traceur publicitaire. |

## 8. Ce qu'il faut demander à la SIAF (diapositive 14)

1. Logo officiel en format vectoriel
2. Coordonnées exactes : adresse, téléphone au format +253, e-mail, horaires
3. Liste des projets en commercialisation, avec statut, nombre de lots, coordonnées GPS et prix
4. Procédures officielles : étapes, pièces à fournir, délais, coûts, conditions d'éligibilité
5. Photos réelles des projets, avec droits d'usage
6. Mentions légales : directeur de publication, responsable des données personnelles

## 9. Liste de contrôle avant de livrer

- [ ] Aucun chiffre absent de la section 6 ; toute valeur inconnue est marquée `[À remplir]`
- [ ] Aucune mention de la modification ou de la redirection de l'ancien site Odoo
- [ ] Une idée par diapositive, avec un visuel sur chaque diapositive (capture, icône, chiffre ou tableau)
- [ ] Sources citées en petit sur les diapositives qui utilisent des faits de la section 6
- [ ] Notes de l'orateur sur chaque diapositive
- [ ] Aucun texte qui déborde, aucun titre terminé par un point
- [ ] Dernière diapositive de contenu : la décision attendue de la SIAF
