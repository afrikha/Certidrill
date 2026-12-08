Chaque service réseau repose sur un protocole, et chaque protocole s'appuie sur TCP, sur UDP ou directement sur IP. L'examen vous demande de distinguer TCP et UDP, de donner le transport et le port des protocoles d'application courants (FTP, SFTP, TFTP, HTTP, HTTPS, DHCP, DNS, NTP) et d'expliquer le rôle d'ICMP. Ces notions guident aussi le dépannage : une règle de pare-feu, un port bloqué ou un bail qui échoue se lisent toujours en termes de protocole et de port.

<!-- section: tcp-udp | objectives: 1.5.1 -->
## TCP et UDP

La couche transport (couche 4) achemine les données entre les applications. Elle compte deux protocoles principaux :

| | TCP | UDP |
| --- | --- | --- |
| Type | **Orienté connexion** : une session est établie avant l'envoi des données | **Sans connexion** : chaque datagramme est envoyé isolément |
| Fiabilité | Accusés de réception, retransmission des segments perdus, données remises dans l'ordre | Aucune : un datagramme perdu est perdu, sauf si l'application le renvoie |
| Contrôle de flux | Oui (fenêtre) : le récepteur indique ce qu'il peut accepter | Non |
| En-tête | 20 octets minimum | 8 octets |
| Nom de la PDU | Segment | Datagramme |
| Usages typiques | Web, messagerie, transfert de fichiers, accès à distance (SSH) | Requêtes DNS, DHCP, TFTP, NTP, flux voix et vidéo |

**Échange en trois temps (three-way handshake) de TCP.** Avant toute donnée, le client envoie **SYN**, le serveur répond **SYN-ACK**, le client envoie **ACK**. La session se ferme par des messages **FIN** (ou est coupée par **RST**). Une capture qui montre des paquets SYN sans SYN-ACK indique que le serveur, ou un pare-feu, ne répond pas sur ce port.

**Pourquoi choisir UDP ?** Moins de surcharge et aucune attente d'accusé de réception. Le trafic temps réel (voix, vidéo) préfère un paquet perdu à un paquet en retard ; les échanges courts de type requête-réponse (DNS, DHCP, NTP) n'ont pas besoin de session.

**Ports.** L'adresse IP identifie l'hôte ; le **numéro de port** (0 à 65535) identifie l'application sur cet hôte. Les serveurs écoutent sur des **ports réservés (well-known ports)** (0 à 1023) ; les clients choisissent comme source un port élevé temporaire (éphémère). Le couple adresse + port forme un **socket**, par exemple `192.0.2.10:443`.

> **Piège d'examen.** « Sans connexion » ne veut dire ni « réseau peu fiable » ni « non sécurisé » : cela signifie qu'UDP n'établit pas de session et n'accuse réception de rien. La fiabilité, si elle est nécessaire, revient à l'application (TFTP, par exemple, accuse lui-même réception de chaque bloc).

<!-- section: file-transfer | objectives: 1.5.1 -->
## Transfert de fichiers : FTP, SFTP et TFTP

| Protocole | Transport et port | Sécurité | Usage typique |
| --- | --- | --- | --- |
| **FTP** (File Transfer Protocol) | TCP 21 (contrôle), TCP 20 (données, mode actif) | Aucune : nom d'utilisateur, mot de passe et fichiers circulent en clair | Anciens serveurs de fichiers |
| **SFTP** (SSH File Transfer Protocol) | TCP 22, dans une session SSH | Chiffré et authentifié par SSH | Transfert sécurisé vers des serveurs et des équipements réseau |
| **TFTP** (Trivial File Transfer Protocol) | UDP 69 | Ni authentification, ni chiffrement, ni liste des répertoires | Copie d'images et de fichiers de configuration d'équipements, fichiers de téléphones et de démarrage sur un réseau local de confiance |

FTP utilise **deux connexions** : les commandes sur le port 21 et les données sur une connexion distincte (port 20 en mode actif, un port choisi par le serveur en mode passif). C'est pourquoi FTP passe souvent mal les pare-feu et la NAT.

> **Piège d'examen.** SFTP n'est **pas** « FTP sur SSL ». SFTP est un sous-système de SSH et utilise le port 22 ; FTP sécurisé par TLS est un autre protocole, appelé FTPS. TFTP est le protocole « trivial » : UDP, pas de mot de passe, pas de liste.

<!-- section: web | objectives: 1.5.1 -->
## Web : HTTP et HTTPS

- **HTTP** (Hypertext Transfer Protocol) transporte les pages web et les API, sur **TCP 80** par défaut. Tout circule en clair : n'importe qui sur le chemin peut le lire ou le modifier.
- **HTTPS** est HTTP protégé par **TLS**, sur **TCP 443** par défaut. TLS chiffre le trafic et le serveur prouve son identité par un **certificat**. Une erreur de certificat dans le navigateur (expiré, mauvais nom, émetteur non approuvé) est un problème TLS, pas une panne réseau.
- **HTTP/3** fonctionne sur **QUIC**, qui utilise **UDP** (port 443). Quand UDP est bloqué et que la connexion QUIC échoue, la RFC 9114 indique que les clients doivent se rabattre sur une version de HTTP fondée sur TCP (HTTPS sur TCP 443).

Une URL peut indiquer un autre port : `https://www.example.com:8443/` se connecte sur TCP 8443, donc une règle de pare-feu limitée à 443 ne le laisse pas passer.

<!-- section: dhcp-dns | objectives: 1.5.1 -->
## DHCP et DNS

**DHCP** (Dynamic Host Configuration Protocol) donne automatiquement aux clients leurs paramètres IP. Il utilise **UDP 67** (serveur) et **UDP 68** (client). L'échange compte quatre messages, résumés par **DORA** :

1. **Discover** : le client diffuse (broadcast) une recherche de serveur (il n'a pas encore d'adresse).
2. **Offer** : un serveur propose une adresse.
3. **Request** : le client demande l'adresse proposée.
4. **Acknowledge** : le serveur confirme ; le **bail** commence.

Le bail fournit au minimum une adresse IP et un masque, et en général la **passerelle par défaut**, les **serveurs DNS** et un nom de domaine. Le client renouvelle le bail avant son expiration. Comme Discover est une diffusion, il ne franchit pas un routeur : un serveur situé sur un autre sous-réseau a besoin d'un **agent de relais DHCP** sur le routeur. Un client Windows qui n'obtient aucune réponse s'attribue une adresse **APIPA** dans `169.254.0.0/16` (voir le chapitre sur IPv4).

**DNS** (Domain Name System) traduit les noms en adresses. Les requêtes utilisent **UDP 53** ; **TCP 53** sert aux transferts de zone entre serveurs et aux réponses trop grandes pour UDP.

| Enregistrement | Contient |
| --- | --- |
| **A** | L'adresse IPv4 d'un nom |
| **AAAA** | L'adresse IPv6 d'un nom |
| **CNAME** | Un alias qui pointe vers un autre nom |
| **MX** | Le serveur de messagerie d'un domaine |
| **PTR** | Le nom d'une adresse (recherche inversée) |
| **NS** | Les serveurs de noms d'une zone |

> **Conseil d'examen.** « Les utilisateurs joignent `203.0.113.20` par son adresse mais pas `intranet.example.com` par son nom » désigne **DNS**, pas le câblage ni le routage : le chemin réseau fonctionne.

<!-- section: ntp-icmp | objectives: 1.5.1 -->
## NTP et ICMP

**NTP** (Network Time Protocol) synchronise les horloges des équipements sur **UDP 123**. L'heure exacte n'est pas un détail : la corrélation des journaux entre équipements, la vérification de la validité des certificats et de nombreux protocoles d'authentification en dépendent. Les serveurs NTP sont organisés en **strates** : un serveur de strate 1 est directement relié à une horloge de référence (comme le GPS), la strate 2 se synchronise sur la strate 1, et ainsi de suite ; plus la strate est basse, plus on est proche de la référence.

**ICMP** (Internet Control Message Protocol) transporte les messages d'erreur et de diagnostic d'IP. C'est un compagnon d'IP en couche 3 : il n'a **ni en-tête TCP ou UDP, ni numéro de port**.

| Message ICMP | Type | Visible dans |
| --- | --- | --- |
| Echo request / Echo reply | 8 / 0 | `ping` |
| Destination unreachable | 3 | Un routeur ou un hôte ne peut pas remettre le paquet (pas de route, port fermé, blocage) |
| Time exceeded | 11 | Un routeur a supprimé un paquet dont le TTL est arrivé à zéro ; `tracert` et `traceroute` s'en servent pour lister les sauts |

Sous Windows, `tracert` envoie des requêtes d'écho ICMP ; sous Linux et macOS, `traceroute` envoie par défaut des sondes UDP. Les pare-feu suppriment souvent ICMP : un `ping` qui échoue ne prouve pas que l'hôte est arrêté, il peut seulement prouver que les requêtes d'écho sont filtrées.

> **Piège d'examen.** « Quel port utilise ping ? » n'a pas de réponse en numéro de port : ping, c'est ICMP, qui n'a pas de ports. Pour laisser passer ping dans un pare-feu, autorisez ICMP echo request et echo reply, pas un port TCP ou UDP.

<!-- section: port-summary | objectives: 1.5.1 -->
## Récapitulatif des protocoles et des ports

| Protocole | Transport | Port | À retenir |
| --- | --- | --- | --- |
| FTP | TCP | 20, 21 | En clair, deux connexions |
| SFTP | TCP | 22 | Fonctionne dans SSH |
| TFTP | UDP | 69 | Aucune authentification |
| HTTP | TCP | 80 | Web en clair |
| HTTPS | TCP (UDP pour HTTP/3) | 443 | TLS et certificat |
| DHCP | UDP | 67 serveur, 68 client | DORA, bail |
| DNS | UDP, et TCP | 53 | Nom vers adresse |
| NTP | UDP | 123 | Heure, strates |
| ICMP | Aucun (directement sur IP) | Aucun | ping, tracert, erreurs |

| Besoin | Protocole |
| --- | --- |
| Copier un fichier vers un serveur avec chiffrement | SFTP |
| Copier un fichier image vers un équipement d'un réseau de laboratoire sans authentification | TFTP |
| Donner aux ordinateurs portables leur adresse, leur masque, leur passerelle et leurs serveurs DNS | DHCP |
| Trouver l'adresse de `www.example.com` | DNS (enregistrement A ou AAAA) |
| Aligner les horloges de tous les commutateurs pour que les journaux concordent | NTP |
| Vérifier qu'un hôte répond en couche 3 | ICMP (ping) |
| Publier un site web sans avertissement de certificat | HTTPS avec un certificat valide |

<!-- section: key-points -->
## Points clés

- TCP est orienté connexion (échange SYN, SYN-ACK, ACK ; accusés de réception, ordre, retransmission) ; UDP est sans connexion (pas de session, en-tête de 8 octets, faible surcharge).
- Les ports identifient les applications : ports réservés 0–1023 sur les serveurs, ports éphémères sur les clients.
- FTP TCP 20/21 (en clair), SFTP TCP 22 (dans SSH), TFTP UDP 69 (sans authentification).
- HTTP TCP 80, HTTPS TCP 443 avec TLS ; HTTP/3 utilise QUIC sur UDP 443.
- DHCP UDP 67/68, DORA ; DNS UDP 53 (TCP 53 pour les transferts de zone et les grandes réponses) ; NTP UDP 123.
- ICMP n'a pas de ports : ping utilise echo request et echo reply, traceroute s'appuie sur time exceeded ; un ping bloqué ne prouve pas qu'un hôte est arrêté.
