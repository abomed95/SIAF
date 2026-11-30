# 04 — Contexte djiboutien (foncier, langues, connectivité, paiement)

> Recherche du 2026-11-30. Références : `sources.md`.
> ✅ vérifié · 🟡 secondaire · ❓ hypothèse

## 1. Cadre foncier et acteurs

| Acteur                                                    | Rôle (d'après les sources)                                                                        | Statut     |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ---------- |
| **SIAF**                                                  | Acquiert, lotit, viabilise et commercialise des parcelles ; logements ; location-attribution      | ✅ S2      |
| **Conservation foncière** (créée par la loi n°177/AN/91)  | Immatriculation des immeubles et garantie des droits réels (livres fonciers)                      | ✅ S12     |
| **Direction des Domaines et de la Conservation foncière** | Domaine de l'État, expertises, expropriations                                                     | 🟡 S12     |
| **Fonds de l'Habitat**                                    | Cession amiable : levés topographiques, encaissement, demande d'immatriculation (loi n°180/AN/07) | 🟡 S12     |
| **Notaire**                                               | Actes de vente et de location-vente ; démarches de titre (selon l'annonce SIAF de mai 2025)       | 🟡 S4, S9  |
| **ARULOS**                                                | Logement social, réhabilitation urbaine                                                           | ✅ S2      |
| Ministère de tutelle (Ville / Urbanisme / Habitat)        | Politique, attributions par arrêté, RPU (règlements d'urbanisme)                                  | 🟡 S7, S13 |

**Hypothèse de parcours d'acquisition d'une parcelle SIAF** (à valider entièrement avec le service commercial) ❓ :

1. Information et dépôt de la demande auprès de la SIAF.
2. Instruction et éligibilité, puis attribution.
3. Paiement (comptant ou échéancier) auprès de l'agence comptable ou du recouvrement.
4. Acte chez le **notaire**.
5. Immatriculation et **titre foncier** à la Conservation foncière.
6. Permis de construire (autorité compétente à préciser).

> ⚠️ **Aucune source officielle et récente** ne décrit la procédure complète, les pièces à fournir, les frais ou les délais. La page `/procedures` doit être construite **avec le service commercial et le service juridique de la SIAF**. Sinon, elle reste en placeholder.

## 2. Langues

- Langues officielles : **français et arabe** (Constitution, art. 1) ✅ S14.
- **Somali** : langue la plus parlée, véhiculaire ; **afar** : surtout au nord. Elles sont peu écrites dans l'administration 🟡 S14.
- Conséquences pour le site :
  - FR principal, AR complet en RTL (exigence institutionnelle) et EN pour les bailleurs et investisseurs.
  - Le somali apporterait le plus d'impact auprès des citoyens. Pour commencer, on peut traduire les pages à fort trafic (procédures, FAQ) et prévoir le **renvoi vers WhatsApp ou le téléphone**, l'oral restant dominant.
  - Les traductions arabes et juridiques demandent une **relecture humaine** (traducteur assermenté pour les textes réglementaires).

## 3. Connectivité ✅ S15

- Utilisateurs d'internet : environ **765 000**, soit **65 %** de la population (janvier 2025).
- Connexions mobiles : environ **618 000**, soit **52,5 %** de la population (début 2025).
- Débit fixe médian : environ 18 Mbit/s (fin 2025). Aucune donnée fiable trouvée sur la couverture 4G ❓.
- **Djibouti Telecom** est l'opérateur unique 🟡 S16. Les forfaits data sont souvent coûteux : chaque Mo compte.

Conséquences :

- Budget de performance strict : **< 1 Mo** pour l'accueil, idéalement < 500 Ko au premier affichage. Pas de vidéo en lecture automatique.
- Carte interactive chargée **à la demande** (MapLibre pèse environ 200 Ko gzip, plus les tuiles), avec une **liste accessible** en alternative.
- Documents PDF : afficher leur poids, proposer une version allégée.
- **WhatsApp** comme canal de contact (usage dominant dans la Corne de l'Afrique ❓ à confirmer avec la SIAF).

## 4. Paiement en ligne 🟡 S16, S17

- **D-Money** (Djibouti Telecom), **CAC Pay** (CAC International Bank), **WaafiPay** existent, mais **aucune documentation d'API publique** n'a été trouvée. Le cash et le guichet restent dominants.
- **Recommandation** : **aucun paiement en ligne en V1**. Les montants fonciers sont élevés, le circuit est notarié, et il existe des risques de fraude et de conformité. On affichera seulement les modalités officielles (où et comment payer) une fois validées. On réévaluera après la V1 avec la SIAF et une banque partenaire.

## 5. Risques spécifiques au contexte

- **Fraude** : de faux vendeurs de parcelles peuvent se faire passer pour la SIAF. Le site doit afficher des **canaux officiels uniques** et un encart « La SIAF ne demande jamais de paiement par… » (à valider).
- **Données personnelles** : les formulaires de pré-inscription collectent des données sensibles (revenus, composition du ménage). Il faut minimiser les champs, chiffrer le transport et prévoir une durée de conservation. Le cadre légal djiboutien sur les données personnelles est à vérifier ❓.
- **Équité d'accès** : ne pas faire du site le seul canal. Les procédures doivent rester possibles au guichet.
