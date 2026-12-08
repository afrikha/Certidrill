Toute communication réseau, d'une page web à une impression, est découpée en couches : chaque couche a un rôle, sa propre unité de données et sa propre adresse. Les modèles OSI et TCP/IP nomment ces couches, et un technicien s'en sert pour dire où se situe un problème (« couche 1 : le câble est débranché ») et quel équipement agit sur quelle adresse. L'examen vous demande de placer un protocole, un équipement, une unité de données ou une adresse sur la bonne couche, et de suivre un message pendant qu'il est encapsulé puis désencapsulé à travers un petit réseau.

<!-- section: osi-model | objectives: 1.1.1 -->
## Le modèle OSI

Le modèle **OSI** (Open Systems Interconnection, interconnexion de systèmes ouverts) est un modèle de référence à **sept couches**. Les couches sont numérotées du bas (le câble) vers le haut (l'application). Chaque couche rend service à la couche supérieure et utilise la couche inférieure.

| Couche | Nom | Rôle | Unité (PDU) | Exemples |
| --- | --- | --- | --- | --- |
| 7 | Application | Services réseau pour les applications | Données | HTTP, HTTPS, DNS, DHCP, FTP, SSH |
| 6 | Présentation | Met en forme, chiffre et compresse les données | Données | Codage des caractères, JPEG, chiffrement |
| 5 | Session | Ouvre, gère et ferme les sessions entre applications | Données | Établissement et fermeture de session |
| 4 | Transport | Livraison de bout en bout entre applications, identifiées par des ports | Segment (TCP), datagramme (UDP) | TCP, UDP |
| 3 | Réseau | Adressage logique et routage entre réseaux | Paquet | IPv4, IPv6, ICMP |
| 2 | Liaison de données | Livraison entre voisins d'une même liaison, adresses physiques (MAC), détection d'erreurs | Trame | Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11) |
| 1 | Physique | Bits sous forme de signaux électriques, lumineux ou radio ; câbles, connecteurs, tensions | Bits | Paire torsadée, fibre, RJ-45, radio |

Un moyen mnémotechnique anglais courant, de la couche 1 vers le haut : **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way (Physical, Data link, Network, Transport, Session, Presentation, Application).

On place un équipement sur la couche la plus haute qu'il lit pour prendre sa décision :

| Équipement | Couche | Il décide avec |
| --- | --- | --- |
| Concentrateur (hub), répéteur, convertisseur de média | 1 | Rien : il répète le signal sur ses ports |
| Commutateur, point d'accès sans fil | 2 | L'adresse MAC de destination |
| Routeur, commutateur de couche 3 | 3 | L'adresse IP de destination |
| Pare-feu | 3 et 4 au minimum (jusqu'à 7 pour les pare-feu récents) | Adresses, ports, protocoles et, pour certains, l'application |

> **Piège d'examen.** Un **commutateur** est un équipement de couche 2 et un **routeur** un équipement de couche 3. Un commutateur de couche 3 route aussi, d'où son nom. Un concentrateur (hub) travaille en couche 1 : il ne lit aucune adresse.

Le dépannage suit les mêmes couches. Un voyant de liaison éteint est un problème de couche 1 ; un mauvais VLAN ou une non-concordance de duplex se situe en couche 2 ; une adresse IP, un masque ou une passerelle par défaut erronés sont un problème de couche 3 ; un port bloqué, un problème de couche 4 ; une erreur du serveur web, un problème de couche 7.

<!-- section: tcpip-model | objectives: 1.1.1 -->
## Le modèle TCP/IP

Le **modèle TCP/IP** décrit les protocoles qu'utilise réellement internet. Il compte **quatre couches** ; beaucoup de cours scindent la plus basse en deux (physique et liaison de données), ce qui donne une variante à cinq couches.

| Couche TCP/IP | Couches OSI | Protocoles et unités |
| --- | --- | --- |
| Application | 6 et 7 (RFC 1122) ; la plupart des cours ajoutent 5 | HTTP, HTTPS, DNS, DHCP, FTP, SFTP, TFTP, NTP, SSH ; données |
| Transport | 4 | TCP (segments), UDP (datagrammes) |
| Internet | 3 | IPv4, IPv6, ICMP ; paquets |
| Accès réseau (aussi appelée liaison) | 2 et 1 | Ethernet, Wi-Fi ; trames et bits |

Pourquoi deux modèles ? OSI est le vocabulaire : on dit « un problème de couche 2 » ou « un commutateur de couche 3 » avec les numéros OSI. TCP/IP est la suite de protocoles qui fonctionne sur chaque hôte.

> **Piège d'examen.** La couche **application** de TCP/IP couvre le haut du modèle OSI : la RFC 1122 indique qu'elle combine les couches OSI présentation et application (6 et 7), et la plupart des cours y placent aussi la couche session (5). La couche **accès réseau** de TCP/IP couvre les couches OSI 1 et 2. La couche **internet** de TCP/IP correspond à la couche OSI 3, pas à « internet » en tant que réseau.

<!-- section: encapsulation | objectives: 1.1.1 -->
## Encapsulation et désencapsulation

Quand un hôte envoie des données, chaque couche ajoute son propre en-tête (et, en couche 2, une queue) autour de ce que lui a transmis la couche supérieure : c'est l'**encapsulation**. Le destinataire retire les en-têtes dans l'ordre inverse : la **désencapsulation**.

1. L'application produit des **données** (par exemple une requête HTTP).
2. La couche transport ajoute un en-tête TCP ou UDP avec les **ports** source et destination : un **segment** (TCP) ou un **datagramme** (UDP).
3. La couche réseau ajoute un en-tête IP avec les **adresses IP** source et destination : un **paquet**.
4. La couche liaison de données ajoute un en-tête Ethernet ou Wi-Fi avec les **adresses MAC** source et destination, et une queue avec la séquence de contrôle de trame : une **trame**.
5. La couche physique envoie la trame sous forme de **bits** sur le support.

Chaque couche ne dialogue qu'avec la même couche en face : la couche transport du destinataire lit l'en-tête TCP qu'a écrit la couche transport de l'expéditeur. Les équipements intermédiaires ne désencapsulent que ce dont ils ont besoin : un commutateur lit la trame, un routeur ouvre la trame pour lire le paquet puis construit une nouvelle trame pour la liaison suivante.

> **Conseil d'examen.** Dans une question de mise en ordre, l'expéditeur descend (données, segment, paquet, trame, bits) et le destinataire remonte (bits, trame, paquet, segment, données).

<!-- section: frames-packets | objectives: 1.1.1 -->
## Trames et paquets

Une **trame Ethernet** transporte un paquet sur une liaison :

```text
+----------+----------+------+------------+-----+
| Dest MAC | Src MAC  | Type | Data       | FCS |
| 6 bytes  | 6 bytes  | 2    | 46 to 1500 | 4   |
+----------+----------+------+------------+-----+
```

- Sur le câble, un **préambule** est émis avant la trame ; il ne compte pas dans la taille de la trame.
- L'**adresse MAC de destination** vient en premier, pour qu'un commutateur puisse décider au plus tôt.
- **Type** (EtherType) indique ce que transporte la trame : 0x0800 pour IPv4 (RFC 894), 0x86DD pour IPv6 (RFC 2464).
- **Data** est le paquet : 46 à 1 500 octets. 1 500 octets est la **MTU** (unité de transmission maximale) habituelle d'Ethernet.
- La **séquence de contrôle de trame** (FCS) est un CRC : le récepteur le recalcule et **supprime une trame endommagée**. Ethernet détecte les erreurs mais ne retransmet pas ; c'est TCP qui le fait, en couche 4.

Sans étiquette VLAN, une trame mesure donc de 64 à 1 518 octets : 18 octets d'en-tête et de FCS autour de 46 à 1 500 octets de données.

Un **paquet IPv4** commence par un en-tête d'au moins 20 octets. Les champs que rencontre un technicien :

| Champ | Signification |
| --- | --- |
| Adresse source et adresse de destination | L'hôte émetteur et la destination finale, 32 bits chacune |
| TTL (durée de vie) | Diminué de 1 par chaque routeur ; à 0, le routeur supprime le paquet et renvoie un message ICMP « time exceeded », qu'utilise `traceroute` |
| Protocole | Ce que transporte le paquet : 1 pour ICMP, 6 pour TCP, 17 pour UDP |
| Somme de contrôle de l'en-tête | Protège l'en-tête |

Un en-tête **IPv6** a une taille fixe de 40 octets, des adresses de 128 bits et un champ **hop limit** (limite de sauts) qui joue le rôle du TTL.

> **Piège d'examen.** Une trame ne vit que sur **une liaison** : chaque routeur la retire et en construit une nouvelle. Un paquet voyage **de bout en bout** : les routeurs le lisent et le transmettent (ils diminuent le TTL), mais les adresses IP source et destination restent les mêmes, sauf si le NAT les traduit en bordure du réseau.

<!-- section: addressing | objectives: 1.1.1 -->
## L'adressage à chaque couche

Trois adresses travaillent ensemble :

| Adresse | Couche | Taille et format | Portée | Exemple |
| --- | --- | --- | --- | --- |
| Adresse MAC | 2 | 48 bits, 12 chiffres hexadécimaux | La liaison locale uniquement | `00-1A-2B-3C-4D-5E` (Windows), `00:1a:2b:3c:4d:5e` (Linux, macOS), `001a.2b3c.4d5e` (Cisco IOS) |
| Adresse IPv4 | 3 | 32 bits, quatre nombres décimaux de 0 à 255 | De bout en bout, à travers les réseaux | `192.168.10.25` avec le masque `255.255.255.0` (/24) |
| Adresse IPv6 | 3 | 128 bits, huit groupes de chiffres hexadécimaux | De bout en bout | `2001:db8:10::25/64` |
| Numéro de port | 4 | 16 bits, de 0 à 65535 | Identifie l'application sur un hôte | 443 pour HTTPS, 53 pour DNS |

- Les 24 premiers bits d'une adresse MAC forment l'**OUI** (identifiant unique d'organisation) que l'IEEE attribue au fabricant. `FF-FF-FF-FF-FF-FF` est l'adresse MAC de **diffusion** (broadcast) : tous les appareils du LAN lisent la trame.
- Une adresse IP a une **partie réseau** et une **partie hôte** ; le masque ou la longueur de préfixe indique où passe la limite. Les hôtes qui ont la même partie réseau sont sur le même réseau local et communiquent directement ; pour toute autre destination, ils envoient la trame à leur **passerelle par défaut** (les chapitres 21 et 42 vont plus loin).
- **ARP** trouve l'adresse MAC qui correspond à une adresse IPv4 sur le réseau local (IPv6 utilise à la place la découverte de voisins, Neighbor Discovery).
- Un **socket** est la combinaison d'une adresse IP, d'un protocole de transport et d'un port : il identifie une extrémité d'une conversation.

Suivez PC1 qui ouvre une page web sur SRV1, situé dans un autre sous-réseau derrière le routeur R1 :

```text
PC1 ------- SW1 ------- R1 ------- SW2 ------- SRV1
192.168.10.25      G0/0/0  G0/0/1          192.168.20.10
                   .10.1   .20.1
```

| Liaison | MAC source | MAC de destination | IP source | IP de destination |
| --- | --- | --- | --- | --- |
| PC1 vers R1 (via SW1) | PC1 | R1 G0/0/0 | 192.168.10.25 | 192.168.20.10 |
| R1 vers SRV1 (via SW2) | R1 G0/0/1 | SRV1 | 192.168.10.25 | 192.168.20.10 |

PC1 constate que 192.168.20.10 n'est pas dans son propre réseau /24 : il utilise ARP pour trouver l'adresse MAC de sa passerelle par défaut (192.168.10.1) et lui envoie la trame. SW1 et SW2 transmettent les trames sans modifier aucune adresse. R1 retire la première trame, diminue le TTL et construit une nouvelle trame avec comme source l'adresse MAC de son interface G0/0/1. L'en-tête TCP à l'intérieur porte toujours le port de destination 443 pour HTTPS.

> **Piège d'examen.** Quand un paquet traverse un routeur, les **adresses MAC changent** et les **adresses IP restent les mêmes**. Un commutateur ne modifie ni les unes ni les autres.

<!-- section: key-points -->
## Points clés

- OSI compte sept couches : physique, liaison de données, réseau, transport, session, présentation, application. TCP/IP en compte quatre : accès réseau, internet, transport, application.
- Unités : bits (1), trame (2), paquet (3), segment pour TCP ou datagramme pour UDP (4), données (5 à 7).
- Concentrateur = couche 1, commutateur et point d'accès = couche 2 (MAC), routeur = couche 3 (IP).
- L'encapsulation descend les couches chez l'expéditeur ; la désencapsulation les remonte chez le destinataire.
- Une trame Ethernet contient MAC de destination, MAC source, type, données (jusqu'à 1 500 octets) et une FCS qui détecte les erreurs.
- MAC = 48 bits, liaison locale uniquement ; IPv4 = 32 bits et IPv6 = 128 bits, de bout en bout ; port = 16 bits, l'application.
- À travers un routeur, les adresses MAC changent et les adresses IP restent ; le TTL diminue de un par routeur.
