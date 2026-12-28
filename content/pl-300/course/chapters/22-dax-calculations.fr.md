Les questions DAX montrent une courte mesure à lire, compléter ou corriger. La compétence attendue est de savoir dans quel contexte de filtre une expression s'exécute, et quelle fonction modifie ce contexte. Les exemples utilisent `Sales`, `Inventory`, `Product`, `Customer` et une table `Date` marquée comme table de dates.

<!-- section: aggregation-measures | objectives: 2.2.1 -->
## Créer des mesures d'agrégation individuelles

Une mesure renvoie une valeur pour le **contexte de filtre** (filter context) actuel : les segments, les filtres, et les en-têtes de ligne et de colonne du visuel.

```text
Total Sales = SUM ( Sales[SalesAmount] )
Orders = DISTINCTCOUNT ( Sales[OrderNumber] )
Sales Lines = COUNTROWS ( Sales )
Average Price = AVERAGE ( Sales[UnitPrice] )
Revenue = SUMX ( Sales, Sales[Quantity] * Sales[UnitPrice] )
Margin % = DIVIDE ( [Total Sales] - [Total Cost], [Total Sales] )
```

| Fonction | Ce qu'elle compte ou calcule |
| --- | --- |
| `COUNT ( column )` | Les lignes où la colonne n'est pas vide (nombres, dates, texte) |
| `COUNTA ( column )` | Idem, et accepte aussi TRUE/FALSE |
| `COUNTROWS ( table )` | Les lignes de la table ; le meilleur choix pour compter des lignes |
| `DISTINCTCOUNT ( column )` | Les valeurs distinctes, **valeur vide comprise** |
| `DISTINCTCOUNTNOBLANK ( column )` | Les valeurs distinctes sans la valeur vide |
| `SUMX`, `AVERAGEX`, `MINX`, `MAXX` | Une expression évaluée pour chaque ligne d'une table, puis agrégée |

`DIVIDE` renvoie une valeur vide quand le dénominateur est nul ou vide, ou le troisième argument si vous en donnez un. Dans la plupart des mesures, laissez une valeur vide plutôt que 0 : les visuels masquent les lignes vides, alors qu'un 0 les force à afficher tous les clients ou tous les produits.

> **Piège d'examen.** `SUM ( Sales[Quantity] ) * SUM ( Sales[UnitPrice] )` multiplie deux totaux et donne un résultat faux à tout niveau supérieur à la ligne. Un calcul par ligne exige `SUMX`. De même, le total d'un nombre de valeurs distinctes n'est pas la somme de ses lignes : une commande avec deux catégories compte une seule fois dans le total.

<!-- section: calculate | objectives: 2.2.2 -->
## Utiliser CALCULATE

`CALCULATE ( expression, filter1, filter2... )` évalue une expression dans un contexte de filtre **modifié**. Tous les filtres s'appliquent ensemble (AND).

```text
Blue Sales = CALCULATE ( [Total Sales], 'Product'[Color] = "Blue" )

Blue Sales Kept =
CALCULATE ( [Total Sales], KEEPFILTERS ( 'Product'[Color] = "Blue" ) )

Category Share =
DIVIDE (
    [Total Sales],
    CALCULATE ( [Total Sales], REMOVEFILTERS ( 'Product'[Category] ) )
)

Sales in Large Months =
CALCULATE (
    [Total Sales],
    FILTER ( VALUES ( 'Date'[Year Month] ), [Total Sales] > 100000 )
)
```

| Besoin | Écriture |
| --- | --- |
| Imposer une valeur, quelle que soit la sélection de l'utilisateur sur cette colonne | `column = value` : **remplace** le filtre sur cette colonne |
| Ajouter une condition et garder la sélection de l'utilisateur | `KEEPFILTERS ( ... )` : fait l'intersection |
| Dénominateur d'une part du total | `REMOVEFILTERS ( column or table )`, ou `ALL` |
| Ignorer tous les filtres d'une table sauf une colonne | `ALLEXCEPT ( table, column )` |
| Condition sur une mesure | `FILTER ( VALUES ( column ), [Measure] > x )` |
| Utiliser une relation inactive | `USERELATIONSHIP ( column1, column2 )` |

Dans un visuel de table par couleur, `Blue Sales` affiche le total bleu sur **chaque** ligne, car le filtre de la ligne est remplacé. `Blue Sales Kept` n'affiche une valeur que sur la ligne Blue.

**Transition de contexte** (context transition) : dans un contexte de ligne (une colonne calculée ou un itérateur), `CALCULATE` transforme la ligne actuelle en filtre. Une mesure appelée à cet endroit le fait automatiquement. Sans cela, `SUM ( Sales[SalesAmount] )` dans une colonne calculée de `Customer` renvoie le même total général sur chaque ligne.

> **Piège d'examen.** Un filtre booléen comme `[Total Sales] > 100000` renvoie une erreur, car il ne peut pas référencer une mesure. Utilisez `FILTER`, sur les valeurs d'une colonne plutôt que sur une table entière.

<!-- section: time-intelligence | objectives: 2.2.3 -->
## Mettre en œuvre des mesures d'intelligence temporelle

Les fonctions d'intelligence temporelle (time intelligence) classiques ont besoin d'une table de dates contiguë et marquée, et prennent sa colonne de date en argument.

```text
Sales YTD = TOTALYTD ( [Total Sales], 'Date'[Date] )
Sales FYTD = TOTALYTD ( [Total Sales], 'Date'[Date], "6/30" )
Sales PY = CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )

Sales YoY % =
VAR PriorYear = [Sales PY]
RETURN
    DIVIDE ( [Total Sales] - PriorYear, PriorYear )

Sales Rolling 3M =
CALCULATE (
    [Total Sales],
    DATESINPERIOD ( 'Date'[Date], MAX ( 'Date'[Date] ), -3, MONTH )
)
```

| Exigence | Fonction |
| --- | --- |
| Cumul depuis le début de l'année, du trimestre ou du mois | `TOTALYTD`, `TOTALQTD`, `TOTALMTD`, ou `CALCULATE` avec `DATESYTD`, `DATESQTD`, `DATESMTD` |
| Exercice fiscal qui se termine le 30 juin | Dernier argument de `TOTALYTD` ou `DATESYTD` : `"6/30"` |
| Même période un an plus tôt | `SAMEPERIODLASTYEAR`, équivalent à `DATEADD ( dates, -1, YEAR )` |
| Mêmes jours décalés de n jours, mois, trimestres ou années | `DATEADD` |
| Le mois, le trimestre ou l'année précédents **en entier** | `PARALLELPERIOD`, `PREVIOUSMONTH`, `PREVIOUSQUARTER`, `PREVIOUSYEAR` |
| Les n derniers mois jusqu'à une date | `DATESINPERIOD` |

> **Piège d'examen.** Si la sélection va du 10 au 21 juin, `DATEADD ( 'Date'[Date], 1, MONTH )` renvoie du 10 au 21 juillet, mais `PARALLELPERIOD ( 'Date'[Date], 1, MONTH )` renvoie tout le mois de juillet. « Comparer avec le mois précédent complet », c'est `PARALLELPERIOD` ou `PREVIOUSMONTH`, pas `DATEADD`.

<!-- section: statistical-functions | objectives: 2.2.4 -->
## Utiliser des fonctions statistiques de base

| Exigence | Fonction |
| --- | --- |
| Valeur typique que quelques très grosses commandes ne faussent pas | `MEDIAN` |
| Moyenne arithmétique ; les vides sont ignorés, les zéros comptent | `AVERAGE` |
| Moyenne d'un calcul par client, par jour... | `AVERAGEX ( VALUES ( Customer[CustomerKey] ), [Total Sales] )` |
| Dispersion des valeurs, les données sont un échantillon | `STDEV.S`, `VAR.S` |
| Dispersion des valeurs, les données sont toute la population | `STDEV.P`, `VAR.P` |
| Valeur sous laquelle se trouvent 90 % des livraisons | `PERCENTILE.INC ( Sales[DeliveryDays], 0.9 )` |
| Position d'un produit | `RANKX` |

```text
Product Rank =
RANKX ( ALL ( 'Product'[Product] ), [Total Sales], , DESC, Dense )
```

`RANKX` classe par ordre décroissant par défaut. `Skip` (par défaut) laisse un trou après une égalité (1, 2, 2, 4) ; `Dense` n'en laisse pas (1, 2, 2, 3).

> **Piège d'examen.** Sans `ALL`, `RANKX` ne compare chaque produit qu'à lui-même, car le visuel filtre déjà la table sur un seul produit : tous les rangs valent 1.

<!-- section: semi-additive | objectives: 2.2.5 -->
## Créer des mesures semi-additives

Un niveau de stock ou un solde de compte s'additionne entre produits et magasins, mais **pas entre dates** : le stock de mars n'est pas la somme de ses 31 valeurs quotidiennes. Une mesure **semi-additive** additionne sur les autres dimensions et prend une seule date de la période.

```text
Stock on Last Date =
CALCULATE ( SUM ( Inventory[Quantity] ), LASTDATE ( 'Date'[Date] ) )

Stock Month End =
CLOSINGBALANCEMONTH ( SUM ( Inventory[Quantity] ), 'Date'[Date] )

Last Known Stock =
LASTNONBLANKVALUE ( 'Date'[Date], SUM ( Inventory[Quantity] ) )

Average Daily Stock =
AVERAGEX ( VALUES ( 'Date'[Date] ), CALCULATE ( SUM ( Inventory[Quantity] ) ) )
```

| Exigence | Fonction |
| --- | --- |
| Valeur à la dernière date de la période | `LASTDATE` dans `CALCULATE` |
| Valeur à la fin ou au début du mois, du trimestre ou de l'année | `CLOSINGBALANCEMONTH`, `OPENINGBALANCEMONTH` et leurs versions QUARTER et YEAR |
| Dernière date qui a des données (pas d'inventaire le week-end, mois en cours) | `LASTNONBLANKVALUE`, ou `LASTNONBLANK` dans `CALCULATE` |
| Niveau moyen sur la période | `AVERAGEX` sur les dates |

> **Piège d'examen.** `LASTDATE ( 'Date'[Date] )` renvoie la dernière date de la **table de dates** dans le contexte. Si le stock n'a pas été compté ce jour-là, la mesure est vide. « La valeur disponible la plus récente » oriente vers `LASTNONBLANKVALUE`.

<!-- section: quick-measures | objectives: 2.2.6 -->
## Créer une mesure rapide

Une **mesure rapide** (quick measure) écrit le DAX à votre place. Cliquez avec le bouton droit sur un champ du volet **Données** (ou sur une valeur d'un visuel), sélectionnez **Nouvelle mesure rapide**, choisissez un calcul, puis faites glisser les champs.

| Catégorie | Exemples |
| --- | --- |
| Agrégat par catégorie | Moyenne, variance, maximum, minimum, moyenne pondérée par catégorie |
| Filtres | Valeur filtrée, différence par rapport à la valeur filtrée, ventes provenant de nouveaux clients |
| Intelligence temporelle | Total cumulé annuel, variation d'une année sur l'autre, moyenne mobile |
| Totaux | Total cumulé, total pour la catégorie (filtres appliqués ou non) |
| Opérations mathématiques | Division, différence en pourcentage, coefficient de corrélation |
| Texte | Évaluation par étoiles, liste concaténée de valeurs |

Le résultat est une mesure de modèle ordinaire : vous pouvez lire et modifier sa formule, la renommer et l'utiliser dans n'importe quel visuel. Limites : il faut pouvoir modifier le modèle, et les mesures rapides d'intelligence temporelle ne sont pas disponibles en mode **DirectQuery**.

> **Conseil d'examen.** « Avec le moins d'effort » ou « sans écrire de DAX », pour un total cumulé ou une variation d'une année sur l'autre, oriente vers une mesure rapide.

<!-- section: calculated-tables-columns | objectives: 2.2.7 -->
## Créer des tables ou des colonnes calculées

**Nouvelle colonne** ajoute une colonne, évaluée ligne par ligne. **Nouvelle table** accepte toute expression qui renvoie une table.

```text
Price Band =
SWITCH (
    TRUE (),
    'Product'[ListPrice] < 50, "Low",
    'Product'[ListPrice] < 500, "Medium",
    "High"
)

Line Category = RELATED ( 'Product'[Category] )

Customer Class =
IF ( CALCULATE ( SUM ( Sales[SalesAmount] ) ) < 2500, "Low", "High" )

All Employees = UNION ( 'Employees North', 'Employees South' )

Sold Products = DISTINCT ( Sales[ProductKey] )

Monthly Sales =
SUMMARIZECOLUMNS ( 'Date'[Year], 'Date'[Month], "Sales", [Total Sales] )
```

- `RELATED` va du côté « plusieurs » vers le côté « un » : une colonne de `Sales` lit `Product`. `RELATEDTABLE` va dans l'autre sens et renvoie des lignes : `COUNTROWS ( RELATEDTABLE ( Sales ) )` dans `Product`.
- `UNION` combine les colonnes par position, alors que l'ajout de requêtes de Power Query se base sur les noms.
- Les tables et colonnes calculées sont recalculées à l'actualisation. Elles occupent de la place dans le modèle et ne réagissent pas aux segments.

> **Piège d'examen.** Dans une colonne calculée, `Sales[Quantity] * Sales[UnitPrice]` fonctionne car il existe une ligne actuelle. La même formule dans une mesure renvoie une erreur : une mesure n'a pas de contexte de ligne, il faut donc `SUMX`.

<!-- section: calculation-groups | objectives: 2.2.8 -->
## Créer des groupes de calcul

Un **groupe de calcul** (calculation group) applique la même logique à n'importe quelle mesure : avec 20 mesures et les variantes YTD, PY et YoY, 3 éléments de calcul remplacent 60 mesures. Dans la vue Modèle, sélectionnez **Groupe de calcul**, acceptez **Décourager les mesures implicites**, et écrivez un **élément de calcul** (calculation item) par variante. `SELECTEDMEASURE ()` représente la mesure du visuel.

```text
Current = SELECTEDMEASURE ()
YTD = CALCULATE ( SELECTEDMEASURE (), DATESYTD ( 'Date'[Date] ) )
PY = CALCULATE ( SELECTEDMEASURE (), SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
```

- Dans un rapport, placez la colonne du groupe de calcul sur les colonnes d'une matrice, ou dans un segment.
- Un élément peut servir dans une mesure : `CALCULATE ( [Orders], 'Time Intelligence'[Time Calculation] = "YTD" )`.
- Pour afficher un élément en pourcentage, activez sa **Chaîne de format dynamique** (Dynamic format string) et saisissez `"#,##0.00%"`.
- Avec plusieurs groupes, la propriété de **priorité** (precedence) décide de l'ordre : la plus élevée est l'expression extérieure. Pour une mesure qui vaut 10, « plus 2 » (priorité 100) et « fois 2 » (priorité 200) donnent (10 + 2) × 2 = 24.

> **Piège d'examen.** Les éléments de calcul ne s'appliquent qu'aux mesures **explicites**. Après la création d'un groupe, les auteurs ne peuvent plus déposer une colonne numérique comme valeur dans un visuel : il leur faut une mesure. Les mesures implicites déjà présentes dans des visuels continuent de fonctionner, sans les éléments de calcul.

<!-- section: key-points -->
## Points clés

- Les calculs par ligne utilisent `SUMX` ; les ratios sûrs, `DIVIDE` ; les nombres de lignes, `COUNTROWS`.
- `CALCULATE` remplace le filtre sur la même colonne ; `KEEPFILTERS` fait l'intersection ; `REMOVEFILTERS` donne le dénominateur.
- `DATEADD` décale la sélection ; `PARALLELPERIOD` renvoie des périodes complètes ; la fin d'exercice est un argument de `TOTALYTD`.
- Soldes : `LASTDATE`, `CLOSINGBALANCEMONTH`, ou `LASTNONBLANKVALUE` quand le dernier jour n'a pas de données.
- Mesure rapide = DAX généré depuis une boîte de dialogue ; groupe de calcul = une logique pour beaucoup de mesures explicites.
