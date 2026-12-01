La première section de l'examen porte sur le vocabulaire et le raisonnement métier. Vous devez définir précisément quelques termes, relier une affirmation métier à l'avantage du cloud qu'elle illustre, reconnaître pourquoi les entreprises se transforment et ce qui les freine, et citer ce qui distingue Google Cloud. Les questions sont courtes : un objectif ou un problème, et quatre termes ou avantages candidats.

<!-- section: key-terms | objectives: 1.1.1 -->
## Les termes clés

| Terme | Définition | Exemple |
| --- | --- | --- |
| **Cloud** (cloud computing) | Mise à disposition à la demande de ressources informatiques, comme le stockage et l'infrastructure, sous forme de services par Internet. L'entreprise ne gère pas les ressources physiques et ne paie que ce qu'elle utilise | Exécuter une boutique en ligne sur Google Cloud plutôt que sur des serveurs dans ses bureaux |
| **Infrastructure** | Les briques physiques et virtuelles sur lesquelles s'exécutent les applications : centres de données, serveurs, stockage, réseaux, et le logiciel qui les virtualise | Machines virtuelles Compute Engine, réseau mondial de Google |
| **Transformation numérique** | Utiliser des technologies numériques modernes, dont le cloud public, privé et hybride, pour créer ou modifier les processus métier, la culture et les expériences client afin de répondre à l'évolution de l'activité et du marché | Une banque qui remplace les formulaires papier des agences par une application mobile et une détection de fraude en temps réel |
| **IA agentique** | IA centrée sur la décision et l'action autonomes : elle peut fixer des objectifs, planifier et exécuter des tâches avec une intervention humaine minimale, en utilisant un grand modèle de langage comme « cerveau » et en agissant au moyen d'outils dans d'autres systèmes | Un agent qui reçoit une demande de remboursement, vérifie la commande, effectue le remboursement et envoie un e-mail au client |
| **Open Source** | Logiciel dont le code source est public : chacun peut l'utiliser, l'étudier, le modifier et le partager selon sa licence | Kubernetes, TensorFlow, PostgreSQL, Apache Spark |
| **Norme ouverte** | Une spécification publique que tout fournisseur peut implémenter, pour que des produits de fournisseurs différents fonctionnent ensemble | SQL, HTTP, le format de table Apache Iceberg, les formats d'image de conteneur |

L'IA agentique va plus loin que l'**IA générative** : l'IA générative crée du contenu (texte, images, code) à partir d'un prompt ; l'IA agentique utilise cette capacité pour planifier et agir en vue d'un objectif, en percevant, planifiant, agissant et s'ajustant selon les résultats. Google décrit l'IA agentique comme un sous-ensemble de l'IA générative, et une supervision humaine reste en place.

> **Piège d'examen.** Open Source et norme ouverte ne sont pas synonymes. L'Open Source concerne du **code** que l'on peut réutiliser et modifier ; une norme ouverte concerne une **spécification** qui permet à des produits différents d'interopérer. Un produit propriétaire peut implémenter une norme ouverte, et les deux réduisent la dépendance vis-à-vis d'un fournisseur, de façons différentes.

<!-- section: cloud-benefits | objectives: 1.1.2 -->
## Les avantages du cloud pour la transformation numérique

| Avantage | Ce qu'il signifie | Énoncé type |
| --- | --- | --- |
| **Évolutivité** | Ajouter ou retirer de la capacité selon la demande, souvent automatiquement | « le trafic triple pendant les soldes » |
| **Rentabilité** | Pas de gros achat initial (dépenses d'investissement, CapEx) ; paiement à l'usage (dépenses d'exploitation, OpEx) ; pas de capacité inutilisée achetée pour le pic annuel | « éviter d'acheter des serveurs inactifs la plus grande partie de l'année » |
| **Agilité** | Les équipes essaient, modifient et arrêtent des ressources en quelques minutes : l'entreprise s'adapte vite | « tester un nouveau service sans long processus d'achat » |
| **Rapidité** | Mise sur le marché plus rapide : ressources et services gérés sont prêts à l'emploi | « lancer l'application en quelques semaines plutôt qu'en plusieurs mois » |
| **Flexibilité** | Choisir le modèle de service, l'emplacement et la taille adaptés à chaque charge de travail ; accès depuis n'importe où | « les charges de travail ont des besoins différents » |
| **Sécurité renforcée** | Les fournisseurs investissent dans la sécurité avec une profondeur et une étendue que peu d'entreprises atteignent dans leurs propres centres de données | « l'entreprise n'a pas de grande équipe de sécurité » |
| **Couverture mondiale et haute disponibilité** | Déployer près des utilisateurs du monde entier et sur plusieurs zones ou régions, pour qu'une panne n'arrête pas le service | « des clients sur trois continents », « rester en ligne si un centre de données tombe » |
| **Insights basés sur les données** | Stocker et analyser de grands volumes de données, et leur appliquer l'IA | « les décisions reposent sur l'intuition, pas sur les données » |
| **Valeur et orientation stratégiques** | Les équipes cessent d'entretenir le matériel et travaillent sur ce qui différencie l'entreprise | « l'équipe informatique passe son temps à corriger des serveurs » |

> **Conseil d'examen.** « Rentable », dans le cloud, ne veut pas dire « toujours moins cher ». Cela veut dire payer ce que l'on utilise, transformer le CapEx en OpEx et ne pas surdimensionner. Un énoncé sur un budget d'achat de matériel initial renvoie au passage du CapEx à l'OpEx.

<!-- section: drivers-challenges | objectives: 1.1.3 -->
## Pourquoi les entreprises se transforment, et ce qui les freine

Les **leviers** qui motivent la transformation :

- Les attentes des clients : des expériences rapides, personnalisées et numériques sur tous les canaux.
- La concurrence d'entreprises nées numériques, qui lancent et itèrent vite.
- La croissance des données et l'opportunité de l'IA, qui demandent du calcul et de l'analyse à grande échelle.
- La pression pour réduire les coûts et remplacer un matériel vieillissant ou en fin de vie.
- Le besoin de résilience et de travailler depuis n'importe où.

Les **obstacles courants** :

| Obstacle | Exemple |
| --- | --- |
| Manque de compétences | Personne dans l'équipe n'a de compétences cloud ou données |
| Systèmes anciens et dette technique | Une application monolithique liée à du vieux matériel |
| Culture et résistance au changement | Des équipes qui craignent de perdre le contrôle ou leur rôle |
| Inquiétudes sur la sécurité et la conformité | Incertitude sur l'emplacement des données réglementées |
| Silos de données | Chaque service garde ses données dans son propre outil |
| Coûts et justification économique flous | Peur de dépenses incontrôlées sans gouvernance |

Les **risques à ne pas adopter le cloud** : se faire distancer par des concurrents plus rapides, accumuler de la dette technique, ne pas pouvoir suivre la demande, supporter des coûts fixes élevés et ne pas pouvoir exploiter les données et l'IA à grande échelle.

> **Piège d'examen.** La transformation numérique n'est pas seulement un projet technique. Quand un énoncé dit que les nouveaux outils sont en place mais que rien ne change, la réponse porte généralement sur la **culture, les compétences ou les processus**, pas sur un produit de plus.

<!-- section: google-differentiators | objectives: 1.1.4 -->
## Ce qui distingue Google Cloud

| Facteur de différenciation | Ce qu'il recouvre |
| --- | --- |
| **IA de pointe** | Les modèles Gemini de Google, Gemini Enterprise Agent Platform pour créer et exécuter des modèles et des agents, les API pré-entraînées, et l'IA intégrée à des produits comme BigQuery et Google Workspace |
| **Ouverture et interopérabilité** | Google a créé Kubernetes et TensorFlow et les a publiés en Open Source ; Google Cloud prend en charge des moteurs Open Source (PostgreSQL, Apache Spark), des formats ouverts (Apache Iceberg) et des produits qui s'exécutent sur d'autres clouds ou sur site (GKE, BigQuery Omni, AlloyDB Omni, Looker) |
| **AI Hypercomputer** | Un système de supercalcul intégré pour l'IA : matériel optimisé pour les performances (TPU Google et GPU NVIDIA, réseau, stockage), logiciels ouverts (PyTorch, JAX, TensorFlow, GKE) et consommation flexible (VM Spot, réservations, Dynamic Workload Scheduler) |
| **Plate-forme de données prête pour l'IA** | BigQuery et les services associés, qui unifient données structurées et non structurées, analyse et IA avec la gouvernance, pour que les données alimentent directement les modèles |
| **Sécurité** | Une infrastructure sécurisée dès la conception, du matériel personnalisé (puces Titan comme racine de confiance matérielle) au chiffrement par défaut, avec l'expertise de Mandiant et Google Threat Intelligence |
| **Réseau mondial** | Le backbone privé de Google : 43 régions, 130 zones et plus de 200 emplacements réseau en périphérie, reliés par environ 10 millions de kilomètres de fibre terrestre et sous-marine (chiffres de novembre 2026, qui augmentent avec le temps) |

> **Conseil d'examen.** Quand une question demande ce qu'offre « AI Hypercomputer », cherchez la combinaison **matériel, logiciels ouverts et consommation flexible**. Les TPU seuls, ou un seul modèle, ne sont qu'une partie de la réponse.

<!-- section: key-points -->
## Points clés

- Cloud = ressources à la demande par Internet, payées à l'usage ; transformation numérique = changer les processus, la culture et l'expérience client grâce à la technologie.
- L'IA agentique planifie et agit en vue d'un objectif ; l'IA générative crée du contenu.
- L'Open Source est du code réutilisable ; une norme ouverte est une spécification partagée.
- Associez l'avantage à l'énoncé : pics → évolutivité ; pas d'achat initial → passage du CapEx à l'OpEx ; lancement plus rapide → rapidité ; corriger des serveurs → orientation stratégique.
- La transformation échoue plus souvent sur les compétences, l'existant, la culture et les silos que sur la technologie.
- Facteurs de différenciation de Google Cloud : IA, ouverture, AI Hypercomputer, données prêtes pour l'IA, sécurité, réseau mondial.
