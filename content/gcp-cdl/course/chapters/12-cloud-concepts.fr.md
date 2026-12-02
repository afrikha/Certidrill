Ce chapitre couvre les concepts sur lesquels reposent tous les chapitres suivants : où s'exécutent les charges de travail (cloud privé, hybride ou multicloud), les mots du réseau qu'un responsable métier doit comprendre, comment s'articulent les régions, les zones et les emplacements en périphérie de Google, et ce que le client gère dans chaque modèle de service. L'examen vous demande d'associer une situation métier à l'un de ces concepts.

<!-- section: cloud-architectures | objectives: 1.2.1 -->
## Les architectures cloud et leurs cas d'utilisation

| Architecture | Ce que c'est | Cas d'utilisation et avantage métier |
| --- | --- | --- |
| **Cloud public** | Des ressources exploitées par un fournisseur tiers et partagées à la demande par Internet | Démarrage rapide, aucun matériel à acheter, couverture mondiale, paiement à l'usage |
| **Cloud privé** | Une infrastructure construite, détenue et gérée par une seule organisation, généralement dans ses propres centres de données (sur site) | Contrôle maximal des données et du matériel ; réglementation stricte ; investissements pas encore amortis |
| **Cloud hybride** | Une infrastructure privée (ou sur site) associée à un cloud public, les deux fonctionnant ensemble | Garder sur site les systèmes sensibles ou critiques en latence tout en utilisant le cloud pour les nouvelles applications, l'analyse ou les pics ; migrer par étapes |
| **Multicloud** | Les services de deux fournisseurs de cloud public ou plus | Choisir le meilleur service de chaque fournisseur, respecter une réglementation ou une exigence client, réduire la dépendance vis-à-vis d'un fournisseur, intégrer une entreprise rachetée qui utilise un autre cloud |

Google Cloud prend en charge ces architectures avec des produits qui s'exécutent hors de ses propres régions : Google Distributed Cloud étend l'infrastructure et les services Google Cloud aux centres de données des clients et à des emplacements en périphérie, GKE gère des clusters Kubernetes sur Google Cloud, sur site et sur d'autres clouds, et BigQuery Omni, AlloyDB Omni et Looker travaillent sur des données qui se trouvent ailleurs (chapitre 42).

> **Piège d'examen.** L'hybride, c'est **sur site plus cloud** ; le multicloud, c'est **plusieurs clouds publics**. Une entreprise qui utilise Google Cloud et un autre cloud public, sans centre de données à elle, est multicloud, pas hybride. Une organisation peut être les deux.

<!-- section: networking-basics | objectives: 1.2.2 -->
## Les bases du réseau et le réseau mondial de Google

| Concept | Définition |
| --- | --- |
| **Adresse IP** | Une adresse numérique qui identifie un appareil ou une ressource sur un réseau. Les adresses IPv4 font 32 bits (par exemple 203.0.113.10) ; les adresses IPv6 font 128 bits et existent parce que les adresses IPv4 s'épuisent |
| **Adresses IP publiques et privées** | Une adresse publique (externe) est joignable depuis Internet ; une adresse privée (interne) n'est joignable qu'à l'intérieur d'un réseau, comme un réseau VPC (Virtual Private Cloud) |
| **Adresses IP statiques et éphémères** | Une adresse statique est réservée et ne change pas ; une adresse éphémère peut changer quand la ressource s'arrête ou est recréée |
| **DNS** (Domain Name System, service de noms de domaine) | L'annuaire d'Internet : il traduit un nom comme `www.example.com` en adresse IP, pour que les utilisateurs ne tapent jamais d'adresse |
| **Latence** | Le temps que mettent les données pour aller d'un point à un autre, en millisecondes. La distance et le nombre de sauts réseau l'augmentent |
| **Bande passante** | La quantité maximale de données qu'une connexion peut transporter par seconde, par exemple en gigabits par seconde |

Comment le réseau de Google favorise la transformation numérique :

- **Backbone mondial privé.** Avec le niveau Premium, utilisé par défaut, le trafic entre sur le réseau de Google au point de présence le plus proche de l'utilisateur et y reste jusqu'à proximité de sa destination, au lieu de traverser l'Internet public : latence plus faible, performances plus régulières et meilleure sécurité.
- **Cloud DNS** est un service DNS géré et mondial qui utilise l'anycast pour répondre depuis des emplacements du monde entier : l'entreprise n'exploite pas ses propres serveurs DNS.
- **Cloud CDN** met en cache les contenus web et vidéo près des utilisateurs.
- **Cloud Interconnect** relie le réseau d'une entreprise à celui de Google par une connexion privée à haut débit, au lieu d'Internet.

> **Piège d'examen.** Latence et bande passante sont deux problèmes différents. Des utilisateurs éloignés qui voient des pages lentes à charger ont un problème de **latence**, résolu en rapprochant le contenu (une autre région, un CDN). Un transfert nocturne de téraoctets qui ne se termine pas à temps a un problème de **bande passante**, résolu par une connexion plus grosse, comme Cloud Interconnect entre le centre de données et Google Cloud.

<!-- section: regions-zones-edge | objectives: 1.2.3 -->
## Régions, zones et emplacements en périphérie

| Composant | Ce que c'est | Pourquoi c'est important |
| --- | --- | --- |
| **Région** | Une zone géographique indépendante, comme `europe-west1` | Proximité des utilisateurs (latence), résidence des données, reprise après sinistre dans une autre région |
| **Zone** | Une zone de déploiement à l'intérieur d'une région, qui forme un domaine de défaillance unique ; les régions comptent en général trois zones ou plus | Haute disponibilité : répartir les ressources sur plusieurs zones pour survivre à la perte de l'une d'elles |
| **Multirégion** | Une grande zone géographique qui contient plusieurs régions, utilisée par certains services gérés comme Cloud Storage, BigQuery et Spanner | Les données restent disponibles en cas de perte d'une région, sous la gestion de Google |
| **Emplacement en périphérie** (point de présence) | L'un des plus de 200 sites où le trafic entre sur le réseau de Google et en sort, près des utilisateurs | Entrée rapide sur le backbone, contenu mis en cache, connexions privées |

Comment ils fonctionnent ensemble : la requête d'un utilisateur atteint l'emplacement en périphérie le plus proche, circule sur le backbone de Google jusqu'à la région qui héberge l'application, et elle est servie par des ressources réparties sur plusieurs zones de cette région. Les ressources ont une portée : **zonale** (une machine virtuelle Compute Engine), **régionale** (répliquée sur les zones d'une région), **multirégionale** ou **mondiale** (le réseau, l'équilibrage de charge, IAM).

| Exigence | Réponse |
| --- | --- |
| Survivre à la panne d'un centre de données | Déployer sur plusieurs **zones** d'une région |
| Survivre à la perte d'une région entière | Répliquer vers **une autre région** ou utiliser un service **multirégional** |
| Garder les données dans un pays ou une zone géographique | Choisir une **région** dans cette zone |
| Réduire la latence pour des utilisateurs du monde entier | Déployer dans des régions proches d'eux et utiliser la mise en cache **en périphérie** |

> **Conseil d'examen.** « Haute disponibilité » dans un énoncé signifie généralement **plusieurs zones** ; « reprise après sinistre » signifie généralement **plusieurs régions**.

<!-- section: service-models | objectives: 1.2.4 -->
## Les modèles de service : IaaS, PaaS et SaaS

| Modèle | Le fournisseur gère | Le client gère | Exemple Google | Avantages | Inconvénients |
| --- | --- | --- | --- | --- | --- |
| **IaaS** | Centres de données, matériel, réseau, virtualisation | Système d'exploitation, middleware, runtime, application, données | Compute Engine | Le plus de contrôle et de flexibilité ; le plus proche de l'informatique sur site, donc le plus simple pour déplacer des applications existantes | Le plus de travail de gestion : correctifs, mise à l'échelle, disponibilité |
| **PaaS** | Tout jusqu'au runtime | Le code de l'application et les données | App Engine, Cloud Run | Les développeurs se concentrent sur le code ; mise à l'échelle intégrée ; livraison plus rapide | Moins de contrôle sur l'environnement ; il faut respecter les langages pris en charge et les limites de la plate-forme |
| **SaaS** | Toute la pile applicative, mises à jour comprises | L'utilisation de l'application, ses données et l'accès de ses utilisateurs | Google Workspace | Prêt à l'emploi, sans maintenance, abonnement prévisible | Le moins de contrôle et de personnalisation ; dépendance aux fonctionnalités de l'éditeur |

En passant de l'IaaS au SaaS, le client renonce à du contrôle en échange de moins de travail d'exploitation. Les produits **serverless** comme Cloud Run et Cloud Run functions vont le plus loin parmi les plates-formes de développement : aucun serveur à gérer, mise à l'échelle automatique (jusqu'à zéro) et paiement uniquement pendant l'exécution du code. Dans tous les modèles, le client reste responsable de ses données et de qui peut y accéder.

> **Piège d'examen.** « Le plus de contrôle sur le système d'exploitation » renvoie à l'**IaaS** ; « se concentrer uniquement sur le code » renvoie au **PaaS** ou au serverless ; « utiliser le logiciel, sans développement » renvoie au **SaaS**. Ne choisissez pas l'IaaS simplement parce que l'entreprise déplace une application : l'énoncé tranche selon ce que l'entreprise veut gérer.

<!-- section: key-points -->
## Points clés

- Privé = l'infrastructure propre d'une organisation ; hybride = sur site plus cloud public ; multicloud = plusieurs clouds publics.
- Le DNS traduit les noms en adresses IP ; la latence est un délai, la bande passante une capacité.
- Le backbone privé de Google, le niveau Premium, Cloud DNS, Cloud CDN et Cloud Interconnect font du réseau un atout pour la transformation.
- Zones → haute disponibilité ; régions → proximité, résidence des données et reprise après sinistre ; emplacements en périphérie → entrée sur le réseau de Google près des utilisateurs.
- L'IaaS donne le plus de contrôle et le plus de travail ; le SaaS le moins des deux ; le PaaS et le serverless permettent aux équipes de se concentrer sur le code.
