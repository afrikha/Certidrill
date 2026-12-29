Un rapport transforme le modèle sémantique en réponses. Les questions d'examen décrivent ce que le lecteur doit voir (une tendance, un classement, une part d'un total, une page à imprimer) et demandent quel visuel, quel paramètre de mise en forme, quel niveau de filtre ou quel type de rapport répond au besoin avec le moins d'effort.

<!-- section: choose-visual | objectives: 3.1.1 -->
## Sélectionner un visuel approprié

Partez de la question que se pose le lecteur, pas du type de données.

| Exigence | Visuel |
| --- | --- |
| Comparer des valeurs entre catégories, avec des noms longs | Graphique à barres |
| Comparer des valeurs sur quelques périodes | Histogramme |
| Montrer une tendance dans un temps continu | Graphique en courbes |
| Montrer l'ampleur d'une évolution, cumulée si les aires sont empilées | Graphique en aires |
| Comparer deux mesures aux plages de valeurs différentes (ventes et % de marge) | Graphique combiné, avec un axe Y secondaire |
| Montrer quelle catégorie est première à chaque période, et l'évolution du classement | Graphique de ruban (ribbon) |
| Expliquer comment des hausses et des baisses mènent d'une valeur de départ à une valeur finale | Graphique en cascade (waterfall) |
| Montrer les parties d'un tout avec peu de catégories | Graphique en secteurs ou en anneau |
| Montrer les parties d'un tout avec beaucoup de catégories ou une hiérarchie | Treemap |
| Montrer la perte entre les étapes successives d'un processus | Graphique en entonnoir (funnel) |
| Montrer la corrélation entre deux valeurs numériques, une troisième donnant la taille des bulles | Nuage de points (ou graphique en bulles) |
| Lire des valeurs exactes, une ligne par élément | Table |
| Croiser deux dimensions, développer et réduire une hiérarchie, afficher des sous-totaux | Matrice |
| Mettre en avant un ou plusieurs chiffres clés | Carte (card) |
| Montrer la progression vers une cible, avec une tendance | Indicateur de performance clé (KPI) |
| Montrer la progression d'une valeur vers un objectif sur un cadran | Jauge |
| Décomposer un total par n'importe quelle dimension, dans n'importe quel ordre | Arborescence de décomposition |
| Trouver ce qui fait monter ou baisser une métrique | Influenceurs clés |
| Comparer le même graphique pour chaque région, côte à côte | Petits multiples (small multiples) |

Un visuel **KPI** demande trois éléments : une valeur, un axe de tendance et une cible. Triez selon l'axe de tendance **avant** de convertir le visuel en KPI : un KPI n'a pas d'option de tri.

Les **petits multiples** divisent un graphique à barres, un histogramme, un graphique en courbes ou en aires en une grille selon un champ. Les axes sont synchronisés ; la grille va jusqu'à 6 x 6, et le reste se charge en faisant défiler. La grille par défaut dépend du thème de base : 1 x 4 ou 4 x 1, selon l'orientation, avec **Fluent 2** (nouveaux rapports) ; 2 x 2 avec les thèmes Classic. Vous pouvez changer les lignes et les colonnes dans la carte **Petits multiples**.

**Cartes géographiques** : une carte choroplèthe (filled map) colore des régions, une carte à bulles donne une taille à des points, une carte de formes (shape map, préversion) compare des zones personnalisées (plans d'étage, territoires commerciaux) à partir d'un fichier TopoJSON ou GeoJSON. L'abandon des visuels de carte Bing est prévu, sans date ferme : choisissez Azure Maps pour les nouveaux rapports. Un administrateur peut désactiver le visuel Azure Maps dans le locataire.

> **Piège d'examen.** La cascade et l'entonnoir montrent tous deux des étapes. La cascade explique les contributions positives **et** négatives à un total ; l'entonnoir montre une quantité qui diminue d'étape en étape.

Les visuels intégrés passent en premier. Un visuel personnalisé vient de Microsoft AppSource ou de votre propre développement, il ne prend pas toujours en charge l'exportation ou les signets, et Copilot ne l'utilise pas.

<!-- section: format-visuals | objectives: 3.1.2 -->
## Mettre en forme et configurer des visuels

Dans le volet **Format du visuel**, l'onglet **Visuel** contient ce qui est propre au type (axes, légende, étiquettes de données, couleurs), et l'onglet **Général** ce qui est commun à tous les visuels (propriétés, titre, effets, icônes d'en-tête, info-bulles, texte de remplacement).

| Exigence | Paramètre |
| --- | --- |
| Valeurs réparties sur plusieurs ordres de grandeur | Axe Y > Plage > **Logarithmique** (ni zéro, ni mélange de valeurs positives et négatives) |
| Rang le plus bas en haut d'un graphique en courbes | Axe Y > Plage > **Inverser la plage** |
| Même échelle sur deux graphiques | Axe Y > Plage : **Minimum** et **Maximum** fixes |
| Nombres complets au lieu de 1,2 M | **Unités d'affichage** : Aucun (la plupart des visuels utilisent Auto) |
| Valeurs exactes sur les barres, moins d'espace | Activer les **étiquettes de données**, désactiver l'axe |
| Les mois ou les produits sans vente doivent apparaître | Menu du champ > **Afficher les éléments sans données** |
| Totaux recalculés ou masqués dans une matrice | Paramètres des sous-totaux et du total général |

Par défaut, un visuel omet les lignes et les colonnes dont la mesure est vide. **Afficher les éléments sans données** les fait réapparaître, mais bloque aussi l'exportation des données sous-jacentes de ce visuel.

Pour réutiliser une mise en forme, enregistrez-la comme **présélection de style** (style preset) (Format du visuel > **Présélections de style** > Ajouter une présélection de style) : tous les visuels du même type peuvent l'appliquer, et une présélection peut devenir la valeur par défaut. Les présélections de style sont stockées dans le thème personnalisé du rapport.

Quand la même propriété est définie à plusieurs endroits, le premier de cette liste l'emporte :

1. La mise en forme définie sur le visuel lui-même.
2. La présélection de style nommée appliquée au visuel.
3. Le style visuel de base du type de visuel.
4. Le thème de base du rapport.

<!-- section: themes | objectives: 3.1.4 -->
## Appliquer et personnaliser un thème

Un **thème de rapport** définit les couleurs, les polices et les formats par défaut de tout le rapport. Le thème personnalisé se superpose au thème de base, géré par Microsoft.

| Tâche | Commande |
| --- | --- |
| Appliquer un thème intégré ou organisationnel | Ruban **Création** (Design) > galerie **Thèmes** (dans le service : **Affichage > Thème**) |
| Changer sans code les valeurs par défaut des couleurs, du texte, des visuels, des pages et du volet Filtres | **Création > Personnaliser le thème** |
| Réutiliser le thème dans un autre rapport | **Création > Télécharger le thème**, puis **Importer le thème** dans l'autre rapport |
| Définir des propriétés que le volet ne propose pas | Modifier le fichier JSON du thème, puis l'importer |
| Retirer le thème personnalisé | **Réinitialiser la valeur par défaut** dans la galerie |

Un fichier de thème est un document JSON : un nom, et seulement les propriétés que vous voulez changer :

```json
{
  "name": "Contoso",
  "dataColors": ["#1F4E79", "#2E8B57", "#C55A11", "#7F7F7F"],
  "background": "#FFFFFF",
  "foreground": "#252423",
  "tableAccent": "#1F4E79",
  "good": "#2E8B57",
  "neutral": "#D9B300",
  "bad": "#C00000"
}
```

Ce qui décide la plupart des questions :

- **Un thème ne remplace pas la mise en forme faite à la main sur un visuel.** Pour revenir au thème, utilisez sur le visuel **Réinitialiser tous les paramètres de style aux valeurs par défaut** (Reset all style settings to default) : les règles de mise en forme conditionnelle et les actions des boutons sont conservées. **Réinitialiser tous les paramètres aux valeurs par défaut** (Reset all settings to default) les supprime aussi.
- Choisissez des **couleurs du thème** dans le sélecteur : elles suivent un changement de thème. Une couleur prise dans **Plus de couleurs** reste fixe.
- Appliquer ou importer un thème remplace le thème personnalisé précédent et ses personnalisations.
- Les couleurs de données sont attribuées dans l'ordre d'apparition des séries : la même région peut donc avoir deux couleurs sur deux visuels. Attribuez la couleur dans le volet Format, ou pilotez-la par une mesure.
- Les **thèmes organisationnels** (préversion) sont chargés par un administrateur dans le portail d'administration et apparaissent dans la galerie de tous les auteurs.

> **Piège d'examen.** « Appliquer les couleurs de l'entreprise à 20 rapports existants avec le moins d'effort » = un seul thème, importé depuis un fichier ou choisi parmi les thèmes organisationnels dans chaque rapport. Pas un modèle (.pbit), qui ne sert qu'aux nouveaux rapports.

<!-- section: conditional-formatting | objectives: 3.1.5 -->
## Appliquer une mise en forme conditionnelle

Dans une table ou une matrice, ouvrez le menu du champ > **Mise en forme conditionnelle** : couleur d'arrière-plan, couleur de police, barres de données, icônes ou URL web. Dans les autres visuels, sélectionnez **fx** à côté de la propriété. Dans une matrice, elle s'applique aux valeurs, aux sous-totaux et aux totaux, jamais aux en-têtes de lignes ou de colonnes.

| Style de mise en forme | À utiliser quand |
| --- | --- |
| **Dégradé** (Gradient) | L'échelle est continue du minimum au maximum, avec une couleur centrale facultative |
| **Règles** (Rules) | Les seuils sont fixes : rouge en dessous de 0, vert à partir de 0 |
| **Valeur du champ** (Field value) | Une colonne ou une mesure renvoie la couleur (nom, hexadécimal, RGB, HSL) ou l'URL |

Le champ qui décide du format peut être différent du champ mis en forme : colorez le nom du produit selon sa marge. Pour un statut en texte, écrivez une mesure qui renvoie la couleur et choisissez **Valeur du champ** :

```text
Status Color =
SWITCH (
    SELECTEDVALUE ( Orders[Status] ),
    "Accepted", "#2E8B57",
    "Declined", "#C00000",
    "#7F7F7F"
)
```

La mesure doit renvoyer du **texte**. Le même style alimente un **titre dynamique** (Général > Titre > fx) : la mesure doit là aussi renvoyer du texte, car un nombre ou une date n'est pas accepté.

```text
Sales Title =
"Sales for " & SELECTEDVALUE ( 'Date'[Year], "all years" )
```

> **Piège d'examen.** Dans une règle sur un champ en pourcentage, saisissez `0.25` et choisissez **Nombre**. **Pourcentage** désigne un pourcentage de la plage entre la plus petite et la plus grande valeur affichées : les seuils bougent donc avec les données.

Si les données contiennent `NaN`, les dégradés à bornes automatiques et les règles en pourcentage échouent : utilisez `DIVIDE` dans la mesure.

<!-- section: filters-slicers | objectives: 3.1.6 -->
## Appliquer le découpage et le filtrage

Le volet **Filtres** a trois niveaux :

| Niveau | Portée |
| --- | --- |
| **Filtres sur ce visuel** | Un seul visuel. Contient automatiquement tous les champs du visuel ; les mesures sont permises ; **N premiers** (Top N) est disponible |
| **Filtres sur cette page** | Tous les visuels de la page |
| **Filtres sur toutes les pages** | Tout le rapport, y compris les pages ajoutées plus tard |

Vous pouvez filtrer un visuel par un champ qu'il n'affiche pas. Chaque carte de filtre propose le **filtrage de base**, le **filtrage avancé** et, pour les dates, la date relative ou l'heure relative. Les filtres d'heure relative fonctionnent en UTC.

Contrôlez ce que les lecteurs peuvent faire :

- **Verrouiller le filtre** : visible, non modifiable. **Masquer le filtre** : invisible dans le volet et dans l'icône de filtre du visuel.
- L'icône en forme d'œil à côté de **Filtres** masque tout le volet aux lecteurs ; les filtres s'appliquent toujours.
- Les paramètres du rapport peuvent empêcher les lecteurs de changer le type de filtre ou d'enregistrer leurs filtres. Par défaut, les choix d'un lecteur persistent d'une visite à l'autre ; **Rétablir les valeurs par défaut** revient à l'état défini par l'auteur.

Choisissez un **segment** (slicer) quand le filtre doit être visible et souvent utilisé sur le canevas :

| Exigence | Segment |
| --- | --- |
| Quelques choix, sous forme de boutons avec images | Segment de boutons (button slicer) |
| Une liste ou une liste déroulante avec hiérarchie et étiquettes | Segment de liste (list slicer) |
| Une plage de dates ou de nombres | Segment, style **Entre** |
| « Les 30 derniers jours », toujours à jour | Segment, date relative ou **sélecteur de dates** (Date picker) |
| Texte libre, contient ou commence par | Segment d'entrée (input slicer) |
| Exactement une valeur | **Sélection unique** activée |

Avec beaucoup de segments en DirectQuery, chaque clic envoie des requêtes. Ajoutez un bouton **Appliquer tous les segments** (Insérer > Boutons) : les visuels ne sont mis à jour qu'une fois. Il contrôle tous les segments de la page, mais pas le volet Filtres, qui a son propre bouton **Appliquer** dans les options de **réduction des requêtes**.

> **Piège d'examen.** Un filtre ou un segment n'est pas une sécurité. Masquer ou verrouiller un filtre ne protège pas les données : utilisez la sécurité au niveau des lignes (RLS).

Masquer un segment ne l'arrête pas non plus : il filtre toujours la page. **Publier sur le web** n'affiche pas le volet Filtres : prévoyez-y des segments.

<!-- section: page-settings | objectives: 3.1.9 -->
## Configurer la page de rapport

Sélectionnez une zone vide du canevas, puis ouvrez le volet **Format** :

| Carte | Ce qu'elle définit |
| --- | --- |
| **Informations sur la page** | Nom, utilisation comme info-bulle, page d'accueil |
| **Paramètres du canevas** | Type (16:9, 4:3, Lettre, Info-bulle, Personnalisé), taille et alignement vertical |
| **Arrière-plan du canevas** | Couleur ou image de la page elle-même |
| **Papier peint** (Wallpaper) | Couleur ou image de la zone autour et derrière la page |
| **Volet Filtres**, **Cartes de filtre** | Apparence du volet Filtres sur cette page |

L'**affichage de la page** (onglet Affichage) ne change que la façon dont la page est montrée : **Ajuster à la page** (par défaut), **Ajuster à la largeur** ou **Taille réelle**. Il ne change pas les dimensions du canevas.

- **Page d'accueil** (landing page) : clic droit sur l'onglet > **Définir comme page d'accueil**. Une seule page par rapport, et elle peut être masquée. Sans elle, le rapport s'ouvre sur la page active lors de l'enregistrement ou de la publication.
- **Masquer la page** : garde les pages d'extraction et d'info-bulle hors de la navigation. Ce n'est pas une fonction de sécurité.
- Une taille de page par défaut peut être définie dans le fichier de thème ; elle ne s'applique qu'aux nouvelles pages.

> **Piège d'examen.** Le papier peint n'est pas inclus dans une exportation PDF : un texte blanc sur papier peint foncé devient illisible. Mettez la couleur foncée sur l'arrière-plan du canevas.

<!-- section: paginated-reports | objectives: 3.1.10 -->
## Choisir quand utiliser un rapport paginé

| | Rapport Power BI (.pbix) | Rapport paginé (.rdl) |
| --- | --- | --- |
| Conçu pour | Exploration, interactivité | Impression, PDF, mise en page exacte |
| Longue table | Barre de défilement, seules les lignes visibles sont imprimées | S'étend sur autant de pages que nécessaire, en-têtes répétés |
| Outil | Power BI Desktop, service Power BI | Power BI Report Builder |
| Données | Modèle sémantique | Modèle sémantique ou requêtes directes vers une source prise en charge, procédures stockées comprises |
| Formats d'exportation | Excel ou CSV par visuel, PDF, PowerPoint | Excel, Word, PowerPoint, PDF, CSV, XML, MHTML |
| Cas typique | Analyse des ventes | Factures, relevés, listes opérationnelles, publipostage |

Indices de l'énoncé qui orientent vers un rapport paginé : « imprimer toutes les lignes », « en-têtes et pieds de page », « au pixel près », « une facture par client », « exporter vers Word », « rapports SSRS existants ».

- Aucune capacité Premium n'est exigée : les rapports paginés suivent les mêmes règles de licence que les rapports Power BI. Publier dans un espace de travail partagé demande une licence Pro ou PPU, et au moins le rôle Contributor.
- Pour garder l'interactivité **et** une liste imprimable, ajoutez le **visuel de rapport paginé** à un rapport Power BI : des champs du modèle sémantique alimentent les paramètres du rapport paginé. Ce visuel exige, lui, une capacité : publiez le rapport dans un espace de travail sur une **capacité Premium ou F64 et plus**. Il n'est pas rendu dans les abonnements ni dans les exportations du rapport Power BI, et une application doit aussi contenir le rapport paginé.

<!-- section: key-points -->
## Points clés

- Tendance = courbes, classement dans le temps = ruban, contributions positives et négatives = cascade, étapes = entonnoir, corrélation = nuage de points, cible avec tendance = KPI.
- La mise en forme du visuel l'emporte sur la présélection de style, qui l'emporte sur le thème. **Réinitialiser tous les paramètres de style aux valeurs par défaut** rend le visuel au thème.
- Mise en forme conditionnelle : dégradé, règles ou valeur du champ ; les mesures de couleur et de titre doivent renvoyer du texte ; dans les règles, les pourcentages sont des décimaux avec **Nombre**.
- Filtres de visuel, de page et de rapport ; verrouiller = visible mais fixe, masquer = invisible. Ni l'un ni l'autre n'est une sécurité.
- **Appliquer tous les segments** réduit les requêtes des segments seulement.
- L'affichage de la page change la présentation, les paramètres du canevas changent la taille.
- Imprimer toutes les lignes, mise en page exacte, export Word : rapport paginé créé dans Power BI Report Builder.
