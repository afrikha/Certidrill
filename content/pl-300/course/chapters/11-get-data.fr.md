Tout modèle Power BI commence par une connexion : un connecteur, des informations d'identification, un niveau de confidentialité, et une décision : copier les données ou les interroger sur place. Le PL-300 décrit une source et une contrainte (« pas plus d'une heure de latence », « le serveur change en production », « réutiliser le modèle certifié ») et demande la connexion, le paramètre ou le mode de stockage qui convient.

<!-- section: data-sources | objectives: 1.1.1 -->
## Identifier une source de données et s'y connecter

Dans Power BI Desktop, **Accueil > Obtenir des données** liste les connecteurs. Après la fenêtre de connexion et les informations d'identification, le **Navigateur** affiche les tables disponibles : **Charger** les envoie telles quelles dans le modèle, **Transformer les données** les ouvre d'abord dans l'éditeur Power Query.

Préférez le connecteur conçu pour la source à un connecteur générique (ODBC, OLE DB) : le connecteur SQL Server offre une meilleure expérience de sélection et prend en charge le **pliage des requêtes (query folding)**, c'est-à-dire des étapes traduites en une requête que la source exécute.

| Source ou besoin | Connecteur et remarques |
| --- | --- |
| SQL Server, Azure SQL Database | **Base de données SQL Server** : Import ou DirectQuery ; options avancées pour une instruction SQL native et un délai d'expiration de commande |
| Un classeur Excel local | **Classeur Excel** : Import seulement ; choisissez un tableau, une feuille ou une table suggérée |
| Fichier Excel dans SharePoint ou OneDrive professionnel | **Web**, avec le chemin du fichier copié depuis Excel et `?web=1` supprimé |
| De nombreux fichiers de même structure | **Dossier** ou **Dossier SharePoint**, puis **Combiner des fichiers** |
| Fichier texte, CSV, JSON, XML | Le connecteur du même nom : Import seulement |
| Tableau d'une page web | **Web** |
| Service OData | **Flux OData**, avec l'URL racine du service |
| Lakehouse, entrepôt ou modèle sémantique de l'organisation | **Catalogue OneLake** |
| Valeurs saisies à la main | **Entrer des données** |

Trois points décident de nombreuses questions sur les fichiers :

- **L'emplacement.** Le service Power BI ne peut pas lire un fichier de votre propre disque sans passerelle. SharePoint et OneDrive professionnel sont des emplacements cloud : le service les lit directement.
- **Combiner des fichiers** utilise un exemple de fichier (le premier par défaut) et applique ses étapes à tous les fichiers du dossier **et de ses sous-dossiers**. Pour exclure des fichiers, sélectionnez **Transformer les données** et filtrez la liste par extension ou chemin de dossier **avant** de combiner.
- **Le chemin réseau.** Utilisez le nom complet du serveur, pas son nom court, sinon l'actualisation peut échouer après la publication.

Un fichier **PBIDS** (`.pbids`) donne à des collègues une connexion toute prête : ils l'ouvrent, saisissent leurs propres informations d'identification et choisissent les tables. Il contient **une seule** source de données, sans informations d'identification ni liste de tables. Créez-le depuis **Paramètres de source de données > Exporter PBIDS**.

> **Piège d'examen.** Le connecteur SQL Server propose Import et DirectQuery ; les sources Excel, CSV, JSON et dossier ne proposent que **Import**. Une réponse qui propose DirectQuery vers un fichier CSV est toujours fausse.

<!-- section: shared-semantic-model | objectives: 1.1.1 -->
## Se connecter à un modèle sémantique partagé

Au lieu d'importer encore les mêmes tables, un rapport peut utiliser un modèle sémantique déjà publié. Dans Power BI Desktop, sélectionnez **Obtenir des données > Modèles sémantiques Power BI** (le catalogue OneLake s'ouvre), choisissez le modèle, puis **Se connecter**. Vous obtenez une **connexion active (live connection)** : le fichier `.pbix` contient le rapport, ni les données ni le modèle.

| Aspect | Connexion active à un modèle partagé |
| --- | --- |
| Autorisation nécessaire | **Build** sur le modèle sémantique. Les Contributor, Member et Admin de son espace de travail l'ont ; les autres la reçoivent directement, par un partage ou par une application |
| Ce que vous pouvez ajouter | Des mesures au niveau du rapport et des calculs visuels |
| Ce que vous ne pouvez pas faire | Modifier les tables, colonnes ou relations du modèle partagé, ou ouvrir Power Query |
| Sécurité | La RLS du modèle partagé s'applique aux lecteurs |
| Actualisation | Gérée une seule fois, sur le modèle partagé |
| Emplacement du rapport | Un autre espace de travail que celui du modèle est permis |

Choisissez-la quand le besoin parle d'une seule source de vérité, de mesures cohérentes ou de nombreux rapports sur les mêmes données. Si le propriétaire modifie le modèle, tous les rapports connectés reflètent le changement ; si le modèle est supprimé, les rapports ne fonctionnent plus.

Pour ajouter votre propre table ou changer la structure, sélectionnez **Apporter des modifications à ce modèle**. Power BI Desktop crée alors un modèle local qui atteint le modèle partagé en DirectQuery : c'est un modèle composite, et non plus une simple connexion active.

> **Piège d'examen.** Un analyste voit le rapport mais ne peut pas connecter Power BI Desktop à son modèle sémantique. Il manque l'autorisation **Build** sur le modèle sémantique, pas un rôle d'espace de travail plus élevé : donner le rôle Contributor permettrait aussi à l'analyste de modifier le contenu.

<!-- section: source-settings | objectives: 1.1.2 -->
## Changer les paramètres de source de données et les informations d'identification

Dans Power BI Desktop, ouvrez **Fichier > Options et paramètres > Paramètres de source de données** (aussi **Paramètres de source de données** sous l'onglet Accueil de l'éditeur Power Query). Deux étendues sont disponibles : les sources du **fichier actuel**, et les **autorisations globales** enregistrées sur votre ordinateur.

| Besoin | Action |
| --- | --- |
| Le fichier ou le serveur a changé d'emplacement | **Changer la source**, puis saisir le nouveau chemin ou serveur |
| Un autre compte ou une autre méthode d'authentification | **Modifier les autorisations > Informations d'identification > Modifier** |
| Un autre niveau de confidentialité | **Modifier les autorisations > Niveau de confidentialité** |
| Oublier les informations d'identification enregistrées d'une source | **Effacer les autorisations** |
| Changer une seule requête | L'icône d'engrenage de l'étape **Source**, ou l'éditeur avancé |

Les types d'authentification dépendent du connecteur. SQL Server accepte **Windows**, **Base de données** (nom d'utilisateur et mot de passe), **Compte d'organisation** et **Principal de service** ; une page web publique utilise **Anonyme**. Pour une URL, vous choisissez aussi le **niveau** : les informations d'identification s'appliquent à cette adresse et à tout ce qui se trouve en dessous ; choisissez donc un niveau plus profond quand deux dossiers d'un même site demandent des comptes différents.

Après la publication, le service n'utilise pas les informations d'identification de votre ordinateur. Ouvrez les **Paramètres** du modèle sémantique :

- **Informations d'identification de la source de données** pour les sources cloud que Power BI atteint directement.
- **Connexion de passerelle** pour les sources qui demandent une passerelle, comme un serveur local.
- **Paramètres** pour changer la valeur des paramètres sans publier de nouveau.

> **Conseil d'examen.** « Le rapport s'actualise dans Power BI Desktop mais échoue dans le service » désigne les paramètres du modèle sémantique : informations d'identification non saisies, mot de passe expiré, ou pas de passerelle pour une source locale.

<!-- section: privacy-levels | objectives: 1.1.2 -->
## Définir les niveaux de confidentialité

Un niveau de confidentialité (privacy level) indique à quel point une source est isolée des autres. Quand une requête combine des sources, Power Query peut envoyer des valeurs de l'une à l'autre (pliage des requêtes) ; le niveau de confidentialité décide s'il en a le droit.

| Niveau | Les données de cette source peuvent être envoyées à | Exemple |
| --- | --- | --- |
| **Privé (Private)** | Aucune autre source, pas même une autre source Privé | Salaires, évaluations d'employés |
| **Organisationnel (Organizational)** | Des sources Privé et Organisationnel | Site SharePoint de l'intranet |
| **Public** | N'importe quelle source | Page web publique |
| **Aucun (None)** | Aucun réglage : seulement pour des environnements de test contrôlés | Données de développement |

Le **pare-feu de confidentialité des données (Data Privacy Firewall)** applique ces niveaux. Il produit deux erreurs `Formula.Firewall` typiques :

| Message | Correction |
| --- | --- |
| "is accessing data sources that have privacy levels which cannot be used together" | Définir des niveaux compatibles, par exemple Organisationnel pour les deux sources internes |
| "references other queries or steps, so it may not directly access a data source" | Reconstruire la combinaison, par exemple charger chaque source dans sa propre requête et fusionner ces requêtes |

Dans **Options > Confidentialité**, pour le fichier actuel ou globalement, vous pouvez aussi choisir d'**ignorer les niveaux de confidentialité**. La combinaison peut devenir plus rapide, mais des valeurs confidentielles peuvent parvenir à une autre source.

> **Piège d'examen.** Ignorer les niveaux de confidentialité est un réglage de Power BI Desktop : un modèle sémantique publié ne le suit pas. Une solution qui « ne doit pas exposer de données confidentielles » l'exclut, et exclut aussi de classer une source confidentielle en Public juste pour supprimer une erreur.

<!-- section: storage-modes | objectives: 1.1.3 -->
## Choisir entre Import, DirectQuery et Direct Lake

| Critère | Import | DirectQuery | Direct Lake |
| --- | --- | --- | --- |
| Où sont les données | Copie compressée dans le modèle | Dans la source | Tables Delta dans OneLake, chargées en mémoire par colonne à la demande |
| Fraîcheur | Dernière actualisation | Dernières données à chaque requête | Suit les tables Delta automatiquement par défaut |
| Vitesse des visuels | La plus rapide | Dépend de la source | Comparable à Import |
| Sources | Tout connecteur | Les connecteurs qui le prennent en charge | Éléments Fabric avec des tables Delta |
| Licence | Toutes | Toutes | Capacité Fabric |
| Préparation des données | Tout Power Query | Seulement les étapes qui se plient en une requête native | En amont, dans le lakehouse ou l'entrepôt |
| Tables calculées | Oui | Non | Limitées |

**Import** est le mode par défaut et le bon choix, sauf si une contrainte l'exclut. Ses limites sont la taille (1 Go par modèle en capacité partagée) et la fréquence d'actualisation : 8 actualisations planifiées par jour avec Pro, 48 avec Premium par utilisateur, Premium ou une capacité Fabric.

**DirectQuery** convient à des données qui changent trop souvent, sont trop volumineuses pour être importées ou ne doivent pas être copiées. Attendez-vous à ces limites :

- Une requête renvoie au plus **1 million de lignes** (une capacité Premium peut changer la limite) et expire après **4 minutes** dans le service.
- Chaque visuel envoie au moins une requête : la source doit répondre vite, idéalement en moins de 5 secondes.
- Pas de hiérarchie de dates automatique ; créez une table de dates.
- Une source locale demande une passerelle **standard** : la passerelle personnelle ne prend pas en charge DirectQuery.

**Direct Lake** convient à de grandes tables qui existent déjà dans un lakehouse ou un entrepôt Fabric. Une actualisation ne met à jour que les références aux derniers fichiers et prend donc quelques secondes. Dans Power BI Desktop, choisissez l'élément dans le catalogue OneLake et sélectionnez les tables ; le modèle est créé dans un espace de travail Fabric, pas dans **Mon espace de travail**, et s'y modifie en direct. Le guide d'étude écrit « DirectLake » ; Microsoft Learn écrit « Direct Lake ».

| Scénario | Réponse |
| --- | --- |
| 200 Mo venant d'Excel et de SQL Server, mis à jour chaque nuit | Import |
| Statut des commandes à jour à la minute près, dans Azure SQL Database | DirectQuery |
| Des règles interdisent toute copie complète des données hors de la base | DirectQuery |
| 2 milliards de lignes dans un lakehouse Fabric, visuels rapides, pas de fenêtre d'importation | Direct Lake |
| De nombreuses étapes Power Query complexes qui ne se plient pas | Import |

Le mode de stockage d'une table se lit dans **Vue Modèle > Propriétés > Avancé > Mode de stockage**. Une table DirectQuery peut aussi devenir **Double (Dual)** : elle répond alors depuis le cache ou depuis la source, selon la requête, ce qui convient aux dimensions partagées par des tables Import et DirectQuery.

> **Piège d'examen.** Dans un fichier Power BI Desktop local, vous pouvez passer une table de DirectQuery à Import, mais **pas l'inverse**. Seules la modélisation web et l'édition en direct dans Power BI Desktop le permettent, parce que leur historique des versions peut rétablir le mode précédent. Un modèle entièrement importé ne peut pas non plus passer en DirectQuery : on ajoute de nouveau les tables avec une connexion DirectQuery. Enregistrez une copie du fichier avant de changer le mode.

<!-- section: parameters | objectives: 1.1.4 -->
## Créer et modifier des paramètres

Un paramètre Power Query stocke une valeur que plusieurs requêtes réutilisent : un nom de serveur, un chemin de fichier, une date de début, un seuil. Créez-le avec **Accueil > Gérer les paramètres > Nouveau paramètre**, ou cliquez avec le bouton droit sur une requête qui renvoie une seule valeur et sélectionnez **Convertir en paramètre**.

| Propriété | Rôle |
| --- | --- |
| Nom, Description | Identifier le paramètre |
| Obligatoire | Une valeur doit être fournie |
| Type | Texte, Nombre décimal, Date... ; définissez-le toujours |
| Valeurs suggérées | **N'importe quelle valeur**, **Liste de valeurs** (avec une **Valeur par défaut**), ou **Requête** (une requête qui renvoie une liste) |
| Valeur actuelle | La valeur réellement utilisée par les requêtes |

Utilisez le paramètre dans une boîte de dialogue de source ou dans une étape de filtre. Si le choix n'apparaît pas, activez **Affichage > Paramètres > Toujours autoriser**. En M, vous écrivez simplement son nom :

```text
let
    Source = Sql.Database(ServerName, DatabaseName),
    Orders = Source{[Schema = "Sales", Item = "Orders"]}[Data],
    RecentOrders = Table.SelectRows(Orders, each [OrderDate] >= StartDate)
in
    RecentOrders
```

`ServerName` et `DatabaseName` sont des paramètres de type Texte et `StartDate` un paramètre de type Date : comparer une colonne de dates à un paramètre Texte provoquerait une erreur.

Usages typiques :

- **Passer du test à la production** : changer `ServerName` une fois au lieu de modifier chaque requête.
- **Travailler sur un échantillon** : une limite de lignes ou une date de début que vous élargissez avant de publier.
- **Fonction personnalisée** : cliquez avec le bouton droit sur une requête qui utilise un paramètre et sélectionnez **Créer une fonction** ; le paramètre devient l'argument, et **Appeler une fonction personnalisée** l'applique à chaque ligne d'une autre table.

Après la publication, changez la valeur dans les **Paramètres** du modèle sémantique, rubrique **Paramètres**, puis actualisez. Dans le service, vous pouvez modifier des paramètres, **pas en créer**, et ceux de type **Any** ou **Binaire** n'y sont pas modifiables.

> **Piège d'examen.** La liste suggérée ne restreint rien : un utilisateur peut toujours saisir une autre valeur. Et la **Valeur par défaut** n'est pas la valeur utilisée : les requêtes lisent la **Valeur actuelle**. Un lecteur du rapport ne peut pas non plus changer un paramètre avec un segment, sauf avec les paramètres de requête M dynamiques, qui demandent des tables DirectQuery.

<!-- section: key-points -->
## Points clés

- Préférez le connecteur dédié ; utilisez Dossier pour de nombreux fichiers de même structure, et filtrez la liste avant de combiner.
- Réutilisez un modèle publié avec une connexion active et l'autorisation Build ; le modèle partagé ne se modifie pas depuis le rapport.
- Paramètres de source de données : Changer la source pour un emplacement, Modifier les autorisations pour les informations d'identification et le niveau de confidentialité. Dans le service, passez par les paramètres du modèle sémantique.
- Les données Privé ne vont vers aucune autre source ; les données Organisationnel restent entre sources Privé et Organisationnel ; les données Public peuvent aller partout.
- Import par défaut ; DirectQuery pour des données à jour ou impossibles à copier ; Direct Lake pour de grandes tables Delta dans Fabric, avec une capacité Fabric.
- Passer de DirectQuery à Import est sans retour dans un fichier Power BI Desktop local.
- Les paramètres se créent dans Power BI Desktop, se modifient dans le service, et s'utilisent par leur Valeur actuelle.
