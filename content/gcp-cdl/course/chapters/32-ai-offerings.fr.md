Google Cloud propose l'IA à tous les niveaux d'effort : des API et des agents prêts à l'emploi, des modèles de fondation à adapter, des outils pour entraîner des modèles sur vos propres données, l'infrastructure pour exécuter les plus grandes charges de travail, et le machine learning dans BigQuery. L'examen donne l'objectif et les contraintes d'une entreprise (délai, compétences, données, besoin de se différencier) et demande quelle offre convient.

<!-- section: choosing-ai-solution | objectives: 3.2.1 -->
## Les considérations stratégiques pour choisir une solution d'IA

| Option | Rapidité d'implémentation | Effort de développement | Différenciation commerciale | Expertise technique | Exemple |
| --- | --- | --- | --- | --- | --- |
| **Agents et applications prédéfinis** | La plus rapide | Minimal | Faible : les concurrents peuvent utiliser les mêmes | Peu | Les employés interrogent les connaissances de l'entreprise avec un agent prêt à l'emploi |
| **API pré-entraînées** | Rapide | Faible : appeler une API | Faible | Développeurs, sans compétences en ML | Traduire des pages produit, extraire le texte d'images |
| **Modèles de fondation** (Gemini) adaptés par des prompts, un ancrage dans les données de l'entreprise ou un réglage | Rapide à moyenne | Faible à moyen | Moyenne : elle vient de vos données et de vos prompts | Développeurs ; options low-code | Un assistant de support qui répond à partir des propres manuels de l'entreprise |
| **AutoML** ou **BigQuery ML** sur vos données | Moyenne | Moyen, peu ou pas de code | Élevée : le modèle apprend vos propres données | Analystes ou développeurs | Prédire l'attrition à partir de l'historique client |
| **Entraînement personnalisé** | La plus lente | Le plus élevé | La plus élevée | Data scientists et ingénieurs ML | Un modèle de risque propriétaire qui est un atout concurrentiel central |

**Le choix et la flexibilité** sont la dernière considération : Model Garden propose des modèles de Google, de tiers et ouverts, et Google Cloud prend en charge les frameworks ouverts, si bien que l'entreprise peut changer de modèle et éviter la dépendance vis-à-vis d'un fournisseur.

> **Conseil d'examen.** Lisez la contrainte : « le plus vite possible » ou « aucune expertise en ML » renvoie aux solutions prédéfinies, aux API ou aux modèles de fondation ; « avantage concurrentiel tiré de données propriétaires » renvoie à des modèles entraînés ou réglés sur ces données ; « contrôle total du modèle » renvoie à l'entraînement personnalisé.

<!-- section: agent-platform | objectives: 3.2.2 -->
## Gemini Enterprise Agent Platform

**Gemini Enterprise Agent Platform** (Agent Platform en abrégé, anciennement **Vertex AI**) est la plate-forme unifiée de Google Cloud pour créer, déployer, gouverner et optimiser des agents et des modèles d'IA, avec un accès à plus de 200 modèles de fondation.

| Pilier | Principales fonctionnalités |
| --- | --- |
| **Créer** (Build) | **Model Garden** (Gemini, modèles de tiers et ouverts), **Agent Studio** (conception low-code d'agents et de prompts), **Agent Development Kit** (ADK, framework de code pour les agents), **Agent Garden** (agents prédéfinis et modèles, en Preview), **RAG Engine** et **Vector Search** pour ancrer les réponses dans les données de l'entreprise |
| **Mettre à l'échelle** (Scale) | **Agent Runtime** pour déployer et exécuter les agents, Sessions et Memory Bank pour le contexte et la mémoire |
| **Gouverner** (Govern) | Agent Registry, Agent Identity, Agent Gateway, Model Armor pour sécuriser les interactions des agents |
| **Optimiser** (Optimize) | Évaluation, observabilité et optimisation des prompts |

La plate-forme couvre aussi le cycle de vie classique du ML : ensembles de données, AutoML, entraînement personnalisé, pipelines, Model Registry, points de terminaison pour les prédictions et surveillance des modèles.

Cas d'utilisation métier : un agent de service client ancré dans la documentation produit, le résumé et l'extraction de documents, la génération de contenu marketing, la prévision de la demande, la classification d'images pour le contrôle qualité, et un assistant interne qui agit dans les systèmes métier.

> **Piège d'examen.** Les anciens noms apparaissent encore dans des supports plus anciens : Vertex AI est maintenant Agent Platform, Vertex AI Studio est Agent Studio, Vertex AI Agent Engine est Agent Runtime et Vertex AI Search est Agent Search. Ce sont les mêmes fonctionnalités.

<!-- section: pretrained-apis | objectives: 3.2.3 -->
## API pré-entraînées et modèles de fondation

Les API pré-entraînées résolvent une tâche bien définie avec des modèles que Google a déjà entraînés : ni données ni compétences en ML nécessaires.

| Besoin métier | Offre |
| --- | --- |
| Détecter des objets, des libellés, des visages, des logos ou du texte dans des images ; signaler le contenu explicite | **API Vision** |
| Traduire du texte ou des sites web d'une langue à une autre | **API Cloud Translation** |
| Transcrire en texte des appels, des réunions ou des commandes vocales | **API Speech-to-Text** |
| Lire du texte à voix haute avec une voix naturelle | **API Text-to-Speech** |
| Trouver le sentiment et les entités dans des avis ou des messages | **API Natural Language** |
| Transformer des factures, des formulaires et des contrats en champs structurés | **Document AI** |
| Générer, résumer, raisonner et converser sur du texte, des images, de l'audio, de la vidéo et du code | **Gemini** (modèle de fondation) |
| Utiliser Gemini et les autres modèles d'Agent Platform depuis une application | **API Agent Platform** |

> **Piège d'examen.** Une tâche unique et standard (traduire, transcrire, lire le texte d'images) renvoie à l'API pré-entraînée correspondante. Une tâche ouverte qui mélange les types de contenu ou exige génération et raisonnement renvoie à Gemini. Aucune des deux ne demande de données d'entraînement.

<!-- section: custom-models | objectives: 3.2.4 -->
## Créer des modèles personnalisés avec ses propres données

Les données propres à une entreprise sont ce qui distingue son modèle de ceux de ses concurrents. Agent Platform offre plusieurs façons de les utiliser :

| Option | Comment elle utilise vos données | Expertise |
| --- | --- | --- |
| **Agent Studio sur Agent Platform** | Tester des prompts sur des modèles de fondation, les ancrer dans les données de l'entreprise et les régler, puis concevoir des agents, dans une interface low-code | Faible |
| **AutoML sur Agent Platform** | Entraîne un modèle de haute qualité sur vos données étiquetées **sans code** : classification d'images et détection d'objets, classification, régression et prévision sur des données tabulaires | Faible : ni data science ni programmation requises |
| **Entraînement personnalisé** | Votre propre code d'entraînement dans n'importe quel framework (PyTorch, TensorFlow, scikit-learn, XGBoost) sur une infrastructure gérée | Élevée : data scientists et ingénieurs ML |

AutoML permet de prototyper rapidement des modèles et d'explorer un ensemble de données avant d'investir dans un développement personnalisé. L'entraînement personnalisé donne un contrôle total, au prix de plus d'effort et d'expertise.

> **Piège d'examen.** Une API pré-entraînée reconnaît des choses génériques (« une voiture »). Pour reconnaître les choses propres à l'entreprise (« nos 40 types de défauts produit ») sans équipe ML, entraînez un modèle **AutoML** sur des exemples étiquetés.

<!-- section: ai-hypercomputer | objectives: 3.2.5 -->
## AI Hypercomputer

**AI Hypercomputer** est le système de supercalcul intégré de Google Cloud pour l'IA et le ML : un portefeuille unique dans lequel le matériel, les logiciels et les modèles de consommation sont conçus pour fonctionner ensemble.

| Couche | Composants | Avantage |
| --- | --- | --- |
| **Matériel optimisé pour les performances** | **TPU** (Tensor Processing Units, accélérateurs conçus par Google pour le ML), **GPU** NVIDIA, réseau à haut débit, stockage optimisé pour l'IA | Hautes performances pour l'entraînement et l'inférence de grands modèles |
| **Logiciels ouverts** | Frameworks optimisés (PyTorch, JAX, TensorFlow), orchestration avec GKE et Cluster Director | Les équipes gardent des outils ouverts familiers ; les charges de travail restent portables |
| **Consommation flexible** | À la demande, **VM Spot**, réservations, VM flex-start et **Dynamic Workload Scheduler** pour obtenir la capacité d'accélérateurs nécessaire à un traitement | Payer ce qui est nécessaire ; coût réduit pour les traitements interruptibles ou flexibles ; capacité garantie si nécessaire |

L'avantage est un meilleur rapport performances-coût : les couches sont optimisées ensemble, si bien que chaque entraînement ou prédiction coûte moins de temps et d'argent.

> **Piège d'examen.** AI Hypercomputer n'est ni une machine ni un produit unique : c'est la combinaison du matériel, des logiciels ouverts et des modèles de consommation. Les TPU sont les accélérateurs de Google ; les GPU viennent de NVIDIA.

<!-- section: bigquery-ml | objectives: 3.2.6 -->
## BigQuery ML

**BigQuery ML** permet aux utilisateurs de créer, d'entraîner et d'exécuter des modèles de ML **dans BigQuery, en SQL**. Les données restent dans l'entrepôt, et les analystes utilisent les compétences SQL qu'ils ont déjà au lieu de Python ou de Java.

```text
CREATE OR REPLACE MODEL `mydataset.churn_model`
OPTIONS (model_type = 'logistic_reg', input_label_cols = ['churned']) AS
SELECT * FROM `mydataset.customers`;

SELECT * FROM ML.PREDICT(MODEL `mydataset.churn_model`, TABLE `mydataset.new_customers`);
```

- **Types de modèles intégrés** : régression linéaire et logistique, clustering k-means, factorisation matricielle pour les recommandations, prévision de séries temporelles (ARIMA_PLUS), et d'autres.
- **Modèles distants** : appeler depuis SQL des modèles déployés sur Agent Platform, dont Gemini, pour des tâches comme la génération de texte.
- **Flexibilité pour expérimenter** : changer une option entraîne un autre type de modèle sur les mêmes données, et des fonctions d'évaluation comparent les résultats, sans exporter de données ni gérer d'infrastructure.

Valeur commerciale : une mise en production plus rapide, aucun déplacement de données, et un ML à la portée des analystes de données qui connaissent le mieux les données.

> **Conseil d'examen.** « Données déjà dans BigQuery » et « analystes qui connaissent SQL » renvoient à BigQuery ML. Des images étiquetées ou l'absence de compétences SQL renvoient à AutoML.

<!-- section: key-points -->
## Points clés

- Choisir selon la rapidité, l'effort, la différenciation, l'expertise et la flexibilité : agents prédéfinis, puis API, modèles de fondation, AutoML ou BigQuery ML, puis entraînement personnalisé.
- Gemini Enterprise Agent Platform (anciennement Vertex AI) : créer, mettre à l'échelle, gouverner et optimiser agents et modèles ; Model Garden, Agent Studio, ADK, Agent Runtime.
- API Vision, Cloud Translation, Speech-to-Text, Natural Language et Document AI pour les tâches uniques ; Gemini pour la génération et le raisonnement multimodaux.
- AutoML : modèle sans code sur vos données étiquetées. Entraînement personnalisé : contrôle total, expertise la plus élevée.
- AI Hypercomputer : TPU et GPU, logiciels ouverts, consommation flexible (VM Spot, Dynamic Workload Scheduler).
- BigQuery ML : des modèles de ML en SQL là où se trouvent les données.
