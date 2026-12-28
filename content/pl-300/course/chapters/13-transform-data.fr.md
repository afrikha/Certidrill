Une fois les données propres, vous leur donnez la forme dont le modèle a besoin : le bon type pour chaque colonne, des colonnes utiles, le bon niveau de détail, une ligne par observation. Le PL-300 montre souvent une table avant et après, et demande la transformation ou l'ordre des étapes. Lisez d'abord la table cible : elle donne en général la réponse.

<!-- section: data-types | objectives: 1.3.1 -->
## Sélectionner le bon type de données

| Type | Choisissez-le pour | À retenir |
| --- | --- | --- |
| **Nombre entier (Whole Number)** | Quantités, clés entières | Entier 64 bits |
| **Nombre décimal (Decimal Number)** | Mesures physiques, taux, valeurs scientifiques | Virgule flottante, 15 chiffres de précision : petites différences d'arrondi |
| **Nombre décimal fixe (Fixed decimal number)** | Montants d'argent | Toujours 4 décimales, exact, sans erreur de virgule flottante |
| **Pourcentage** | Taux dans l'éditeur | Un Nombre décimal avec un format d'affichage |
| **Date**, **Heure**, **Date/Heure** | Moments | Dans le modèle, les trois sont stockés en Date/Heure |
| **Date/Heure/Fuseau horaire** | Horodatages avec un décalage | Devient Date/Heure au chargement |
| **Durée** | Temps écoulé | Devient Nombre décimal au chargement |
| **Texte** | Noms, et codes qui ne se calculent pas : code postal, numéro de téléphone | Garde les zéros au début |
| **True/False** | Indicateurs | À définir explicitement |
| **Binaire** | Contenu de fichiers | Non pris en charge dans le modèle : supprimez la colonne |
| **Any** | Rien : la colonne n'a pas de type défini | À éviter en sortie de requête : définissez toujours un type |

Trois raisons de définir les types avec soin :

- **Les commandes dépendent du type.** L'année, le mois ou « est dans les 3 mois précédents » n'existent que sur une colonne de dates.
- **Les relations et le DAX dépendent du type.** Les deux colonnes d'une relation doivent avoir le même type, et l'intelligence temporelle demande une colonne de dates.
- **La taille dépend de la précision.** Une colonne Date/Heure à la seconde a de très nombreuses valeurs distinctes. Si l'analyse s'arrête au jour, convertissez-la en **Date** ; si l'heure compte, séparez-la en une colonne de date et une colonne d'heure.

> **Piège d'examen.** Mettre une colonne Date/Heure au format date dans le modèle ne supprime pas l'heure : la relation avec la table de dates compare toujours l'heure masquée, et la plupart des lignes ne trouvent pas de correspondance. Changez le type en **Date** dans Power Query.

> **Piège d'examen.** Une colonne TRUE/FALSE laissée en **Any** paraît correcte dans Power BI Desktop, puis affiche -1 et 0 après une actualisation dans le service. Définissez le type **True/False**.

<!-- section: detection-locale | objectives: 1.3.1 -->
## Maîtriser la détection des types et les paramètres régionaux

Pour une base de données, Power Query lit les types dans la source. Pour les fichiers (CSV, Excel, texte), il les devine d'après les **200 premières lignes** et ajoute deux étapes, **En-têtes promus** et **Type modifié**.

Une colonne qui ne contient que des nombres entiers dans les 200 premières lignes, puis « 12.50 » ou « N/A » plus bas, reçoit donc le type Nombre entier, avec des conversions fausses ou en échec ensuite. Corrigez le type dans l'étape Type modifié, ou désactivez la détection dans **Options > Chargement des données > Détection de type**, globalement ou pour le fichier actuel.

Vous changez un type avec l'icône de l'en-tête de colonne, avec **Type de données** sous l'onglet Accueil ou Transformer, ou avec **Modifier le type** dans le menu contextuel.

La conversion d'un texte en date ou en nombre suit les **paramètres régionaux (locale)** du fichier : 03/04/2026 est le 3 avril en France et le 4 mars aux États-Unis. Pour un fichier produit dans un autre pays, ne changez pas tout le rapport. Sélectionnez **Modifier le type > Utiliser les paramètres régionaux (Using Locale)**, puis le type et les paramètres régionaux **de la source** :

```text
Table.TransformColumnTypes(Source, {{"OrderDate", type date}}, "en-GB")
```

> **Piège d'examen.** Les paramètres régionaux à choisir sont ceux dans lesquels le fichier a été **écrit**, pas ceux des lecteurs du rapport. Si l'étape automatique Type modifié a déjà converti la colonne, retirez d'abord cette colonne de l'étape : une erreur ne peut pas être reconvertie en date.

<!-- section: add-columns | objectives: 1.3.2 -->
## Créer des colonnes

L'onglet **Ajouter une colonne** garde la colonne d'origine et en ajoute une nouvelle ; la même commande sous l'onglet **Transformer** remplace l'originale.

| Besoin | Commande |
| --- | --- |
| Extraire l'année, le nom du mois, le début du mois | **Date** sur une colonne de dates |
| Donner quelques exemples et laisser Power Query trouver la logique | **Colonne à partir d'exemples** |
| Des règles si / alors / sinon sans code | **Colonne conditionnelle** |
| N'importe quelle formule M | **Colonne personnalisée** |
| Un numéro pour chaque ligne | **Colonne d'index** (commence à 0 par défaut, ou à 1, ou à un début et un incrément personnalisés) |
| Appliquer la même logique à plusieurs tables | **Appeler une fonction personnalisée** |

**Colonne à partir d'exemples** n'utilise que les 100 premières lignes de l'aperçu. Si elles ne sont pas représentatives, filtrez ou triez temporairement, créez la colonne, puis supprimez l'étape temporaire.

**Colonne conditionnelle** teste ses clauses **de haut en bas** et s'arrête à la première qui est vraie. Pour classer un chiffre d'affaires, commencez par le seuil le plus élevé :

```text
if [Revenue] >= 100000 then "Large"
else if [Revenue] >= 10000 then "Medium"
else "Small"
```

Dans l'ordre inverse, 250 000 remplirait d'abord la condition « >= 10 000 » et serait classé « Medium ».

En M, les mots-clés et les noms de fonctions tiennent compte de la casse, et `&` n'assemble que des textes : `"Order " & [OrderID]` échoue quand `OrderID` est un nombre. Convertissez-le avec `Text.From([OrderID])`, ou changez d'abord son type.

Dans Power BI Desktop, les boîtes de dialogue Colonne personnalisée et Colonne conditionnelle ne définissent pas de type : la nouvelle colonne est en **Any**. Ajoutez une étape de type.

> **Conseil d'examen.** Une colonne calculée ligne par ligne, qui ne dépend que de sa propre ligne, peut se créer dans Power Query ou en DAX. Quand les deux figurent dans les options, préférez Power Query (ou la source) : la colonne est compressée comme les autres et n'alourdit pas les calculs du modèle.

<!-- section: transform-columns | objectives: 1.3.2 -->
## Transformer des colonnes

| Besoin | Commande |
| --- | --- |
| « Paris, France » en deux colonnes | **Fractionner la colonne > Par délimiteur**, en colonnes |
| « rouge;bleu;vert » en trois lignes | **Fractionner la colonne > Par délimiteur**, options avancées, fractionner en **Lignes** |
| Un code dont les parties ont une longueur fixe | **Fractionner la colonne > Par nombre de caractères** ou **Par positions** |
| Le prénom et le nom dans une seule colonne | Sélectionner les deux, puis **Fusionner les colonnes** avec un séparateur |
| La partie avant « @ » d'une adresse e-mail | **Extraire > Texte avant le délimiteur** |
| Supprimer un préfixe | **Remplacer les valeurs** par rien |
| Arrondir, multiplier, prendre la valeur absolue | **Transformer > Colonne Nombre** |
| Ne garder que les colonnes utiles | **Choisir des colonnes** ou **Supprimer les autres colonnes** |

Pour un fractionnement, choisissez l'endroit : au délimiteur **le plus à gauche**, au délimiteur **le plus à droite**, ou à **chaque occurrence**. « 1001 Main Street Store » fractionné à chaque espace donne quatre colonnes ; fractionné à l'espace le plus à gauche, il donne le numéro et le nom complet.

Fractionner en lignes répète les autres colonnes. Si la ligne porte aussi un montant, le montant est répété lui aussi et son total devient faux : placez les valeurs fractionnées dans leur propre table, avec la clé.

Gardez les étapes dans un ordre efficace : filtrez les lignes et choisissez les colonnes en premier, triez et faites les autres opérations coûteuses en dernier. Les premières étapes ont ainsi plus de chances de se plier, et chaque étape suivante traite moins de données. Pour savoir si une étape se plie, cliquez dessus avec le bouton droit dans **Étapes appliquées** : si **Afficher la requête native** est disponible, la source l'exécute.

<!-- section: group-rows | objectives: 1.3.3 -->
## Grouper et agréger des lignes

**Regrouper par (Group By)** (onglet Accueil ou Transformer) renvoie une ligne par combinaison des colonnes choisies. Le mode **De base** a une colonne de regroupement et un résultat ; le mode **Avancé** en accepte plusieurs de chaque.

| Opération | Résultat |
| --- | --- |
| Somme, Moyenne, Médiane, Min, Max | Agrégat d'une colonne |
| Compter les lignes | Nombre de lignes du groupe |
| Compter les lignes distinctes | Nombre de lignes différentes du groupe |
| Toutes les lignes (All Rows) | Une table imbriquée avec toutes les lignes du groupe |

**Compter les valeurs distinctes** et **Percentile** n'existent que dans Power Query Online. Seuls restent les colonnes de regroupement et les résultats : toutes les autres colonnes disparaissent.

```text
Table.Group(
    Sales,
    {"Country", "Channel"},
    {
        {"Total units", each List.Sum([Units]), type number},
        {"Details", each _, type table}
    }
)
```

**Toutes les lignes** répond à « trouver le meilleur produit de chaque pays en gardant son détail ». Ajoutez une colonne personnalisée sur la table imbriquée, puis développez l'enregistrement qu'elle renvoie :

```text
Table.Max([Details], "Units")
```

Regrouper est aussi un moyen de réduire un modèle : les ventes par jour et par produit au lieu des lignes de ticket. Le prix à payer est le détail, qu'aucun rapport ne peut plus afficher.

> **Piège d'examen.** Les agrégats qui ne s'additionnent pas ne peuvent pas être recalculés depuis une table regroupée. La moyenne des moyennes quotidiennes n'est pas la moyenne, et la somme des clients distincts par jour n'est pas le nombre de clients distincts du mois. Si le rapport a besoin de ces valeurs à plusieurs niveaux, gardez le détail et écrivez une mesure.

<!-- section: reshape | objectives: 1.3.4 -->
## Pivoter, dépivoter et transposer

| Transformation | Effet | Demande typique |
| --- | --- | --- |
| **Dépivoter (Unpivot)** | Des colonnes deviennent des lignes : **Attribut** et **Valeur** | « Une colonne par mois » à utiliser sur un axe de temps |
| **Pivoter (Pivot)** | Les valeurs d'une colonne deviennent des colonnes, avec une agrégation | « Une ligne par propriété » à transformer en une ligne par produit |
| **Transposer (Transpose)** | Les lignes deviennent des colonnes et inversement | Table enregistrée dans l'autre sens |

Un budget Excel avec les colonnes `Product`, `Jan`, `Feb`, `Mar` ne peut pas être filtré par mois. Une fois dépivoté, il a les colonnes `Product`, `Attribut` et `Valeur`, renommées `Month` et `Budget`. Trois commandes donnent le même résultat aujourd'hui et un résultat différent après une actualisation :

| Commande | Vous sélectionnez | Une nouvelle colonne `Apr` apparaît |
| --- | --- | --- |
| **Dépivoter les autres colonnes (Unpivot Other Columns)** | Les colonnes à **garder** (`Product`) | Elle est dépivotée |
| **Dépivoter les colonnes (Unpivot Columns)** | Les colonnes de mois | Elle est dépivotée aussi |
| **Dépivoter uniquement les colonnes sélectionnées (Unpivot Only Selected Columns)** | Les colonnes de mois | Elle reste une colonne à part |

```text
Table.UnpivotOtherColumns(Budget, {"Product"}, "Month", "Budget")
```

Pour **pivoter**, sélectionnez la colonne dont les valeurs deviennent les en-têtes, puis **Pivoter la colonne**, et choisissez la colonne de valeurs. L'agrégation par défaut est Somme pour les nombres. Pour du texte, ouvrez les options avancées et sélectionnez **Ne pas agréger (Don't Aggregate)**.

> **Piège d'examen.** Avec **Ne pas agréger**, l'erreur "There were too many elements in the enumeration to complete the operation" signifie que plusieurs lignes existent pour la même combinaison de ligne et de colonne. Choisissez une agrégation, ou ajoutez une colonne qui rend chaque ligne distincte (un index dans le groupe).

**Transposer** perd les en-têtes de colonnes et nomme les nouvelles colonnes `Column1`, `Column2`... Pour garder les en-têtes, sélectionnez d'abord **Utiliser les en-têtes comme première ligne**, transposez, puis **Utiliser la première ligne pour les en-têtes**.

Une question d'ordre classique est un tableau Excel avec **deux lignes d'en-tête**, l'année dans des cellules fusionnées et le trimestre en dessous :

1. Vérifiez que les deux lignes d'en-tête sont des lignes de données (**Utiliser les en-têtes comme première ligne** si nécessaire).
2. **Transposer** : les deux lignes d'en-tête deviennent deux colonnes.
3. **Remplir > Bas** sur la colonne de l'année.
4. **Fusionner** les colonnes de l'année et du trimestre, avec un séparateur.
5. **Transposer** de nouveau.
6. **Utiliser la première ligne pour les en-têtes**.
7. **Dépivoter les autres colonnes**, en gardant la région.
8. **Fractionner** la colonne Attribut par le séparateur en Année et Trimestre, puis définir les types.

<!-- section: semi-structured | objectives: 1.3.5 -->
## Convertir des données semi-structurées en table

Les fichiers JSON et XML et les réponses d'API contiennent des valeurs imbriquées. Power Query les affiche sous forme de liens, et chaque sorte a son action :

| Valeur dans la cellule | Signification | Action |
| --- | --- | --- |
| **Record** (enregistrement) | Un objet avec des champs nommés | Développer : les champs deviennent des **colonnes** |
| **List** (liste) | Plusieurs valeurs à la suite | **Vers la table (To Table)**, ou **Développer sur de nouvelles lignes (Expand to New Rows)** : les éléments deviennent des **lignes** |
| **Table** | Table imbriquée | Développer : choisir les colonnes |
| **Binary** (binaire) | Contenu d'un fichier | Combiner des fichiers, ou l'ouvrir avec le bon connecteur |

Le connecteur **JSON** détecte les tables et aplatit automatiquement les fichiers simples. Quand le résultat est encore une liste d'enregistrements, l'ordre manuel est :

1. **Vers la table** convertit la liste en une colonne d'enregistrements.
2. L'icône de **développement** de la colonne liste les champs : ne sélectionnez que ceux qui sont utiles, et décochez **Utiliser le nom de la colonne d'origine comme préfixe** si les noms sont déjà clairs.
3. Pour un champ qui contient une liste, **Développer sur de nouvelles lignes**.
4. Définissez les types de données : les colonnes développées sont souvent en **Any**.

```text
let
    Source = Json.Document(File.Contents("C:\Data\orders.json")),
    OrdersTable = Table.FromList(Source, Splitter.SplitByNothing(), {"Order"}),
    ExpandedOrder = Table.ExpandRecordColumn(OrdersTable, "Order", {"id", "customer", "lines"}),
    ExpandedLines = Table.ExpandListColumn(ExpandedOrder, "lines")
in
    ExpandedLines
```

Cas particuliers :

- **Du texte JSON dans une colonne de base de données** : **Transformer > Analyser (Parse) > JSON** transforme chaque texte en enregistrement ; développez-le ensuite. Le même menu analyse du XML en tables.
- **Un fichier JSON Lines** (un objet par ligne) : le connecteur JSON le refuse. Lisez-le comme des lignes de texte, analysez chaque ligne en JSON, puis développez.
- **De nombreux fichiers de même structure** : utilisez le connecteur Dossier et **Combiner des fichiers**. Modifiez les étapes dans la requête **Transformer l'exemple de fichier (Transform Sample File)** : elles s'appliquent à tous les fichiers.
- **Une page web ou un texte sans table claire** : extrayez la table **à l'aide d'exemples**, en saisissant quelques-unes des valeurs attendues.

> **Piège d'examen.** Développer une liste sur de nouvelles lignes répète les colonnes de la commande sur chaque ligne. Si `Freight` appartient à la commande, sa somme est multipliée par le nombre de lignes. Gardez deux tables : les commandes, une ligne par commande, et les lignes de commande, reliées par la clé de la commande.

<!-- section: key-points -->
## Points clés

- Nombre décimal fixe pour l'argent, Texte pour les codes qui commencent par des zéros, Date plutôt que Date/Heure quand l'heure ne sert pas.
- Pour les fichiers, le type est deviné d'après les 200 premières lignes ; **Utiliser les paramètres régionaux** prend ceux du fichier source.
- Ajouter une colonne crée, Transformer remplace. Les clauses conditionnelles se lisent de haut en bas.
- Fractionnez en lignes pour plusieurs valeurs dans une cellule ; au délimiteur le plus à gauche pour garder le reste entier.
- Regrouper par ne garde que les colonnes de regroupement et les résultats ; Toutes les lignes garde le détail dans une table imbriquée.
- Dépivoter les autres colonnes s'adapte aux nouvelles colonnes de mois ; Dépivoter uniquement les colonnes sélectionnées les ignore.
- Pivoter sans agrégation exige une seule valeur par combinaison ; Transposer perd les en-têtes, sauf si vous les rétrogradez d'abord.
- Record donne des colonnes, List donne des lignes.
