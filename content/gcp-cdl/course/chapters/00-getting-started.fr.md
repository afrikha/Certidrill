L'examen Cloud Digital Leader vérifie que vous comprenez ce qu'est le cloud, comment les données, l'IA, l'infrastructure moderne et la sécurité créent de la valeur pour l'entreprise, et quel produit Google Cloud répond à quel besoin métier. Il ne vous demande de rien configurer : ni commande, ni étape dans la console, ni prix. Chaque question revient à reconnaître un concept, un avantage ou le bon produit pour un objectif. Ce chapitre présente le format, une méthode de lecture, les noms de produits en vigueur en novembre 2026, les paires que l'examen oppose et un plan de travail.

<!-- section: exam-format -->
## Le déroulement de l'examen

| Élément | Valeur |
| --- | --- |
| Durée | 90 minutes |
| Questions | 50 à 60, à choix multiple et à réponses multiples |
| Études de cas | Aucune |
| Résultat | Réussite ou échec ; Google ne publie ni score ni seuil de réussite |
| Prix et modalités | 99 USD hors taxes ; surveillé en ligne ou dans un centre de test Pearson VUE |
| Langues | Anglais, japonais, espagnol, portugais et français (Certidrill : anglais et français) |
| Validité | 3 ans |
| Prérequis | Aucun ; une expérience de collaboration avec des profils techniques est recommandée |

Les six sections du guide d'examen (publié le 12 août 2026) n'ont pas le même poids :

| Section | Poids | Chapitres du cours |
| --- | --- | --- |
| 1. La transformation numérique avec Google Cloud | environ 18 % | 11 et 12 |
| 2. Explorer la transformation des données avec Google Cloud | environ 18 % | 21 à 23 |
| 3. Innover avec l'intelligence artificielle de Google Cloud | environ 18 % | 31 et 32 |
| 4. Moderniser l'infrastructure et les applications avec Google Cloud | environ 18 % | 41 et 42 |
| 5. Confiance et sécurité avec Google Cloud | environ 18 % | 51 et 52 |
| 6. Scaling avec la suite Google Cloud Operations | environ 10 % | 61 et 62 |

Il existe deux types de questions. Le **choix multiple** propose quatre options et une seule bonne réponse. La **réponse multiple** indique à la fin de l'énoncé le nombre de réponses attendues (« Choose two. » ou « Choose three. » dans la version anglaise) et propose plus d'options que de réponses. Google ne publie pas de notation partielle : Certidrill note donc les questions à réponses multiples en tout ou rien. Il n'y a ni laboratoire, ni glisser-déposer, ni série Oui/Non.

Pour conserver la certification, vous pouvez passer l'**examen de renouvellement** pendant la période d'éligibilité (45 minutes, 20 questions, 60 USD, anglais et japonais, même contenu), ou suivre le parcours de renouvellement sur Google Skills. Une certification expirée impose de repasser l'examen standard.

> **Conseil d'examen.** 90 minutes pour 60 questions au plus, cela fait environ 1 minute 30 par question, ce qui suffit largement pour des énoncés courts. Répondez à toutes les questions au premier passage et marquez celles qui vous font douter : une question sans réponse ne rapporte rien.

<!-- section: reading-questions -->
## Lire une question

Un énoncé décrit l'objectif d'une organisation en une à trois phrases, puis demande « Quel produit Google Cloud doit-elle utiliser ? », « Quel est un avantage de… ? » ou « Quel terme décrit… ? ». Transformez l'objectif en mot-clé :

| Mots de la question | Pensez à |
| --- | --- |
| « aucun investissement initial », « ne payer que ce qui est utilisé » | Dépenses d'exploitation (OpEx), tarification à la consommation |
| « absorber les pics saisonniers sans acheter de serveurs » | Évolutivité, élasticité |
| « garder certaines données dans son centre de données et utiliser le cloud » | Cloud hybride |
| « utiliser les services de plusieurs fournisseurs cloud » | Multicloud |
| « analyser des pétaoctets en SQL », « entrepôt de données » | BigQuery |
| « base relationnelle mondiale, cohérence forte » | Spanner |
| « stocker des images, des vidéos, des sauvegardes » | Cloud Storage, avec une classe de stockage choisie selon la fréquence d'accès |
| « ingérer des événements en temps réel » | Pub/Sub ; « transformer le flux » : Dataflow |
| « tableaux de bord pour les utilisateurs métier », « BI en libre-service » | Looker |
| « ajouter vision, traduction ou reconnaissance vocale sans experts en ML » | API pré-entraînées |
| « entraîner un modèle sur ses propres données sans écrire de code » | AutoML on Agent Platform |
| « des analystes qui connaissent SQL créent un modèle » | BigQuery ML |
| « exécuter des conteneurs sans gérer de serveurs » | Cloud Run |
| « déplacer une VM telle quelle, sans modification » | Réhébergement (Lift and Shift) vers Compute Engine |
| « publier, sécuriser et monétiser des API » | Apigee |

> **Piège d'examen.** Plusieurs options sont souvent des affirmations vraies sur Google Cloud. Une seule répond à l'objectif de l'énoncé : une option qui décrit un vrai avantage, mais d'un autre produit ou pour un autre besoin, est fausse.

<!-- section: renamed-products -->
## Les noms de produits en novembre 2026

Google a renommé de nombreux produits en 2025 et 2026, et les anciens supports de cours utilisent les anciens noms. Le guide d'examen et Certidrill utilisent les noms actuels :

| Ancien nom | Nom actuel |
| --- | --- |
| Vertex AI | Gemini Enterprise Agent Platform (« Agent Platform ») |
| Vertex AI Studio | Agent Studio |
| AutoML (Vertex AI) | AutoML on Agent Platform |
| Dataproc | Managed Service for Apache Spark |
| Cloud Functions | Cloud Run functions |
| Suite Operations (Stackdriver) | Google Cloud Observability |
| Édition GKE Enterprise | GKE, offre unique depuis septembre 2025 |
| Dataplex Universal Catalog | Knowledge Catalog |
| BigLake | Lakehouse |
| Analytics Hub | BigQuery sharing |
| Cloud DLP | Sensitive Data Protection |

Une fonctionnalité en **Preview** ou un produit arrêté n'est jamais la bonne réponse dans les questions Certidrill, par exemple Gemini Cloud Assist (Preview), Cloud Debugger (arrêté) ou le niveau Enterprise de Security Command Center (arrêt prévu en 2027).

<!-- section: confusing-pairs -->
## Les options que l'examen oppose

| Ne confondez pas | Avec | Différence |
| --- | --- | --- |
| IaaS | PaaS et SaaS | IaaS : vous gérez le système d'exploitation et l'application (Compute Engine). PaaS : vous ne gérez que le code et les données. SaaS : vous utilisez seulement l'application (Google Workspace) |
| CapEx | OpEx | Acheter le matériel à l'avance et l'amortir ; ou payer ce que vous consommez, au moment où vous le consommez |
| Cloud hybride | Multicloud | Infrastructure sur site associée à un cloud public ; ou plusieurs fournisseurs de cloud public |
| Latence | Bande passante | Le temps que mettent les données à circuler ; ou la quantité de données qui peut circuler par seconde |
| Base de données | Entrepôt de données et lac de données | Les transactions quotidiennes ; ou l'analyse de données structurées ; ou des données brutes de tout type dans leur format natif |
| Cloud SQL | Spanner | MySQL, PostgreSQL ou SQL Server gérés pour des charges de travail régionales ; ou une base relationnelle qui évolue horizontalement, à l'échelle mondiale |
| Bigtable | BigQuery | NoSQL orienté colonnes larges, lectures et écritures à faible latence en grand volume ; ou l'analyse SQL de grands ensembles de données |
| Pub/Sub | Dataflow | Ingère et distribue des messages ; ou traite et transforme des données par lots et en flux |
| API pré-entraînée | AutoML et modèles personnalisés | Modèle prêt à l'emploi, sans entraînement ; ou modèle entraîné sur vos propres données, avec peu de code (AutoML) ou un contrôle total (entraînement personnalisé) |
| Cloud Run | GKE et Compute Engine | Conteneurs serverless ; ou Kubernetes que vous contrôlez ; ou machines virtuelles que vous gérez |
| Security Command Center | Google Security Operations | Découvre et priorise les risques et les erreurs de configuration de votre environnement Google Cloud ; ou ingère la télémétrie de toutes les sources pour détecter les menaces et y répondre |
| Cloud Armor | Règles de pare-feu et IAP | Protège les applications web des attaques DDoS et web en périphérie ; ou filtre le trafic réseau vers les ressources ; ou vérifie l'identité et le contexte de chaque utilisateur avant l'accès à une application |
| SLI | SLO et SLA | L'indicateur mesuré ; ou l'objectif interne ; ou l'engagement contractuel assorti de conséquences |

<!-- section: study-plan -->
## Un plan de travail efficace

1. Lisez les chapitres dans l'ordre ; chacun est court et le premier module donne le vocabulaire que les autres réutilisent.
2. Pour chaque produit d'un chapitre, écrivez une phrase : « une organisation l'utilise quand… ». L'examen teste cette phrase, pas la configuration.
3. Faites les exemples de questions officiels et gratuits de la page de la certification, puis ouvrez une fois la console Google Cloud avec l'essai gratuit : voir un projet, BigQuery et les pages de facturation rend le vocabulaire concret.
4. Après chaque module, passez un examen blanc et relisez les sections liées à vos erreurs. Pour chaque question, dites pourquoi chaque mauvaise option ne correspond pas à l'objectif.
5. Réservez l'examen quand trois examens blancs de suite atteignent 80 % ou plus, sur des questions que vous n'aviez jamais vues.
