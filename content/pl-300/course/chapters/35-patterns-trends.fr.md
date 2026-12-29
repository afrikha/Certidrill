Power BI a un outil pour chaque question d'analyse : pourquoi une valeur a changé, quels membres se ressemblent, ce qui influence une métrique, où une valeur devrait se situer, et ce qui est anormal. Les questions d'examen décrivent le besoin et le visuel déjà présent sur la page, puis demandent quelle fonctionnalité y répond. La difficulté vient rarement des clics. Il faut savoir quel visuel, quelles données et quel mode de stockage chaque fonctionnalité accepte.

<!-- section: analyze-feature | objectives: 3.3.1 -->
## Expliquer une variation avec la fonctionnalité Analyser

La fonctionnalité Analyser (Analyze) applique l'apprentissage automatique à **un point de données** et l'explique. Cliquez avec le bouton droit sur un point d'un graphique à barres, d'un histogramme ou d'un graphique en courbes, puis choisissez **Analyser** :

| Vous voulez savoir | Entrée du menu |
| --- | --- |
| Pourquoi cette valeur est plus élevée que la précédente | Analyser > Expliquer l'augmentation |
| Pourquoi cette valeur est plus basse que la précédente | Analyser > Expliquer la diminution |
| Quelles catégories s'écartent de la distribution d'ensemble | Analyser > Trouver où cette distribution est différente (Find where this distribution is different) |

- La comparaison se fait toujours avec le **point de données immédiatement précédent** : l'entrée n'est donc pas disponible sur le premier point du visuel.
- Power BI teste les autres colonnes du modèle et retient celles dont la **contribution relative** a le plus changé, ce qui n'est pas toujours la plus grande variation absolue.
- Le résultat s'ouvre par défaut sous forme de **graphique en cascade**. Vous pouvez le remplacer par un nuage de points, un histogramme empilé à 100 % ou un graphique en ruban.
- La fonctionnalité existe en mode Lecture et en mode Édition. Seul un utilisateur en mode Édition peut sélectionner **+** pour ajouter le résultat au rapport comme un visuel normal.

Elle n'est pas disponible dans ces situations :

| Domaine | Non pris en charge |
| --- | --- |
| Modèle | DirectQuery, connexion active (live connection), modèles qui utilisent la sécurité au niveau des lignes ou au niveau des objets |
| Axe | Axe X catégoriel, sauf si sa colonne de tri est scalaire, comme un numéro de mois |
| Filtres | Filtres N premiers (Top N), filtres d'inclusion ou d'exclusion, filtres de mesures |
| Mesures | Mesures non numériques, calculs « Afficher la valeur comme » |
| Distribution | Rapports distribués dans une application, rapports incorporés |

> **Piège d'examen.** « Expliquer l'augmentation » ne fonctionne ni sur un rapport que les consommateurs ouvrent depuis une application, ni sur un modèle DirectQuery. Si le scénario mentionne l'un des deux, choisissez un visuel IA que l'auteur ajoute à la page et qui accepte ce mode de stockage.

<!-- section: group-bin-cluster | objectives: 3.3.2 -->
## Regroupement, compartimentage et clustering

Les trois techniques créent un **nouveau champ catégoriel** dans le modèle. Elles diffèrent par ce qui décide des catégories.

| Besoin | Technique | Qui décide |
| --- | --- | --- |
| Réunir 14 petites catégories de produits sous « Accessoires » | Regroupement (grouping) | Vous choisissez les membres |
| Afficher le nombre de clients par tranche d'âge de 10 ans | Compartimentage (binning) | Vous fixez une taille de compartiment égale |
| Trouver les clients qui se ressemblent par chiffre d'affaires et nombre de commandes | Clustering | L'algorithme trouve la ressemblance |

**Regroupement.** Sélectionnez plusieurs points avec Ctrl+clic, cliquez avec le bouton droit et choisissez **Grouper**, ou cliquez avec le bouton droit sur un champ du volet Données et choisissez **Nouveau groupe**. Le nouveau champ porte le suffixe `(groups)`. **Modifier les groupes** change les membres, et le groupe **Autres** réunit tout ce que vous avez laissé de côté.

**Compartimentage.** Cliquez avec le bouton droit sur un champ numérique, de date ou d'heure, choisissez **Nouveau groupe** et définissez la **taille de compartiment** (Bin size). Le nouveau champ porte le suffixe `(bins)`. Le compartimentage fonctionne aussi sur une colonne calculée, mais **pas sur une mesure** : une mesure n'a pas de valeurs stockées à découper.

**Clustering.** Sur un nuage de points, sélectionnez **Plus d'options (...) > Rechercher automatiquement les clusters**. Laissez **Nombre de clusters** vide pour que Power BI choisisse, ou saisissez un nombre. Le champ de cluster est ajouté à la légende et au volet Données, et d'autres visuels peuvent l'utiliser. Cliquez dessus avec le bouton droit et choisissez **Modifier les clusters** pour le changer.

- Un nuage de points fait le clustering sur **deux mesures**. Pour en utiliser plus de deux, servez-vous d'un **visuel Table** avec tous les champs.
- L'algorithme affecte les membres : vous ne définissez que le nom, la description et le nombre de clusters. Pour choisir vous-même les membres, utilisez le regroupement.

> **Piège d'examen.** « Des tranches égales » indique le compartimentage. « Des produits précis choisis par le métier » indique le regroupement. « Des segments naturels que personne n'a encore définis » indique le clustering.

<!-- section: ai-visuals | objectives: 3.3.3 -->
## Visuels IA : influenceurs clés, arborescence de décomposition et narration

| Besoin | Visuel |
| --- | --- |
| Classer les facteurs qui rendent une évaluation « Faible » plus probable | Influenceurs clés (key influencers), onglet **Influenceurs clés** |
| Trouver la combinaison de facteurs où l'évaluation faible est la plus fréquente | Influenceurs clés, onglet **Top des segments** (Top segments) |
| Décomposer une mesure selon plusieurs dimensions, dans un ordre choisi en explorant | Arborescence de décomposition (decomposition tree) |
| Demander à Power BI quelle dimension ouvrir ensuite | Arborescence de décomposition, fractionnement par IA (AI split) |
| Donner à la page un résumé en texte qui suit les segments (slicers) | Visuel de narration (narrative), mode personnalisé |

**Influenceurs clés.** Le visuel a trois zones de champs :

- **Analyser** : la métrique à expliquer. Elle peut être catégorielle (« L'évaluation est-elle Faible ? ») ou numérique (« Qu'est-ce qui fait augmenter le prix ? »). Une mesure ou une colonne synthétisée est toujours analysée comme une valeur continue.
- **Expliquer par** : les facteurs candidats.
- **Développer par** (Expand by) : des champs supplémentaires, comme un identifiant de client, qui fixent le **niveau d'analyse** d'une mesure sans être testés comme influenceurs. La zone n'a aucun effet lorsque la métrique est une colonne non synthétisée.

Le visuel a besoin d'assez de données : au moins **100 observations** pour l'état sélectionné et au moins **10** pour les états auxquels il est comparé. Il ne prend en charge ni DirectQuery, ni les connexions actives à Analysis Services, ni Publier sur le web.

**Arborescence de décomposition.** Placez une mesure dans **Analyser** et plusieurs dimensions dans **Expliquer par**. Le lecteur sélectionne **+** et choisit le niveau suivant, dans n'importe quel ordre. Les deux fractionnements par IA, **Valeur élevée** et **Valeur faible**, sont signalés par une ampoule et choisissent la dimension à la place du lecteur. Ils cherchent la valeur absolue la plus grande ou la plus petite ou, avec le type d'analyse **Relative** (relatif), la valeur qui se distingue le plus des autres dans sa colonne. L'auteur peut **verrouiller** les premiers niveaux : les lecteurs ne peuvent alors ni les retirer ni les changer.

**Visuel de narration.** Il a deux modes :

| Mode | Texte | Après un changement de filtre |
| --- | --- | --- |
| Personnalisé (Custom) | Vous l'écrivez et y insérez des valeurs dynamiques | Se met à jour automatiquement |
| Copilot | Généré à partir d'une invite ; nécessite une capacité Copilot | Le lecteur doit actualiser le visuel |

> **Piège d'examen.** Les influenceurs clés et l'arborescence de décomposition répondent à des questions différentes. « Quels facteurs influencent la métrique » désigne les influenceurs clés. « Explorer le total, une dimension après l'autre » désigne l'arborescence de décomposition.

> **Conseil d'examen.** Le visuel Questions et réponses (Q&A) est en cours de retrait, et Microsoft recommande Copilot à la place. Ne choisissez pas Questions et réponses pour un nouveau besoin.

<!-- section: analytics-pane | objectives: 3.3.4 -->
## Lignes de référence, barres d'erreur et prévisions

Sélectionnez un visuel et ouvrez le volet **Analytique** (Analytics), dans Power BI Desktop ou dans le service. Le volet ne propose que ce que le visuel accepte.

| Fonctionnalité | Ce qu'elle ajoute | Principaux visuels |
| --- | --- | --- |
| Ligne constante | Une cible fixe, par exemple un seuil de 500 | Graphiques à barres, histogrammes, graphiques en courbes, en aires et nuages de points |
| Ligne Min, Max, Moyenne, Médiane, Centile (Percentile) | Une ligne **calculée** à partir de la mesure, qui se déplace avec les filtres | Barres et histogrammes groupés, courbes, aires et nuages de points |
| Courbe de tendance (trend line) | La direction générale dans le temps | Courbes, aires, histogramme groupé, courbes et histogramme groupé, avec des données temporelles |
| Barres d'erreur | L'incertitude autour de chaque valeur | Barres et histogrammes groupés, courbes, courbes et histogramme groupé |
| Prévision (Forecast) | Des valeurs futures, avec un intervalle de confiance | **Graphique en courbes uniquement**, avec des données temporelles |
| Anomalies | Les pics et les baisses inattendus | **Graphique en courbes uniquement**, avec des données temporelles |

- Vous pouvez ajouter plusieurs lignes du même type, par exemple les 25e, 50e et 75e centiles.
- Les lignes de **centile** demandent des données importées ou une connexion active à un modèle Analysis Services ou à un modèle sémantique publié. Elles ne sont pas disponibles en DirectQuery.
- Un graphique en cascade n'accepte qu'une ligne constante sur l'axe Y. Les cartes géographiques n'acceptent aucune ligne d'analytique.

Les **barres d'erreur** se définissent de deux façons. **Par champ** utilise deux champs pour les limites supérieure et inférieure, en valeurs absolues ou relatives à la mesure. **Par pourcentage** applique le même pourcentage à chaque point. Sur un graphique en courbes, l'intervalle peut aussi s'afficher comme une **bande d'erreurs** ombrée.

La **prévision** a deux paramètres utiles aux questions : la **longueur de la prévision** (le nombre de points ou de périodes à prédire) et l'**intervalle de confiance** (la largeur de la zone ombrée). Un niveau de confiance plus élevé donne une zone plus large.

| Besoin | Réponse |
| --- | --- |
| Comparer chaque mois à une cible fixe de 500 | Ligne constante à 500 |
| Comparer chaque magasin à la moyenne des magasins visibles | Ligne de moyenne |
| Prédire les ventes des trois prochains mois | Graphique en courbes avec un axe de dates, puis Prévision |
| Montrer une mesure de laboratoire avec sa tolérance de 5 % | Barres d'erreur, par pourcentage |

> **Piège d'examen.** Si l'option de prévision n'apparaît pas, vérifiez d'abord le visuel : il faut un **graphique en courbes** avec un axe de dates ou d'heures. Un histogramme avec les mêmes données propose une courbe de tendance, pas une prévision.

<!-- section: outliers-anomalies | objectives: 3.3.5 -->
## Détecter les valeurs hors norme et les anomalies

Une **valeur hors norme** (outlier) est un point éloigné des autres, dans n'importe quel type de données. Une **anomalie** est une valeur inattendue dans une **série chronologique**.

**Valeurs hors norme.** Le nuage de points est le meilleur visuel pour elles, car il montre deux mesures pour chaque membre et laisse visibles les points isolés. Pour que le lecteur règle le seuil, écrivez une **mesure** plutôt qu'une colonne calculée. La colonne est calculée à l'actualisation et ignore les segments, alors que la mesure est réévaluée à chaque filtre. Cette mesure signale les magasins dont le taux de retour dépasse une valeur choisie dans un segment :

```text
Outlier Store Returns =
VAR Threshold = SELECTEDVALUE ( 'Return Threshold'[Rate], 0.1 )
RETURN
    IF ( [Return Rate] > Threshold, [Return Rate] )
```

**Anomalies.** Sur un graphique en courbes, activez **Anomalies** dans le volet Analytique. Le visuel marque les anomalies et ombre la **plage attendue** (expected range).

- **Sensibilité** : une valeur plus élevée détecte plus d'anomalies, car même un léger écart est marqué.
- **Expliquer par** : les champs que Power BI peut utiliser pour expliquer une anomalie. Si la zone est vide, il teste tous les champs du modèle.
- Sélectionnez une anomalie pour ouvrir ses explications possibles, classées par force. Un auteur peut ajouter une explication au rapport.

La détection d'anomalies demande une série chronologique sur l'axe et **au moins quatre points de données**. Elle ne fonctionne ni avec une légende, ni avec plusieurs valeurs, ni avec un axe secondaire. Elle ne se combine pas non plus avec la prévision ni avec les lignes min, max, moyenne, médiane et centile.

> **Piège d'examen.** Si la détection d'anomalies n'est pas disponible sur un graphique en courbes qui montre les ventes par mois et par région, retirez le champ de la **Légende**. Le réglage de la sensibilité n'est pas en cause.

<!-- section: copilot-model-summary | objectives: 3.3.6 -->
## Résumer le modèle sémantique avec Copilot

Dans le volet Copilot d'un rapport, demandez à Copilot de **résumer le modèle**, ou choisissez l'invite suggérée correspondante. Le résumé vous aide à comprendre les données, à repérer les informations utiles et à décider quoi explorer. Servez-vous-en avant de créer des pages sur un modèle que quelqu'un d'autre a conçu.

| Vous demandez | Ce que lit Copilot |
| --- | --- |
| Un résumé du modèle sémantique | Le modèle : ses tables, colonnes et mesures |
| Un résumé de la page ou du rapport | Les visuels des pages |
| Un visuel de narration | Le contenu du rapport, pas tout le modèle |

Les prérequis qui apparaissent dans les questions :

- L'espace de travail est sur une **capacité Fabric payante (F2 ou supérieure)** ou une **capacité Premium (P1 ou supérieure)**. Une licence Pro ou PPU seule ne suffit pas, et une capacité d'essai non plus.
- L'administrateur autorise Copilot dans les **paramètres du locataire**. Hors des États-Unis et de l'Union européenne, un second paramètre doit autoriser le traitement des données en dehors de la région.
- Dans Power BI Desktop, il faut un accès en écriture à un espace de travail situé sur une telle capacité.

La qualité de la réponse dépend du modèle. Des noms de tables et de colonnes clairs, des descriptions sur les mesures et des colonnes techniques masquées aident Copilot autant que les auteurs de rapports. Vérifiez chaque résumé généré avant de le partager.

> **Piège d'examen.** Si Copilot n'apparaît pas pour un utilisateur qui a une licence Pro, acheter PPU ne règle pas le problème. Déplacez l'espace de travail vers une capacité payante F2 ou P1, ou supérieure, et vérifiez le paramètre du locataire.

<!-- section: key-points -->
## Points clés

- Analyser explique un point par rapport au point précédent. Cela ne fonctionne ni sur le premier point, ni en DirectQuery, ni dans les rapports distribués dans une application.
- Regroupement = membres que vous choisissez. Compartimentage = tranches égales sur un champ numérique, de date ou d'heure, jamais sur une mesure. Clustering = ressemblance trouvée par l'algorithme ; utilisez un visuel Table pour plus de deux mesures.
- Les influenceurs clés classent les facteurs d'une métrique ; Développer par fixe le niveau d'analyse d'une mesure. L'arborescence de décomposition détaille une mesure dans n'importe quel ordre, avec des fractionnements par IA facultatifs et des niveaux verrouillés.
- Ligne constante = cible fixe. Les lignes de moyenne, de médiane et de centile suivent les filtres.
- La prévision et la détection d'anomalies n'existent que sur un graphique en courbes avec un axe temporel. Les anomalies demandent quatre points, aucune légende et une seule valeur.
- Utilisez une mesure, pas une colonne calculée, pour un seuil de valeurs hors norme que le lecteur peut changer.
- Un résumé du modèle avec Copilot demande une capacité payante F2 ou P1, ou supérieure, et le paramètre du locataire.
- Références : [Volet Analytique](https://learn.microsoft.com/power-bi/transform-model/desktop-analytics-pane), [Influenceurs clés](https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-influencers), [Détection d'anomalies](https://learn.microsoft.com/power-bi/visuals/power-bi-visualization-anomaly-detection), [Copilot pour les rapports](https://learn.microsoft.com/power-bi/create-reports/copilot-reports-overview).
