Google Cloud propose un éventail de solutions de calcul, des machines virtuelles que vous gérez aux plates-formes sans serveur où vous ne fournissez que du code. L'examen décrit le besoin d'une entreprise (contrôle, portabilité, rapidité, coût, aucune exploitation) et demande quel produit convient, ou quelle valeur commerciale un produit apporte. Il demande aussi quels produits Google Cloud s'exécutent en dehors de Google Cloud, dans des environnements hybrides et multicloud.

<!-- section: compute-engine | objectives: 4.2.1 -->
## Compute Engine

**Compute Engine** est l'Infrastructure as a Service (IaaS) de Google Cloud : vous créez et exécutez des machines virtuelles sur l'infrastructure de Google. Vous choisissez le système d'exploitation, la taille de la machine et les disques ; vous gérez l'OS, les correctifs et les logiciels.

| Famille de machines | Adaptée à |
| --- | --- |
| **Usage général** | Équilibre CPU et mémoire : serveurs web, applications métier, bases de données petites et moyennes |
| **Optimisée pour le calcul** | Hautes performances par cœur : calcul haute performance, serveurs de jeux, traitements par lots |
| **Optimisée pour la mémoire** | Très grande mémoire : bases de données en mémoire comme SAP HANA, analyses en mémoire |
| **Optimisée pour le stockage** | Haut débit des disques locaux : grandes bases de données, entreposage de données |
| **Optimisée pour le réseau** | Très haute bande passante réseau et traitement des paquets : charges de travail intensives en E/S qui exigent une forte bande passante réseau |
| **Optimisée pour les accélérateurs** | GPU et TPU : entraînement et inférence de machine learning |

Les types de machines prédéfinis ont des tailles fixes ; les **types de machines personnalisés** permettent de choisir exactement les vCPU et la mémoire pour ne pas payer de capacité inutilisée.

Valeur commerciale :

- **Lift and Shift** sans réécriture : les applications existantes, les systèmes d'exploitation particuliers et les logiciels sous licence s'exécutent comme sur site.
- **Contrôle total** de l'OS et de la configuration quand une application l'exige.
- **Aucun achat de matériel** : de la capacité en quelques minutes, dans des régions du monde entier.
- **Fiabilité** : la **migration à chaud** déplace les VM en cours d'exécution vers un autre hôte pendant la maintenance de Google, sans redémarrage ; les **groupes d'instances gérés** recréent les VM en panne et font de l'**autoscaling** derrière un équilibreur de charge.
- **Options de coût** : les **remises automatiques proportionnelles à l'utilisation** s'appliquent automatiquement à certaines VM qui s'exécutent une grande partie du mois ; les **remises sur engagement d'utilisation** récompensent un engagement d'un an ou de trois ans ; les **VM Spot** sont bien moins chères mais peuvent être arrêtées à tout moment.

> **Piège d'examen.** Compute Engine est l'option la plus flexible, mais aussi celle qui demande le plus d'exploitation. Si le scénario insiste sur « aucun serveur à gérer », Compute Engine est la mauvaise réponse ; s'il insiste sur « déplacer tel quel » ou « contrôle de l'OS », c'est la bonne.

<!-- section: modern-apps | objectives: 4.2.2 -->
## Valeur commerciale du développement d'applications modernes

Les applications modernes sont construites en **microservices**, packagées en **conteneurs**, déployées par des pipelines automatisés et exécutées sur des **services gérés**.

| Pratique | Valeur commerciale |
| --- | --- |
| Architectures flexibles (microservices) | Les équipes mettent à jour un service sans redéployer toute l'application ; une panne reste confinée à un service |
| Déploiement accéléré grâce aux services gérés et à l'automatisation | Les nouvelles fonctionnalités arrivent aux clients en quelques jours au lieu de plusieurs mois ; moins de temps passé sur l'infrastructure |
| Optimisation des coûts | Payer ce qui s'exécute ; mettre à l'échelle chaque service séparément ; le sans serveur descend à zéro au repos |
| Évolutivité et résilience améliorées | L'autoscaling absorbe les pics ; des réplicas répartis sur plusieurs zones maintiennent le service quand l'une tombe en panne |
| Efficacité opérationnelle améliorée | Google corrige et exploite la plate-forme ; les équipes se concentrent sur le code qui différencie l'entreprise |

<!-- section: gke | objectives: 4.2.3 -->
## Google Kubernetes Engine (GKE)

**GKE** est le service Kubernetes géré de Google. Google exécute le plan de contrôle Kubernetes ; vous déployez des applications conteneurisées. Kubernetes est né chez Google, et GKE repose sur le projet Open Source, si bien que les charges de travail restent portables.

| Mode | Qui gère les nœuds | Vous payez | Choisissez-le quand |
| --- | --- | --- | --- |
| **Autopilot** (recommandé) | Google : nœuds, mise à l'échelle, paramètres de sécurité | Les ressources demandées par vos pods (les pods qui demandent un matériel précis sont facturés par nœud) | Vous voulez Kubernetes avec le moins d'exploitation possible |
| **Standard** | Vous : les pools de nœuds et leur configuration | Tous les nœuds, utilisés ou non | Vous avez besoin d'un contrôle fin des nœuds |

Valeur commerciale :

- **Moins d'exploitation** : mises à niveau automatiques, **réparation automatique** des nœuds, autoscaling des pods et des nœuds.
- **Portabilité** : Kubernetes et conteneurs standard, sans dépendance à un environnement.
- **Densité et coût** : de nombreux conteneurs partagent les nœuds.
- **Gestion à grande échelle** : les **parcs** (fleets) regroupent des clusters pour que la configuration (Config Sync), les règles (Policy Controller) et un maillage de services s'appliquent à tous.

GKE est désormais une offre unique : les fonctionnalités de l'ancienne édition **GKE Enterprise** font partie de GKE ou sont des produits utilisés avec lui.

<!-- section: serverless | objectives: 4.2.4 -->
## Informatique sans serveur : Cloud Run et Cloud Run functions

**Cloud Run** est une plate-forme entièrement gérée qui exécute des conteneurs, du code source ou des fonctions sans cluster ni serveur à gérer. Tout langage convient s'il tient dans un conteneur.

| Ressource Cloud Run | Pour |
| --- | --- |
| **Services** | Applications web et API qui répondent à des requêtes HTTP sur une URL stable, avec autoscaling, y compris **jusqu'à zéro** |
| **Jobs** | Tâches qui s'exécutent jusqu'à leur fin, à la demande ou selon une planification, éventuellement en parallèle |
| **Pools de nœuds de calcul** (worker pools) | Travaux d'arrière-plan toujours actifs qui ne reçoivent pas de requêtes HTTP, comme la consommation de messages |
| **Cloud Run functions** | Petits morceaux de code qui réagissent à des **événements** : un message Pub/Sub, un fichier ajouté à Cloud Storage, un appel HTTP. Ce n'est pas une ressource distincte : déployer une fonction crée un service Cloud Run à partir du code source |

Valeur commerciale : aucune infrastructure à provisionner ni à corriger, un déploiement en quelques minutes, une mise à l'échelle automatique selon le trafic, et le paiement des ressources uniquement pendant leur utilisation (avec la facturation basée sur les requêtes, les instances inactives ne coûtent rien).

| Besoin | Produit |
| --- | --- |
| Déplacer une VM telle quelle, contrôle total de l'OS, licences particulières | Compute Engine |
| De nombreux microservices conteneurisés, des compétences Kubernetes, la portabilité entre environnements | GKE |
| Une application web ou une API conteneurisée, aucune gestion d'infrastructure, un trafic variable | Cloud Run |
| Exécuter du code quand un événement se produit, comme redimensionner chaque image chargée | Cloud Run functions |

> **Piège d'examen.** Cloud Run functions est le nom actuel de l'ancien Cloud Functions. Cloud Run et GKE exécutent tous deux des conteneurs : choisissez GKE quand le scénario a besoin de Kubernetes lui-même (contrôle, outils Kubernetes existants, parcs hybrides), Cloud Run quand il insiste sur « aucune infrastructure à gérer » et « payer seulement à l'utilisation ».

<!-- section: hybrid-multicloud | objectives: 4.2.5 -->
## Produits pour les environnements hybrides et multicloud

| Produit | Ce qui s'exécute où | Valeur commerciale |
| --- | --- | --- |
| **AlloyDB Omni** | Édition téléchargeable d'AlloyDB pour PostgreSQL qui s'exécute dans votre centre de données, dans n'importe quel cloud public, sur des VM, sur Kubernetes ou sur un portable | La même base de données compatible PostgreSQL, avec ses analyses rapides, là où les données doivent rester |
| **BigQuery Omni** | Les analyses BigQuery exécutées à côté des données stockées dans **Amazon S3** et **Azure Blob Storage** | Interroger avec BigQuery des données situées dans d'autres clouds, sans les copier d'abord dans Google Cloud |
| **GKE** (anciennement GKE Enterprise) | Les **clusters associés** enregistrent des clusters Kubernetes exécutés ailleurs, comme Amazon EKS ou Azure AKS ; Google Distributed Cloud exécute GKE sur site | Une seule console et un seul ensemble de règles et de configurations pour les clusters de tous les environnements |
| **Cloud SQL** | MySQL, PostgreSQL et SQL Server gérés ; peut répliquer une base de données exécutée sur site ou dans un autre cloud | Des moteurs standard et la réplication facilitent l'exploitation hybride et la migration |
| **Looker** | Se connecte à des dizaines de bases de données SQL, dans Google Cloud, d'autres clouds ou sur site, comme Amazon Redshift, Snowflake ou Azure Synapse | Une seule couche sémantique et une seule plate-forme décisionnelle sur des données qui restent en place |

> **Conseil d'examen.** Le mot « Omni » signale « s'exécute en dehors de Google Cloud ». BigQuery Omni déplace le **moteur de requête** vers le cloud des données ; AlloyDB Omni est le **logiciel de base de données** que vous exécutez vous-même, alors qu'AlloyDB est le service entièrement géré dans Google Cloud.

<!-- section: key-points -->
## Points clés

- Compute Engine : VM IaaS, contrôle total, Lift and Shift ; migration à chaud, groupes d'instances gérés, types de machines personnalisés, remises automatiques proportionnelles à l'utilisation et remises sur engagement d'utilisation, VM Spot.
- Développement d'applications modernes : microservices, services gérés et automatisation apportent rapidité, optimisation des coûts, évolutivité, résilience et efficacité.
- GKE : Kubernetes géré ; Autopilot (Google gère les nœuds, paiement selon les demandes des pods) ou Standard (vous gérez les nœuds) ; parcs pour de nombreux clusters.
- Cloud Run : conteneurs sans serveur, descente à zéro, paiement à l'usage ; services, jobs, pools de nœuds de calcul ; Cloud Run functions pour le code piloté par les événements.
- Hybride et multicloud : AlloyDB Omni, BigQuery Omni, clusters associés GKE et Google Distributed Cloud, réplication Cloud SQL, connexions Looker.
