Avant de mettre les données en forme, regardez-les : cellules vides, valeurs impossibles, doublons, textes dans une colonne numérique. Power Query mesure ces problèmes avec ses outils de profilage et les corrige avec quelques commandes. Les questions d'examen montrent un profil ou un message d'erreur et demandent quel outil activer, quelle commande appliquer, ou dans quel ordre.

<!-- section: profiling-tools | objectives: 1.2.1 -->
## Évaluer les données avec les outils de profilage

Dans l'éditeur Power Query, les options se trouvent sous l'onglet **Affichage**, groupe **Aperçu des données**.

| Outil | Ce qu'il montre | Utilisez-le pour |
| --- | --- | --- |
| **Qualité de la colonne (Column quality)** | Pourcentage de valeurs **Valide**, **Erreur** et **Vide** (aussi **Inconnu** et **Erreur inattendue**) | Trouver les colonnes avec des erreurs ou des valeurs manquantes |
| **Distribution des colonnes (Column distribution)** | Histogramme de la fréquence des valeurs, avec le nombre de valeurs **distinctes** et **uniques** | Trouver une clé possible, une colonne constante, un nombre inattendu de catégories |
| **Profil de colonne (Column profile)** | Pour la colonne sélectionnée : **statistiques de la colonne** et **distribution des valeurs** détaillée | Lire le minimum, le maximum et la moyenne, et repérer les valeurs hors norme |

**Par défaut, le profilage ne lit que les 1 000 premières lignes.** Sélectionnez **Profilage de colonne en fonction des 1000 premières lignes** dans la barre d'état, en bas à gauche, pour passer à **Profilage de colonne en fonction de l'ensemble du jeu de données**. L'analyse complète est plus exacte et plus lente.

**Distinct** et **unique** ne sont pas synonymes. Pour les valeurs A, A, B, C :

| Nombre | Résultat | Signification |
| --- | --- | --- |
| Distinct | 3 | Nombre de valeurs différentes : A, B, C |
| Unique | 2 | Valeurs qui apparaissent exactement une fois : B, C |

Une colonne peut être la clé d'une table de dimension si, sur l'ensemble du jeu de données, son nombre de valeurs distinctes est égal à son nombre de lignes, son nombre de valeurs uniques aussi, et si elle n'a aucune valeur vide.

| Besoin | Réponse |
| --- | --- |
| « Identifier le pourcentage de valeurs vides de chaque colonne » | Qualité de la colonne |
| « Vérifier que chaque valeur de CustomerID apparaît une fois » | Distribution des colonnes (ou Profil de colonne), sur l'ensemble du jeu de données |
| « Trouver le minimum, le maximum et l'écart type d'une colonne » | Profil de colonne |
| « Obtenir ces statistiques sous forme de table pour toutes les colonnes » | La fonction M `Table.Profile` |

> **Piège d'examen.** La qualité de la colonne indique 100 % de valeurs valides, mais l'actualisation signale des erreurs dans une table de 50 000 lignes. Les erreurs se trouvent après la ligne 1 000 : passez le profilage à l'ensemble du jeu de données **avant** de conclure qu'une colonne est propre ou unique.

<!-- section: column-statistics | objectives: 1.2.1 -->
## Lire les statistiques et les propriétés des colonnes

Les statistiques de la colonne dépendent du type de données. Pour toute colonne : nombre de lignes, d'erreurs, de valeurs vides, de valeurs distinctes et uniques, minimum et maximum. Pour une colonne numérique, aussi la moyenne, l'écart type, et le nombre de zéros, de valeurs impaires et paires.

| Ce que vous voyez | Problème probable | Réaction |
| --- | --- | --- |
| Nombre de lignes inférieur à la source | Filtre, ou chargement limité par une étape antérieure | Relire les étapes appliquées |
| Maximum très loin de la moyenne (`Quantity` = 9 999) | Faute de frappe ou valeur de remplissage | Vérifier avec le métier, puis remplacer ou filtrer |
| Minimum de -1 dans une colonne de prix ou d'objectif | Code utilisé par la source pour « inconnu » | Remplacer la valeur |
| Nombre de valeurs distinctes égal à 1 | Colonne constante | La supprimer |
| Plus de catégories que prévu (« France », « FRANCE », `"France "`) | Casse et espaces | Nettoyer le texte |
| Minimum et maximum d'une date dans l'ordre du texte | Colonne de type Texte | Changer le type de données |

Le graphique de distribution des valeurs est interactif : cliquez avec le bouton droit sur une barre pour filtrer sur cette valeur, l'exclure ou la remplacer. Le menu **...** copie les statistiques ou regroupe le graphique, par exemple par longueur de texte, ce qui révèle vite les codes de mauvaise longueur.

Les propriétés de la colonne comptent aussi : l'icône à gauche de l'en-tête indique le type de données (`ABC123` pour **Any**), et le volet **Étapes appliquées** montre ce qui a déjà été changé. Les statistiques n'ont de sens qu'avec le bon type : un nombre de type Texte n'a pas de moyenne.

> **Conseil d'examen.** Le profilage ne fait que lire : il n'ajoute aucune étape à la requête et ne change pas le modèle. Si une question demande de corriger les données, une réponse qui active seulement la qualité de la colonne ne suffit pas.

<!-- section: fix-values | objectives: 1.2.2 -->
## Résoudre les valeurs inattendues et null

`null` signifie « aucune valeur ». C'est différent d'un texte vide et de zéro.

| Besoin | Commande |
| --- | --- |
| Corriger une valeur fausse partout dans une colonne | **Remplacer les valeurs** |
| Donner une valeur aux données manquantes | **Remplacer les valeurs**, avec `null` dans **Valeur à rechercher** |
| Répéter la dernière valeur sur les lignes vides en dessous (cellules fusionnées dans Excel) | **Remplir > Bas (Fill Down)** |
| Prendre la prochaine valeur située plus bas | **Remplir > Haut (Fill Up)** |
| Supprimer les lignes sans valeur dans une colonne | **Supprimer les éléments vides (Remove Empty)** dans le menu de filtre de la colonne |
| Supprimer les lignes de titre ou de pied de page d'un export | **Supprimer les lignes du haut**, **Supprimer les lignes du bas** |
| Utiliser la première ligne de données comme noms de colonnes | **Utiliser la première ligne pour les en-têtes** |

Les règles qui décident des réponses :

- Dans une colonne de **texte**, **Remplacer les valeurs** remplace la chaîne recherchée partout où elle apparaît dans les cellules. Pour ne remplacer que des valeurs complètes, cochez la correspondance avec **tout le contenu de la cellule** dans les options avancées. Dans une colonne d'un autre type, c'est toujours la valeur entière qui est comparée.
- **Remplir** n'agit que sur `null`. Si les cellules contiennent un texte vide, remplacez d'abord le texte vide par `null`, puis remplissez.
- **Supprimer les éléments vides** supprime à la fois `null` et le texte vide.
- En M, une opération arithmétique avec `null` renvoie `null` : `[Price] + [Freight]` est vide quand les frais de port manquent.

Remplacer `null` par 0 est une décision métier. Avec des frais de port de 10, 20 et `null` :

| Choix | Moyenne |
| --- | --- |
| Garder `null` | 15 (la valeur manquante est ignorée) |
| Remplacer par 0 | 10 (la valeur manquante compte comme une commande sans frais de port) |

Ne remplacez par 0 que si la valeur manquante signifie vraiment zéro.

> **Piège d'examen.** Pour un export où la région n'apparaît que sur la première ligne de chaque bloc, « remplacer null par le nom de la région » demanderait une étape par région. **Remplir > Bas** traite tous les blocs en une étape, à condition que les cellules vides soient `null`.

<!-- section: duplicates-text | objectives: 1.2.2 -->
## Résoudre les incohérences et les doublons

La plupart des incohérences des colonnes de texte se corrigent dans **Transformer > Format** :

| Problème | Commande | Fonction M |
| --- | --- | --- |
| Espaces avant ou après le texte | **Supprimer les espaces (Trim)** | `Text.Trim` |
| Caractères de contrôle invisibles, comme les sauts de ligne | **Nettoyer (Clean)** | `Text.Clean` |
| Casse mélangée | **MAJUSCULES**, **minuscules**, **Mettre en majuscule chaque mot** | `Text.Upper`, `Text.Lower`, `Text.Proper` |
| « FR », « Fr. », « France » pour un même pays | **Remplacer les valeurs**, ou une fusion avec une table de correspondance | `Table.ReplaceValue` |

**Supprimer les doublons** (**Accueil > Supprimer les lignes**) compare les colonnes **sélectionnées** : sélectionnez une colonne pour garder une ligne par clé, ou toutes les colonnes pour ne supprimer que les lignes entièrement identiques. **Conserver les doublons** fait l'inverse et montre les lignes à examiner.

Power Query et le modèle ne comparent pas le texte de la même façon :

| | Power Query | Modèle Power BI |
| --- | --- | --- |
| Casse | Prise en compte : « abc » et « ABC » sont différents | Ignorée : c'est la même valeur |
| Espaces à la fin | Conservés | Ignorés |
| Espaces au début | Conservés | Conservés |

Un code produit peut donc paraître unique dans Power Query et être tout de même refusé du côté « un » d'une relation après le chargement. Le bon ordre est :

1. **Supprimer les espaces** et **Nettoyer** la clé.
2. La convertir dans une seule casse.
3. **Supprimer les doublons**.
4. Créer la relation.

> **Piège d'examen.** Supprimer les doublons ne garantit pas que la **première** ligne est conservée, même après un tri. Pour garder la ligne la plus récente de chaque client, regroupez par client avec la date maximale et retrouvez la ligne correspondante, au lieu de compter sur « trier, puis supprimer les doublons ».

<!-- section: step-cell-errors | objectives: 1.2.3 -->
## Distinguer les erreurs d'étape des erreurs de cellule

| | Erreur au niveau de l'étape | Erreur au niveau de la cellule |
| --- | --- | --- |
| Apparence | Volet jaune à la place des données | `Error` dans certaines cellules |
| Effet | La requête ne peut pas se charger | La requête se charge ; les valeurs concernées manquent |
| Causes typiques | Source introuvable, colonne renommée ou supprimée, `Formula.Firewall` | Échec de conversion de type, opération entre types incompatibles |
| Correction | Corriger l'étape ou le paramètre de source | Remplacer, supprimer ou éviter les erreurs |

Chaque erreur a une **raison** (`DataSource.NotFound`, `Expression.Error`, `DataFormat.Error`...), un **message** et un **détail**. Cliquez dans l'espace blanc à côté du mot `Error` pour les lire ; cliquer sur le mot lui-même ouvre l'erreur et ajoute une étape.

Les commandes pour les erreurs de cellule :

| Besoin | Commande |
| --- | --- |
| Donner une valeur fixe aux cellules en erreur | **Transformer > Remplacer les valeurs > Remplacer les erreurs** |
| Supprimer les lignes en erreur | **Accueil > Supprimer les lignes > Supprimer les erreurs** |
| Lister les lignes en erreur pour un audit | **Accueil > Conserver les lignes > Conserver les erreurs**, dans une requête séparée |
| Utiliser une autre colonne quand une valeur est en erreur | Colonne personnalisée avec `try ... otherwise` |

```text
try [Standard Rate] otherwise [Special Rate]
```

Le cas le plus fréquent est une colonne numérique qui contient « N/A ». Il existe deux solutions correctes : remplacer « N/A » par `null` **avant** l'étape Type modifié, ou remplacer les erreurs **après** elle.

> **Piège d'examen.** Après le changement de type, la cellule contient une erreur, et non plus le texte « N/A » : **Remplacer les valeurs** sur « N/A » ne trouve alors rien, et seul **Remplacer les erreurs** fonctionne. Et si la ligne doit rester dans les totaux des autres colonnes, Supprimer les erreurs est une mauvaise réponse, car la commande supprime toute la ligne.

<!-- section: import-errors | objectives: 1.2.3 -->
## Résoudre les erreurs d'importation de données

| Message ou symptôme | Cause | Solution |
| --- | --- | --- |
| `DataSource.NotFound`, "Couldn't find file" | Fichier déplacé, ou chemin qui n'existe pas sur cet ordinateur | Modifier la source, ou utiliser un emplacement partagé ; vérifier les autorisations |
| "The column 'X' of the table wasn't found" | Colonne renommée ou supprimée dans la source, mais citée par une étape | Corriger ou supprimer l'étape qui la cite |
| "We couldn't find any data formatted as a table" (Excel) | La feuille n'a pas de tableau utilisable | Mettre la plage sous forme de tableau dans Excel (Ctrl+T), puis importer de nouveau |
| "Timeout expired" (base de données) | La requête dure plus longtemps que la source ne le permet | Moins de lignes et de colonnes, ou plusieurs requêtes plus petites combinées dans Power Query |
| Colonnes vides venant de SQL Server | Type mal interprété | Convertir à la source, par exemple `CAST(PostalCode AS varchar(10))` |
| Les nouvelles colonnes d'un fichier CSV manquent | Le nombre de colonnes est fixé dans l'étape Source (`Columns=5`) | Changer ce nombre dans l'étape Source |
| Lignes ou colonnes absentes d'une feuille Excel | Dimensions fausses stockées dans le fichier | Ouvrir et enregistrer de nouveau le fichier dans Excel |
| Dates en erreur, ou jour et mois inversés | Texte de date dans un autre format régional | **Modifier le type > Utiliser les paramètres régionaux (Using Locale)** |
| `Formula.Firewall` | Niveaux de confidentialité, ou requête qui mélange une source et une référence | Niveaux de confidentialité compatibles, ou combinaison à reconstruire |
| "We cannot return a value of type..." | La colonne contient encore des listes, des enregistrements ou des tables | Développer ou supprimer la colonne |

Pour limiter les erreurs futures, ne citez que les colonnes nécessaires. **Supprimer les autres colonnes** garde la requête fonctionnelle quand la source gagne une colonne, et des filtres écrits pour un type (dates, nombres) sont plus sûrs que des positions dans le fichier.

Si une actualisation planifiée échoue dans le service, ouvrez l'historique des actualisations du modèle sémantique et lisez le message : il indique si la cause est dans les données, les informations d'identification ou la passerelle. Après **quatre** échecs consécutifs, Power BI désactive la planification : corrigez la cause, puis réactivez-la.

> **Piège d'examen.** L'étape automatique **Type modifié** cite toutes les colonnes du fichier. Si un fournisseur renomme une colonne, l'actualisation échoue à cette étape même si votre rapport n'utilise jamais cette colonne. Retirez les colonnes inutiles de l'étape Type modifié, ou supprimez-la et définissez les types après avoir choisi les colonnes.

<!-- section: key-points -->
## Points clés

- Qualité de la colonne = valide, erreur, vide ; distribution des colonnes = distinct et unique ; profil de colonne = statistiques d'une colonne.
- Le profilage lit les 1 000 premières lignes, sauf si vous choisissez l'ensemble du jeu de données.
- `null`, texte vide et 0 sont trois valeurs différentes ; Remplir n'agit que sur `null`.
- Power Query tient compte de la casse, pas le modèle : normalisez une clé (espaces, casse) avant de supprimer les doublons.
- Une erreur d'étape arrête le chargement ; une erreur de cellule laisse la requête se charger avec des valeurs manquantes.
- Remplacez « N/A » avant le changement de type, ou utilisez Remplacer les erreurs après.
- Une colonne renommée, un fichier déplacé et de mauvais paramètres régionaux sont les trois erreurs d'importation classiques ; lisez d'abord la raison et le message.
