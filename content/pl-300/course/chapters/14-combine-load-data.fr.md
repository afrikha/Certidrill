Une fois chaque requête nettoyée, vous décidez des tables que le modèle reçoit : les faits, les dimensions, les clés qui les relient, et les requêtes auxiliaires qui doivent rester en dehors. Les questions d'examen décrivent des tables sources et demandent la bonne commande de combinaison, le type de jointure, la clé ou le paramètre de chargement.

<!-- section: facts-dimensions | objectives: 1.3.6 -->
## Créer des tables de faits et des tables de dimension

Un schéma en étoile (star schema) sépare ce que l'on compte de ce qui sert à filtrer :

| | Table de faits | Table de dimension |
| --- | --- | --- |
| Contient | Des événements ou observations : commandes, soldes de stock, taux de change | Des entités métier : produits, clients, magasins, dates |
| Colonnes | Clés de dimension et valeurs numériques | Une clé unique et des attributs descriptifs |
| Rôle dans un visuel | Synthétiser | Filtrer et regrouper |
| Lignes | Nombreuses, en croissance | Relativement peu |
| Côté de la relation | Plusieurs | Un |

Aucune propriété ne marque une table comme fait ou dimension : c'est la cardinalité de la relation qui le détermine. Les valeurs des clés de dimension fixent la **granularité** (grain) de la table de faits. Une table d'objectifs dont la colonne `Date` ne contient que le premier jour de chaque mois est au niveau du mois. Toutes les lignes d'une table de faits doivent avoir la même granularité.

Les fichiers et les exports sont souvent dénormalisés : une seule table large répète les détails du client et du produit sur chaque ligne de vente. Pour la découper dans Power Query :

1. Cliquez avec le bouton droit sur la requête large et sélectionnez **Référence** ; nommez la nouvelle requête `Product`.
2. Ne gardez que les colonnes du produit (**Choisir des colonnes**).
3. Sélectionnez la colonne clé, puis **Supprimer les lignes** > **Supprimer les doublons**.
4. Recommencez pour les autres dimensions.
5. Dans une dernière référence nommée `Sales`, gardez les clés et les colonnes numériques.
6. Désactivez le chargement de la requête large d'origine.

Autres conceptions à reconnaître :

| Situation | Conception |
| --- | --- |
| Produit, Sous-catégorie et Catégorie dans trois tables sources (flocon, snowflake) | Les fusionner dans une seule table `Product` : moins de tables, chemins de filtre plus courts, et une hiérarchie devient possible |
| Numéro de commande nécessaire pour filtrer, sans autre attribut | Dimension dégénérée (degenerate dimension) : garder la colonne dans la table de faits |
| Beaucoup de petits attributs à peu de valeurs (statut de commande, statut de livraison) | Dimension « poubelle » (junk dimension) : une table avec toutes les combinaisons et une clé d'index |
| Table qui ne contient que des clés (vendeur et région) | Table de faits sans faits (factless fact table), utilisée comme table de pont |
| L'historique de la région d'un client doit être conservé (dimension à variation lente, slowly changing dimension, SCD, de type 2) | Charger des versions préparées par un entrepôt de données, avec une clé de substitution par version |

> **Piège d'examen.** Actualiser une dimension écrase les anciennes valeurs : c'est une SCD de type 1. Power Query ne sait pas détecter et stocker lui-même des versions : le type 2 exige un système en amont, comme un entrepôt de données.

Une hiérarchie ne peut pas utiliser les colonnes de plusieurs tables. « Les auteurs de rapports ont besoin d'une hiérarchie Catégorie > Sous-catégorie > Produit » signifie donc qu'il faut aplatir le flocon en une seule table.

<!-- section: reference-duplicate | objectives: 1.3.7 -->
## Référencer ou dupliquer une requête

Les deux commandes sont dans le menu contextuel du volet **Requêtes** :

| | Référence (Reference) | Dupliquer (Duplicate) |
| --- | --- | --- |
| Résultat | Une nouvelle requête dont la source est la sortie de la première | Une copie indépendante de toutes les étapes |
| Modification ultérieure de l'original | Transmise à la nouvelle requête | Non transmise |
| À utiliser quand | Plusieurs tables partagent les mêmes étapes de préparation | Vous voulez modifier ou tester les premières étapes sans toucher à l'original |
| Risque | Une modification de la requête de base peut casser toutes celles qui en dépendent | La même logique est maintenue à plusieurs endroits |

En M, une référence n'est que le nom de l'autre requête :

```text
let
    Source = SalesClean,
    KeptColumns = Table.SelectColumns(Source, {"ProductID", "Product", "Category"}),
    UniqueProducts = Table.Distinct(KeptColumns, {"ProductID"})
in
    UniqueProducts
```

> **Piège d'examen.** Une référence ne réutilise pas un résultat stocké. Si `Query2`, `Query3` et `Query4` référencent `Query1`, les étapes de `Query1` s'exécutent trois fois pendant une actualisation, même si son chargement est désactivé. `Table.Buffer` n'y change rien, car sa mémoire tampon n'existe que pendant l'exécution d'une seule requête.

| Exigence | Réponse |
| --- | --- |
| Éviter de répéter les mêmes étapes de nettoyage dans cinq requêtes | Référence |
| Expérimenter sans aucun effet sur la requête actuelle | Dupliquer |
| Transformations communes lourdes, actualisation lente, source surchargée | Déplacer la requête de base dans un flux de données (Dataflow Gen2, ou flux de données hérité) et y connecter les requêtes |

<!-- section: merge-append | objectives: 1.3.8 -->
## Fusionner et ajouter des requêtes

L'**ajout** (append) empile des lignes ; la **fusion** (merge) ajoute des colonnes en faisant correspondre des valeurs. Les deux commandes sont dans l'onglet **Accueil**, groupe **Combiner**, et toutes deux existent en version **en tant que nouvelles** (as new), qui crée une nouvelle requête au lieu de modifier celle qui est sélectionnée.

| Exigence | Commande |
| --- | --- |
| Une seule table à partir de douze fichiers mensuels aux mêmes colonnes | Ajouter des requêtes |
| Ventes en ligne et ventes en magasin dans une seule table de faits | Ajouter des requêtes |
| Ajouter à `Product` le nom de la catégorie depuis une autre table | Fusionner les requêtes |
| Trouver les commandes dont le client n'existe pas | Fusionner, jointure anti gauche |

L'ajout fait correspondre les colonnes **par leur nom**, pas par leur position. Une colonne absente d'une table est remplie avec `null`. `CustomerID` et `Customer ID` donnent donc deux colonnes à moitié vides : renommez avant d'ajouter.

Pour une fusion, la première table sélectionnée est celle de gauche. Types de jointure :

| Type de jointure | Lignes conservées |
| --- | --- |
| Externe gauche (Left outer) | Toutes les lignes de la table de gauche, les lignes correspondantes de celle de droite |
| Externe droite (Right outer) | Toutes les lignes de la table de droite, les lignes correspondantes de celle de gauche |
| Externe complète (Full outer) | Toutes les lignes des deux tables |
| Interne (Inner) | Uniquement les lignes correspondantes |
| Anti gauche (Left anti) | Uniquement les lignes de gauche sans correspondance |
| Anti droite (Right anti) | Uniquement les lignes de droite sans correspondance |

Les règles qui décident des questions :

- Les colonnes de correspondance doivent avoir le même **type de données**, mais pas forcément le même nom.
- Pour une correspondance sur plusieurs colonnes, maintenez **Ctrl** et sélectionnez-les **dans le même ordre** dans les deux tables.
- Le résultat est une colonne de tables imbriquées : **développez-la** pour récupérer les colonnes, ou agrégez-la.
- Si la table de droite a plusieurs correspondances pour une ligne de gauche, le développement crée plusieurs lignes et les totaux sont gonflés. Supprimez d'abord les doublons de la table de droite.

```text
Merged = Table.NestedJoin(Sales, {"ProductID"}, Product, {"ProductID"}, "Product", JoinKind.LeftOuter),
Expanded = Table.ExpandTableColumn(Merged, "Product", {"Category"})
```

La **correspondance approximative** (fuzzy matching ; **Utiliser la correspondance approximative pour effectuer la fusion**) traite les fautes de frappe, comme « Contso » pour « Contoso ». Elle ne fonctionne que sur des colonnes de texte. Le **seuil de similarité** va de 0,00 à 1,00, avec 0,80 par défaut ; 1,00 équivaut à une correspondance exacte. Une table de transformation (`From`, `To`) met en correspondance des valeurs qui ne se ressemblent pas du tout.

> **Piège d'examen.** « Ajouter les lignes de » signifie ajouter (append) ; « rechercher une valeur dans » signifie fusionner (merge). Fusionner une dimension dans la table de faits pour obtenir ses attributs est aussi, en général, une erreur : chargez les deux tables et créez une relation.

<!-- section: relationship-keys | objectives: 1.3.9 -->
## Identifier et créer des clés pour les relations

Une relation de modèle relie **une** colonne à **une** colonne. La colonne du côté « un » doit contenir des valeurs uniques : si une actualisation apporte un doublon, toute l'actualisation échoue.

| Situation | Solution |
| --- | --- |
| La dimension a une colonne unique (`ProductID`) | L'utiliser comme clé |
| L'unicité demande deux colonnes (`StoreID` et `RegionID`) | Créer une seule colonne clé dans les deux tables en fusionnant les deux colonnes avec un séparateur |
| Aucune colonne unique | Ajouter une **colonne d'index** (clé de substitution, surrogate key) à la dimension, puis fusionner la dimension dans la requête de faits pour y apporter l'index |
| Plusieurs versions du même client (SCD de type 2) | Clé de substitution par version ; la clé métier n'est plus unique |
| Clé répétée par erreur dans la dimension | Supprimer les doublons, après avoir vérifié quelle ligne garder |
| Aucune des deux tables n'a de valeurs uniques | Créer une table des clés distinctes et y relier les deux tables |

La clé composite, construite de la même façon des deux côtés (`&` exige deux colonnes de texte : changez d'abord les types) :

```text
WithKey = Table.AddColumn(Source, "StoreKey", each [RegionID] & "|" & [StoreID], type text)
```

Avant de créer la relation, vérifiez que :

- les deux colonnes ont le même type de données, un nombre entier si possible ;
- une colonne date/heure a perdu sa partie heure, sinon peu de valeurs correspondent à la table de dates ;
- les clés de texte ont été débarrassées de leurs espaces superflus et écrites avec une casse unique ;
- la colonne clé n'est pas chargée si aucune relation, aucun calcul ni aucun visuel ne l'utilise.

> **Piège d'examen.** Power Query respecte la casse, mais pas le moteur qui stocke le modèle. `ab12` et `AB12` survivent tous deux à **Supprimer les doublons**, puis comptent comme une même valeur dans le modèle, où la relation ne trouve plus de valeurs uniques. Appliquez **MAJUSCULES** ou **minuscules** avant de supprimer les doublons.

<!-- section: configure-load | objectives: 1.3.10 -->
## Configurer le chargement des données pour les requêtes

Deux paramètres, dans le menu contextuel d'une requête ou dans ses **Propriétés** :

| Paramètre | Si vous le désélectionnez |
| --- | --- |
| **Activer le chargement** (Enable load) | La requête n'est pas chargée dans le modèle sous forme de table. Elle s'exécute toujours quand une requête chargée en a besoin |
| **Inclure dans l'actualisation du rapport** (Include in report refresh) | La table reste dans le modèle, mais ses données ne sont pas mises à jour quand le rapport est actualisé |

| Exigence | Réponse |
| --- | --- |
| Requête intermédiaire utilisée seulement par une fusion ou un ajout | Désélectionner **Activer le chargement** |
| Réduire la taille du modèle et le nombre de tables que voient les auteurs de rapports | Désélectionner **Activer le chargement** sur les requêtes auxiliaires |
| Table de référence qui ne change jamais, source lente | Désélectionner **Inclure dans l'actualisation du rapport** |
| Table nécessaire aux relations mais pas aux auteurs | La charger, puis la masquer dans le modèle |

> **Piège d'examen.** Une requête exclue de l'actualisation dans Power BI Desktop l'est aussi de l'actualisation automatique dans le service Power BI. Si une seule table affiche d'anciennes données après une actualisation planifiée réussie, vérifiez **Inclure dans l'actualisation du rapport**.

Masquer et ne pas charger sont deux choses différentes : une table masquée occupe toujours de la mémoire et peut servir aux relations et aux mesures ; une requête non chargée n'existe pas dans le modèle.

<!-- section: key-points -->
## Points clés

- Les faits contiennent des clés et des valeurs à une granularité constante ; les dimensions, une clé unique et des attributs. Aplatissez les flocons.
- Référence = liée, un seul endroit à maintenir ; dupliquer = copie indépendante. Une requête référencée s'exécute à nouveau pour chaque requête dépendante.
- L'ajout apporte des lignes et se base sur les noms de colonnes ; la fusion apporte des colonnes et se base sur les valeurs.
- La jointure anti gauche trouve les lignes sans correspondance ; un doublon dans la table de droite multiplie les lignes.
- Une relation utilise une seule colonne : concaténez les clés composites, ou ajoutez une colonne d'index et fusionnez-la dans les faits.
- Désélectionnez **Activer le chargement** pour les requêtes auxiliaires, et **Inclure dans l'actualisation du rapport** pour les données qui ne changent jamais.
