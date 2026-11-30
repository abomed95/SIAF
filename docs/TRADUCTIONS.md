# Traductions — état et relecture

| Langue   | Statut                                     | Relecture requise                                                                                |
| -------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Français | Langue source                              | Relecture éditoriale par la SIAF                                                                 |
| Anglais  | **Brouillon** (rédigé par l'équipe projet) | Relecture par un·e anglophone (vocabulaire bailleurs/investisseurs)                              |
| Arabe    | **Brouillon** (rédigé par l'équipe projet) | **Obligatoire** : traducteur·rice professionnel·le, de préférence assermenté·e pour le juridique |
| Somali   | Non commencé                               | Architecture prête (voir README §2)                                                              |

## Points sensibles à faire valider en priorité (arabe)

- **Nom officiel de la SIAF en arabe** : la version actuelle « الشركة العقارية وتهيئة الأراضي » est une proposition. Utiliser la dénomination officielle si elle existe (texte de loi en arabe, Journal officiel).
- **Vocabulaire juridique et foncier** : « location-vente / location-attribution » (الإيجار المفضي إلى التملك), « titre foncier » (الرسم العقاري), « Conservation foncière » (المحافظة العقارية), « maîtrise d'ouvrage déléguée » (صاحب المشروع المنتدب), « viabilisation » (تهيئة). Usage marocain/maghrébin possible : vérifier l'usage djiboutien.
- **Intitulés des ministères et organismes** (EDD, ONEAD, ARULOS, Primature) : vérifier les dénominations arabes officielles.
- **Adresse** : « Plateau du Serpent » est transcrit littéralement (هضبة الثعبان) — vérifier le nom d'usage local.
- **Pluriels arabes** des compteurs (« N projets », « N résultats ») : formes ICU (zero/one/two/few/many/other) à vérifier à l'écran.

## Où se trouvent les textes

- Interface : `src/messages/{fr,en,ar}.json`
- Contenu : `src/content/*.ts` (chaque texte : `L("fr", "en", "ar")`)
