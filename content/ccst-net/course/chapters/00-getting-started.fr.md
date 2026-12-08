L'examen CCST Networking vérifie que vous comprenez le fonctionnement d'un petit réseau et que vous pouvez agir comme technicien réseau ou de support débutant : nommer la couche, le câble ou le type d'adresse dans une situation courte, lire la sortie de `ipconfig`, de `ping` ou d'une commande `show` de base, et choisir l'étape suivante d'une procédure de dépannage. Il ne demande aucune configuration de routeur ni de commutateur. Ce chapitre présente le format, la lecture des questions, les réponses que l'examen oppose, les noms et versions à retenir, et un plan de travail.

<!-- section: exam-format -->
## Le déroulement de l'examen

| Élément | Valeur |
| --- | --- |
| Examen | Cisco Certified Support Technician (CCST) Networking, examen 100-150 |
| Durée | 50 minutes |
| Questions | Nombre non publié par Cisco (« le nombre de questions de votre examen peut varier ») ; les examens blancs Certidrill en comptent 40 à 50 |
| Formats | Non détaillés par Cisco, qui mentionne des tests basés sur la performance ; Certidrill présente ces questions sous forme de pièces jointes (exhibits) |
| Résultat | Réussite ou échec ; Cisco ne publie pas de score de réussite ; les examens blancs Certidrill sont réussis à 80 % |
| Passation | Certiport |
| Langues | Anglais, arabe, chinois, espagnol, français, japonais, portugais |
| Prix | 125 dollars US |
| Prérequis | Aucun prérequis formel ; Cisco présente l'examen comme un premier pas vers le CCNA |
| Validité | 5 ans pour une certification obtenue à partir du 15 juillet 2025 |

Les objectifs de l'examen (datés du 23 janvier 2023) comptent six sections. Cisco ne publie pas de pondération : Certidrill pondère ses examens blancs selon le nombre d'objectifs de chaque section.

| Section | Poids Certidrill | Chapitres du cours |
| --- | --- | --- |
| 1. Normes et concepts | 20 % | 11 à 14 |
| 2. Adressage et formats de sous-réseau | 10 à 15 % | 21 et 22 |
| 3. Terminaux et types de supports | 15 % | 31 et 32 |
| 4. Infrastructure | 20 % | 41 et 42 |
| 5. Diagnostic des problèmes | 20 % | 51 à 53 |
| 6. Sécurité | 10 à 15 % | 61 et 62 |

Les questions Certidrill sont de quatre types : une réponse parmi quatre ; deux réponses parmi cinq (« Choose two. ») ; association par glisser-déposer (des éléments vers des catégories ou des définitions) ; et mise en ordre (des étapes à classer). Chaque question est notée en tout ou rien. Là où l'examen réel montrerait un laboratoire ou un équipement, Certidrill montre une pièce jointe : une sortie de commande, une petite topologie, la description d'un port ou un ticket.

> **Conseil d'examen.** L'interface en ligne de commande Cisco n'apparaît qu'au niveau que nomment les objectifs : les commandes `show`, les invites `>` et `#`, l'aide `?` et la complétion par Tab. Si une option propose d'entrer en mode configuration pour répondre à une question de support, relisez-la.

<!-- section: reading-questions -->
## Lire une question

La plupart des énoncés décrivent une situation de support courte (un utilisateur, un ordinateur portable, un voyant de liaison, un ticket) et demandent un concept, une commande ou l'étape suivante. Transformez la situation en mot-clé :

| Mots de la question | Pensez à |
| --- | --- |
| « la liaison est à 1 Gbit/s mais le transfert n'atteint que 300 Mbit/s » | Bande passante ou débit |
| « les appels vidéo sont saccadés alors que le débit descendant est correct » | Latence, gigue, perte de paquets |
| « mesurer le débit entre deux hôtes de notre propre réseau » | Iperf (client et serveur) |
| « l'unité de la couche liaison de données » / « de la couche réseau » | Trame / paquet |
| « l'adresse gravée dans la carte réseau » | Adresse MAC |
| « l'adresse commence par 169.254 » | APIPA : le client n'a pas obtenu d'adresse DHCP |
| « les appareils d'un bâtiment » / « les bâtiments d'un site » / « une ville » / « entre pays » | LAN / CAN / MAN / WAN |
| « le fournisseur gère tout, les utilisateurs ne font qu'utiliser l'application » | SaaS |
| « livraison fiable et ordonnée » / « rapide, sans établissement de connexion » | TCP / UDP |
| « administrer le commutateur pour la première fois, sans adresse IP » | Port console |
| « ligne de commande à distance chiffrée » | SSH (port 22), jamais Telnet (en clair) |
| « l'invite se termine par # » | Mode EXEC privilégié |
| « le ping échoue mais la page web s'ouvre » | Un pare-feu bloque ICMP : l'hôte n'est pas hors service |

Les questions qui demandent quoi faire en premier attendent en général l'étape qui recueille des informations ou vérifie la cause la plus simple (le câble, le voyant de liaison, les paramètres IP) avant celle qui remplace ou reconfigure quelque chose.

> **Piège d'examen.** Les unités comptent. Les vitesses réseau s'expriment en bits par seconde (Mbit/s, Gbit/s) ; les tailles de fichiers et les compteurs de téléchargement souvent en octets (Mo). Un octet vaut 8 bits : une liaison à 100 Mbit/s ne peut jamais télécharger plus vite que 12,5 Mo/s.

<!-- section: confusing-pairs -->
## Les réponses que l'examen oppose

| Ne confondez pas | Avec | Différence |
| --- | --- | --- |
| Bande passante | Débit | La capacité de la liaison ; le débit réellement obtenu |
| Latence | Gigue | Le délai lui-même ; la variation de ce délai |
| Test de vitesse | Iperf | De votre appareil vers un serveur sur internet ; entre deux hôtes que vous contrôlez |
| Trame | Paquet | Unité de couche 2 avec adresses MAC ; unité de couche 3 avec adresses IP |
| Adresse MAC | Adresse IP | Adresse matérielle locale qui change à chaque saut ; adresse logique de bout en bout |
| Commutateur | Routeur | Achemine des trames dans un LAN ; achemine des paquets entre réseaux |
| Topologie physique | Topologie logique | Le trajet des câbles ; le trajet des données |
| Cloud hybride | Travail hybride | Clouds privé et public combinés ; employés qui travaillent en partie au bureau et en partie à distance |
| TCP | UDP | Orienté connexion avec accusés de réception ; sans connexion, au mieux (best effort) |
| Adresse privée | Adresse APIPA | Plages RFC 1918 attribuées volontairement ; 169.254.0.0/16 quand le DHCP échoue |
| Table ARP | Table d'adresses MAC | Correspondances IP-MAC sur un hôte ou un routeur ; correspondances MAC-port sur un commutateur |
| `tracert` | `traceroute` | Windows ; Linux, macOS et Cisco IOS |
| Console | SSH | Câble hors bande vers l'équipement ; session chiffrée à travers le réseau |
| `show ip interface brief` | `show interfaces status` | Adresse IP et état up/down par interface ; vitesse, duplex et VLAN par port de commutateur |
| Authentification | Autorisation | Qui vous êtes ; ce que vous avez le droit de faire |
| WPA3-Personal | WPA3-Enterprise | Une phrase secrète commune (SAE) ; un identifiant personnel vérifié par un serveur RADIUS (802.1X) |

<!-- section: names-versions -->
## Noms et versions en décembre 2026

Les objectifs de l'examen ont été rédigés en 2023. Certidrill enseigne ce qu'ils énoncent et utilise les noms actuels :

| Dans les objectifs | Ce qu'enseigne Certidrill | Contexte actuel |
| --- | --- | --- |
| « Mac OS » (objectif 3.4) | macOS | Le nom actuel du système de bureau d'Apple |
| 802.11, 6 GHz (objectif 3.2) | Wi-Fi 6E et Wi-Fi 7 utilisent la bande des 6 GHz | Wi-Fi 6/6E correspond à 802.11ax, Wi-Fi 7 à 802.11be |
| Systèmes de gestion de réseau (objectif 5.4) | Cisco Catalyst Center, le tableau de bord Meraki | Catalyst Center s'appelait auparavant DNA Center |
| VPN (objectif 5.4) | Un client VPN d'accès à distance comme Cisco Secure Client | Cisco nomme le produit « Cisco Secure Client (including AnyConnect) » |
| Active Directory (objectif 6.2) | Active Directory Domain Services en local ; Microsoft Entra ID dans le cloud | Microsoft Entra ID s'appelait auparavant Azure AD |
| WPA, WPA2, WPA3 (objectif 6.3) | WPA3 d'abord, WPA2 avec AES quand un appareil ne prend pas en charge WPA3 | WEP et WPA avec TKIP sont obsolètes |
| Windows (objectif 3.4) | Windows 11 | Windows 10 n'est plus pris en charge depuis le 14 octobre 2025 |

Une question Certidrill qui dépend d'une version la nomme dans l'énoncé. Les noms retirés (DNA Center, Azure AD) et les réglages obsolètes (WEP, TKIP) ne sont jamais une bonne réponse.

<!-- section: study-plan -->
## Un plan de travail efficace

1. Lisez les chapitres dans l'ordre : le module 1 (modèles, performances, types de réseaux, cloud et protocoles) donne le vocabulaire que tous les autres modules utilisent.
2. Entraînez-vous sur votre ordinateur et votre téléphone : lancez `ipconfig /all` ou `ip a`, `ping`, `tracert` ou `traceroute` et `nslookup` ; ouvrez les paramètres Wi-Fi et repérez le SSID et le type de sécurité ; capturez quelques secondes de trafic avec Wireshark et enregistrez-les dans un fichier.
3. Si vous le pouvez, utilisez Cisco Packet Tracer ou un commutateur de laboratoire pour taper des commandes `show` et voir par vous-même les invites `>` et `#`, `?` et Tab.
4. Apprenez les tableaux par cœur : les couches OSI et TCP/IP avec leurs unités et leurs équipements, les ports connus, les plages IPv4 privées et spéciales, les types d'adresses IPv6, les câbles et connecteurs, les bandes Wi-Fi et les fonctions AAA.
5. Après chaque module, passez un examen blanc. Pour chaque question, y compris celles que vous avez réussies, dites pourquoi chaque mauvaise option échoue.
6. Réservez l'examen quand trois examens blancs complets de suite atteignent 80 % ou plus en 50 minutes, sur des questions que vous n'aviez jamais vues.
