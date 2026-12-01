Google présente la sécurité comme une défense en profondeur : des protections à chaque couche, du matériel personnalisé aux agents d'IA, plus des produits et du renseignement sur les menaces qui font de Google un membre de l'équipe de sécurité du client. La plupart des questions d'examen reposent sur la distinction entre produits voisins : Security Command Center, Google Security Operations et Google Threat Intelligence ; Cloud Armor, pare-feu et Identity-Aware Proxy ; Model Armor et AI Protection.

<!-- section: ai-stack | objectives: 5.2.1 -->
## Sécuriser chaque couche de la pile d'IA

| Couche | Comment Google Cloud la protège |
| --- | --- |
| **Infrastructure** | Centres de données et serveurs sécurisés dès la conception ; Confidential Computing protège les données en cours d'utilisation, y compris sur les GPU compatibles |
| **Données** | Chiffrement par défaut, Sensitive Data Protection pour découvrir et classer les données sensibles, IAM |
| **Modèles** | Model Armor filtre les prompts et les réponses ; contrôle d'accès aux modèles |
| **Plate-forme** | AI Protection dans Security Command Center : inventaire des ressources d'IA, posture, frameworks de conformité |
| **Agents** | Autorisations IAM selon le moindre privilège pour les agents, détection des agents trop privilégiés dans AI Protection, Model Armor sur le trafic des agents |

<!-- section: threat-intelligence | objectives: 5.2.2 -->
## Google Threat Intelligence

**Google Threat Intelligence** donne aux entreprises de la visibilité sur les acteurs malveillants, les logiciels malveillants, les campagnes et les vulnérabilités qui les ciblent, pour agir **avant** une attaque. Son analyse combine trois sources uniques :

| Source | Contribution |
| --- | --- |
| **La visibilité mondiale de Google** | Google protège des milliards d'utilisateurs et voit des millions d'attaques par hameçonnage et de fichiers malveillants |
| **Mandiant** | Des enquêtes de réponse aux incidents sur le terrain et du renseignement sélectionné par ses analystes |
| **VirusTotal** | Une base de données des menaces alimentée par crowdsourcing par une communauté mondiale de la sécurité |

Ces sources alimentent un verdict unique indiquant si un indicateur (fichier, domaine, adresse IP) est une menace. Gemini résume les rapports sur les menaces en langage naturel. Usages : priorisation des alertes, réponse aux incidents, chasse aux menaces, surveillance des identifiants divulgués et de l'usurpation de marque.

<!-- section: security-command-center | objectives: 5.2.3 -->
## Security Command Center

**Security Command Center (SCC)** est la plate-forme de sécurité et de gestion des risques de Google Cloud pour l'environnement Google Cloud. Elle aide les équipes à **découvrir, prioriser et corriger** les risques :

- **Découvrir** : erreurs de configuration (buckets publics, ports ouverts, comptes trop autorisés), vulnérabilités, identifiants divulgués.
- **Détecter les menaces** : logiciels malveillants, mineurs de cryptomonnaie, attaques à l'exécution des conteneurs.
- **Prioriser** : des résultats classés par risque.
- **Corriger et prouver la conformité** : conseils de correction, postures avec détection des dérives, frameworks comme CIS, NIST et PCI DSS.

SCC est proposé dans les niveaux de service **Standard** et **Premium**. Standard, sans frais supplémentaires, offre une gestion de base de la posture ; **Premium** ajoute la détection des menaces, les chemins d'attaque et une gestion avancée de la posture et de la conformité. Le niveau **Enterprise** est obsolète et s'arrête le 21 mai 2027.

> **Piège d'examen.** SCC examine la **posture de l'environnement Google Cloud** (configurations, vulnérabilités, menaces sur ses ressources). Ce n'est pas le SIEM qui ingère les journaux de toutes les sources de l'entreprise : c'est le rôle de Google Security Operations.

<!-- section: security-operations | objectives: 5.2.4 -->
## Google Security Operations

**Google Security Operations (Google SecOps)** est une plate-forme d'opérations de sécurité unifiée et cloud native qui combine **SIEM** et **SOAR**. Elle ingère la télémétrie de Google Cloud, d'autres clouds, des systèmes sur site et des outils de sécurité, la normalise dans un modèle de données commun et garde des mois de données consultables.

Des détections sélectionnées, des alertes enrichies avec Google Threat Intelligence et des playbooks automatisés raccourcissent le délai entre l'alerte et la réponse.

| Besoin | Produit |
| --- | --- |
| Trouver et corriger les erreurs de configuration et les vulnérabilités dans Google Cloud | Security Command Center |
| Collecter les journaux de toute l'entreprise, détecter, enquêter et répondre | Google Security Operations |
| Savoir quels attaquants ciblent le secteur et quels indicateurs sont malveillants | Google Threat Intelligence |

<!-- section: secure-by-design | objectives: 5.2.5 -->
## La plate-forme de Google sécurisée dès la conception

Google intègre la sécurité à son infrastructure par couches au lieu de l'ajouter après coup :

- **Centres de données propriétaires** avec plusieurs couches de sécurité physique (biométrie, caméras, détection d'intrusion).
- **Serveurs et équipements réseau sur mesure** conçus par Google, avec des fournisseurs de composants contrôlés.
- **Matériel de sécurité personnalisé** : la puce de sécurité **Titan** est une racine de confiance matérielle ; chaque serveur prouve son identité et l'intégrité de son démarrage, et les machines qui échouent aux contrôles sont retirées.
- **Services zéro confiance** : chaque service a une identité cryptographique et est autorisé par des règles ; rien n'est considéré comme fiable en raison de son emplacement.
- **Chiffrement par défaut** au repos et en transit dans le réseau de Google. Le trafic vers des VM via des adresses IP externes quitte le réseau de Google et n'est pas chiffré automatiquement : le client le chiffre (avec TLS, par exemple).
- **Google Front End** : termine les connexions TLS et absorbe les attaques par déni de service avant que le trafic n'atteigne les services.

Les clients héritent de protections qui coûteraient très cher à construire seuls.

<!-- section: ai-security-offerings | objectives: 5.2.6 -->
## Offres de sécurité assistées par l'IA et axées sur l'IA

| Offre | Ce qu'elle fait | Cas d'utilisation |
| --- | --- | --- |
| **Gemini dans Google Security Operations** | Assistance IA pour les analystes : recherche en langage naturel, résumés de dossiers, génération de règles et de playbooks, agents de tri | Une petite équipe qui doit enquêter plus vite sans apprendre de langages de requête |
| **AI Protection** | Dans Security Command Center : inventaire des ressources d'IA, posture et conformité des charges de travail d'IA, détection des menaces sur les systèmes d'IA ; l'essentiel exige le niveau **Premium** (Standard conserve les résultats de base et l'intégration de Model Armor) | Une entreprise qui veut savoir quels modèles et agents d'IA elle exécute et s'ils sont protégés |
| **Model Armor** | Filtre les prompts et les réponses des LLM pour détecter l'injection de prompt, les jailbreaks, les données sensibles, les URL malveillantes et les contenus nuisibles ; inspecte seulement ou bloque ; fonctionne pour l'IA dans Google Cloud ou ailleurs | Un chatbot client qui ne doit ni divulguer de données personnelles ni être manipulé |

> **Piège d'examen.** Gemini dans Google SecOps utilise l'IA **pour aider les défenseurs** ; Model Armor et AI Protection **protègent les systèmes d'IA**. Certains composants d'AI Protection sont en Preview (par exemple Agent Platform Threat Detection) : une fonctionnalité en Preview n'est jamais la réponse attendue.

<!-- section: other-security-offerings | objectives: 5.2.7 -->
## Autres offres de sécurité de Google Cloud

| Offre | Fonction | Usage type |
| --- | --- | --- |
| **Cloud VPC** | Réseau privé et isolé pour les ressources Google Cloud | Segmenter les applications ; garder les ressources hors d'Internet |
| **Cloud VPN** | Tunnel IPsec chiffré sur Internet vers le VPC | Connexion privée rapide et peu coûteuse depuis un bureau ou un centre de données |
| **Cloud Interconnect** | Connexion physique dédiée ou partenaire au réseau de Google | Bande passante élevée, trafic privé qui ne traverse pas l'Internet public |
| **Pare-feu** | Règles qui autorisent ou refusent le trafic entrant et sortant des VM | N'autoriser que les ports dont une application a besoin |
| **Cloud Armor** | Protection contre les attaques DDoS et pare-feu d'application web en périphérie du réseau de Google, devant les équilibreurs de charge | Bloquer des attaques comme l'injection SQL et les inondations de trafic sur un site web public |
| **Cloud Logging** | Collecte et stocke les journaux, y compris les journaux d'audit | Enquêter sur les incidents, conserver des preuves pour les audits |
| **IAM** | Qui peut faire quoi sur quelle ressource | Appliquer le moindre privilège |
| **Sensitive Data Protection** | Découvre, classe et anonymise les données sensibles (masquage, tokenisation) | Trouver des numéros de carte dans un lac de données ; masquer les données personnelles avant l'analyse |
| **Confidential Computing** | Chiffre les données en cours d'utilisation dans des environnements d'exécution sécurisés basés sur le matériel | Traiter des données réglementées, collaborer sur des données sensibles |
| **Certificate Manager** | Obtient, déploie et renouvelle les certificats TLS | HTTPS pour de nombreux domaines sans renouvellement manuel |
| **Identity-Aware Proxy (IAP)** | Donne accès aux applications et aux VM selon l'identité et le contexte de l'utilisateur, sans VPN | Accès zéro confiance des employés aux applications internes |

> **Piège d'examen.** Cloud Armor filtre le **trafic web malveillant** en périphérie ; les règles de pare-feu filtrent le trafic **par adresse IP, port et protocole** ; IAP décide **quels utilisateurs** peuvent atteindre une application. Cloud VPN chiffre le trafic sur Internet ; Cloud Interconnect est une liaison physique privée.

<!-- section: customer-trust | objectives: 5.2.8 -->
## Comment Google Cloud gagne la confiance des clients

| Mécanisme | Ce qu'il apporte au client |
| --- | --- |
| **Rapports « Transparence des informations »** | Le rapport de transparence de Google publie les demandes gouvernementales de données de clients du cloud d'entreprise que Google reçoit |
| **Access Transparency** | Des journaux des accès du personnel de Google aux données client, avec leur justification ; **Access Approval** permet au client d'approuver ou de refuser ces accès au préalable |
| **Audits tiers** | Des auditeurs indépendants certifient Google Cloud selon des normes comme ISO/IEC 27001 et SOC 2 |
| **Compliance Reports Manager** | Téléchargement en libre-service des certificats ISO/IEC, des rapports SOC et des auto-évaluations, sans frais supplémentaires |
| **Souveraineté numérique** | Le contrôle des données, de l'exploitation et des logiciels : Google Cloud Data Boundary (contrôles sur le cloud public), Google Cloud Dedicated (exploité par un partenaire local), Google Distributed Cloud air-gapped (déconnecté d'Internet) |
| **Résidence des données** | Choisir les régions où les données sont stockées et imposer ce choix par des règles |

> **Conseil d'examen.** « Prouver aux auditeurs que le fournisseur respecte ISO 27001 » : c'est Compliance Reports Manager. « Voir quand le personnel de Google a accédé à nos données » : c'est Access Transparency. « Garder les données dans l'UE » : c'est la résidence des données.

<!-- section: key-points -->
## Points clés

- Pile d'IA : Confidential Computing, Sensitive Data Protection, Model Armor, AI Protection, moindre privilège pour les agents.
- Google Threat Intelligence (Google, Mandiant, VirusTotal) : qui vous cible. SCC : posture et menaces dans Google Cloud (Standard, Premium). Google SecOps : SIEM et SOAR sur toute la télémétrie.
- Sécurisé dès la conception : centres de données propres, serveurs sur mesure, puce Titan, chiffrement par défaut.
- Gemini dans SecOps aide les analystes ; Model Armor filtre les prompts et les réponses ; AI Protection sécurise les charges de travail d'IA.
- Cloud Armor (attaques web, DDoS), pare-feu (ports), IAP (accès des utilisateurs), VPN (tunnel chiffré), Interconnect (liaison privée).
- Confiance : rapports de transparence, Access Transparency, audits, Compliance Reports Manager, souveraineté, résidence des données.
