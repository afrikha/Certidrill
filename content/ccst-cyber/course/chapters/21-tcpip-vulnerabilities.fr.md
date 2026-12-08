Les protocoles TCP/IP ont été conçus pour un petit réseau d'hôtes de confiance. La plupart n'authentifient pas l'expéditeur, ne chiffrent pas les données et acceptent tout message bien formé. L'examen vous demande de reconnaître la faiblesse de chaque protocole qu'il cite (TCP, UDP, HTTP, ARP, ICMP, DHCP, DNS), l'attaque qui l'exploite, son symptôme et le contrôle qui réduit le risque.

<!-- section: why-protocols-are-weak | objectives: 2.1.1 -->
## Pourquoi les protocoles TCP/IP sont vulnérables

Trois choix de conception expliquent presque toutes les attaques de ce chapitre :

- **Pas d'authentification de l'expéditeur.** Un hôte croit l'adresse source, la réponse ARP ou l'offre DHCP qu'il reçoit. Un attaquant peut les **usurper** (spoofing, falsification).
- **Texte en clair.** HTTP, DNS, DHCP et ARP transportent leurs données sans chiffrement : toute personne sur le chemin peut les lire ou les modifier (**écoute clandestine**, **homme du milieu**).
- **Confiance sans état et ressources limitées.** Un serveur garde un état pour chaque tentative de connexion, et une réponse peut être bien plus grande que la requête : les deux peuvent servir à un **déni de service** (DoS).

| Protocole | Couche | Faiblesse principale | Attaque type | Atténuation principale |
| --- | --- | --- | --- | --- |
| **TCP** | Transport | Les connexions semi-ouvertes consomment les ressources du serveur | SYN flood, détournement de session | SYN cookies, limites sur le pare-feu ou l'IPS, chiffrement |
| **UDP** | Transport | Pas de négociation, source facile à usurper | UDP flood, réflexion et amplification | Limitation du débit, filtres anti-usurpation, fermeture des services inutiles |
| **HTTP** | Application | Texte en clair, cookies de session | Capture d'identifiants, détournement de session | HTTPS (TLS), HSTS, cookies sécurisés |
| **ARP** | Liaison / réseau | Réponses non authentifiées, les caches acceptent des réponses non sollicitées | Usurpation ARP (empoisonnement), homme du milieu | Dynamic ARP Inspection, entrées statiques pour les hôtes critiques |
| **ICMP** | Réseau | Sert à la découverte, peut être inondé ou détourné | Ping sweep, ping flood, Smurf, tunnel ICMP | Filtrer les types ICMP inutiles, limitation du débit |
| **DHCP** | Application | Les clients acceptent la première offre, pas d'authentification du serveur | Serveur DHCP non autorisé (rogue), épuisement DHCP (starvation) | DHCP snooping, port security |
| **DNS** | Application | Réponses non authentifiées, requêtes en clair | Empoisonnement du cache, usurpation, amplification, tunnel | DNSSEC, DNS over TLS ou HTTPS, résolveurs restreints |

<!-- section: tcp-udp | objectives: 2.1.1 -->
## TCP et UDP

**TCP** est orienté connexion : la **négociation en trois temps** (SYN, SYN-ACK, ACK) ouvre chaque connexion, et les numéros de séquence ordonnent les données.

- **SYN flood (inondation SYN).** L'attaquant envoie de nombreux segments SYN, souvent depuis des adresses source usurpées, et ne termine jamais la négociation. Le serveur garde chaque **connexion semi-ouverte** dans une file jusqu'à expiration ; quand la file est pleine, les clients légitimes ne peuvent plus se connecter. C'est une attaque contre la **disponibilité**. Atténuations : **SYN cookies** (le serveur ne garde aucun état avant l'ACK final, RFC 4987), délais d'expiration plus courts, limites de connexions sur un pare-feu ou un IPS.
- **Détournement de session et attaques par réinitialisation.** Un attaquant qui voit ou devine les numéros de séquence d'une session non chiffrée peut y injecter des données ou envoyer un **RST** falsifié pour la fermer. Le chiffrement (TLS, IPsec, SSH) déjoue les deux.

Un SYN flood se voit à de nombreuses connexions bloquées à l'état semi-ouvert, depuis de nombreuses sources, sur un même port d'écoute :

```text
$ netstat -nat | grep SYN_RECV
tcp        0      0 192.0.2.10:443          203.0.113.45:51022      SYN_RECV
tcp        0      0 192.0.2.10:443          198.51.100.7:40311      SYN_RECV
tcp        0      0 192.0.2.10:443          203.0.113.88:62950      SYN_RECV
tcp        0      0 192.0.2.10:443          198.51.100.64:33178     SYN_RECV
```

**UDP** est sans connexion : pas de négociation, pas de numéros de séquence, pas d'accusé de réception. Le destinataire ne peut pas savoir si l'adresse source est réelle.

- **UDP flood** : un volume de datagrammes vers des ports aléatoires que la cible doit traiter.
- **Réflexion et amplification** : l'attaquant envoie de petites requêtes à des serveurs publics (DNS, NTP) avec **l'adresse de la victime comme source**. Les serveurs envoient leurs réponses, plus grandes, à la victime, qui reçoit un volume de trafic bien supérieur à celui envoyé par l'attaquant. C'est une technique courante de **déni de service distribué** (DDoS).

> **Piège d'examen.** Un SYN flood épuise la table des connexions semi-ouvertes du serveur, pas forcément la bande passante : un nombre modeste de paquets peut suffire. Une attaque par réflexion vise au contraire la bande passante de la victime, et les paquets reçus viennent de serveurs légitimes, pas de l'attaquant.

<!-- section: http | objectives: 2.1.1 -->
## HTTP

**HTTP** (port TCP 80) envoie requêtes, réponses, champs de formulaire et cookies **en clair** :

- Toute personne qui capture le trafic (Wi-Fi partagé, homme du milieu) lit les noms d'utilisateur, les mots de passe et les données.
- Après la connexion, la session est identifiée par un **cookie**. Un cookie de session volé permet à l'attaquant d'agir comme l'utilisateur sans son mot de passe : c'est le **détournement de session**.

Atténuations : **HTTPS** (HTTP sur TLS, port TCP 443) chiffre et authentifie le serveur par son certificat ; **HSTS** indique aux navigateurs de n'utiliser que HTTPS pour le site ; cookies marqués `Secure` (envoyés uniquement en HTTPS) et `HttpOnly` (illisibles par les scripts) ; un pare-feu d'applications web devant le site.

<!-- section: arp-icmp | objectives: 2.1.1 -->
## ARP et ICMP

**ARP** associe une adresse IPv4 à une adresse MAC sur le réseau local. Un hôte accepte une réponse ARP même s'il n'a envoyé aucune requête, et remplace l'entrée de son cache.

- **Usurpation ARP (empoisonnement du cache ARP)** : l'attaquant envoie de fausses réponses qui associent **sa propre adresse MAC à l'adresse IP de la passerelle par défaut** (ou d'un autre hôte). Les victimes envoient leur trafic à l'attaquant, qui le lit ou le modifie avant de le transmettre : c'est une attaque de l'**homme du milieu**. Elle peut aussi servir au déni de service (trafic envoyé nulle part).
- Elle ne fonctionne **que sur le segment de réseau local** (le même VLAN) : les messages ARP ne sont pas routés.
- Atténuation sur les commutateurs Cisco : **Dynamic ARP Inspection** (DAI) intercepte les paquets ARP sur les ports non fiables et rejette ceux dont l'association IP-MAC ne correspond pas à la **base de liaisons du DHCP snooping**. Des entrées ARP statiques protègent quelques hôtes critiques.

Symptôme sur un client Windows : deux adresses IP, dont celle de la passerelle, partagent la même adresse MAC.

```text
C:\> arp -a

Interface: 192.168.1.25 --- 0x7
  Internet Address      Physical Address      Type
  192.168.1.1           00-1a-2b-3c-4d-5e     dynamic
  192.168.1.40          00-1a-2b-3c-4d-5e     dynamic
  192.168.1.255         ff-ff-ff-ff-ff-ff     static
```

**ICMP** transporte des messages d'erreur et de diagnostic (demande et réponse d'écho pour `ping`, destination inaccessible, délai dépassé pour `traceroute`).

- **Reconnaissance** : un **ping sweep** (balayage ping) trouve les hôtes actifs ; `traceroute` révèle le chemin.
- **Ping flood** : un volume de demandes d'écho sature la cible. **Attaque Smurf** : des demandes d'écho envoyées à une adresse de diffusion dirigée avec la source usurpée de la victime, si bien que chaque hôte répond à la victime ; les routeurs ne transmettent plus les diffusions dirigées par défaut.
- **Tunnel ICMP** : des données cachées dans la charge utile des messages d'écho pour exfiltrer des données ou piloter un logiciel malveillant.

> **Piège d'examen.** Bloquer tout ICMP n'est pas la bonne réponse. La découverte du MTU du chemin et le dépannage ont besoin de certains messages ICMP, et IPv6 ne peut pas fonctionner sans ICMPv6 (découverte des voisins). Filtrez les types inutiles et limitez le débit des autres.

<!-- section: dhcp-dns | objectives: 2.1.1 -->
## DHCP et DNS

**DHCP** (ports UDP 67 pour le serveur, 68 pour le client) donne au client son adresse IP, son masque, sa **passerelle par défaut** et ses **serveurs DNS**. Le client accepte la première offre reçue et ne peut pas vérifier qui l'a envoyée.

| Attaque | Fonctionnement | Résultat |
| --- | --- | --- |
| **Serveur DHCP non autorisé (rogue)** | Un serveur non autorisé (malveillant, ou un routeur domestique branché sur le réseau du bureau) répond aux clients en premier | Les clients reçoivent une mauvaise adresse (déni de service) ou l'attaquant comme passerelle ou serveur DNS (homme du milieu) |
| **Épuisement DHCP (starvation)** | L'attaquant demande des adresses avec de nombreuses adresses MAC usurpées jusqu'à vider le pool | Les nouveaux clients n'obtiennent pas d'adresse (déni de service), souvent la première étape avant un serveur non autorisé |

Atténuations sur les commutateurs : le **DHCP snooping** classe les ports en **fiables** (vers le vrai serveur DHCP) ou **non fiables** (tous les autres ports, la valeur par défaut) et rejette les messages de serveur DHCP qui arrivent sur un port non fiable ; il construit aussi la table de liaisons utilisée par DAI. **Port security** limite le nombre d'adresses MAC sur un port d'accès, ce qui bloque l'épuisement.

**DNS** (port UDP 53, TCP 53 pour les grandes réponses et les transferts de zone) résout les noms en adresses. Les requêtes et réponses classiques ne sont ni authentifiées ni chiffrées.

- **Usurpation DNS et empoisonnement du cache** : de fausses réponses sont insérées dans le cache d'un résolveur, qui envoie alors chacun de ses utilisateurs vers l'adresse de l'attaquant (site d'hameçonnage, logiciel malveillant).
- **Modification locale** : un logiciel malveillant modifie le fichier `hosts` ou change les serveurs DNS du client.
- **Amplification DNS** : des résolveurs ouverts détournés pour des attaques par réflexion.
- **Tunnel DNS** : des données encodées dans les requêtes et les réponses pour contourner les pare-feu qui autorisent DNS.

| Contrôle | Protège | Ne protège pas |
| --- | --- | --- |
| **DNSSEC** | **Intégrité et authenticité** des réponses (signatures numériques) : déjoue l'empoisonnement du cache | La confidentialité : les requêtes restent lisibles |
| **DNS over TLS** (port TCP 853) ou **DNS over HTTPS** (port 443) | La **confidentialité** entre le client et son résolveur | Les réponses déjà empoisonnées dans le résolveur |
| Récursion restreinte, limitation du débit | Le détournement du résolveur pour l'amplification | Les réponses usurpées |

> **Conseil d'examen.** Associez le symptôme au protocole : de nombreuses connexions semi-ouvertes désignent TCP ; une même MAC pour deux IP, ARP ; une mauvaise passerelle ou un mauvais serveur DNS dans `ipconfig /all`, un serveur DHCP non autorisé ; une URL correcte qui ouvre un faux site pour tous les utilisateurs d'un résolveur, l'empoisonnement du cache DNS.

<!-- section: key-points -->
## Points clés

- TCP : le SYN flood remplit la file des connexions semi-ouvertes (SYN cookies) ; les sessions non chiffrées peuvent être détournées ou réinitialisées.
- UDP : pas de négociation, usurpation facile, réflexion et amplification via des serveurs DNS ou NTP.
- HTTP : identifiants en clair et cookies de session volables ; utilisez HTTPS, HSTS et des cookies `Secure` et `HttpOnly`.
- L'usurpation ARP empoisonne les caches du segment local pour un homme du milieu ; DAI vérifie ARP à l'aide de la table du DHCP snooping.
- ICMP : balayages ping, inondations, Smurf, tunnels ; filtrez par type, ne bloquez pas tout.
- DHCP : serveurs non autorisés et épuisement ; DHCP snooping (ports fiables et non fiables) et port security.
- DNS : empoisonnement du cache, tunnel, amplification ; DNSSEC pour l'intégrité, DoT ou DoH pour la confidentialité.
