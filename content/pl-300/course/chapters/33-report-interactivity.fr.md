Un rapport se lit en cliquant : une sélection filtre les autres visuels, un bouton ouvre une page, une info-bulle donne le détail. Les questions d'examen décrivent le comportement attendu par les lecteurs et demandent quelle fonctionnalité le fournit, et surtout quelle option doit être activée ou désactivée pour qu'il fonctionne.

<!-- section: choose-feature | objectives: 3.2.1, 3.2.2, 3.2.4, 3.2.8 -->
## Quelle fonctionnalité pour quel comportement

| Exigence | Fonctionnalité |
| --- | --- |
| Détail d'un élément sur une autre page, filtrée sur cet élément | **Extraction (drillthrough)** |
| Passer de l'année au trimestre puis au mois dans un même visuel | **Exploration vers le bas (drill down)** dans une hiérarchie |
| Petit complément de détail au survol, sans quitter la page | **Info-bulle de page de rapport** (report page tooltip) |
| Basculer entre un graphique et une table au même endroit | **Signets (bookmarks)** sur des boutons |
| Revenir à un état de filtres préparé | **Signet** avec **Données** activé |
| Passer d'une page à l'autre avec des boutons qui suivent les noms des pages | **Navigateur de pages** |
| Un seul choix d'année appliqué à plusieurs pages | **Synchronisation des segments (sync slicers)** |
| Une sélection qui ne doit pas changer un visuel donné | **Modifier les interactions** > Aucun |

> **Piège d'examen.** L'exploration (drill **down**) reste dans le visuel et demande une hiérarchie. L'extraction (drill**through**) change de page et demande un champ dans la zone d'extraction de la page cible.

<!-- section: bookmarks | objectives: 3.2.1 -->
## Configurer des signets

Un **signet de rapport** capture l'état d'une page : page actuelle, filtres, segments, sélection dans les visuels, ordre de tri, niveau d'exploration, visibilité des objets, mode focus ou projecteur. Ouvrez **Affichage > Signets**, préparez la page, puis sélectionnez **Ajouter**. Après une modification, utilisez **Plus d'options (...) > Mettre à jour** : un signet ne suit pas de lui-même les changements ultérieurs.

Les options du signet décident de ce qu'il restaure :

| Option | Activée | Désactivée |
| --- | --- | --- |
| **Données** | Restaure les filtres et les segments | Conserve les filtres actuels du lecteur |
| **Affichage** | Restaure les visuels visibles et le projecteur | La visibilité ne change pas |
| **Page actuelle** | Va à la page où le signet a été créé | S'applique à la page consultée |
| **Tous les visuels** / **Visuels sélectionnés** | Tous les visuels de la page | Seulement les visuels sélectionnés à la création ou à la mise à jour du signet |

Cas typique, une bascule graphique/table :

1. Placez le graphique et la table au même endroit.
2. Dans le volet **Sélection**, masquez la table ; ajoutez le signet « Graphique ».
3. Masquez le graphique, affichez la table ; ajoutez le signet « Table ».
4. Sur les deux signets, désactivez **Données**, et choisissez **Visuels sélectionnés** si d'autres objets de la page doivent rester tels quels.
5. Ajoutez deux boutons avec l'action **Signet**, ou un navigateur de signets.

> **Piège d'examen.** « Quand les utilisateurs passent du graphique à la table, leurs choix de segments sont perdus » : le signet a été enregistré avec **Données** activé. Désactivez cette option.

- Un bouton **réinitialiser les filtres** = un signet de la page sans aucune sélection, **Données** activé. Pour les segments seuls, un bouton **Effacer tous les segments** suffit.
- Les **groupes de signets** (en sélectionner plusieurs, Plus d'options > Groupe) organisent la liste et alimentent un navigateur de signets. **Afficher** (View) fait défiler les signets en diaporama ; depuis un signet placé dans un groupe, seul ce groupe défile.
- Un signet ne stocke pas la **position** des visuels. Si un segment est ajouté à la page après la création du signet, l'application du signet efface la sélection de ce segment.

Les **signets personnels** sont créés par les lecteurs dans le service Power BI, sans autorisation de modification : 20 au maximum par rapport et 2 000 pour l'ensemble des rapports, non regroupables, et l'un d'eux peut devenir la vue par défaut du lecteur. Ils expirent au bout de six mois.

<!-- section: tooltips | objectives: 3.2.2 -->
## Créer des info-bulles personnalisées

| Type | Contenu | Où la définir |
| --- | --- | --- |
| Info-bulle de visuel (par défaut) | Champs du visuel, plus ceux de la zone **Info-bulle** | Volet de création de visuel ; **Général > Info-bulles** pour l'apparence |
| Info-bulle de page de rapport | Une petite page de rapport, filtrée sur le point de données | Une page définie comme info-bulle |
| Info-bulle d'aide (help tooltip) | Texte ou page qui explique le visuel, depuis une icône de l'en-tête | **Général > Icônes d'en-tête > Info-bulle d'aide** |

Si une valeur de plus suffit, faites glisser la mesure dans la zone **Info-bulle** : aucune page à créer.

Pour créer une **info-bulle de page de rapport** :

1. Ajoutez une page. Dans **Format > Informations sur la page**, activez l'utilisation comme info-bulle.
2. Dans **Paramètres du canevas**, choisissez le type **Info-bulle** (320 x 240 pixels). Réglez l'affichage de la page sur **Taille réelle** pour voir la dimension effective.
3. Ajoutez les visuels.
4. Faites glisser les champs déclencheurs dans **Champs d'info-bulle**. Tout visuel qui utilise l'un de ces champs affiche automatiquement la page.
5. Masquez la page.

Pour imposer une page à un visuel, ou choisir quand deux pages correspondent : **Général > Info-bulles > Type : Page de rapport**, puis sélectionnez la **Page**. **Auto** revient au choix automatique.

Limites : une info-bulle de page de rapport n'est pas interactive (ni segment, ni bouton, ni défilement), un lecteur d'écran ne lit pas son contenu, elle ne fonctionne pas sur les vignettes de tableau de bord, et les visuels R et Python n'y apparaissent pas. Les tables et les matrices n'ont pas de zone **Info-bulle**, mais acceptent une info-bulle de page de rapport.

> **Piège d'examen.** La page d'info-bulle existe mais c'est l'info-bulle par défaut qui apparaît : la page n'est pas définie comme info-bulle, ou le champ de **Champs d'info-bulle** n'est pas dans le visuel, ou il y a une autre agrégation (Somme d'un côté, Moyenne de l'autre).

<!-- section: interactions | objectives: 3.2.3 -->
## Modifier les interactions entre visuels

Par défaut, une sélection dans un visuel agit sur tous les autres visuels de la page. Dans Desktop, sélectionnez le visuel **source**, puis **Format > Modifier les interactions** ; des icônes apparaissent sur les autres visuels :

| Icône | Effet sur le visuel cible |
| --- | --- |
| **Filtrer** | N'affiche que les données de la sélection (filtrage croisé) |
| **Mettre en évidence** (Highlight) | Garde toutes les données, estompe ce qui n'est pas sélectionné (mise en évidence croisée) |
| **Aucun** | Ne réagit pas |

- Les graphiques en courbes, les nuages de points et les cartes géographiques ne peuvent être que **filtrés**, pas mis en évidence.
- Le réglage se fait par paire et dans un seul sens : pour isoler A et B l'un de l'autre, mettez Aucun sur B depuis A, puis sur A depuis B.
- Il vaut aussi pour les segments : un segment peut laisser une carte intacte, par exemple une carte avec le total de l'entreprise.
- Explorer un visuel vers le bas ne filtre pas les autres par défaut. Pour changer cela : **Format > Appliquer des filtres d'exploration à > Page entière** (dans le service : **Interactions visuelles > L'exploration filtre les autres visuels**).

> **Piège d'examen.** Pour voir la part de la sélection dans la barre totale, choisissez **Mettre en évidence**. Pour ne voir que les valeurs de la sélection, avec un axe qui s'adapte, choisissez **Filtrer**.

<!-- section: sync-slicers | objectives: 3.2.6 -->
## Configurer la synchronisation des segments

Un segment n'agit que sur sa propre page. Pour l'étendre : **Affichage > Synchroniser les segments**, sélectionnez le segment, puis cochez les pages.

| Colonne | Cochée |
| --- | --- |
| **Synchroniser** (Sync) | La sélection filtre cette page et est partagée avec les autres pages synchronisées |
| **Visible** | Le segment apparaît sur cette page |

**Synchroniser** coché et **Visible** décoché filtre une page sans y montrer le segment : utile pour gagner de la place, mais prévenez le lecteur, par exemple avec un titre dynamique.

Sous **Options avancées**, un **nom de groupe** relie des segments distincts : ceux qui portent le même nom partagent leur sélection (**Sync filter changes**) ou leur champ (**Sync field changes**). Cela convient à deux segments basés sur des tables différentes.

> **Piège d'examen.** Toutes les pages doivent être filtrées sur la même valeur, sans choix pour le lecteur : un filtre **Filtres sur toutes les pages** est plus simple. Le lecteur doit choisir, sur certaines pages seulement : synchronisation des segments.

<!-- section: navigation | objectives: 3.2.4 -->
## Configurer la navigation

Les boutons, les formes et les images ont une carte **Action** :

| Type d'action | Effet |
| --- | --- |
| **Précédent** (Back) | Revient à la page précédente |
| **Navigation de page** | Ouvre une page du rapport |
| **Signet** | Applique un signet |
| **Extraction** (Drill through) | Ouvre une page d'extraction, filtrée sur la sélection |
| **URL web** | Ouvre une page web |
| **Appliquer tous les segments**, **Effacer tous les segments** | Agissent sur tous les segments de la page |

Un **navigateur** (Insérer > Boutons > Navigateur) crée tout un ensemble de boutons :

- **Navigateur de pages** : un bouton par page, avec les noms et l'ordre des pages. Il se met à jour quand vous ajoutez, renommez, déplacez ou supprimez une page. Les pages masquées et les pages d'info-bulle peuvent en être exclues.
- **Navigateur de signets** : un bouton par signet, ou par signet d'un groupe choisi. **Autoriser la désélection** ajoute un état neutre.

La destination d'un bouton peut être conditionnelle : utilisez **fx** sur **Destination** avec un champ ou une mesure de texte qui renvoie le nom exact de la page. Un bouton et un segment à sélection unique peuvent alors remplacer de nombreux boutons.

Les boutons ont une mise en forme par état (par défaut, au survol, sur appui, désactivé, chargement). Dans Desktop, appuyez sur **Ctrl** et sélectionnez le bouton pour le tester ; les lecteurs n'ont qu'à le sélectionner.

> **Piège d'examen.** « La navigation doit suivre les pages nouvelles et renommées sans maintenance » = navigateur de pages, pas une rangée de boutons avec l'action Navigation de page.

<!-- section: drillthrough | objectives: 3.2.8 -->
## Configurer l'extraction

1. Créez la page de détail.
2. Dans la section **Extraction** du volet Visualisations, ajoutez le champ à la zone, par exemple `Product[Product Name]`. Plusieurs champs sont possibles.
3. Power BI ajoute un bouton **Précédent** à la page.
4. Construisez les visuels ; masquez la page.

Le lecteur fait un clic droit sur un point de données d'un visuel qui contient ce champ, puis sélectionne **Extraction** et la page. La page cible reçoit la valeur du point, et les filtres de la page source sont transmis aussi.

| Besoin | Solution |
| --- | --- |
| Rendre l'extraction visible pour ceux qui ne font pas de clic droit | Bouton avec l'action **Extraction** et une destination. Il est désactivé tant qu'un point de données n'est pas sélectionné |
| Partir de l'info-bulle | **Actions** dans l'info-bulle du visuel |
| Aller à une page d'un autre rapport | **Extraction entre rapports (cross-report drillthrough)** |

Pour l'**extraction entre rapports**, les deux rapports sont publiés dans le même espace de travail, l'option est activée dans les paramètres du rapport **cible**, et les champs ont les mêmes noms et les mêmes types dans les deux modèles. Elle ne fonctionne que dans le service Power BI, pas entre deux fichiers dans Desktop.

Si la page manque dans le menu, vérifiez que :

- le champ de la zone est vraiment dans le visuel source, et pas une autre colonne au contenu identique ;
- le champ n'est pas agrégé (Somme, Nombre) dans le visuel source ;
- pour un bouton, un point de données est sélectionné.

> **Piège d'examen.** Une page d'extraction est interactive, une page d'info-bulle ne l'est pas. « Les utilisateurs doivent pouvoir filtrer ou exporter le détail » = extraction.

<!-- section: key-points -->
## Points clés

- Signet : **Données** = filtres et segments, **Affichage** = visibilité, **Page actuelle** = navigation. Désactivez **Données** pour une bascule de visuels.
- Signets personnels : créés par les lecteurs, 20 par rapport.
- Page d'info-bulle : type Info-bulle, utilisation comme info-bulle activée, champ dans **Champs d'info-bulle**, page masquée, aucune interaction.
- Modifier les interactions : depuis le visuel source, Filtrer, Mettre en évidence ou Aucun sur chaque cible.
- Synchronisation des segments : **Synchroniser** applique le filtre, **Visible** montre le segment ; les deux sont indépendants.
- Le navigateur de pages et le navigateur de signets se mettent à jour d'eux-mêmes.
- Extraction : champ dans la zone de la page cible, clic droit ou bouton, bouton Précédent ajouté automatiquement ; entre rapports, même espace de travail et mêmes noms de champs.
