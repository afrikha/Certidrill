Un rapport lent a l'une de ces trois causes : le modèle contient trop de données, une mesure ou une relation est coûteuse, ou la page demande trop de choses à la fois. L'examen attend que vous réduisiez d'abord le modèle, puis que vous mesuriez avant de modifier quoi que ce soit.

<!-- section: remove-rows-columns | objectives: 2.3.1 -->
## Supprimer les lignes et les colonnes inutiles

Un modèle Import est compressé colonne par colonne. Les colonnes qui ont **beaucoup de valeurs différentes** (forte cardinalité) prennent le plus de place : identifiants, texte libre, horodatages. Un modèle plus petit s'actualise plus vite, consomme moins de mémoire de la capacité et répond plus vite. En capacité partagée (Pro), un modèle est limité à 1 Go.

Une colonne n'est utile que si elle sert aux **rapports** (affichée, filtrée, regroupée ou synthétisée) ou à la **structure du modèle** (relation, calcul, tri, rôle de sécurité). Supprimez les autres dans Power Query : il est facile de rajouter une colonne plus tard, et plus difficile d'en retirer une quand des rapports l'utilisent.

| Constat | Action |
| --- | --- |
| GUID de ligne, commentaires ou horodatage de dernière modification qu'aucun rapport n'utilise | Supprimer la colonne (**filtrage vertical**) |
| Dix ans de ventes, rapports sur les trois dernières années | Filtrer les lignes par date dans Power Query, avec un paramètre ou une période relative (**filtrage horizontal**) |
| Un modèle pour une région, source avec toutes les régions | Filtrer par entité, avec un paramètre |
| `OrderDateTime`, rapports par jour | Passer au type Date, ou séparer en une colonne de date et une colonne d'heure |
| Numéro de commande `SO123456` | Retirer le préfixe `SO`, passer en nombre entier, régler **Ne pas résumer** |
| Colonnes calculées en DAX que Power Query pourrait calculer | Les déplacer dans Power Query, ou dans la source |
| Requêtes intermédiaires chargées comme des tables | Désélectionner **Activer le chargement** |
| Tables de dates masquées pour chaque colonne de date qui n'est pas du côté « plusieurs » d'une relation | Désactiver la **date/heure automatique**, utiliser une seule table de dates |

Les nombres entiers sont préférables au texte : ils peuvent être stockés avec l'**encodage par valeur** (value encoding), alors que le texte demande toujours un dictionnaire (**encodage par hachage**, hash encoding), qui coûte de la mémoire et une recherche à chaque requête.

Pour trouver les candidates, utilisez **Afficher les statistiques des colonnes** (Show column statistics) dans les requêtes rapides de la vue de requête DAX : vous obtenez le nombre de valeurs distinctes, le minimum et le maximum de chaque colonne.

> **Piège d'examen.** Masquer une colonne ou une table dans le modèle ne réduit pas sa taille, et un filtre dans le rapport non plus. Seul ce qui n'est pas chargé est économisé : supprimez les colonnes et filtrez les lignes dans Power Query, avant le chargement.

> **Piège d'examen.** Avant de supprimer une colonne, vérifiez les relations, les mesures, les rôles de sécurité au niveau des lignes et les réglages **Trier par colonne**. `Month Number` n'apparaît dans aucun visuel, mais la supprimer casse l'ordre des mois.

<!-- section: performance-analyzer | objectives: 2.3.2 -->
## Trouver les visuels lents avec l'Analyseur de performances

L'**Analyseur de performances** (Performance Analyzer) enregistre le temps que prend chaque visuel de la page. Dans Power BI Desktop, il est dans le ruban **Optimiser**. Il est aussi disponible dans le service Power BI, quand vous modifiez un rapport, depuis le menu **Affichage**.

1. Ouvrez le volet et sélectionnez **Démarrer l'enregistrement**.
2. Sélectionnez **Actualiser les visuels**, ou interagissez avec la page : changez un segment, appliquez un filtre.
3. Repérez les visuels les plus lents et développez-les.
4. Sélectionnez **Copier la requête**, ou **Exécuter dans la vue de requête DAX** (Desktop uniquement).
5. Sélectionnez **Arrêter**, puis **Exporter** pour garder les résultats dans un fichier `.json`.

| Durée dominante | Signification | Que faire |
| --- | --- | --- |
| **Requête DAX** (DAX query) | Le modèle met du temps à répondre | Améliorer la mesure, les relations ou la taille du modèle |
| **Requête directe** (Direct query) | La source externe met du temps (tables DirectQuery) | Optimiser la source, utiliser Import, ou réduire les requêtes |
| **Affichage visuel** (Visual display) | Le visuel met du temps à se dessiner, images et géocodage compris | Moins de points de données, un filtre Top N, un autre visuel |
| **Autre** (Other) | Préparation, ou attente des autres visuels | Moins de visuels sur la page |

Pour réduire le nombre de requêtes, utilisez les présélections du ruban **Optimiser**. **Réduction des requêtes** désactive la mise en surbrillance croisée et le filtrage croisé, et ajoute un bouton **Appliquer** au volet de filtre : elle est faite pour DirectQuery. **Interactivité** est le réglage par défaut et convient à Import. **Interrompre les visuels** arrête les requêtes pendant que vous modifiez la page. Déplacez les détails dans une page d'extraction (drillthrough) ou une page d'info-bulle, pour qu'ils ne soient interrogés qu'à la demande.

> **Piège d'examen.** Si **Autre** domine, réécrire le DAX ne change rien : le visuel attend son tour. La réponse est de réduire le nombre de visuels. Si **Affichage visuel** domine, le DAX n'est pas en cause non plus.

<!-- section: dax-query-view | objectives: 2.3.2 -->
## Analyser les mesures et les relations dans la vue de requête DAX

La **vue de requête DAX** (DAX query view) exécute des requêtes sur le modèle sans créer de visuel. Une requête exige `EVALUATE`, qui renvoie une table ; `DEFINE` est facultatif et crée des mesures qui n'existent que dans la requête. Vous pouvez comparer deux versions d'une mesure avant de toucher au modèle :

```text
DEFINE
    MEASURE Sales[Growth New] =
        VAR PriorYear = CALCULATE ( [Total Sales], SAMEPERIODLASTYEAR ( 'Date'[Date] ) )
        RETURN
            DIVIDE ( [Total Sales] - PriorYear, PriorYear )
EVALUATE
SUMMARIZECOLUMNS (
    'Product'[Category],
    "Current version", [Growth],
    "New version", [Growth New]
)
ORDER BY 'Product'[Category]
```

Si les résultats concordent, sélectionnez **Mettre à jour le modèle : Remplacer la mesure** au-dessus de la définition, ou **Mettre à jour le modèle avec les modifications**.

| Requête rapide (menu contextuel du volet **Données**) | Usage |
| --- | --- |
| **Évaluer** | Résultat d'une mesure |
| **Définir avec des références et évaluer** | Formule de la mesure et de toutes les mesures qu'elle appelle |
| **Afficher les 100 premières lignes**, **Afficher les statistiques des colonnes** | Contenu et cardinalité d'une table |
| **Définir toutes les mesures dans le modèle** | Lire ou rechercher toutes les formules |

Ce qu'il faut chercher :

| Écriture coûteuse | Mieux |
| --- | --- |
| La même expression évaluée deux fois | Une variable (`VAR`), évaluée une seule fois |
| `FILTER ( 'Product', 'Product'[Color] = "Red" )` dans `CALCULATE` | Filtre booléen : `'Product'[Color] = "Red"`, avec `KEEPFILTERS` pour garder la sélection de l'utilisateur |
| Valeur vide remplacée par 0 dans une mesure | Renvoyer une valeur vide, pour que les visuels n'affichent pas toutes les combinaisons |
| `IFERROR` ou `ISERROR` | `DIVIDE`, ou des données nettoyées dans Power Query |
| Relation avec la direction Les deux | À sens unique, et `CROSSFILTER` dans la seule mesure qui en a besoin |
| Relation plusieurs-à-plusieurs | Un-à-plusieurs, à travers une dimension ou une table de pont |
| Chaîne de tables en flocon | Une seule dimension aplatie |

Les relations un-à-plusieurs sont les plus rapides. Viennent ensuite les conceptions plusieurs-à-plusieurs avec une table de pont, puis les relations de cardinalité plusieurs-à-plusieurs.

> **Conseil d'examen.** Les outils se complètent : l'Analyseur de performances dit **quel** visuel est lent et donne sa requête ; la vue de requête DAX permet d'exécuter cette requête, de modifier la mesure et de vérifier le résultat.

<!-- section: reduce-granularity | objectives: 2.3.3 -->
## Réduire la granularité

Quand personne ne lit le détail, chargez des données **synthétisées** : c'est souvent la réduction la plus efficace. Dans Power Query, utilisez **Regrouper par** (Group by) sur la requête de faits, avec les clés de dimension comme colonnes de regroupement et des agrégations pour les valeurs.

| Granularité de la source | Regroupement | Effet |
| --- | --- | --- |
| Ligne de commande | Date, client, produit | Forte réduction ; le numéro de commande est perdu |
| Ligne de commande | Mois, client, produit | Réduction encore plus forte ; l'analyse par jour est perdue |
| Une mesure de capteur par seconde | Heure et capteur, avec somme, nombre, minimum et maximum | Les secondes sont perdues |

Règles :

- La granularité doit rester au moins aussi fine que l'exigence de rapport **la plus détaillée**. « Rapports par semaine » exclut un chargement par mois.
- Pour une granularité mensuelle, gardez une colonne de **date** avec le premier jour du mois, pour que la relation avec la table de dates fonctionne toujours.
- Chargez ce qui peut encore s'additionner : la somme et le nombre de lignes, plutôt qu'une moyenne. Une moyenne de moyennes est fausse, et un nombre de valeurs distinctes ne se recalcule pas à partir de lignes regroupées.
- Retirer une clé de dimension du regroupement est une autre façon de relever la granularité, si aucun rapport n'utilise cette dimension.

```text
MonthlySales = Table.Group(
    Source,
    {"MonthStart", "ProductID", "StoreID"},
    {
        {"SalesAmount", each List.Sum([SalesAmount]), type number},
        {"OrderLines", each Table.RowCount(_), Int64.Type}
    }
)
```

| Exigence | Réponse |
| --- | --- |
| Tendances par mois, aucun détail nécessaire | Regrouper par mois dans Power Query ou dans la source |
| Tendances par mois, et les lignes de commande à la demande | Table Import synthétisée, plus la table de détails en DirectQuery, affichée dans une page d'extraction |
| Modèle plus petit, tous les détails restent nécessaires | Ne pas changer la granularité : supprimer des colonnes et d'anciennes lignes, optimiser les types |

> **Piège d'examen.** Synthétiser dans un visuel ou dans une mesure ne réduit pas la granularité : toutes les lignes sont déjà dans le modèle. La granularité se réduit avant le chargement, dans Power Query ou dans la source, et le détail perdu ne se retrouve pas dans le rapport.

<!-- section: key-points -->
## Points clés

- Supprimez d'abord les colonnes inutilisées, en commençant par celles qui ont beaucoup de valeurs distinctes ; filtrez ensuite les anciennes lignes ; les deux dans Power Query.
- Masquer n'est pas supprimer : les colonnes masquées occupent toujours de la mémoire.
- Analyseur de performances : Requête DAX = modèle ou mesure ; Affichage visuel = dessin ; Autre = trop de visuels ; Requête directe = source.
- Vue de requête DAX : testez une nouvelle version d'une mesure avec `DEFINE MEASURE`, puis mettez à jour le modèle.
- Variables, filtres booléens, résultats vides et relations un-à-plusieurs à sens unique sont les corrections habituelles.
- Réduisez la granularité avec **Regrouper par**, jamais plus grossièrement que le détail dont les rapports ont besoin, et gardez des valeurs additives.
