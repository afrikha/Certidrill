La partie sécurité commence par des concepts valables pour tout cloud. L'examen décrit un incident, une exigence ou un contrôle et demande quelle menace, quel principe ou quel terme il illustre. Apprenez les termes par paires, car les distracteurs sont en général le terme voisin.

<!-- section: threats | objectives: 5.1.1 -->
## Menaces de cybersécurité et leur impact sur l'entreprise

| Menace | De quoi il s'agit | Impact sur l'entreprise |
| --- | --- | --- |
| **DDoS** (déni de service distribué) | Inonde un service de trafic venu de nombreuses sources jusqu'à ce qu'il ne réponde plus | Ventes perdues, services indisponibles, réputation abîmée |
| **Ransomware** | Logiciel malveillant qui chiffre ou vole les données et exige une rançon | Activité arrêtée, coûts de rançon et de reprise, fuites de données |
| **Minage de cryptomonnaie** | Des attaquants utilisent des identifiants volés ou des ressources vulnérables pour miner de la cryptomonnaie | Factures cloud imprévues, signe que l'environnement est compromis |
| **Logiciels malveillants, virus** | Logiciels malveillants ; un virus s'attache à des fichiers et se propage quand ils s'exécutent | Vol de données, systèmes endommagés, point d'appui pour d'autres attaques |
| **Hameçonnage** | Messages frauduleux qui poussent des personnes à révéler leurs identifiants ou à exécuter un logiciel malveillant | Prise de contrôle de comptes, le point d'entrée le plus courant des attaques |
| **Erreur de configuration** | Un paramètre qui expose des ressources, comme un bucket de stockage public ou un port de pare-feu ouvert | Exposition de données ; l'une des causes les plus fréquentes de violations dans le cloud |
| **Systèmes tiers non sécurisés** | Un système de fournisseur, une bibliothèque ou un système partenaire mal sécurisé connecté au vôtre | Attaques de la chaîne d'approvisionnement par un chemin de confiance |
| **Dommages physiques** | Incendie, inondation, coupure de courant ou vol touchant le matériel | Interruption et perte de données sans redondance ni sauvegardes |
| **Attaques de LLM** | Injection de prompt et jailbreaks qui manipulent un modèle, données sensibles divulguées dans les réponses, données d'entraînement empoisonnées | Réponses nuisibles ou fausses, fuites de données, actions exécutées par un agent d'IA manipulé |

<!-- section: cloud-vs-onprem | objectives: 5.1.2 -->
## Sécurité dans le cloud et sécurité sur site

Sur site, l'entreprise sécurise **tout** : bâtiments, matériel, réseau, systèmes d'exploitation, applications, données et identités, avec son propre personnel et son propre budget. Dans le cloud, la sécurité est une **responsabilité partagée** : le fournisseur sécurise l'infrastructure, et le client sécurise ce qu'il y place.

| Couche | Sur site | IaaS (Compute Engine) | PaaS ou sans serveur (Cloud Run) | SaaS (Google Workspace) |
| --- | --- | --- | --- | --- |
| Centre de données physique, matériel, réseau | Client | Google | Google | Google |
| Système d'exploitation et environnement d'exécution | Client | Client | Google pour les hôtes et ses propres images de base ; le client pour une image de conteneur qu'il construit lui-même | Google |
| Application | Client | Client | Client | Google |
| Données, identités et accès | Client | Client | Client | Client |

Le client reste toujours responsable de ses **données** et de **qui peut y accéder**. Google va plus loin avec le **destin partagé** (shared fate) : des paramètres sécurisés par défaut, des plans de référence et des conseils pour aider les clients à bien configurer leur part. La sécurité dans le cloud profite aussi de l'échelle du fournisseur : des équipes spécialisées, un chiffrement automatique, des correctifs et une surveillance des menaces que peu d'entreprises peuvent s'offrir seules.

> **Piège d'examen.** Passer au cloud ne transfère pas toute la responsabilité. Un bucket public ou un compte trop privilégié est une erreur de configuration du client, quel que soit le modèle de service.

<!-- section: security-model | objectives: 5.1.3 -->
## Contrôle, conformité, confidentialité, intégrité et disponibilité

| Principe | Signification | Exemple de contrôle |
| --- | --- | --- |
| **Contrôle** | L'entreprise décide qui accède à ses données et à ses ressources, où elles sont stockées et avec quelles clés | Stratégies IAM, clés de chiffrement gérées par le client, restrictions d'emplacement |
| **Conformité** | Respecter les lois, les réglementations et les normes du secteur, et le prouver | Rapports d'audit, certifications, journaux d'audit |
| **Confidentialité** | Seules les personnes et les systèmes autorisés peuvent lire les données | Chiffrement, accès selon le moindre privilège |
| **Intégrité** | Les données sont exactes et n'ont pas été modifiées sans autorisation | Sommes de contrôle, signatures numériques, journaux des modifications |
| **Disponibilité** | Les systèmes et les données sont accessibles quand on en a besoin | Redondance entre zones et régions, sauvegardes, protection contre les attaques DDoS |

Confidentialité, intégrité et disponibilité forment la **triade CIA**. Un ransomware touche la disponibilité (et souvent la confidentialité) ; une modification non autorisée d'enregistrements touche l'intégrité ; un fichier divulgué touche la confidentialité.

<!-- section: security-terms | objectives: 5.1.4 -->
## Termes clés de la sécurité

| Terme | Définition |
| --- | --- |
| **Protection contre la perte de données (DLP)** | Technologies qui découvrent, classent et protègent les données sensibles (numéros de carte, données personnelles) pour empêcher leur fuite |
| **Accès privilégié** | Des autorisations élevées, comme des droits d'administrateur, qui permettent de modifier des systèmes critiques ; il doit être limité, surveillé et idéalement temporaire |
| **Moindre privilège** | Donner à chaque utilisateur ou service uniquement les autorisations nécessaires à sa tâche, et rien de plus |
| **Architecture zéro confiance** | Ne jamais faire confiance à une requête en raison de son emplacement réseau ; vérifier l'identité, l'appareil et le contexte à chaque accès |
| **Sécurité par défaut** | Les produits sont livrés avec leurs protections activées, sans que le client ait à les activer, comme le chiffrement par défaut |
| **Stratégie de sécurité** (posture) | L'état de sécurité global d'un environnement : ses configurations, ses vulnérabilités et ses contrôles, et sa capacité à faire face aux menaces |
| **Cyberrésilience** | La capacité à continuer de fonctionner pendant une attaque et à se rétablir rapidement ensuite |
| **Pare-feu** | Autorise ou refuse le trafic réseau selon des règles (source, destination, port, protocole) |
| **Chiffrement** | Transformer des données lisibles (texte en clair) en données illisibles (texte chiffré) à l'aide d'une clé |
| **Déchiffrement** | Retransformer le texte chiffré en texte en clair, ce qui n'est possible qu'avec la bonne clé |

> **Piège d'examen.** Le moindre privilège porte sur **la quantité** d'accès accordée ; le zéro confiance consiste à **vérifier chaque requête** au lieu de faire confiance au réseau. Un VPN qui donne accès à tout le réseau interne une fois connecté est l'inverse du zéro confiance.

<!-- section: encryption-states | objectives: 5.1.5 -->
## Chiffrement des données dans leurs trois états

| État | Données qui sont | Protection dans Google Cloud |
| --- | --- | --- |
| **Au repos** | Stockées sur des disques, dans des bases de données, dans des buckets | Chiffrées par défaut en AES-256, sans aucune action du client ; les clients peuvent aussi gérer leurs propres clés dans Cloud KMS (clés de chiffrement gérées par le client) |
| **En transit** | En déplacement sur un réseau | TLS entre les utilisateurs et le front-end de Google ; Google chiffre par défaut le trafic à l'intérieur de son réseau. Le trafic vers des VM via des adresses IP externes quitte le réseau de Google et n'est pas chiffré automatiquement |
| **En cours d'utilisation** | En cours de traitement en mémoire | **Confidential Computing** garde les données chiffrées en mémoire dans un environnement d'exécution sécurisé basé sur le matériel |

Le chiffrement rend les données volées inutilisables sans la clé ; protéger les trois états couvre tout le cycle de vie des données.

> **Conseil d'examen.** « Protéger les données pendant leur traitement », « même vis-à-vis de l'opérateur du cloud » ou « analyse conjointe de données sensibles avec un partenaire » désigne les données **en cours d'utilisation** et Confidential Computing.

<!-- section: authn-authz-audit | objectives: 5.1.6 -->
## Authentification, autorisation et audit

| Concept | Question à laquelle il répond | Exemples |
| --- | --- | --- |
| **Authentification** | Qui êtes-vous ? | Mot de passe, **authentification multifacteur (MFA)**, **validation en deux étapes (2SV)**, clés de sécurité |
| **Autorisation** | Qu'avez-vous le droit de faire ? | **IAM** : un rôle (un ensemble d'autorisations) attribué à un compte principal (utilisateur, groupe, compte de service) sur une ressource |
| **Audit** | Qui a fait quoi, où et quand ? | Cloud Audit Logs enregistre les actions d'administration et les accès aux données |

La MFA exige au moins deux facteurs indépendants : quelque chose que vous savez (mot de passe), que vous possédez (téléphone, clé de sécurité) ou que vous êtes (empreinte digitale). La validation en deux étapes est le nom donné par Google à l'ajout d'une seconde étape après le mot de passe. L'authentification vient toujours en premier : un système autorise une identité qu'il a déjà vérifiée.

> **Piège d'examen.** La MFA renforce l'**authentification** ; elle ne limite pas ce qu'un utilisateur peut faire. Restreindre les autorisations relève de l'**autorisation** (IAM). Vérifier qui a modifié une règle de pare-feu relève de l'**audit**.

<!-- section: secops-terms | objectives: 5.1.7 -->
## Termes des opérations de sécurité (SecOps)

| Terme | Signification |
| --- | --- |
| **Opérations de sécurité (SecOps)** | Les personnes, processus et outils qui surveillent, détectent, analysent et répondent en continu aux menaces |
| **Stratégie de sécurité** (posture) | L'état de sécurité actuel de l'environnement ; la gestion de la posture trouve et corrige les erreurs de configuration et les vulnérabilités avant que les attaquants ne les exploitent |
| **Renseignement sur les menaces** | La connaissance des attaquants, de leurs outils, de leurs techniques et des indicateurs de compromission, utilisée pour anticiper et prioriser les menaces |
| **Détection des menaces** | Identifier une activité malveillante dans les journaux et la télémétrie |
| **Réponse aux menaces** | Contenir et éradiquer un incident puis s'en remettre, souvent avec des playbooks automatisés |
| **SIEM** | Gestion des informations et des événements de sécurité : collecte et analyse la télémétrie de sécurité pour détecter les menaces |
| **SOAR** | Orchestration, automatisation et réponse de sécurité : automatise la réponse avec des playbooks et la gestion des dossiers |

La posture est **proactive** (réduire le risque avant une attaque) ; la détection et la réponse sont **réactives** (agir quand une attaque se produit) ; le renseignement sur les menaces alimente les deux.

<!-- section: key-points -->
## Points clés

- Menaces : DDoS (disponibilité), ransomware (chiffre et extorque), minage de cryptomonnaie (ressources détournées), hameçonnage (identifiants volés), erreur de configuration (ressources exposées), attaques de LLM (injection de prompt, fuites de données).
- Responsabilité partagée : Google sécurise l'infrastructure ; le client reste toujours maître de ses données et des accès. Destin partagé : Google aide les clients à sécuriser leur part.
- CIA : confidentialité, intégrité, disponibilité ; plus le contrôle et la conformité.
- Le moindre privilège limite les autorisations ; le zéro confiance vérifie chaque requête ; la sécurité par défaut signifie que les protections sont actives d'origine.
- Chiffrement au repos (AES-256 par défaut), en transit (TLS), en cours d'utilisation (Confidential Computing).
- Authentification : qui vous êtes (MFA, 2SV). Autorisation : ce que vous pouvez faire (IAM). Audit : ce qui s'est passé (journaux d'audit).
- SecOps : posture (proactive), renseignement sur les menaces, détection et réponse ; le SIEM détecte, le SOAR automatise la réponse.
