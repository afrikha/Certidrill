Deux fonctionnalités raccourcissent la création de rapports : Copilot, qui ébauche des pages, des plans et des résumés à partir d'une invite, et les calculs visuels, qui calculent sur les données déjà présentes dans un visuel. Les questions d'examen portent sur les prérequis de Copilot, sur ce que lit chaque fonctionnalité de Copilot, et sur les cas où un calcul visuel remplace une mesure.

<!-- section: copilot-requirements | objectives: 3.1.3, 3.1.7, 3.1.8 -->
## Ce qu'il faut à Copilot avant de commencer

| Exigence | Détail |
| --- | --- |
| Capacité | Capacité Fabric payante F2 ou supérieure, ou Power BI Premium P1 ou supérieure. Les capacités d'essai sont exclues |
| Licence | Pro ou Premium par utilisateur (PPU) seule ne suffit pas ; un espace de travail PPU n'est pas pris en charge |
| Paramètre du locataire | **Users can use Copilot and other features powered by Azure OpenAI** : activé par défaut, un administrateur peut le désactiver ou le limiter à des groupes |
| Région | Capacité dans une région prise en charge. Hors des États-Unis et de la limite de données de l'UE, un administrateur doit aussi autoriser le traitement des données hors de la région |
| Service | Le rapport se trouve dans un espace de travail lié à une telle capacité |
| Power BI Desktop | Connectez-vous et sélectionnez un **espace de travail compatible avec Copilot** où vous êtes Admin, Member ou Contributor. Il peut être différent de celui où vous publiez |

| Tâche | Accès nécessaire |
| --- | --- |
| Résumer un rapport dans le volet Copilot | Accès en lecture au rapport, à l'application ou à l'espace de travail |
| Créer des pages de rapport, ajouter un visuel de narration | Accès en modification à l'espace de travail ou au rapport, ou autorisation Build (création) sur le modèle sémantique |

> **Piège d'examen.** « Le bouton Copilot est présent mais désactivé dans Power BI Desktop, tous les utilisateurs ont PPU » : la réponse est un espace de travail sur une capacité F2 ou P1 (ou le paramètre du locataire), pas une autre licence utilisateur.

Le volet Copilot **à l'intérieur d'un rapport** est conservé. Le Copilot autonome en plein écran et le Copilot limité à une application sont mis hors service en janvier 2027 : ne les choisissez pas pour une nouvelle solution.

Copilot fonctionne mieux sur un modèle propre : noms de tables et de colonnes explicites, descriptions, colonnes techniques masquées, mesures pour les chiffres clés. Le bouton **Préparer les données pour l'IA** (Prep data for AI, préversion) ajoute trois outils au modèle sémantique :

| Outil | But |
| --- | --- |
| Schéma de données IA (AI data schema) | Limiter Copilot aux tables, colonnes et mesures utiles |
| Réponses vérifiées (verified answers) | Associer des phrases déclencheuses à un visuel approuvé par l'auteur |
| Instructions IA (AI instructions) | Donner le contexte et les règles métier en langage courant |

<!-- section: copilot-pages | objectives: 3.1.7, 3.1.8 -->
## Suggérer du contenu et créer une page de rapport

Les deux commencent au même endroit : ouvrez le rapport (dans le service, sélectionnez **Modifier**), puis **Copilot** dans le ruban.

| Vous voulez | Faites ceci | Résultat |
| --- | --- | --- |
| Des idées, car vous ne connaissez pas encore le modèle | **Suggérer du contenu pour ce rapport** | Un **plan** : des pages suggérées, chacune avec un titre et une description. Rien n'est ajouté tant que vous ne choisissez pas de créer une page |
| Une page sur un sujet que vous connaissez | Saisir une invite qui décrit la page | Une nouvelle page avec des visuels |
| Changer l'existant | Demander d'ajouter, de remplacer ou de supprimer un visuel | La page est modifiée ; annuler et rétablir sont disponibles |

Une bonne invite nomme le sujet, les mesures et les dimensions :

```text
Create a page to compare sales amount, revenue and profit margin
by product category and region, with the monthly trend for the current year.
```

Ordre habituel du travail :

1. Préparer le modèle sémantique (noms, mesures, instructions IA).
2. **Suggérer du contenu pour ce rapport** pour obtenir un plan.
3. Créer les pages que vous retenez.
4. Affiner chaque page avec des invites, puis à la main.
5. Vérifier les chiffres, mettre en forme et enregistrer.

Connaissez les limites, car elles décident des questions « pourquoi cela ne fonctionne-t-il pas ? » :

- Copilot ne peut pas créer de pages sur un modèle de streaming en temps réel, sur une connexion active à Analysis Services, ni sur un modèle où les **mesures implicites sont désactivées** (un groupe de calcul les désactive).
- Pour créer ou modifier des pages avec Copilot, l'option **Q&A** (Questions et réponses) doit être activée dans les paramètres du modèle sémantique.
- Il ne prend pas en charge les visuels personnalisés, et ne change ni les styles ni les formats : utilisez un thème et le volet Format.
- La page est une ébauche : la même invite peut donner un autre résultat. L'auteur reste responsable du contenu.
- Un administrateur peut choisir un thème organisationnel comme thème par défaut des pages générées par Copilot.

> **Piège d'examen.** « Suggérer » et « créer » sont deux objectifs. Une demande d'aperçu des pages possibles, avant toute construction = **Suggérer du contenu pour ce rapport**. Une demande de page sur un sujet donné = une invite.

<!-- section: copilot-narrative | objectives: 3.1.3 -->
## Créer un visuel narratif avec Copilot

Le visuel **Narration** (Narrative) place un résumé en texte sur la page. Il a deux modes :

| | Mode Copilot | Mode personnalisé (narration intelligente) |
| --- | --- | --- |
| Texte | Généré par l'IA à partir d'une invite | Généré par des règles, puis modifié librement, avec des valeurs dynamiques |
| Capacité | Prérequis de Copilot | Aucune |
| Modifier le texte | Uniquement par des invites (ton, longueur, puces) | Directement, comme une zone de texte |
| Réaction aux filtres | Le lecteur sélectionne **actualiser** dans le visuel | Mise à jour automatique |

Étapes :

1. Dans le volet **Visualisations**, sélectionnez **Narration**. Le mode Copilot s'ouvre par défaut quand il est disponible.
2. Choisissez une invite suggérée ou écrivez la vôtre, puis **Créer**.
3. Choisissez la portée : tout le rapport, certaines pages ou certains visuels.
4. Lisez le résumé ; ses notes de bas de page montrent de quel visuel vient chaque affirmation.
5. Ajustez avec une autre invite, par exemple « pour des dirigeants, en trois puces ».

Ce qu'il lit est important : la narration résume **ce qui se trouve sur le canevas du rapport**, pas le modèle sémantique sous-jacent. Des titres et des noms d'axes clairs améliorent le texte ; une mesure qu'aucun visuel n'affiche ne peut pas y figurer.

> **Piège d'examen.** Après un changement de segment, la narration Copilot affiche toujours l'ancien texte jusqu'à ce que quelqu'un l'actualise. Si le texte doit suivre chaque sélection sans action, ou s'il n'y a pas de capacité Copilot, utilisez le mode personnalisé.

Autres points à connaître :

- C'est l'invite qui est enregistrée avec le rapport, pas un texte figé : le résumé est généré à nouveau au chargement du rapport.
- Certains types de visuels, comme les influenceurs clés, ne sont pas résumés.
- Les visuels que seul un signet fait apparaître peuvent être inclus avec **Afficher les visuels masqués du signet**, quand le signet ne capture pas les données et qu'un bouton ou un navigateur y mène.
- Un lecteur sans autorisation de modification ne peut pas ajouter le visuel, mais peut demander un résumé dans le volet Copilot.

<!-- section: visual-calculations | objectives: 3.1.11 -->
## Créer des calculs visuels

Un **calcul visuel** (visual calculation) est une formule DAX stockée sur un visuel, pas dans le modèle sémantique. Il travaille sur les valeurs agrégées affichées par le visuel, appelées **matrice visuelle**. Sélectionnez le visuel, puis **Accueil > Nouveau calcul visuel** ; la partie inférieure du bouton propose des modèles.

```text
Profit = [Sales Amount] - [Total Product Cost]

Running total = RUNNINGSUM ( [Sales Amount] )

Moving average = MOVINGAVERAGE ( [Sales Amount], 3 )

Versus previous = [Sales Amount] - PREVIOUS ( [Sales Amount] )

Percent of parent = DIVIDE ( [Sales Amount], COLLAPSE ( [Sales Amount], ROWS ) )

Percent of grand total = DIVIDE ( [Sales Amount], COLLAPSEALL ( [Sales Amount], ROWS ) )
```

| Fonction | Renvoie |
| --- | --- |
| `RUNNINGSUM` | La somme du début de l'axe jusqu'à la ligne actuelle |
| `MOVINGAVERAGE` | La moyenne sur une fenêtre de lignes |
| `PREVIOUS`, `NEXT` | La valeur de la ligne précédente ou suivante |
| `FIRST`, `LAST` | La valeur de la première ou de la dernière ligne de l'axe |
| `COLLAPSE`, `COLLAPSEALL` | La valeur au niveau supérieur, ou au niveau du total |
| `EXPAND`, `EXPANDALL` | La valeur au niveau inférieur, ou au niveau le plus bas |

Une formule ne peut utiliser que ce qui se trouve **sur le visuel** : ajoutez d'abord le champ. S'il ne doit pas apparaître, **masquez-le** dans la fenêtre d'édition ; le calcul l'utilise toujours.

Deux paramètres facultatifs suivent la disposition du visuel :

- **Axis** : la direction. `ROWS` (de haut en bas, la valeur par défaut habituelle), `COLUMNS` (de gauche à droite), ou les deux combinés. `ROWPAGES` parcourt les petits multiples.
- **Reset** : l'endroit où le calcul recommence. `NONE` par défaut ; `HIGHESTPARENT` recommence au niveau le plus haut (chaque année), `LOWESTPARENT` au parent direct (chaque trimestre pour des mois).

```text
Year to date = RUNNINGSUM ( [Sales Amount], HIGHESTPARENT )
```

> **Piège d'examen.** Reset exige plusieurs niveaux sur l'axe. Avec un seul champ en lignes, rien ne recommence.

<!-- section: choose-calculation | objectives: 3.1.11 -->
## Calcul visuel, mesure ou colonne calculée

| | Colonne calculée | Mesure | Calcul visuel |
| --- | --- | --- | --- |
| Stocké dans | Le modèle | Le modèle | Un seul visuel |
| Calculé | À l'actualisation | À la demande | À la demande |
| Travaille sur | Les lignes de détail | Les lignes de détail, dans le contexte de filtre | Les valeurs agrégées du visuel |
| Réutilisable dans d'autres visuels | Oui | Oui | Non |
| Utilisable dans un segment ou sur un axe | Oui | Non | Non |

Choisissez un **calcul visuel** pour un cumul, une moyenne mobile, un pourcentage du parent ou une comparaison avec la ligne précédente, dans **un seul** visuel, avec un DAX simple et de bonnes performances. Choisissez une **mesure** quand plusieurs visuels ou rapports ont besoin de la même définition, ou quand la formule a besoin de champs ou de relations extérieurs au visuel.

Limites qui reviennent dans les questions :

- `USERELATIONSHIP`, `RELATED` et `RELATEDTABLE` ne sont pas disponibles : aucun accès aux relations du modèle.
- Non pris en charge dans les segments, les visuels R et Python, les influenceurs clés, l'arborescence de décomposition, la narration intelligente, le visuel de rapport paginé et les visuels personnalisés.
- Vous ne pouvez pas trier un visuel selon un calcul visuel, le copier vers un autre visuel, ni laisser les lecteurs le personnaliser.
- Un visuel qui en contient un ne peut pas être épinglé à un tableau de bord ni utilisé avec **Publier sur le web**.
- Ses résultats ne figurent jamais dans une exportation de données sous-jacentes.

Un calcul visuel peut renvoyer un code couleur. Définissez son type de données sur **Texte** dans **Format des données**, masquez-le, puis sélectionnez-le comme **Valeur du champ** de la mise en forme conditionnelle :

```text
Color = IF ( [Progress] > 0.5, "#5BA300", "#E91C1C" )
```

> **Conseil d'examen.** « Sans modifier le modèle sémantique » ou « seulement dans ce visuel » oriente vers un calcul visuel. « Dans tous les rapports de l'entreprise » oriente vers une mesure.

<!-- section: key-points -->
## Points clés

- Copilot : capacité payante F2+ ou P1+, paramètre du locataire activé, région prise en charge. Pas Pro ou PPU seule, pas d'essai.
- **Suggérer du contenu pour ce rapport** donne un plan ; une invite crée ou modifie une page. Pas de visuel personnalisé, pas de mise en forme.
- La narration Copilot lit les visuels du rapport, ne se modifie que par des invites, et c'est le lecteur qui l'actualise après un changement de filtre.
- Mode personnalisé de la narration : sans capacité Copilot, texte modifiable, mise à jour automatique.
- Calcul visuel = DAX sur la matrice visuelle, pour un seul visuel ; le champ doit être sur le visuel, même masqué.
- `RUNNINGSUM`, `MOVINGAVERAGE`, `PREVIOUS`, `COLLAPSE` ; **Axis** donne la direction, **Reset** le point de redémarrage.
- Réutilisation dans plusieurs visuels ou accès aux relations = mesure.
