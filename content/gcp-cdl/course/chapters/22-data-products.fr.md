Google Cloud propose un produit géré pour chaque type de données et chaque mode d'accès. L'examen décrit un besoin métier (une application mobile, un registre financier mondial, des données de capteurs, des archives) et demande quel produit convient, quelle classe de Cloud Storage coûte le moins pour une fréquence d'accès donnée, ou comment une entreprise peut déplacer sa base de données existante vers le cloud.

<!-- section: data-concepts | objectives: 2.2.2 -->
## Les termes clés de la gestion des données

| Terme | Signification | Exemples Google Cloud |
| --- | --- | --- |
| **Relationnel** | Données organisées en **tables** de lignes et de colonnes, avec un schéma fixe ; les tables sont reliées par des clés ; les **transactions** gardent cohérentes des modifications liées (ACID) | Cloud SQL, AlloyDB for PostgreSQL, Spanner |
| **Non relationnel** | Tout autre modèle de données, avec un schéma souple : **document** (enregistrements de type JSON), **clé-valeur**, **orienté colonnes** (tables creuses de milliards de lignes), graphe | Firestore (document), Bigtable (orienté colonnes), Memorystore (clé-valeur en mémoire) |
| **SQL** (Structured Query Language) | Le langage standard pour définir, interroger et modifier des données relationnelles | Utilisé par Cloud SQL, AlloyDB, Spanner et, pour l'analyse, BigQuery |
| **NoSQL** | Bases de données qui n'utilisent pas le modèle relationnel en tables ; elles renoncent aux jointures et au schéma fixe au profit de la souplesse, de l'échelle ou de la vitesse | Firestore, Bigtable |
| **Stockage d'objets** | Fichiers stockés entiers sous forme d'**objets** avec des métadonnées, dans des **buckets**, lus et écrits par une API ou une URL ; idéal pour les données **non structurées** | Cloud Storage |

> **Piège d'examen.** Les noms des produits sont trompeurs. **Bigtable** est une base NoSQL orientée colonnes, pas une base relationnelle. **BigQuery** utilise SQL, mais c'est un entrepôt de données serverless pour l'analyse, pas la base de données derrière le paiement d'une boutique en ligne. **Cloud Storage** est un stockage d'objets, pas une base de données.

<!-- section: choosing-a-product | objectives: 2.2.1 -->
## Choisir un produit de gestion des données

| Produit | Ce que c'est | Cas d'utilisation métier types |
| --- | --- | --- |
| **Cloud Storage** | Stockage d'objets pour n'importe quel volume de données non structurées | Images et vidéos servies aux utilisateurs, sauvegardes et archives, fichiers bruts d'un lac de données, données d'entraînement pour l'IA |
| **Cloud SQL** | Base de données relationnelle entièrement gérée pour **MySQL, PostgreSQL et SQL Server** | Applications web et métier (CRM, ERP, e-commerce) qui ont besoin d'un moteur relationnel standard sans gérer de serveurs |
| **AlloyDB for PostgreSQL** | Base de données entièrement gérée, **compatible PostgreSQL**, conçue par Google pour les charges de travail exigeantes ; un moteur en colonnes accélère les requêtes analytiques sur les données transactionnelles à jour | Applications transactionnelles à hautes performances, traitement transactionnel et analytique sur les mêmes données (HTAP), applications d'IA avec recherche vectorielle |
| **Spanner** | Base de données relationnelle à **cohérence forte** et à évolutivité **horizontale** pratiquement illimitée, dans une région ou sur plusieurs ; gère aussi graphe, clé-valeur, recherche en texte intégral et recherche vectorielle | Registres financiers mondiaux, trading et banque, stocks et commandes sur tous les canaux, données des joueurs à l'échelle mondiale |
| **Bigtable** | Base NoSQL **orientée colonnes** : débit de lecture et d'écriture élevé à faible latence sur des milliards de lignes | Séries temporelles et données de capteurs IoT, données de marchés financiers, marketing et technologie publicitaire, personnalisation |
| **Firestore** | Base de données **orientée documents** NoSQL et serverless pour les applications mobiles, web et serveur, avec synchronisation en temps réel et prise en charge du mode hors connexion ; API compatible MongoDB disponible | Back-ends d'applications mobiles et web, profils utilisateur, état de jeu, catalogues produits, gestion de contenu |
| **BigQuery** | **Entrepôt de données** serverless pour l'analyse en SQL, à l'échelle du pétaoctet | Rapports métier, tableaux de bord, analyse d'années d'historique, machine learning sur les données de l'entrepôt |

Les mots-clés qui décident de la réponse :

| L'énoncé mentionne | Choisir |
| --- | --- |
| Photos, vidéos, documents, sauvegardes, « fichiers non structurés » | Cloud Storage |
| Application MySQL, PostgreSQL ou SQL Server existante, régionale, gérée | Cloud SQL |
| PostgreSQL, performances maximales, analyse sur des données opérationnelles à jour | AlloyDB for PostgreSQL |
| Relationnel, utilisateurs dans le monde entier, cohérence forte, évolutivité sans limite | Spanner |
| Débit massif, séries temporelles, IoT, lectures par clé en quelques millisecondes | Bigtable |
| Application mobile ou web, enregistrements souples de type JSON, synchronisation en temps réel, hors connexion | Firestore |
| Analyser de grands ensembles de données en SQL, entrepôt de données, informatique décisionnelle | BigQuery |

> **Piège d'examen.** Cloud SQL et Spanner sont tous deux relationnels. Quand l'énoncé ajoute une échelle **mondiale**, une croissance **horizontale** au-delà d'un serveur ou la disponibilité la plus élevée pour un système transactionnel mondial, la réponse est Spanner. Pour une application métier standard sur MySQL, PostgreSQL ou SQL Server, Cloud SQL est plus simple et moins cher.

<!-- section: storage-classes | objectives: 2.2.3 -->
## Classes de stockage Cloud Storage et Autoclass

Chaque objet a une **classe de stockage**. Les classes les plus froides coûtent moins cher en stockage mais plus cher en lecture, et elles ont une **durée de stockage minimale** : supprimer ou modifier un objet plus tôt est facturé comme s'il était resté toute la période.

| Classe | Idéale pour des données consultées | Durée de stockage minimale | Coût de stockage | Frais de récupération |
| --- | --- | --- | --- | --- |
| **Standard** | Fréquemment (données « chaudes »), ou stockées peu de temps | Aucune | Le plus élevé | Aucuns frais |
| **Nearline** | Environ une fois par mois ou moins | 30 jours | Plus bas | Oui |
| **Coldline** | Au plus une fois par trimestre | 90 jours | Encore plus bas | Plus élevés |
| **Archive** | Moins d'une fois par an : archives, conservation légale ou réglementaire, reprise après sinistre | 365 jours | Le plus bas | Les plus élevés |

- Les quatre classes donnent accès aux données **en quelques millisecondes** par la même API : même les données Archive sont en ligne, sans étape de restauration.
- Un bucket a une **classe de stockage par défaut** (Standard si aucune n'est choisie) ; un objet peut avoir sa propre classe.
- Cloud Storage propose aussi **Rapid**, une classe zonale pour les charges de travail intensives en E/S. Elle sort du guide de l'examen, qui porte sur les quatre classes ci-dessus.
- Les règles de **gestion du cycle de vie des objets** (Object Lifecycle Management) déplacent les objets vers une classe plus froide ou les suppriment selon leur âge : le bon outil quand le mode d'accès est **connu**.
- **Autoclass**, activé par bucket, déplace chaque objet automatiquement selon ses propres accès : après 30 jours sans accès vers Nearline puis, si Archive est choisie comme classe terminale, vers Coldline après 90 jours et Archive après 365 jours (la classe terminale par défaut est Nearline). Un objet lu revient en Standard. Autoclass facture des frais de gestion, mais aucuns frais de récupération ni de suppression anticipée. Google le recommande quand les modes d'accès sont **inconnus ou imprévisibles**.

> **Piège d'examen.** Dans Cloud Storage, Archive n'est pas un niveau hors connexion : il n'y a pas de récupération de plusieurs heures. Le coût des classes froides tient aux frais de récupération et aux durées minimales. Des données lues chaque semaine vont en Standard, même si elles sont « anciennes ».

<!-- section: database-migration | objectives: 2.2.4 -->
## Migrer et moderniser des bases de données

Une entreprise choisit l'ampleur du changement quand elle déplace une base de données :

| Approche | Ce qui se passe | Option Google Cloud | Compromis |
| --- | --- | --- | --- |
| **Réhéberger** (Lift and Shift) | Le même logiciel de base de données est installé sur des machines virtuelles dans le cloud | Compute Engine ; pour Oracle, Bare Metal Solution for Oracle ou Oracle Database@Google Cloud | Le plus rapide, le moins de changements ; l'entreprise administre toujours la base |
| **Changer de plate-forme** vers un service géré, même moteur | MySQL, PostgreSQL ou SQL Server déplacé vers son équivalent géré (migration homogène) | Database Migration Service vers Cloud SQL ou AlloyDB for PostgreSQL | Google gère les correctifs, les sauvegardes, la réplication ; peu ou pas de modification de l'application |
| **Moderniser** vers un autre moteur | Oracle ou SQL Server converti en PostgreSQL (migration hétérogène) : conversion du schéma et du code | Espace de travail de conversion de Database Migration Service, avec conversion assistée par Gemini, vers Cloud SQL for PostgreSQL ou AlloyDB | Supprime les licences commerciales et la dépendance ; plus d'effort et de tests |
| **Refactoriser** pour une base de données cloud native | Modèle de données repensé pour l'échelle mondiale ou le NoSQL | Spanner (par exemple depuis MySQL partitionné ou DynamoDB), Bigtable (les applications HBase gardent l'API HBase grâce au client HBase de Bigtable, à quelques différences près) | Effort le plus élevé ; échelle et disponibilité les plus élevées |

**Database Migration Service** est serverless et utilise la réplication continue (capture des données modifiées, CDC) : la source continue de fonctionner pendant que la destination la rattrape, et la bascule a lieu quand les deux sont synchronisées, ce qui réduit au minimum le temps d'arrêt. **Datastream** réplique les modifications des bases opérationnelles vers BigQuery pour une analyse en quasi-temps réel, sans migrer l'application.

> **Conseil d'examen.** « Temps d'arrêt minimal » et « déplacer MySQL, PostgreSQL ou SQL Server vers un service géré » renvoient à Database Migration Service. « Se débarrasser des licences Oracle » renvoie à une migration hétérogène vers PostgreSQL (Cloud SQL ou AlloyDB).

<!-- section: key-points -->
## Points clés

- Relationnel : tables, schéma, SQL, transactions. NoSQL : document, clé-valeur, orienté colonnes. Stockage d'objets : fichiers sous forme d'objets dans des buckets.
- Cloud Storage : objets non structurés. Cloud SQL : MySQL, PostgreSQL, SQL Server gérés. AlloyDB : compatible PostgreSQL à hautes performances, HTAP. Spanner : relationnel mondial, à cohérence forte et à évolutivité horizontale. Bigtable : orienté colonnes, séries temporelles et IoT. Firestore : base orientée documents pour les applications mobiles et web. BigQuery : entrepôt de données pour l'analyse.
- Standard (fréquent), Nearline (mensuel, 30 jours), Coldline (trimestriel, 90 jours), Archive (annuel, 365 jours) ; toutes en ligne, en quelques millisecondes.
- Mode d'accès connu : règles de cycle de vie. Mode d'accès inconnu : Autoclass.
- Réhéberger sur Compute Engine, changer de plate-forme vers Cloud SQL ou AlloyDB avec Database Migration Service, moderniser d'Oracle ou SQL Server vers PostgreSQL, refactoriser pour Spanner ou Bigtable.
