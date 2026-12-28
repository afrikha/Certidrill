Un rapport juste peut rester difficile à utiliser : des mois dans l'ordre alphabétique, une page illisible sur un téléphone, un graphique qu'un lecteur d'écran ne sait pas décrire, des données vieilles de 30 minutes. Ce chapitre présente les paramètres qui règlent ces problèmes, avec les limites et les prérequis sur lesquels reposent les questions d'examen.

<!-- section: sorting | objectives: 3.2.5 -->
## Appliquer le tri aux visuels

Pour trier un visuel : **Plus d'options (...) > Axe de tri**, puis le champ et le sens. Dans une table, sélectionnez un en-tête de colonne ; **Maj** + sélection ajoute une seconde colonne de tri. Certains visuels n'ont pas d'option de tri, par exemple le treemap, la jauge, la carte, le nuage de points et la carte choroplèthe.

Une colonne de texte se trie par ordre alphabétique : April, August, December. Pour obtenir partout l'ordre du calendrier, définissez l'ordre **dans le modèle** :

1. Dans la vue Rapport, sélectionnez `Date[Month Name]`.
2. **Outils de colonne > Trier par colonne** > `Date[Month Number]`.
3. Masquez `Month Number` si les lecteurs n'en ont pas besoin.

Le réglage s'applique à tous les visuels, segments et rapports basés sur le modèle.

Conditions :

- Les deux colonnes sont au même niveau de détail, dans la même table.
- Chaque valeur de la colonne triée correspond à **exactement une** valeur de la colonne de tri. `January 2026` trié selon un numéro de mois de 1 à 12 mélange les années : utilisez un nombre `YearMonth` comme 202601.
- La colonne de tri a le bon type : des numéros de mois stockés en texte donnent 1, 10, 11, 2.
- Une colonne marquée comme colonne clé ignore son ordre de tri.

> **Piège d'examen.** « Impossible de trier Month Name par Date » : chaque nom de mois correspond à de nombreuses dates. La colonne de tri doit avoir une seule valeur par mois, comme le numéro du mois.

Si vous ne pouvez pas modifier le modèle, ajoutez le champ de tri à la zone **Info-bulle** du visuel, puis sélectionnez-le dans **Axe de tri** : cela ne corrige qu'un seul visuel.

<!-- section: group-layer | objectives: 3.2.7 -->
## Regrouper et superposer des visuels

Le volet **Sélection** (Affichage > Sélection) liste tous les objets de la page et comporte deux onglets :

| Onglet | Ce qu'il définit |
| --- | --- |
| **Ordre des couches** (Layer order) | Quel objet est devant les autres quand ils se superposent |
| **Ordre de tabulation** (Tab order) | L'ordre dans lequel le clavier et les lecteurs d'écran parcourent la page |

- **Grouper** : sélectionnez plusieurs objets avec **Ctrl**, puis **Format > Grouper**. Le groupe se déplace, se redimensionne, se masque et s'affiche comme un seul objet, et peut avoir sa propre couleur d'arrière-plan. Les groupes peuvent être imbriqués.
- **Masquer** : l'icône en forme d'œil. Masquer un groupe masque tous ses objets. Un segment masqué filtre toujours la page.
- **Renommer** : double-cliquez sur le nom. Des noms clairs facilitent la gestion des signets et de l'ordre de tabulation.
- Pour aligner : **Format > Aligner** (bords, centre, répartition égale), **Aligner sur la grille**, quadrillage et repères intelligents. **Verrouiller les objets** empêche les déplacements accidentels.

> **Piège d'examen.** « Déplacer cinq visuels ensemble et les masquer en un clic » = groupe. « Mettre le logo devant le graphique » = ordre des couches. « Lire le titre avant le graphique » = ordre de tabulation.

<!-- section: export-settings | objectives: 3.2.9 -->
## Configurer les paramètres d'exportation

L'auteur choisit, dans les paramètres du rapport (Desktop : **Fichier > Options et paramètres > Options > Fichier actuel > Paramètres du rapport > Exporter des données**), ce que les lecteurs peuvent exporter depuis les visuels :

| Paramètre du rapport | Le lecteur peut exporter |
| --- | --- |
| Données résumées | Ce que montre le visuel, agrégé |
| Données résumées et sous-jacentes | Aussi les lignes de détail du modèle |
| Aucune | Rien |

Les **paramètres du locataire** fixés par l'administrateur l'emportent sur le paramètre du rapport.

| Format | Maximum | Remarques |
| --- | --- | --- |
| `.csv` | 30 000 lignes | Pas de lignes de total, pas d'étiquette de confidentialité. Seul format dans Power BI Desktop |
| `.xlsx` | 150 000 lignes | Pour une matrice avec la disposition actuelle, 150 000 intersections de données |
| `.xlsx` avec connexion active | 500 000 lignes | Données résumées ; reprend l'étiquette du modèle sémantique |

| Option | Résultat |
| --- | --- |
| **Données avec la disposition actuelle** | Garde l'aspect de la table ou de la matrice, dans Excel |
| **Données résumées** | Mêmes données, sous forme de table plate |
| **Données sous-jacentes** | Lignes sans l'agrégation ; peut exiger l'autorisation **Build** (création) sur le modèle sémantique |

Avec DirectQuery, une exportation est limitée à 16 Mo de données non compressées. Les données sous-jacentes ne sont pas disponibles si le visuel affiche les éléments sans données, ou si les tables n'ont pas de clé unique. La sécurité au niveau des lignes s'applique toujours à l'exportation.

> **Piège d'examen.** « Les lecteurs doivent pouvoir exporter les chiffres du graphique, mais pas les transactions » = **Données résumées** seulement. Plus de lignes que ces limites, ou une liste mise en forme = rapport paginé.

<!-- section: mobile | objectives: 3.2.10 -->
## Concevoir des rapports pour les appareils mobiles

Un téléphone tenu à la verticale affiche la **disposition mobile** (mobile layout) d'une page, si elle existe ; à l'horizontale, ou dans un navigateur, c'est la page normale qui s'affiche. Cette disposition n'est utilisée que par les applications mobiles Power BI.

1. **Affichage > Disposition mobile** (ou le sélecteur en bas de la page), dans Desktop ou dans le service.
2. Sélectionnez la **création automatique** (Auto-create) pour une première version, ou faites glisser des visuels depuis le volet **Visuels de page**.
3. Déplacez, redimensionnez et mettez en forme pour le téléphone.
4. Publiez le rapport : les deux dispositions partent ensemble.

| Fait | Conséquence |
| --- | --- |
| Seuls les visuels de la page sont disponibles | Vous pouvez en laisser de côté, mais pas ajouter un visuel qui n'existe que sur le téléphone |
| Un format modifié dans la disposition mobile est déconnecté de la disposition de bureau | La police peut être plus petite sur le téléphone sans aucun effet sur le bureau |
| La création automatique remplace la disposition mobile existante | Utilisez-la d'abord, puis ajustez |
| Les sélections des segments viennent de la disposition web | Définissez-y les valeurs par défaut |
| Les signets fonctionnent avec des visuels masqués | Placez aussi les visuels masqués |

> **Piège d'examen.** « Rendre le rapport plus lisible sur un téléphone sans changer la version de bureau » = disposition mobile. Ni un second rapport, ni un canevas plus petit. La disposition se définit **page par page**.

<!-- section: personalize | objectives: 3.2.11 -->
## Laisser les lecteurs personnaliser les visuels

Avec **Personnaliser les visuels**, un lecteur peut changer le type de visuel, remplacer une mesure ou une dimension, ajouter ou retirer une légende et changer l'agrégation, en mode Lecture et sans autorisation de modification. Le rapport lui-même ne change pas.

| Portée | Où |
| --- | --- |
| Tout le rapport | Paramètres du rapport > **Personnaliser les visuels** (Desktop ou service) |
| Une page | Volet Format de la page > **Personnaliser le visuel** |
| Un visuel | **Général > Icônes d'en-tête > Icônes > Personnaliser le visuel** |

- Un lecteur enregistre le résultat dans un **signet personnel** ; sans lui, l'exploration n'est pas conservée. **Rétablir les valeurs par défaut** supprime tout.
- Pour limiter les champs proposés, créez une **perspective** dans le modèle, puis sélectionnez-la comme **perspective du lecteur de rapport** (Report-reader perspective) dans le format de la page. Une perspective simplifie ; elle ne sécurise pas.
- Non disponible avec Publier sur le web, ni sur les téléphones. Les visuels personnalisés ne sont pas repris dans une exportation PDF ou PowerPoint.

> **Piège d'examen.** « Les lecteurs veulent un autre type de graphique ou une autre mesure, les auteurs ne veulent pas 10 variantes de la page » = Personnaliser les visuels. Pour filtrer seulement, un segment suffit.

<!-- section: accessibility | objectives: 3.2.12 -->
## Concevoir pour l'accessibilité

La navigation au clavier, la prise en charge des lecteurs d'écran, les couleurs à contraste élevé, le mode focus et la table **Afficher les données** (`Alt+Shift+F11`) sont intégrés. L'auteur doit configurer le reste :

| Besoin | Paramètre |
| --- | --- |
| Un lecteur d'écran décrit le visuel | **Texte de remplacement** (alt text) (Général), 250 caractères au maximum. Le titre et le type sont déjà lus : décrivez l'enseignement à retenir |
| La description suit les données | Texte de remplacement avec **fx** et une mesure DAX |
| Parcours logique au clavier | Volet **Sélection** > **Ordre de tabulation** |
| Ignorer les formes et images décoratives | Les masquer de l'ordre de tabulation |
| Courbes reconnaissables sans la couleur | **Marqueurs** d'une forme différente par série |
| Texte lisible | Rapport de contraste d'au moins 4,5:1 entre le texte et l'arrière-plan |
| Déficience de la vision des couleurs | Thème accessible ; éviter le rouge avec le vert ; ajouter une icône ou une étiquette à la couleur |

Vérifiez aussi ces points :

- Des titres et des étiquettes d'axe clairs, sans jargon ni acronymes.
- Aucune information importante dans une info-bulle seule : elle est difficile d'accès sans souris, et un lecteur d'écran ne lit pas une info-bulle de page de rapport.
- La même place et le même style pour les segments sur toutes les pages.
- Un ordre de tri choisi : la table **Afficher les données** l'utilise.
- Aucun son ni aucune vidéo qui démarre tout seul.

> **Piège d'examen.** L'ordre de tabulation et l'ordre des couches sont indépendants. Mettre un visuel au premier plan ne change pas le moment où le clavier l'atteint.

<!-- section: page-refresh | objectives: 3.2.13 -->
## Configurer l'actualisation automatique des pages

L'**actualisation automatique des pages** (automatic page refresh) fait interroger à nouveau la source par une page ouverte, à intervalle régulier. La carte **Actualisation de la page** du format de la page n'apparaît que si le modèle a une source interrogée en direct, comme **DirectQuery**. Un modèle purement Import ne la prend pas en charge : il dépend de l'actualisation du modèle sémantique.

| Type | Fonctionnement | Charge |
| --- | --- | --- |
| **Intervalle fixe** (fixed interval) | Tous les visuels de la page sont actualisés à chaque intervalle | Visuels x lecteurs, à chaque intervalle |
| **Détection des modifications** (change detection) | Une mesure est évaluée à intervalle régulier ; les visuels ne sont actualisés que si sa valeur change | Une seule requête tant que rien ne change |

La mesure de détection des modifications est unique dans le modèle : par exemple le nombre de lignes, ou le maximum de la date de dernière mise à jour.

| Où | Intervalle fixe | Détection des modifications |
| --- | --- | --- |
| Power BI Desktop | À partir de 1 seconde | Oui |
| Capacité partagée (espace de travail Pro) | 30 minutes au minimum | Non |
| Fabric F, Premium P ou PPU, DirectQuery | À partir de 1 seconde, selon l'administrateur | Oui, si l'administrateur l'autorise |
| Direct Lake sur une telle capacité | À partir de 1 seconde, selon l'administrateur | Non |

Sur une capacité dédiée, l'administrateur active ou désactive chaque type et fixe un minimum : 5 minutes par défaut pour l'intervalle fixe, 5 secondes par défaut pour l'évaluation de la mesure. Un intervalle plus court dans le rapport est relevé à ce minimum.

- Le réglage se fait **page par page**.
- Choisissez un intervalle plus long que la durée des requêtes, et proche du rythme d'arrivée des données. Power BI ne lance pas d'actualisation avant la fin de la précédente. Mesurez avec l'Analyseur de performances.
- Les requêtes d'actualisation n'utilisent pas le cache.

> **Piège d'examen.** « Réglé sur 10 secondes dans Desktop, mais actualisé toutes les 30 minutes une fois publié » : l'espace de travail est sur une capacité partagée. Si l'espace de travail a une capacité, regardez l'intervalle minimal de l'administrateur.

<!-- section: key-points -->
## Points clés

- **Trier par colonne** dans le modèle, avec une seule valeur de tri par valeur affichée ; l'astuce de l'info-bulle ne corrige qu'un visuel.
- Volet Sélection : **Ordre des couches** pour les superpositions, **Ordre de tabulation** pour le clavier ; grouper pour déplacer et masquer ensemble.
- Exportation : 30 000 lignes en csv, 150 000 en xlsx, 500 000 avec une connexion active ; le paramètre du locataire l'emporte sur celui du rapport.
- Disposition mobile : page par page, mêmes visuels, format indépendant, publiée avec le rapport.
- Personnaliser les visuels : rapport, page ou visuel ; perspective pour réduire les champs ; signet personnel pour enregistrer.
- Accessibilité : texte de remplacement (250 caractères), ordre de tabulation, marqueurs, contraste de 4,5:1, aucune information par la couleur ou l'info-bulle seule.
- Actualisation automatique des pages : DirectQuery, pas Import ; 30 minutes sur capacité partagée ; la détection des modifications exige une capacité dédiée ou PPU.
