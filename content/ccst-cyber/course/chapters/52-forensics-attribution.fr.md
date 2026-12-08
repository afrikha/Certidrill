Après une attaque, l'organisation doit savoir comment l'attaquant est entré, ce qu'il a fait et, si possible, qui il est, avec des preuves qui tiennent encore des mois plus tard. Trois modèles structurent l'analyse (la Cyber Kill Chain, MITRE ATT&CK et le modèle Diamond), les tactiques, techniques et procédures décrivent le comportement de l'attaquant, et les règles de l'investigation numérique gardent les preuves exploitables. L'examen vous demande de placer une action dans un modèle, de distinguer une tactique d'une technique, de citer l'origine des preuves et de les protéger par une chaîne de possession.

<!-- section: cyber-kill-chain | objectives: 5.2.1 -->
## La Cyber Kill Chain

La Cyber Kill Chain de Lockheed Martin décrit une intrusion en sept étapes. Le but du défenseur est de rompre la chaîne le plus tôt possible.

| Phase | Ce que fait l'attaquant | Occasion pour le défenseur |
| --- | --- | --- |
| 1. Reconnaissance (Reconnaissance) | Se renseigne sur les cibles : noms et adresses e-mail du personnel, sites web, listes de participants à des conférences, systèmes exposés | Surveiller les navigations ou analyses inhabituelles ; limiter ce qui est publié |
| 2. Armement (Weaponization) | Associe un logiciel malveillant et un exploit en une charge livrable, par exemple un document piégé | Invisible directement ; analyser les artefacts des logiciels malveillants |
| 3. Livraison (Delivery) | Envoie l'arme : pièce jointe, lien malveillant, site web compromis, clé USB | Filtrage de la messagerie, filtrage web, formation des utilisateurs |
| 4. Exploitation (Exploitation) | Déclenche une vulnérabilité (logicielle, matérielle ou humaine) pour exécuter du code | Correctifs, renforcement, droits d'administration restreints |
| 5. Installation (Installation) | Installe une porte dérobée persistante ou un web shell | Protection des terminaux, surveillance des nouveaux services et des clés de démarrage automatique |
| 6. Commande et contrôle (Command and Control, C2) | Ouvre un canal pour contrôler la victime à distance, souvent par des protocoles web, DNS ou de messagerie | Bloquer le C2 au niveau des proxys et du DNS ; Lockheed Martin y voit la dernière vraie chance du défenseur |
| 7. Actions sur les objectifs (Actions on Objectives) | Vole des identifiants, se déplace latéralement, exfiltre ou détruit des données | Détecter vite l'exfiltration et les déplacements latéraux ; réagir |

> **Piège d'examen.** L'armement se déroule **chez l'attaquant**, avant que quoi que ce soit n'atteigne la victime ; la livraison est le premier moment où les défenses de la victime peuvent voir l'arme. L'exfiltration de données et le chiffrement par un rançongiciel relèvent des **actions sur les objectifs**, la dernière phase.

<!-- section: mitre-attack | objectives: 5.2.1, 5.2.2 -->
## La matrice MITRE ATT&CK

MITRE ATT&CK est une base de connaissances publique des comportements d'attaquants observés lors d'attaques réelles. Elle propose des matrices Enterprise (Windows, macOS, Linux, cloud, réseau…), Mobile et ICS (systèmes de contrôle industriels). Dans une matrice, les **colonnes sont les tactiques** (l'objectif de l'attaquant, le « pourquoi ») et les **cellules sont les techniques** (le « comment »). Chaque technique a un identifiant comme T1566, et les sous-techniques ajoutent un suffixe : T1566.001.

La matrice Enterprise compte actuellement 15 tactiques (vérifié sur attack.mitre.org en décembre 2026) :

| ID | Tactique | L'adversaire cherche à… |
| --- | --- | --- |
| TA0043 | Reconnaissance | recueillir des informations pour préparer ses opérations |
| TA0042 | Resource Development | se doter des ressources nécessaires à ses opérations |
| TA0001 | Initial Access | entrer dans votre réseau |
| TA0002 | Execution | exécuter du code ou des instructions malveillants |
| TA0003 | Persistence | conserver son point d'ancrage |
| TA0004 | Privilege Escalation | obtenir des autorisations de plus haut niveau |
| TA0005 | Stealth | dissimuler ses actions en les faisant passer pour un comportement normal |
| TA0112 | Defense Impairment | neutraliser les mécanismes et outils de sécurité |
| TA0006 | Credential Access | voler des noms de compte et des mots de passe |
| TA0007 | Discovery | comprendre votre environnement |
| TA0008 | Lateral Movement | se déplacer dans votre environnement |
| TA0009 | Collection | rassembler les données utiles à son objectif |
| TA0011 | Command and Control | communiquer avec les systèmes compromis pour les contrôler |
| TA0010 | Exfiltration | voler des données |
| TA0040 | Impact | manipuler, interrompre ou détruire les systèmes et les données |

Les supports de formation plus anciens montrent 14 tactiques, avec **Defense Evasion** (TA0005) à la place de Stealth et Defense Impairment ; les versions récentes d'ATT&CK l'ont scindée en deux.

Exemples de techniques : Phishing (T1566) sous Initial Access, avec Spearphishing Attachment (T1566.001) comme sous-technique ; PowerShell (T1059.001) sous Execution ; Brute Force (T1110) sous Credential Access ; Data Encrypted for Impact (T1486) sous Impact. ATT&CK documente aussi les groupes connus, les logiciels qu'ils utilisent et les mesures d'atténuation de chaque technique.

<!-- section: diamond-model | objectives: 5.2.1 -->
## Le modèle Diamond

Le modèle Diamond (Diamond Model) d'analyse des intrusions décrit chaque événement malveillant par quatre caractéristiques principales reliées entre elles :

| Caractéristique | Question | Exemple |
| --- | --- | --- |
| Adversaire (Adversary) | Qui est derrière l'événement ? | Un groupe criminel motivé par l'argent |
| Capacité (Capability) | Quels outils et techniques ont été utilisés ? | Une famille de logiciels malveillants voleurs d'identifiants |
| Infrastructure (Infrastructure) | Qu'a utilisé l'adversaire pour livrer et contrôler l'attaque ? | Un domaine d'hameçonnage et un serveur C2 en 203.0.113.80 |
| Victime (Victim) | Qui ou quoi était visé ? | Le service paie d'un hôpital régional |

Chaque caractéristique est reliée aux autres, ce qui permet le **pivot** : à partir de l'adresse du C2 (infrastructure), l'analyste trouve d'autres victimes qui l'ont contactée, et à partir du logiciel malveillant (capacité), d'autres infrastructures qu'il a utilisées. Des méta-caractéristiques comme l'horodatage, la phase de la kill chain et le résultat décrivent chaque événement, et les événements sont reliés en fils d'activité.

| Modèle | Usage principal |
| --- | --- |
| Cyber Kill Chain | Voir jusqu'où une intrusion a progressé et où la rompre |
| MITRE ATT&CK | Nommer et comparer des comportements précis d'attaquants ; vérifier la couverture de détection |
| Modèle Diamond | Relier adversaire, capacité, infrastructure et victime pour l'attribution |

<!-- section: ttp | objectives: 5.2.2 -->
## Tactiques, techniques et procédures (TTP)

Les TTP décrivent **comment** un attaquant se comporte, du général au particulier :

| Niveau | Définition | Exemple |
| --- | --- | --- |
| Tactique | L'objectif d'une action, la description de plus haut niveau | Initial Access (accès initial) |
| Technique | Un moyen d'atteindre cet objectif | Hameçonnage avec une pièce jointe malveillante |
| Procédure | La manière précise et détaillée dont un acteur donné applique la technique | Le groupe envoie au service comptable, le lundi matin, des tableurs à macros présentés comme des factures, depuis des domaines imitant ceux de fournisseurs |

Les TTP sont précieuses pour l'attribution et la défense, car elles sont difficiles à changer pour l'attaquant : une nouvelle adresse IP ou un échantillon recompilé ne lui coûte presque rien, alors que de nouvelles habitudes de travail lui coûtent du temps et des compétences. Une détection fondée sur le comportement dure donc plus longtemps qu'une liste d'adresses ou d'empreintes de fichiers.

> **Piège d'examen.** « Credential Access » ou « Lateral Movement » est une **tactique** (le pourquoi). « Force brute » ou « pass the hash » est une **technique** (le comment). La description détaillée des étapes exactes d'un groupe est une **procédure**.

<!-- section: evidence-sources | objectives: 5.2.3 -->
## Sources de preuves (artefacts)

Un artefact est toute trace qui montre ce qui s'est passé.

| Source | Artefacts |
| --- | --- |
| Mémoire (RAM) | Processus en cours, connexions réseau, utilisateurs connectés, données déchiffrées, logiciels malveillants qui n'ont jamais touché le disque |
| Disque | Fichiers, fichiers supprimés, fichiers temporaires, historique de navigation, téléchargements, Registre (Windows), tâches planifiées |
| Journaux des hôtes | Journaux d'événements Windows, syslog et journaux d'authentification Linux, journaux de l'antivirus |
| Réseau | Captures de paquets, flux, journaux du pare-feu, du proxy, du DNS et du DHCP |
| Serveurs et services cloud | Journaux de la passerelle de messagerie, journaux du serveur web, journaux d'audit du cloud |
| Monde physique et personnes | Relevés de badges, vidéosurveillance, les appareils eux-mêmes, témoignages |

**Ordre de volatilité.** Collectez d'abord les preuves les plus volatiles. Le RFC 3227 donne cet ordre pour un système typique :

1. Registres, cache
2. Table de routage, cache ARP, table des processus, statistiques du noyau, mémoire
3. Systèmes de fichiers temporaires
4. Disque
5. Données de journalisation et de supervision distantes concernant le système
6. Configuration physique, topologie du réseau
7. Supports d'archivage

> **Piège d'examen.** Éteindre un ordinateur détruit le contenu de la mémoire, la preuve la plus volatile. Le RFC 3227 recommande de ne pas arrêter le système avant la fin de la collecte et de ne pas faire confiance aux programmes du système suspect : les outils de collecte s'exécutent depuis un support de confiance.

<!-- section: evidence-handling | objectives: 5.2.4 -->
## Traitement des preuves et chaîne de possession

La publication NIST SP 800-86 organise l'investigation numérique en quatre phases : **collecte, examen, analyse, rapport**. Pour que les preuves restent exploitables, y compris devant un tribunal :

1. Décider tôt si les preuves pourront servir à une action en justice ou disciplinaire ; en cas de doute, les préserver.
2. Documenter la scène : photographier l'installation, noter ce qui est affiché à l'écran et ce qui est branché.
3. Collecter dans l'ordre de volatilité, en consignant chaque étape et chaque outil utilisé.
4. Faire une copie forensique (image) du stockage à travers un **bloqueur d'écriture** (write blocker), qui empêche toute écriture sur le support d'origine.
5. Calculer une **empreinte** cryptographique (hash, par exemple SHA-256) de l'original et de la copie ; des valeurs identiques prouvent que la copie est conforme.
6. N'examiner et n'analyser que la **copie** ; ranger l'original sous scellés dans un lieu sûr à accès contrôlé.

La **chaîne de possession** prouve que la preuve présentée est celle qui a été collectée, sans modification. La publication NIST SP 800-61 Rev. 2 liste ce que doit contenir le registre des preuves :

| Enregistrement | Exemple |
| --- | --- |
| Informations d'identification | Emplacement, numéro de série, numéro de modèle, nom d'hôte, adresses MAC et IP |
| Chaque personne qui l'a collectée ou manipulée | Nom, fonction, numéro de téléphone |
| Chaque manipulation | Date et heure, fuseau horaire compris |
| Stockage | Chaque lieu où la preuve a été conservée |

Chaque transfert d'une personne à une autre est consigné sur un formulaire de chaîne de possession signé par les deux parties.

> **Piège d'examen.** Une empreinte identique prouve que le **contenu** n'a pas changé, mais pas **qui** détenait la preuve. Un trou dans le registre de possession (un transfert non consigné, un disque laissé sur un bureau pendant la nuit) permet à la partie adverse de contester la preuve, même si l'empreinte correspond toujours.

<!-- section: key-points -->
## Points clés

- Cyber Kill Chain : reconnaissance, armement, livraison, exploitation, installation, commande et contrôle, actions sur les objectifs. La rompre le plus tôt possible.
- MITRE ATT&CK : les colonnes sont les tactiques (pourquoi), les cellules les techniques (comment), avec des identifiants comme T1566 et T1566.001 ; la matrice Enterprise compte désormais 15 tactiques, Stealth et Defense Impairment remplaçant Defense Evasion.
- Modèle Diamond : adversaire, capacité, infrastructure, victime ; pivoter de l'une aux autres.
- TTP : tactique = objectif, technique = méthode, procédure = mise en œuvre propre à un acteur ; ce que l'attaquant a le plus de mal à changer.
- Les artefacts viennent de la mémoire, du disque, des journaux, du réseau, des services cloud et du monde physique ; collecter d'abord le plus volatil (RFC 3227).
- Investigation numérique : collecte, examen, analyse, rapport. Faire l'image avec un bloqueur d'écriture, calculer l'empreinte de l'original et de la copie, travailler sur la copie et consigner chaque manipulation dans la chaîne de possession.
