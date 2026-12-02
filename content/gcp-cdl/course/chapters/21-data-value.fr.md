Les données sont la matière première de la transformation numérique et de l'IA. L'examen demande pourquoi les données créent de la valeur, où chaque type de données a sa place (base de données, entrepôt de données ou lac de données), comment classer les données selon leur source et leur structure, ce qui arrive aux données de leur création à leur utilisation, pourquoi la gouvernance compte, et pourquoi des plates-formes ouvertes et interopérables évitent les silos et la dépendance vis-à-vis d'un fournisseur.

<!-- section: data-value | objectives: 2.1.1 -->
## Pourquoi les données sont précieuses

| Valeur | Exemple |
| --- | --- |
| **Insights métier en temps réel** | Un distributeur voit les ventes par magasin au fil de l'eau et déplace le stock avant que les rayons ne se vident |
| **Identification des tendances** | Des mois de tickets de support montrent quel défaut produit progresse |
| **Prise de décision stratégique éclairée** | La direction choisit un nouveau marché à partir des données clients et des ventes plutôt qu'à l'intuition |
| **Alimentation de l'IA** | L'historique des transactions entraîne un modèle de détection de fraude ; les documents de l'entreprise ancrent un assistant d'IA générative |

Les données ne créent de la valeur qu'une fois collectées, fiables, accessibles à ceux qui en ont besoin et transformées en action. De grandes quantités de données stockées dans des systèmes séparés que personne ne peut interroger créent des coûts, pas de la valeur.

<!-- section: databases-warehouses-lakes | objectives: 2.1.2 -->
## Bases de données, entrepôts de données et lacs de données

| | Base de données | Entrepôt de données | Lac de données |
| --- | --- | --- | --- |
| **Objectif** | Faire fonctionner les applications : enregistrer et lire les transactions quotidiennes (commandes, comptes) | Analyser : reporting et informatique décisionnelle à l'échelle de l'entreprise | Tout stocker pour l'exploration, la data science et le machine learning |
| **Données** | Actuelles, structurées, généralement celles d'une seule application | Structurées (et semi-structurées), nettoyées et intégrées depuis de nombreuses sources, souvent avec l'historique | Données brutes de tout type (structurées, semi-structurées, non structurées) dans leur format natif |
| **Schéma** | Défini avant l'écriture | Défini avant le chargement | Appliqué à la lecture des données |
| **Utilisateurs types** | Les applications et leurs utilisateurs | Les analystes métier | Les data scientists et les ingénieurs de données |
| **Google Cloud** | Cloud SQL, AlloyDB, Spanner, Firestore, Bigtable | BigQuery | Cloud Storage, avec Lakehouse (anciennement BigLake) pour l'interroger |

Un **lakehouse** combine les deux modèles d'analyse : les données restent dans des formats ouverts dans le lac, et l'analyse SQL et la gouvernance d'un entrepôt s'y appliquent. BigQuery peut interroger des données stockées dans BigQuery et dans Cloud Storage.

> **Piège d'examen.** Une base de données transactionnelle n'est pas un entrepôt de données. « Des milliers de petites lectures et écritures par seconde depuis une application » renvoie à une **base de données** ; « analyser des années de ventes de tous les services » renvoie à un **entrepôt de données** ; « conserver des journaux, des images et des fichiers bruts pour une analyse future » renvoie à un **lac de données**.

<!-- section: data-types | objectives: 2.1.3 -->
## Les types de données

Selon leur **source** :

| Type | Définition | Exemple |
| --- | --- | --- |
| **First-party** | Les données que l'organisation collecte directement auprès de ses propres clients et dans ses propres activités | Historique d'achats, comportement sur le site web, programme de fidélité |
| **Second-party** | Les données first-party d'une autre organisation, partagées directement avec vous, généralement par un partenaire | Une compagnie aérienne partage ses données de réservation avec un hôtel partenaire |
| **Tierces** (third-party) | Des données collectées et agrégées par une organisation extérieure sans relation directe avec les personnes concernées, généralement achetées | Jeux de données démographiques ou de marché achetés |

Selon leur **structure** :

| Type | Définition | Exemple | Stockage type |
| --- | --- | --- | --- |
| **Structurées** | Schéma fixe en lignes et colonnes | Table de commandes, feuille de calcul | Base de données, entrepôt de données |
| **Semi-structurées** | Balises ou clés autodescriptives, schéma flexible | JSON, XML, événements de journal | Base de données de documents, entrepôt de données, lac de données |
| **Non structurées** | Aucun modèle prédéfini | Images, vidéos, audio, e-mails, fichiers PDF | Stockage d'objets (Cloud Storage), lac de données |

La plupart des données d'une organisation sont non structurées, et c'est l'IA qui les rend exploitables : les modèles peuvent en extraire du texte, des entités, un sentiment ou des étiquettes.

> **Piège d'examen.** Le JSON est **semi-structuré**, pas non structuré : il a des clés mais pas de schéma fixe. Et les données qu'un partenaire partage avec vous sont **second-party**, pas tierces : les données tierces viennent d'un agrégateur sans relation directe avec les clients.

<!-- section: data-supply-chain | objectives: 2.1.4 -->
## La chaîne d'approvisionnement des données

| Étape | Ce qui se passe | Exemple | Google Cloud |
| --- | --- | --- | --- |
| **Genèse** | Les données sont créées par un événement ou une action | Un client paie, un capteur effectue une mesure | Applications, appareils |
| **Collecte** | Les données sont capturées et ingérées, par lots ou en flux | Les événements sont envoyés au moment où ils se produisent | Pub/Sub, services de transfert |
| **Traitement** | Les données sont nettoyées, transformées, enrichies et jointes | Supprimer les doublons, convertir les devises | Dataflow, Managed Service for Apache Spark |
| **Stockage** | Les données sont conservées à l'endroit adapté à leur usage | Fichiers bruts dans un lac, tables préparées dans un entrepôt | Cloud Storage, BigQuery, bases de données |
| **Analyse** | On interroge les données, on entraîne des modèles | Quels magasins sous-performent, et pourquoi | BigQuery, Looker, BigQuery ML, Agent Platform |
| **Activation** | Les insights deviennent une action dans un système ou une décision | Offre personnalisée envoyée, stock commandé, alerte déclenchée | Alertes et workflows Looker, applications, agents d'IA |

> **Conseil d'examen.** L'**activation** est l'étape la plus souvent oubliée : l'analyse seule ne crée aucune valeur tant qu'un insight ne change pas une décision, une expérience client ou un processus automatisé.

<!-- section: data-governance | objectives: 2.1.5 -->
## La gouvernance des données

La gouvernance des données est l'ensemble des règles, des rôles et des processus qui rendent les données **disponibles, utilisables, justes et sécurisées** tout au long de leur cycle de vie, et conformes à la loi. Un processus type :

1. **Définir la propriété** : les propriétaires de données répondent d'un jeu de données ; les gestionnaires de données (data stewards) en maintiennent les définitions et la qualité.
2. **Découvrir et cataloguer** : savoir quelles données existent, où, et ce qu'elles signifient (Knowledge Catalog, anciennement Dataplex Universal Catalog).
3. **Classer** : repérer les données sensibles, comme les données personnelles ou de paiement (Sensitive Data Protection).
4. **Contrôler l'accès** : n'accorder à chacun que l'accès dont il a besoin (IAM, moindre privilège).
5. **Surveiller la qualité et la traçabilité** : vérifier l'exhaustivité et la fraîcheur, et retracer d'où viennent les données et comment elles ont été modifiées.
6. **Gérer la conservation et l'audit** : conserver les données aussi longtemps que nécessaire, les supprimer ensuite, et enregistrer qui a accédé à quoi (Cloud Audit Logs).

Pourquoi c'est important : les décisions et les modèles d'IA ne valent que ce que valent leurs données, des réglementations comme le RGPD imposent des règles sur les données personnelles, les violations de données coûtent de l'argent et de la confiance, et un catalogue permet de trouver et de réutiliser les données au lieu de les copier.

> **Piège d'examen.** La gouvernance n'est pas seulement de la sécurité. Quand un énoncé dit que les analystes « ne trouvent pas les bonnes données » ou « n'ont pas confiance dans les chiffres », la réponse porte sur le **catalogage, la propriété et la qualité des données**, pas sur le chiffrement ou les pare-feu.

<!-- section: openness-interoperability | objectives: 2.1.6 -->
## Ouverture, interopérabilité, silos et dépendance

Un **silo de données** est un ensemble de données isolé dans un service, une application ou chez un fournisseur, que les autres ne peuvent ni voir ni combiner. La **dépendance vis-à-vis d'un fournisseur** (vendor lock-in) apparaît quand quitter un fournisseur devient trop coûteux ou trop difficile, parce que les données et les compétences sont liées à ses formats propriétaires.

| Approche ouverte | Ce qu'elle apporte | Exemple Google Cloud |
| --- | --- | --- |
| Formats de données ouverts | Plusieurs moteurs lisent la même copie des données ; les données peuvent partir sans conversion | Tables Apache Iceberg avec Lakehouse |
| Moteurs Open Source | Les compétences et le code existants continuent de fonctionner | Managed Service for Apache Spark, AlloyDB et Cloud SQL compatibles PostgreSQL |
| SQL standard et API | Des outils de fournisseurs différents se connectent aux mêmes données | Le SQL de BigQuery, les connecteurs des outils de BI |
| Analyse entre clouds | Analyser les données là où elles se trouvent, sans les déplacer | BigQuery Omni sur des données dans AWS et Azure |
| Partage sans copie | Partenaires et services utilisent une seule copie gouvernée | BigQuery sharing (anciennement Analytics Hub) |

> **Conseil d'examen.** Quand un énoncé demande comment « éviter la dépendance vis-à-vis d'un fournisseur » ou « éliminer les silos », préférez l'option fondée sur des **formats ouverts, l'Open Source ou l'accès entre clouds**, pas celle qui copie toutes les données dans un autre système propriétaire.

<!-- section: key-points -->
## Points clés

- Les données créent de la valeur par les insights en temps réel, les tendances, de meilleures décisions et l'IA, mais seulement une fois fiables, accessibles et activées.
- Base de données = transactions ; entrepôt de données = analyse de données structurées (BigQuery) ; lac de données = données brutes de tout type (Cloud Storage).
- First-party = les vôtres ; second-party = celles d'un partenaire, partagées directement ; tierces = agrégées par des tiers. Le JSON est semi-structuré.
- Chaîne d'approvisionnement : genèse, collecte, traitement, stockage, analyse, activation.
- Gouvernance = propriété, catalogue, classification, accès, qualité, traçabilité, conservation et audit.
- L'ouverture (formats ouverts, Open Source, analyse entre clouds) évite les silos et la dépendance vis-à-vis d'un fournisseur.
