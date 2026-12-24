# Contenus à fournir par la SIAF

> Sur le site de démonstration, chaque information manquante s'affiche avec le marqueur **`[À remplir]`** (encadré ocre).
> Pour voir où il en reste : `npm run build && npm run check:content` (133 marqueurs sur 26 pages au 2026-11-30).
> Pour compléter : remplacer la valeur `null` correspondante dans `src/content/*.ts` (voir README §2).
> Priorité : **P0** bloque la mise en ligne · **P1** nécessaire à la V1 · **P2** amélioration.

## Identité et institution

| #   | Élément                                                                                                                                         | Priorité | Remarque                                                                                                                                                                                                  |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Logo officiel** en vectoriel (SVG/AI/PDF) + charte éventuelle                                                                                 | P0       | Instagram inaccessible sans connexion ; une **proposition** de logo SVG (non officielle) est en place dans `public/logo/`                                                                                 |
| 2   | Coordonnées exactes : adresse (« Plateau du Serpent, Résidence Francolin » ?), téléphone(s) au format +253, e-mail officiel, horaires d'accueil | P0       | Intégrées « à confirmer » le 24/12/2026 : siège Cité Einguella, service commercial Plateau du Serpent, standard 21 35 19 77 / 21 35 02 29, mobiles 77 45 25 73 / 77 46 40 46. Horaires toujours manquants |
| 3   | Confirmation de propriété du domaine `siaf.dj` et de l'hébergeur actuel (accès DNS)                                                             | P0       | Le domaine répond avec « Index of / »                                                                                                                                                                     |
| 4   | Ministère de tutelle actuel (intitulé exact)                                                                                                    | P1       | MVUH en 2025 ?                                                                                                                                                                                            |
| 5   | Mot ou message de la direction (texte validé ; photo facultative)                                                                               | P2       | Aucune photo de personnalité sans accord écrit                                                                                                                                                            |
| 6   | Chiffres clés **actualisés** (ménages servis, ha aménagés, parcelles livrées) avec date                                                         | P1       | Chiffres connus de 2023 : 6 000+ ménages, objectif 7 000                                                                                                                                                  |
| 7   | Comptes officiels des réseaux sociaux (X, Instagram, Facebook, LinkedIn, WhatsApp Business)                                                     | P1       | Facebook, X et Instagram intégrés ; LinkedIn non trouvé                                                                                                                                                   |

## Projets et offre

| #   | Élément                                                                                                                                                             | Priorité |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| 8   | Liste des projets **en cours de commercialisation** (logements et parcelles)                                                                                        | P0       |
| 9   | Pour chaque projet : nom, localisation (coordonnées GPS ou fichier KML/GeoJSON/DWG), surface, nombre de lots, typologies, statut, calendrier, plan de masse, photos | P0       |
| 10  | Prix ou fourchettes de prix **officiels**, et décision de les publier ou non                                                                                        | P1       |
| 11  | Statut actuel de **Nagad** (phases, lots disponibles, titres délivrés) et de la **Corniche du Héron**                                                               | P1       |
| 12  | Offre SIAF-MIX (matériaux) : à présenter ou non sur le site ?                                                                                                       | P2       |

## Procédures (page la plus importante pour les citoyens)

| #   | Élément                                                                                           | Priorité |
| --- | ------------------------------------------------------------------------------------------------- | -------- |
| 13  | Procédure d'acquisition d'une **parcelle**, étape par étape, avec l'acteur responsable de chacune | P0       |
| 14  | Procédure d'acquisition d'un **logement** (vente, location-vente)                                 | P0       |
| 15  | Conditions d'éligibilité **officielles** (validation de celles citées par la presse en 2022)      | P0       |
| 16  | Liste des pièces à fournir, frais, modalités de paiement, délais indicatifs                       | P0       |
| 17  | Formulaires officiels (PDF) existants                                                             | P1       |
| 18  | FAQ : questions réellement reçues par le service commercial (10 à 20)                             | P1       |

## Documents, actualités, investisseurs

| #   | Élément                                                                  | Priorité |
| --- | ------------------------------------------------------------------------ | -------- |
| 19  | Textes officiels à publier (loi 8/AN/18, décret 2019-010, règlements)    | P1       |
| 20  | Rapports annuels, brochures                                              | P2       |
| 21  | Actualités et communiqués des 12 derniers mois                           | P1       |
| 22  | Appels d'offres et marchés publics en cours, et procédure de publication | P1       |
| 23  | Partenaires à citer, avec leur **accord** (bailleurs, ministères)        | P2       |

## Médias

| #   | Élément                                                                          | Priorité |
| --- | -------------------------------------------------------------------------------- | -------- |
| 24  | Photos **réelles** des projets (aériennes, chantier, livrés) avec droits d'usage | P0       |
| 25  | Vidéos éventuelles (non utilisées en lecture automatique)                        | P2       |

## Juridique et technique

| #   | Élément                                                                                                                | Priorité |
| --- | ---------------------------------------------------------------------------------------------------------------------- | -------- |
| 26  | Mentions légales : directeur de publication, hébergeur, RCS/NIF éventuels                                              | P0       |
| 27  | Destinataires des formulaires (e-mails par service) et délai de réponse annoncé                                        | P0       |
| 28  | Odoo : édition et formule (Online / Custom / sh / on-premise), pour savoir si l'API externe est disponible pour le CRM | P1       |
| 29  | Relecteur·rice **arabe** désigné·e (et somali, si phase ultérieure)                                                    | P1       |
| 30  | Politique de confidentialité : durée de conservation des demandes, responsable du traitement                           | P0       |
