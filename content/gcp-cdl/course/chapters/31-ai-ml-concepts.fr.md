Ce chapitre donne le vocabulaire et le raisonnement métier de l'IA : ce que sont l'IA, le machine learning, l'IA générative et les agents, quels problèmes ils résolvent, pourquoi la qualité des données décide de leur réussite, et pourquoi l'IA responsable et explicable compte pour une entreprise. Les questions sont courtes : un objectif ou une situation, puis quatre termes, avantages ou cas d'utilisation.

<!-- section: ai-definitions | objectives: 3.1.1 -->
## IA, ML, IA générative, analyse de données et informatique décisionnelle

| Terme | Définition | Exemple |
| --- | --- | --- |
| **Intelligence artificielle (IA)** | Le vaste domaine des systèmes informatiques qui accomplissent des tâches demandant normalement l'intelligence humaine : comprendre le langage, reconnaître des images, raisonner, décider | Un système qui lit les e-mails du support et les oriente |
| **Machine learning (ML)** | Un sous-ensemble de l'IA : les systèmes **apprennent des tendances à partir des données** pour faire des prédictions ou prendre des décisions, au lieu de suivre des règles écrites par des personnes | Un modèle entraîné sur les transactions passées qui attribue à chaque nouveau paiement un score de fraude |
| **IA générative** | Un sous-ensemble du ML qui **crée du nouveau contenu** (texte, images, audio, vidéo, code) à partir d'un prompt, à l'aide de grands modèles entraînés sur d'immenses ensembles de données (modèles de fondation comme Gemini) | Rédiger une description de produit, résumer un contrat |
| **Analyse de données** | Examiner des données pour trouver des tendances, répondre à des questions et éclairer les décisions, souvent avec des statistiques et des requêtes | Analyser quel canal marketing apporte les clients les plus fidèles |
| **Informatique décisionnelle (BI)** | Outils et pratiques qui transforment les données en rapports et tableaux de bord décrivant **ce qui s'est passé et ce qui se passe** dans l'entreprise | Un tableau de bord hebdomadaire des ventes par région dans Looker |

L'IA contient le ML, qui contient l'IA générative. La BI et l'analyse expliquent surtout le passé et le présent, et elles se recoupent : Google décrit la BI comme ce qui montre ce qui s'est passé et pourquoi. À l'examen, des rapports et tableaux de bord récurrents désignent la BI, un analyste qui enquête sur une question désigne l'analyse de données ; le ML prédit et automatise.

> **Piège d'examen.** Un tableau de bord qui montre les ventes du dernier trimestre relève de la BI, pas de l'IA. Un modèle qui **prédit** la demande du prochain trimestre relève du ML. Un système qui **rédige** la synthèse trimestrielle relève de l'IA générative.

<!-- section: agentic-ai | objectives: 3.1.2 -->
## Comment l'IA agentique transforme les secteurs et le travail

Un **agent d'IA** poursuit un objectif avec une certaine autonomie : il utilise un modèle pour raisonner et planifier, appelle des **outils** (API, bases de données, applications) pour agir, observe les résultats et s'ajuste. L'IA générative répond à un prompt ; un agent accomplit une tâche. Google décrit l'IA agentique comme un sous-ensemble de l'IA générative qui exécute des actions, sous une supervision humaine qui reste nécessaire.

| Domaine | Ce que les agents changent |
| --- | --- |
| **Productivité des équipes** | Les agents recherchent dans les connaissances de l'entreprise, rédigent des documents, préparent les réunions et automatisent des tâches répétitives en plusieurs étapes |
| **Service client** | Les agents traitent les demandes de bout en bout (vérifier une commande, effectuer un remboursement, mettre à jour le compte), 24 heures sur 24, et confient les cas complexes à des personnes |
| **Expériences de vente** | Recommandations personnalisées, assistants d'achat conversationnels, recherches sur les comptes et brouillons de propositions pour les vendeurs |
| **Innovation produit** | Conception et prototypage plus rapides, génération de code, analyse des retours clients pour orienter les nouvelles fonctionnalités |
| **Opérations** | Surveiller les chaînes d'approvisionnement, prévoir la demande, gérer les incidents, traiter des documents comme les factures et les déclarations de sinistre |
| **Recherche** | Lire et résumer de grands corpus de publications, générer des hypothèses, analyser des données expérimentales |

Les personnes passent de l'exécution de chaque étape à la supervision des agents, à la définition des objectifs et au traitement des exceptions.

<!-- section: google-ai-benefits | objectives: 3.1.3 -->
## Les principaux avantages des offres d'IA de Google Cloud

| Avantage | Ce qu'il signifie |
| --- | --- |
| **La meilleure infrastructure pour l'IA** | AI Hypercomputer : TPU conçus par Google, GPU NVIDIA, réseau et stockage, intégrés et optimisés pour l'entraînement et l'inférence |
| **Un cloud de données prêt pour l'IA** | Les données de BigQuery, AlloyDB, Spanner et Cloud Storage peuvent alimenter directement les modèles, avec recherche vectorielle et gouvernance intégrées |
| **Des modèles propriétaires (1P) sophistiqués** | Les propres modèles de Google, comme **Gemini** (multimodal : texte, images, audio, vidéo, code, y compris la génération d'images), Veo (vidéo) et Lyria (musique) |
| **Une plate-forme de développement d'IA tout-en-un** | **Gemini Enterprise Agent Platform** pour créer, déployer, gouverner et optimiser modèles et agents au même endroit, avec Model Garden qui propose des modèles de Google, de tiers et ouverts |
| **Des agents et des applications d'IA prédéfinis** | Des agents et des applications prêts à l'emploi, comme Gemini Enterprise, qui donne aux employés des agents prédéfinis et des connecteurs vers leurs applications métier, et qui apportent de la valeur sans partir de zéro |

> **Conseil d'examen.** « 1P » signifie **first-party** : des modèles conçus par Google lui-même. Le choix est aussi un avantage : Model Garden propose également des modèles de tiers et des modèles ouverts.

<!-- section: ml-business-value | objectives: 3.1.4 -->
## Les problèmes métier que le ML résout

| Valeur commerciale | Exemple |
| --- | --- |
| **Remplacer ou simplifier les systèmes basés sur des règles** | Des milliers de règles de fraude ou de spam écrites à la main deviennent un seul modèle qui apprend à partir d'exemples et s'adapte aux nouvelles tendances |
| **Extraire des insights de grands ensembles de données**, structurées et non structurées | Trouver les causes d'attrition dans des millions de fiches clients ; classer des images, lire des documents, analyser des avis |
| **Prendre des décisions à grande échelle** | Personnaliser recommandations, prix ou offres pour des millions de clients à la fois, de façon cohérente |

Cas d'utilisation courants du ML : prévision (demande, stocks), classification (fraude ou non, spam ou non), recommandation, détection d'anomalies (panne d'équipement), et compréhension de documents ou d'images.

Le ML convient quand il existe **suffisamment de données pertinentes**, que les tendances sont trop complexes pour des règles et que la décision se répète à grande échelle. Quelques règles simples et stables n'ont pas besoin de ML.

> **Piège d'examen.** Le ML ne remplace pas les données : un modèle ne vaut que les exemples dont il apprend. Quand l'énoncé dit que les règles sont « trop nombreuses à maintenir » ou « ne suivent pas les nouvelles tendances », la réponse est le ML.

<!-- section: data-quality | objectives: 3.1.5 -->
## La qualité des données pour réussir l'IA

Un modèle apprend tout ce que contiennent ses données, y compris les erreurs et les biais : des données médiocres donnent des prédictions médiocres (« garbage in, garbage out ») et minent la confiance.

| Critère | Question à laquelle il répond | Exemple de problème |
| --- | --- | --- |
| **Exhaustivité** | Toutes les données nécessaires sont-elles présentes ? | Des fiches clients sans âge ni région |
| **Unicité** | Chaque entité est-elle enregistrée une seule fois ? | Le même client apparaît trois fois |
| **Actualité** | Les données sont-elles assez récentes pour l'usage ? (Knowledge Catalog nomme cette dimension freshness) | Les prix de l'an dernier utilisés pour prédire la demande d'aujourd'hui |
| **Validité** | Les données respectent-elles le format, le type et la plage attendus ? | Une date au mauvais format, une quantité négative |
| **Justesse** | Les données reflètent-elles la réalité ? | Une adresse correctement formatée mais fausse |
| **Cohérence** | Les valeurs concordent-elles entre systèmes et enregistrements ? | Un client est « actif » dans le CRM et « clôturé » dans la facturation |

> **Piège d'examen.** Validité et justesse diffèrent : une valeur peut être **valide** (bon format) et pourtant **inexacte** (fausse dans le monde réel). Des données complètes mais périmées échouent au critère d'**actualité**.

<!-- section: responsible-ai | objectives: 3.1.6 -->
## IA responsable et explicable

L'**IA responsable** consiste à concevoir et utiliser une IA équitable, sûre, respectueuse de la vie privée, sécurisée et dont on peut rendre compte, sous supervision humaine. Google publie des **principes de l'IA** (AI Principles) qui guident la façon dont il crée et déploie l'IA. L'**IA explicable** consiste à pouvoir comprendre pourquoi un modèle a produit un résultat, par exemple quelles caractéristiques d'entrée ont le plus influencé une prédiction.

| Répercussion sur l'entreprise | Pourquoi elle compte |
| --- | --- |
| **Confiance et adoption** | Clients et employés utilisent une IA qu'ils comprennent et en laquelle ils ont confiance |
| **Conformité réglementaire** | Les décisions de crédit, de recrutement ou d'assurance peuvent devoir être justifiées auprès des régulateurs et des personnes concernées |
| **Équité** | Des données d'entraînement biaisées peuvent conduire à des résultats discriminatoires ; détecter les biais protège les personnes et la marque |
| **Risque et réputation** | Des résultats nuisibles, dangereux ou faux causent des dommages juridiques, financiers et d'image |
| **De meilleurs modèles** | Les explications révèlent les erreurs, les fuites de données et les corrélations trompeuses, que les équipes peuvent corriger |

> **Piège d'examen.** L'explicabilité n'est pas l'exactitude. Un modèle très exact peut rester inacceptable si personne ne peut expliquer ni justifier ses décisions dans un processus réglementé.

<!-- section: key-points -->
## Points clés

- L'IA contient le ML, qui contient l'IA générative. La BI et l'analyse décrivent ce qui s'est passé ; le ML prédit ; l'IA générative crée du contenu.
- Les agents raisonnent, planifient et utilisent des outils pour accomplir des tâches : productivité, service client, vente, innovation, opérations, recherche.
- Avantages de l'IA de Google Cloud : AI Hypercomputer, cloud de données prêt pour l'IA, modèles propriétaires comme Gemini, Gemini Enterprise Agent Platform, agents prédéfinis.
- Le ML remplace la prolifération des règles, trouve des insights dans de grands volumes de données structurées et non structurées, et prend des décisions à grande échelle.
- Qualité des données : exhaustivité, unicité, actualité, validité, justesse, cohérence.
- L'IA responsable et explicable crée la confiance, facilite la conformité, réduit les biais et le risque d'image.
