Un bon modèle donne des totaux exacts et reste facile à utiliser pour les auteurs de rapports. Les questions d'examen montrent quelques tables et un résultat faux, ou une exigence comme « analyser par date de commande et par date d'expédition », et demandent quelle propriété, quel paramètre de relation ou quelle table modifier.

<!-- section: table-column-properties | objectives: 2.1.1 -->
## Configurer les propriétés des tables et des colonnes

Les propriétés se règlent dans le volet **Propriétés** de la vue Modèle, ou dans les rubans **Outils de colonne** et **Outils de table**. Dans la vue Modèle, maintenez **Ctrl** pour sélectionner plusieurs objets et modifier une propriété commune en une fois.

| Exigence | Propriété |
| --- | --- |
| Les mois apparaissent dans l'ordre août, avril, décembre | **Trier par colonne** (Sort by column) : trier `Month` par `Month Number` |
| `Year`, `Unit Price` ou `Customer ID` est additionné dans les visuels | **Résumé** (Summarization, Summarize by) : **Ne pas résumer**, ou Moyenne pour un taux |
| Une carte place « CA » au Canada au lieu de la Californie | **Catégorie de données** (Data category) : État ou province |
| Les clés et les colonnes techniques encombrent le volet **Données** | **Est masqué** (Is hidden) : Oui |
| Les auteurs ne savent pas ce que signifie un champ | **Description**, affichée en info-bulle dans le volet **Données** |
| 60 mesures dans une seule longue liste | **Dossier d'affichage** (Display folder) ; `Finance\Currencies` crée un sous-dossier, `;` place le champ dans deux dossiers |
| L'actualisation doit échouer s'il manque une clé | **Is nullable** (accepte les valeurs Null) : Non |
| Afficher les montants avec un symbole monétaire ou en pourcentage | **Format** (la valeur stockée ne change pas) |

À retenir :

- Trier par colonne exige **une seule** valeur de tri pour chaque valeur de la colonne triée. `January` peut être trié par `1`, mais pas par `202601`, `202701`..., ce qui renvoie une erreur. Pour trier `Jan 2026`, utilisez une colonne comme `202601`.
- Une colonne numérique avec le symbole ∑ crée une **mesure implicite** quand on la dépose dans un visuel. Les **mesures explicites** sont écrites en DAX. La propriété de modèle **Décourager les mesures implicites** (Discourage implicit measures) retire le symbole et oblige les auteurs à utiliser des mesures.
- Une table qui ne contient que des mesures : créez-la avec **Entrer des données**, déplacez-y les mesures, puis masquez son unique colonne.

> **Piège d'examen.** Masquer une colonne n'est pas une mesure de sécurité. Une colonne masquée reste utilisable dans les mesures, les relations et les requêtes sur le modèle. Pour restreindre les lignes, utilisez la sécurité au niveau des lignes (RLS).

<!-- section: role-playing-dimensions | objectives: 2.1.2 -->
## Implémenter des dimensions de jeu de rôle

Une **dimension de jeu de rôle** (role-playing dimension) filtre les mêmes faits de plusieurs façons : une table de dates pour la date de commande, d'expédition et de livraison ; une table d'aéroports pour le départ et l'arrivée. Deux tables ne peuvent avoir qu'**une seule relation active**. Les autres sont inactives (ligne en pointillés) et ne filtrent rien par défaut.

| | Une dimension, des relations inactives | Une table de dimension par rôle |
| --- | --- | --- |
| Conception | `Date` active sur `OrderDate`, inactive sur `ShipDate` | `Date` et `Ship Date`, chacune avec une relation active |
| Mesures | Une mesure de plus par rôle, avec `USERELATIONSHIP` | La même mesure fonctionne pour tous les rôles |
| Date de commande et date d'expédition dans le même visuel | Impossible comme filtres distincts | Possible |
| Taille du modèle | Plus petite | Un peu plus grande |
| À choisir quand | Peu de mesures utilisent le second rôle | Les utilisateurs filtrent ou regroupent par les deux rôles à la fois, ou la RLS doit s'appliquer à travers le rôle |

```text
Orders Shipped =
CALCULATE (
    COUNTROWS ( Sales ),
    USERELATIONSHIP ( Sales[ShipDate], 'Date'[Date] )
)
```

Pour créer la seconde table, utilisez une table calculée dans un modèle Import, ou une requête qui référence la première :

```text
Ship Date = 'Date'
```

Créez ensuite la relation active et renommez les colonnes (`Ship Year`, `Ship Month`), pour que les titres des visuels restent clairs. La copie ne contient que les colonnes : les formats, les descriptions et les hiérarchies sont à redéfinir.

> **Piège d'examen.** `USERELATIONSHIP` ne crée pas de relation. La relation inactive doit déjà exister dans le modèle, sinon la mesure renvoie une erreur. De plus, les filtres de sécurité au niveau des lignes ne passent que par les relations **actives**.

<!-- section: relationships | objectives: 2.1.3 -->
## Définir la cardinalité et la direction du filtrage croisé

Power BI Desktop détecte les relations au chargement des données, surtout d'après les noms de colonnes, et propose une cardinalité d'après les valeurs actuelles. Vérifiez le résultat : une colonne unique aujourd'hui ne le sera peut-être plus demain.

| Cardinalité | Usage | Directions possibles |
| --- | --- | --- |
| Plusieurs-à-un / un-à-plusieurs | Le cas normal : clé de dimension (unique) vers clé de fait | À sens unique ou Les deux |
| Un-à-un | Deux tables avec la même clé unique. En général, mieux vaut les fusionner en une table dans Power Query | Les deux uniquement |
| Plusieurs-à-plusieurs | Aucune des deux colonnes n'est unique, par exemple des objectifs stockés par catégorie de produit | À sens unique (dans un sens ou dans l'autre) ou Les deux |

La direction **À sens unique** (Single) signifie que les filtres vont du côté « un » vers le côté « plusieurs » : `Product` filtre `Sales`. **Les deux** (Both) permet aussi à `Sales` de filtrer `Product`. Préférez À sens unique : les relations bidirectionnelles ralentissent les requêtes et peuvent créer des chemins de filtre ambigus.

| Exigence | Réponse |
| --- | --- |
| Filtrer les faits par les attributs d'une dimension | Plusieurs-à-un, À sens unique |
| Un client a plusieurs comptes, un compte plusieurs clients | Table de pont (bridging table) avec deux relations un-à-plusieurs, dont une réglée sur Les deux |
| Un segment ne doit montrer que les produits qui ont des ventes | Garder À sens unique ; ajouter au segment un filtre au niveau du visuel : `[Total Quantity]` n'est pas vide |
| Une seule mesure doit compter les pays qui ont acheté un produit | `CROSSFILTER ( ..., BOTH )` dans cette mesure |
| Erreur indiquant qu'une des colonnes doit avoir des valeurs uniques | Supprimer les doublons de la clé de dimension, ou ajouter une table des clés distinctes |
| Le même total répété sur chaque ligne d'un visuel | Le filtre n'atteint pas la table de faits : relation absente, inactive ou dans le mauvais sens |

```text
Different Countries Sold =
CALCULATE (
    DISTINCTCOUNT ( Customer[Country] ),
    CROSSFILTER ( Customer[CustomerKey], Sales[CustomerKey], BOTH )
)
```

Une relation n'impose pas l'intégrité des données. Si `Sales` contient un `ProductID` qui n'existe pas dans `Product`, ces ventes apparaissent sous **(Vide)** : corrigez la dimension au lieu de masquer la ligne. Avec une relation plusieurs-à-plusieurs, aucune ligne vide n'est ajoutée : un regroupement par la dimension laisse donc ces ventes de côté sans avertissement, et `RELATED` n'est pas utilisable.

> **Piège d'examen.** « Régler la direction du filtrage croisé sur Les deux » est souvent une mauvaise option qui fonctionnerait mais ralentit le modèle. Ne la choisissez que pour une table de pont ; pour un segment ou une seule mesure, un filtre de visuel ou `CROSSFILTER` est la meilleure réponse.

<!-- section: date-table | objectives: 2.1.4 -->
## Créer une table de dates commune

Une **table de dates commune** (common date table) filtre toutes les tables de faits à la fois : ventes, budget et stock partagent la même année et le même mois. Ses exigences :

- une colonne de type **Date** ou **Date/heure**, avec des valeurs uniques et sans vide ;
- aucune date manquante entre la première et la dernière ;
- des années complètes (civiles ou fiscales) ;
- si la colonne est de type Date/heure, la même heure sur chaque ligne.

| Méthode | Quand |
| --- | --- |
| Table de la source | L'entrepôt de données a déjà une dimension de dates ; aussi pour les modèles DirectQuery |
| Power Query, ou un flux de données partagé | Une seule définition pour plusieurs modèles |
| `CALENDAR ( start, end )` | Vous choisissez la plage |
| `CALENDARAUTO ( [month] )` | La plage couvre toutes les dates du modèle, en années complètes ; le paramètre est le dernier mois de l'exercice |
| Date/heure automatique (Auto date/time) | Exploration rapide uniquement |

```text
Date =
ADDCOLUMNS (
    CALENDARAUTO (),
    "Year", YEAR ( [Date] ),
    "Month Number", MONTH ( [Date] ),
    "Month", FORMAT ( [Date], "mmmm" )
)
```

Ensuite : **Marquer comme table de dates** (Mark as date table) en sélectionnant la colonne de date, trier `Month` par `Month Number`, relier la colonne de date à chaque table de faits, et masquer les colonnes de date des faits.

La **date/heure automatique** crée une table masquée pour chaque colonne de date. Elle est activée par défaut, n'utilise que des années civiles, ne permet pas de filtrer deux tables de faits avec une seule sélection et augmente la taille du modèle. Désactivez-la dans **Options** > **Chargement des données** dès que vous avez une table de dates.

> **Piège d'examen.** Le marquage est obligatoire pour les fonctions d'intelligence temporelle classiques quand la relation utilise une clé en nombre entier comme `20261231`. Si une mesure d'intelligence temporelle renvoie des valeurs fausses avec une telle clé, marquez la table de dates. Le marquage supprime aussi les hiérarchies de dates automatiques : les visuels qui les utilisent sont à corriger.

Learn recommande désormais l'**intelligence temporelle basée sur le calendrier** (calendar-based time intelligence), qui prend en charge les calendriers 4-4-5 et autres, mais la fonctionnalité est encore en préversion.

<!-- section: calculated-columns-tables | objectives: 2.1.5 -->
## Choisir des colonnes calculées et des tables calculées

| | Colonne Power Query | Colonne calculée | Table calculée | Mesure |
| --- | --- | --- | --- | --- |
| Langage | M | DAX | DAX | DAX |
| Calcul | À l'actualisation, avant le chargement | À l'actualisation, après le chargement | À l'actualisation, après le chargement | Quand un visuel la demande |
| Stockée dans le modèle | Oui | Oui | Oui | Non |
| Réagit aux segments | Non | Non | Non | Oui |
| Utilisable dans un segment, sur un axe ou dans une relation | Oui | Oui | Oui | Non |

| Exigence | Réponse |
| --- | --- |
| Segment sur des tranches de prix (Low, Medium, High) calculées pour chaque ligne | Colonne, dans Power Query si la source contient le nécessaire |
| Classer chaque client d'après le total de ses ventes | Colonne calculée : il faut la relation et une agrégation |
| Ratio qui doit être juste à chaque niveau d'une matrice | Mesure |
| Copie de `Date` pour un second rôle | Table calculée |
| Table de dates quand aucune source n'en fournit | Table calculée |
| Union, ou liste de valeurs distinctes, de tables déjà chargées | Table calculée |
| Regroupement statique disponible pour plusieurs modèles | Power Query, ou la source |

Préférez Power Query à une colonne calculée quand les deux peuvent faire le travail : les colonnes calculées se compressent en général moins bien et allongent l'actualisation.

> **Piège d'examen.** Une colonne calculée ne réagit pas aux filtres de l'utilisateur, car ses valeurs sont calculées à l'actualisation. « Le pourcentage doit changer avec le segment » signifie toujours une mesure. « Les utilisateurs doivent pouvoir segmenter selon le résultat » signifie toujours une colonne.

<!-- section: key-points -->
## Points clés

- Trier par colonne, Ne pas résumer, Catégorie de données et Est masqué règlent la plupart des problèmes d'affichage sans DAX.
- Une seule relation active entre deux tables : `USERELATIONSHIP` pour quelques mesures, une table par rôle pour des filtres simultanés ou la RLS.
- Plusieurs-à-un À sens unique est le choix par défaut ; Les deux pour les tables de pont ; un-à-un est toujours Les deux.
- Table de dates : dates uniques et contiguës en années complètes, marquée comme table de dates, partagée par tous les faits.
- Les colonnes sont calculées à l'actualisation et s'utilisent dans les segments ; les mesures sont calculées à la requête et y réagissent.
