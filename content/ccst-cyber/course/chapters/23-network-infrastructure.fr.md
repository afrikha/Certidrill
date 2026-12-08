La sécurité réseau se construit avec des zones et des équipements placés entre elles. L'examen vous demande de placer un serveur dans la bonne zone, de décrire le rôle d'une DMZ, d'un honeypot ou d'un serveur proxy, de citer les risques qu'apportent la virtualisation et le cloud, et de distinguer un IDS d'un IPS.

<!-- section: security-architecture | objectives: 2.3.1 -->
## Architecture de sécurité réseau

Une **architecture de sécurité réseau** organise le réseau en **zones de confiance différente** et oblige le trafic entre elles à passer par des **points de contrôle** (pare-feu, ACL, proxys, IPS) où une politique est appliquée et journalisée.

| Zone | Confiance | Contenu |
| --- | --- | --- |
| **Intérieur** (réseau interne) | Élevée | Utilisateurs, serveurs internes, bases de données |
| **DMZ** (sous-réseau filtré) | Moyenne | Serveurs qu'Internet doit pouvoir joindre |
| **Extérieur** (Internet) | Aucune | Tout ce que l'organisation ne contrôle pas |

Principes attendus à l'examen :

- **Défense en profondeur** : plusieurs couches indépendantes (pare-feu de périmètre, segmentation, IPS, pare-feu de l'hôte, antivirus, MFA, chiffrement), pour qu'un contrôle défaillant n'expose pas tout.
- **Moindre privilège** entre les zones : tout refuser par défaut, puis n'autoriser que les flux nécessaires.
- **Zero Trust** : aucune confiance implicite fondée sur l'emplacement. Chaque demande d'accès est authentifiée et autorisée, qu'elle vienne de l'intérieur ou de l'extérieur du réseau.

<!-- section: dmz | objectives: 2.3.1 -->
## DMZ

Une **DMZ** (zone démilitarisée, ou sous-réseau filtré) est un segment de réseau séparé pour les serveurs qui doivent accepter des connexions depuis Internet : serveur web public, proxy inverse, passerelle de messagerie, DNS public, passerelle VPN. Si l'un d'eux est compromis, l'attaquant reste hors du réseau interne.

| Flux | Politique |
| --- | --- |
| Internet vers DMZ | Autorisé uniquement vers les services publiés (par exemple TCP 443 vers le serveur web) |
| Internet vers intérieur | Refusé |
| DMZ vers intérieur | Refusé, ou seulement les quelques flux dont un service a besoin (par exemple du serveur web vers un port de la base de données) |
| Intérieur vers DMZ | Autorisé pour les utilisateurs et l'administration, selon les besoins |

Deux conceptions courantes : un pare-feu à trois interfaces (intérieur, extérieur, DMZ), ou deux pare-feu en série avec la DMZ entre eux, si bien qu'un attaquant doit franchir les deux.

> **Piège d'examen.** Seuls les systèmes qu'Internet doit joindre vont dans la DMZ. La base de données derrière un site web public reste à l'intérieur (ou dans sa propre zone protégée), et le serveur web de la DMZ la joint par un seul flux étroitement autorisé.

<!-- section: virtualization-cloud | objectives: 2.3.1 -->
## Virtualisation et cloud

La **virtualisation** exécute plusieurs machines virtuelles (VM) sur un même hôte physique. L'**hyperviseur** les isole : le **type 1** (bare metal) s'exécute directement sur le matériel, comme dans les centres de données ; le **type 2** (hébergé) s'exécute comme une application sur un système d'exploitation de poste de travail. Les **conteneurs** partagent le noyau de l'hôte : leur isolation est plus légère que celle d'une VM.

| Risque | Description |
| --- | --- |
| **Évasion de VM** | Du code dans une VM s'échappe vers l'hyperviseur et atteint d'autres VM : mettez à jour l'hyperviseur |
| **Prolifération des VM** | Des VM oubliées et non mises à jour se multiplient : tenez un inventaire |
| **Trafic invisible** | Les VM d'un même hôte communiquent par un **commutateur virtuel** que les pare-feu physiques ne voient jamais : filtrez avec des pare-feu virtuels ou des pare-feu d'hôte |
| **Instantanés et images** | Des copies de disques entiers, avec leurs données et leurs identifiants : protégez-les et supprimez-les comme l'original |

Le **cloud computing** fournit des ressources à la demande par le réseau. Modèles de service : **IaaS** (machines virtuelles, réseaux), **PaaS** (une plateforme pour exécuter votre code), **SaaS** (une application finie). Modèles de déploiement : cloud **public**, **privé**, **hybride** et **communautaire**. La sécurité suit le **modèle de responsabilité partagée** :

| Qui sécurise | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Centre de données physique, matériel, hyperviseur | Fournisseur | Fournisseur | Fournisseur |
| Système d'exploitation, correctifs | Client | Fournisseur | Fournisseur |
| Application | Client | Client | Fournisseur |
| Données, comptes d'utilisateur et accès | Client | Client | Client |

Les incidents cloud les plus fréquents viennent du côté du client : stockage laissé lisible publiquement, comptes administrateurs sans MFA, règles réseau trop ouvertes.

> **Piège d'examen.** Passer au cloud ne transfère jamais la responsabilité de vos données et de vos comptes d'utilisateur. Même en SaaS, c'est le client qui décide qui a accès et avec quelle authentification.

<!-- section: honeypot | objectives: 2.3.1 -->
## Honeypots

Un **honeypot** (pot de miel) est un système leurre qui semble avoir de la valeur (un faux serveur, de faux identifiants, de faux fichiers) mais n'a **aucun usage légitime**. Toute connexion vers lui est donc suspecte, ce qui donne des alertes très fiables. Il sert à **détecter** tôt les intrus, à **étudier** leurs outils et leurs techniques, et à les détourner des systèmes réels. Un **honeynet** est un réseau de honeypots.

Un honeypot doit être **isolé et surveillé** : si des attaquants en prennent le contrôle, ils ne doivent pas pouvoir s'en servir pour atteindre les systèmes de production. Il n'empêche pas les attaques ; c'est un outil de détection et de recherche.

<!-- section: proxy | objectives: 2.3.1 -->
## Serveurs proxy

Un **serveur proxy** reçoit une requête, applique une politique et effectue la requête à la place de son émetteur.

| Type | Placé devant | Usages |
| --- | --- | --- |
| **Proxy de transfert (forward proxy)** | Les **clients** qui vont vers Internet | Filtrage d'URL et de contenu, analyse antimalware, cache, journalisation de la navigation ; cache les adresses des clients |
| **Proxy inverse (reverse proxy)** | Les **serveurs** joints depuis Internet | Cache et protège les serveurs, terminaison TLS, répartition de charge, souvent avec un pare-feu d'applications web |
| **Proxy transparent** | Les clients, sans aucun réglage sur eux | Le trafic est redirigé par le réseau ; utile pour les réseaux invités |

> **Conseil d'examen.** Demandez-vous dans quel sens vont les connexions. Une navigation des employés à filtrer et journaliser désigne un proxy de transfert ; un site web public dont il faut cacher les serveurs désigne un proxy inverse, en général dans la DMZ.

<!-- section: ids-ips | objectives: 2.3.1 -->
## IDS et IPS

| | **IDS** (système de détection d'intrusion) | **IPS** (système de prévention d'intrusion) |
| --- | --- | --- |
| Placement | **Hors bande** : reçoit une **copie** du trafic (port SPAN, TAP réseau) | **En ligne** (inline) : le trafic le traverse |
| Action | **Détecte et alerte** | **Détecte et bloque** (rejette les paquets, réinitialise les connexions) |
| Effet sur le trafic | Aucun ; il ne peut pas arrêter le premier paquet malveillant | Ajoute de la latence ; un faux positif bloque du trafic légitime ; sa panne peut couper le lien |

Méthodes de détection :

- **Par signatures** : compare le trafic à des modèles d'attaques connues. Précise et rapide, mais aveugle aux attaques nouvelles (zero-day) tant qu'aucune signature n'existe.
- **Par anomalies (comportementale)** : apprend une référence du trafic normal et alerte sur les écarts. Peut repérer des attaques inconnues, avec davantage de faux positifs.

Un **NIDS/NIPS** surveille un segment de réseau ; un **HIDS/HIPS** s'exécute sur un hôte et voit ses fichiers, ses processus et son trafic déchiffré. **Snort** est un IPS open source très répandu ; il appartient à Cisco et Cisco Talos rédige son jeu de règles pour abonnés.

| Résultat | Signification |
| --- | --- |
| **Vrai positif** | Attaque réelle, alerte levée |
| **Faux positif** | Trafic inoffensif, alerte levée (ou blocage par un IPS) |
| **Faux négatif** | Attaque réelle, **aucune** alerte : le résultat le plus dangereux |
| **Vrai négatif** | Trafic inoffensif, aucune alerte |

> **Piège d'examen.** Un IDS ne peut rien bloquer : si l'exigence est d'arrêter l'attaque automatiquement, la réponse est un IPS (en ligne). Si l'exigence est de n'avoir aucun impact sur le trafic de production, la réponse est un IDS.

<!-- section: key-points -->
## Points clés

- Des zones de confiance (intérieur, DMZ, extérieur) avec des points de contrôle entre elles ; défense en profondeur, moindre privilège, Zero Trust.
- DMZ : uniquement les serveurs exposés à Internet ; Internet vers intérieur refusé ; DMZ vers intérieur refusé ou étroitement autorisé.
- Virtualisation : hyperviseur de type 1 ou 2 ; risques d'évasion de VM, de prolifération, de trafic entre VM invisible, d'instantanés.
- Cloud : IaaS, PaaS, SaaS ; le client sécurise toujours ses données et ses comptes.
- Honeypot : leurre sans usage légitime, chaque connexion est suspecte ; isolez-le.
- Le proxy de transfert protège les clients ; le proxy inverse protège les serveurs.
- IDS : copie du trafic, alertes. IPS : en ligne, blocage. Signatures ou anomalies ; un faux négatif est le pire résultat.
