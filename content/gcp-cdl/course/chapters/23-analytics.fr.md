Stocker des données ne crée aucune valeur tant que personne n'agit sur elles. Ce chapitre couvre l'informatique décisionnelle (Looker au-dessus de BigQuery) et le traitement des flux (Pub/Sub, Dataflow et Managed Service for Apache Spark). L'examen demande ce que Looker apporte à une entreprise, pourquoi l'analyse en temps réel compte, et quel produit de pipeline joue quel rôle.

<!-- section: looker-democratizes | objectives: 2.3.1 -->
## Comment Looker démocratise l'accès aux données

**Looker** est la plate-forme d'informatique décisionnelle (BI) d'entreprise de Google Cloud. Son cœur est une **couche sémantique** : les équipes data définissent une seule fois les dimensions, les mesures, les calculs et les relations, dans le langage de modélisation **LookML**, au-dessus de la base de données. Tout le monde travaille ensuite à partir des mêmes définitions gouvernées.

| Obstacle à l'accès aux données | Comment Looker le lève |
| --- | --- |
| Seuls les analystes qui écrivent du SQL peuvent répondre aux questions | Les utilisateurs métier explorent des données gouvernées et créent des visualisations sans écrire de SQL ; Looker génère les requêtes |
| Chaque équipe calcule le « chiffre d'affaires » ou le « client actif » à sa façon | Les métriques sont définies une seule fois en LookML : une **source unique de vérité** pour les personnes et pour les agents d'IA |
| Les données sont copiées dans des extractions qui deviennent obsolètes | Looker interroge la base de données **sur place** (BigQuery, AlloyDB, Cloud SQL, Spanner et de nombreuses autres bases SQL), sans déplacer les données |
| Les questions mettent des jours à parvenir à l'équipe data | Conversational Analytics, optimisé par Gemini, répond aux questions en langage naturel et montre le SQL derrière la réponse |
| Les insights restent dans l'outil de BI | Analyses intégrées (embedded analytics) dans les applications et les portails, envois planifiés, et connecteurs BI qui ouvrent la couche sémantique à d'autres outils : Connected Sheets (Google Sheets), Data Studio, Tableau, Microsoft Power BI et Excel |

**Data Studio** (anciennement Looker Studio, renommé en avril 2026) est un outil différent : des rapports en libre-service gratuits pour l'exploration personnelle et ponctuelle et la visualisation rapide de sources Google comme BigQuery, Google Sheets et Google Ads. Data Studio Pro ajoute des fonctionnalités d'équipe et l'intégration à Google Cloud.

> **Piège d'examen.** « Métriques gouvernées », « définitions cohérentes dans toute l'entreprise », « modèle sémantique » et « analyses intégrées » renvoient à **Looker**. Un rapport rapide et gratuit créé par une seule personne renvoie à Data Studio. Looker démocratise les données en les **gouvernant**, pas en donnant à chacun un accès brut à la base de données.

<!-- section: bigquery-looker | objectives: 2.3.2 -->
## BigQuery et Looker : rapports en temps réel, tableaux de bord et workflows

BigQuery stocke et traite les données à n'importe quelle échelle ; Looker les transforme en décisions. Comme Looker interroge directement BigQuery au lieu d'une extraction, un tableau de bord montre des données récentes : quand des événements arrivent en flux dans BigQuery, les rapports restent proches du temps réel, sans aucune copie. Looker réutilise les résultats de requêtes mis en cache selon la règle de mise en cache du modèle (une heure par défaut), que les équipes data règlent selon la fraîcheur dont chaque tableau de bord a besoin.

| Besoin métier | Ce qu'apportent BigQuery et Looker |
| --- | --- |
| La direction veut des chiffres de ventes, de stock et de marge à jour, pas ceux de la semaine dernière | Des tableaux de bord qui interrogent BigQuery en direct, avec les mêmes définitions de métriques partout |
| Les responsables veulent le rapport dans leur boîte de réception chaque lundi | Envoi planifié des tableaux de bord et des rapports |
| Une équipe doit réagir quand un chiffre franchit un seuil | Des alertes sur les valeurs des tableaux de bord et des actions qui déclenchent des étapes en aval |
| Des clients ou des partenaires ont besoin d'analyses dans le portail de l'entreprise | Des analyses intégrées dans l'application |
| Les analystes financiers travaillent dans des tableurs | Connected Sheets : les données gouvernées de Looker dans Google Sheets |
| Les employés et les agents d'IA ont besoin de réponses fiables dans leurs outils | L'API Conversational Analytics et la couche sémantique ancrent les agents dans des données gouvernées |

La valeur tient à la rapidité et à la confiance : les décisions reposent sur des données fraîches, chaque équipe voit les mêmes chiffres, et les insights arrivent là où le travail se fait (**intégration des données dans les workflows**) au lieu de rester dans un rapport.

> **Conseil d'examen.** Quand l'énoncé associe « données dans BigQuery » à « tableaux de bord », « libre-service » ou « partager les insights dans toute l'entreprise », la réponse est Looker. BigQuery seul analyse ; Looker présente, gouverne et diffuse.

<!-- section: streaming-value | objectives: 2.3.3 -->
## Pourquoi l'analyse de flux en temps réel est essentielle

Le traitement **par lots** collecte les données et les traite à intervalles (chaque nuit, chaque heure). Le traitement **en flux** (streaming) traite chaque événement en continu, dès son arrivée, en quelques secondes. La valeur de nombreux événements diminue vite : un paiement frauduleux doit être bloqué avant d'aboutir, pas découvert dans le rapport du lendemain.

| Cas d'utilisation métier | Ce que permet le traitement en flux |
| --- | --- |
| Paiements et banque | Détecter et bloquer la fraude pendant la transaction |
| Commerce de détail et e-commerce | Des offres personnalisées pendant la navigation du client ; des niveaux de stock en direct |
| Industrie et IoT | Détecter les anomalies des machines et agir avant la panne |
| Logistique | Suivre les véhicules et les colis, réorienter les livraisons |
| Médias et jeux vidéo | Mesures d'audience en direct, événements de jeu, recommandations |
| Exploitation | Surveiller les applications et réagir aux incidents immédiatement |

Avantages pour l'entreprise : des décisions plus rapides, une meilleure expérience client, moins de risques et de pertes, et la possibilité d'automatiser les réponses. Le traitement par lots reste le bon choix quand les résultats ne sont nécessaires que périodiquement (rapports mensuels, paie).

> **Piège d'examen.** « Temps réel » signifie traiter les événements à leur arrivée, pas lancer le traitement nocturne plus souvent. Si l'énoncé exige une réaction quelques secondes après un événement, la réponse est un pipeline de traitement en flux.

<!-- section: pipeline-products | objectives: 2.3.4 -->
## Les produits qui modernisent les pipelines de données

| Produit | Rôle dans le pipeline | Le choisir quand |
| --- | --- | --- |
| **Pub/Sub** | **Ingérer** et distribuer : un service de messagerie asynchrone et évolutif ; les **éditeurs** (publishers) envoient des événements, les **abonnés** (subscribers) les reçoivent, ce qui découple producteurs et consommateurs | Collecter des événements d'applications, d'appareils ou de services à n'importe quel volume ; livrer les mêmes événements à plusieurs systèmes |
| **Dataflow** | **Traiter** : un service entièrement géré de traitement **unifié par lots et en flux**, basé sur le projet Open Source **Apache Beam** ; ajuste automatiquement le nombre de ses nœuds de calcul ; modèles prêts à l'emploi | Transformer, enrichir et agréger des flux ou des lots (ETL) avant de les charger dans BigQuery ; ML en temps réel sur des flux |
| **Managed Service for Apache Spark** (anciennement Dataproc) | **Traiter** avec les outils Open Source **Spark et Hadoop**, sur des clusters gérés ou sous forme de lots Spark serverless | Migrer des traitements Spark ou Hadoop sur site existants avec un minimum de modifications ; équipes qui maîtrisent Spark |

Un pipeline moderne type de traitement en flux :

```text
Apps and devices -> Pub/Sub   -> Dataflow   -> BigQuery          -> Looker
(events)            (ingest)     (process)     (store, analyze)     (visualize, act)
```

Ces services sont gérés : l'entreprise ne dimensionne ni ne corrige de serveurs, la capacité suit la charge, et elle paie ce qu'elle utilise. Les clusters Managed Service for Apache Spark peuvent être arrêtés quand ils sont inactifs pour faire des économies.

> **Piège d'examen.** Pub/Sub transporte des messages ; il ne les transforme pas. Dataflow les traite. Entre les deux services de traitement : du code Spark ou Hadoop existant va vers Managed Service for Apache Spark ; un nouveau pipeline qui doit gérer les lots et les flux avec un seul modèle de programmation et sans cluster à gérer va vers Dataflow.

<!-- section: key-points -->
## Points clés

- Looker : BI d'entreprise sur une couche sémantique LookML ; une seule définition gouvernée par métrique ; libre-service sans SQL ; requêtes dans la base ; analyses intégrées ; Conversational Analytics avec Gemini.
- Data Studio (anciennement Looker Studio) : rapports personnels et ponctuels, gratuits.
- BigQuery et Looker : tableaux de bord en direct, rapports planifiés, alertes et actions, données dans les workflows.
- Le traitement en flux traite les événements à leur arrivée : fraude, personnalisation, IoT, logistique.
- Pub/Sub ingère (éditeurs, abonnés). Dataflow traite les lots et les flux (Apache Beam). Managed Service for Apache Spark exécute Spark et Hadoop.
