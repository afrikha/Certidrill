Quelques commandes client (`ping`, `ipconfig`, `ip`, `tracert`, `nslookup`) localisent la plupart des pannes en quelques minutes ; une capture de paquets montre exactement ce qui a circulé sur le réseau quand elles ne suffisent pas. L'examen vous demande de choisir le bon outil pour un symptôme, de lire son résultat, d'enregistrer et d'ouvrir un fichier de capture, et de reconnaître quand un pare-feu, et non une panne, explique un résultat.

<!-- section: packet-analyzer | objectives: 5.2.1 -->
## Utilité d'un analyseur de paquets

Un **analyseur de paquets** (aussi appelé sniffer ou analyseur de protocoles) enregistre les trames qui arrivent sur une interface réseau et décode chaque couche : Ethernet, IP, TCP ou UDP, puis le protocole applicatif. **Wireshark** est l'analyseur gratuit et open source que cite l'examen.

| Question pendant la résolution des problèmes | Ce que montre la capture |
| --- | --- |
| Le PC obtient-il une adresse ? | DHCP Discover envoyé, mais aucun Offer ne revient |
| La résolution de noms fonctionne-t-elle ? | Requête et réponse DNS, ou requête restée sans réponse |
| Le serveur accepte-t-il la connexion ? | TCP SYN, SYN-ACK, ACK, ou un SYN auquel répond une réinitialisation (RST) |
| Pourquoi l'application est-elle lente ? | Retransmissions, longs délais entre la requête et la réponse |

Ce que vous capturez dépend de l'**endroit** où vous capturez. Sur un réseau commuté, un PC ne reçoit que son propre trafic unicast, plus les diffusions (broadcasts) et la multidiffusion (multicast) : Wireshark sur le portable d'un utilisateur ne montre pas le trafic des autres. Pour voir le trafic d'un autre appareil, capturez sur cet appareil ou demandez à l'ingénieur réseau une session de mise en miroir de port (SPAN) sur le commutateur.

Une capture peut contenir des mots de passe en clair et des données personnelles : capturez avec autorisation et traitez le fichier comme un document confidentiel.

> **Piège d'examen.** Capturer sur la mauvaise interface est l'erreur classique du débutant : sur un portable doté du Wi-Fi et d'un port Ethernet, la capture ne montre rien d'utile si vous choisissez la carte qui ne transporte pas le trafic. Choisissez l'interface dont le compteur de paquets augmente.

<!-- section: capture-save-open | objectives: 5.2.1 -->
## Capturer, enregistrer et ouvrir un fichier

Une capture type, dans l'ordre :

1. Lancez Wireshark et choisissez l'interface dans la liste de l'écran d'accueil (Ethernet, Wi-Fi...).
2. Démarrez la capture : double-cliquez sur l'interface, ou sélectionnez-la et choisissez **Capture → Start** (premier bouton de la barre d'outils).
3. Reproduisez le problème (ouvrir le site web, renouveler l'adresse...).
4. Arrêtez la capture (**Capture → Stop**).
5. Enregistrez-la : **File → Save** ou **File → Save As...**, choisissez un nom et un format.
6. Joignez le fichier au ticket ou envoyez-le à l'ingénieur, qui l'ouvre avec **File → Open** (ou par glisser-déposer).

| Format | Extension | Remarques |
| --- | --- | --- |
| **pcapng** | `.pcapng` | Format **par défaut** de Wireshark (depuis la version 1.8) : successeur souple de pcap, qui conserve des informations supplémentaires comme les commentaires de paquets |
| **pcap** (libpcap) | `.pcap` | Ancien format de la bibliothèque libpcap, lu par tcpdump et de nombreux autres outils ; l'enregistrement dans ce format peut perdre les commentaires et d'autres informations |

À l'ouverture d'un fichier, Wireshark **détecte automatiquement le type de fichier** ; il ouvre aussi les captures faites par d'autres outils comme tcpdump. Pour n'enregistrer qu'une partie des paquets, utilisez **File → Export Specified Packets**.

Wireshark utilise deux sortes de filtres :

| Filtre | Quand il agit | Exemple |
| --- | --- | --- |
| **Filtre de capture** (syntaxe libpcap) | Avant la capture : les paquets qui ne correspondent pas ne sont **jamais enregistrés** | `tcp port 23 and host 192.0.2.10` |
| **Filtre d'affichage** (syntaxe Wireshark) | Après la capture : masque des paquets à l'écran, le fichier les contient toujours | `ip.addr == 192.0.2.10`, `dns`, `tcp` |

La fenêtre principale affiche la **liste des paquets** (une ligne par paquet : No., Time, Source, Destination, Protocol, Length, Info), le **détail du paquet** (couches décodées) et les **octets du paquet** (hexadécimal).

> **Conseil d'examen.** « Envoyer la capture à l'ingénieur » signifie un fichier enregistré (`.pcapng` par défaut, `.pcap` pour un outil plus ancien), pas une capture d'écran : une capture d'écran ne peut être ni filtrée ni décodée.

<!-- section: ping | objectives: 5.3.1 -->
## ping : l'hôte est-il joignable ?

`ping` envoie des messages **ICMP Echo Request** et attend les messages **Echo Reply**, en affichant le temps aller-retour de chacun.

| Système | Comportement par défaut | Options utiles |
| --- | --- | --- |
| Windows | Envoie **4** requêtes, attend 4 secondes (4000 ms) chaque réponse | `/t` en continu jusqu'à interruption (Ctrl+Pause affiche les statistiques, Ctrl+C arrête), `/n` nombre, `/a` résoudre l'adresse en nom, `/4` ou `/6` (utiles seulement quand la cible est un nom) |
| Linux, macOS | Envoie en continu jusqu'à **Ctrl+C**, puis affiche les statistiques (perte de paquets) | `-c` nombre |

```text
C:\>ping fs1.example.com
Pinging fs1.example.com [192.168.1.20] with 32 bytes of data:
Reply from 192.168.1.20: bytes=32 time=2ms TTL=128
Reply from 192.168.1.20: bytes=32 time=1ms TTL=128
Reply from 192.168.1.20: bytes=32 time=1ms TTL=128
Reply from 192.168.1.20: bytes=32 time=1ms TTL=128
```

| Résultat | Signification |
| --- | --- |
| `Reply from` la cible | La cible est joignable au niveau IP, dans les deux sens |
| `Request timed out` | Aucune réponse dans le délai : cible éteinte, pas de route de retour, ou **un pare-feu qui rejette l'ICMP** |
| `Destination host unreachable` | L'hôte local ou un routeur n'a pas pu remettre le paquet (pas de route, ou pas de réponse ARP sur le réseau local) |
| Le ping par adresse IP fonctionne, le ping par nom échoue | Problème de **résolution de noms** (DNS ou fichier hosts), pas de connectivité |

Testez de proche en proche : bouclage `127.0.0.1` (pile TCP/IP), adresse du PC, **passerelle par défaut**, adresse IP distante, puis nom distant. La première étape en échec indique où chercher.

<!-- section: ip-configuration | objectives: 5.3.1 -->
## ipconfig, ifconfig et ip : quelle est ma configuration ?

| Système | Commande | Affiche ou fait |
| --- | --- | --- |
| Windows | `ipconfig` | Adresses IPv4 et IPv6, masque de sous-réseau, passerelle par défaut de chaque carte |
| Windows | `ipconfig /all` | Ajoute l'adresse MAC (physique), le serveur DHCP, les durées du bail, les serveurs DNS |
| Windows | `ipconfig /release`, `ipconfig /renew` | Libère puis redemande une adresse DHCP |
| Windows | `ipconfig /flushdns` | Vide le cache du client DNS |
| Linux | `ip address` (`ip addr`, `ip a`), `ip route` | Adresses de chaque interface ; table de routage avec la passerelle `default via` |
| macOS (et anciens Linux) | `ifconfig` | Adresses et adresse MAC de chaque interface |

Un extrait d'`ipconfig` sur un PC qui n'obtient aucune réponse DHCP :

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . :
   Link-local IPv6 Address . . . . . : fe80::1c4d:7a2b:9e10:5f3a%12
   Autoconfiguration IPv4 Address. . : 169.254.37.112
   Subnet Mask . . . . . . . . . . . : 255.255.0.0
   Default Gateway . . . . . . . . . :
```

Ce PC a une adresse **APIPA** (`169.254.0.0/16`) et pas de passerelle : il a demandé une adresse DHCP et n'a reçu aucune réponse. Vérifiez le câble ou l'association Wi-Fi, le port du commutateur, puis le serveur DHCP, et lancez `ipconfig /renew` une fois le problème corrigé.

| Symptôme dans le résultat | Cause probable |
| --- | --- |
| Adresse `169.254.x.x` | Aucune réponse d'un serveur DHCP |
| Pas de passerelle par défaut, ou une passerelle dans un autre sous-réseau | Les hôtes locaux répondent, les réseaux distants non |
| Serveur DNS erroné ou absent | Le ping par adresse IP fonctionne, les noms échouent |

<!-- section: traceroute | objectives: 5.3.1 -->
## tracert et traceroute : où cela s'arrête-t-il ?

`tracert` (Windows) et `traceroute` (Linux, macOS) listent les routeurs du chemin. La première sonde a un **TTL de 1**, la suivante un TTL de 2, et ainsi de suite ; chaque routeur qui rejette un paquet dont le TTL atteint 0 renvoie un message **ICMP Time Exceeded**, qui révèle son adresse. Le suivi s'arrête quand la destination répond ou après **30 sauts** (valeur par défaut).

| Outil | Sondes envoyées par défaut | Options |
| --- | --- | --- |
| `tracert` sous Windows | ICMP Echo Request | `/d` ne pas résoudre les noms des routeurs (plus rapide), `/h` nombre maximal de sauts |
| `traceroute` sous Linux | Datagrammes **UDP** vers des ports élevés (à partir de 33434), trois par saut | `-I` ICMP Echo, `-T` TCP SYN (conçu pour traverser les pare-feu) |

```text
C:\> tracert /d partner.example.com

Tracing route to partner.example.com [203.0.113.50]
over a maximum of 30 hops:

 1    <1 ms    <1 ms    <1 ms  192.168.1.1
 2     9 ms     8 ms    10 ms  198.51.100.1
 3     *        *        *     Request timed out.
 4     *        *        *     Request timed out.
```

Un astérisque (`*`) signifie aucune réponse dans le délai (4 secondes sous Windows). Ici, le chemin s'arrête après `198.51.100.1` : la panne, ou un filtrage, se trouve sur ce routeur ou au-delà. Des astérisques sur **un seul saut intermédiaire** alors que les sauts suivants et la destination répondent sont normaux : ce routeur n'envoie simplement pas de messages Time Exceeded.

<!-- section: nslookup | objectives: 5.3.1 -->
## nslookup : le nom est-il résolu ?

`nslookup` interroge directement un serveur DNS. Mode non interactif : `nslookup <name> [<server>]` ; sans serveur, il utilise le serveur DNS par défaut du PC. `nslookup -type=AAAA www.example.com` demande un autre type d'enregistrement. Taper `nslookup` seul ouvre le mode interactif, avec l'invite `>` (`exit` pour quitter).

| Message | Signification |
| --- | --- |
| Adresses affichées | La résolution fonctionne : si l'application échoue toujours, cherchez ailleurs |
| `Nonexistent domain` | Le nom n'existe pas : faute de frappe ou mauvaise zone DNS |
| `timed out` | Le serveur n'a pas répondu : mauvaise adresse de serveur, serveur arrêté ou trafic DNS bloqué |
| `No response from server` | Aucun service DNS ne tourne sur ce serveur |
| `No records` | Le nom existe mais n'a pas d'enregistrement du type demandé |
| `Server failure`, `Refused` | Le serveur n'a pas pu ou n'a pas voulu répondre |

Comparer `nslookup www.example.com` avec `nslookup www.example.com 198.51.100.53` indique si le problème vient seulement du serveur DNS configuré sur le PC.

<!-- section: firewall-effects | objectives: 5.3.1 -->
## Comment les pare-feu modifient les résultats

Les pare-feu filtrent souvent les protocoles qu'utilisent les outils de diagnostic : un test qui échoue n'est pas toujours un service en panne.

| Observation | Explication |
| --- | --- |
| Le ping vers un serveur expire, mais son site web s'ouvre | Un pare-feu (réseau ou hôte, comme Windows Firewall) bloque l'ICMP Echo ; HTTPS est autorisé |
| `tracert` affiche des astérisques d'un saut jusqu'à la fin, le site fonctionne quand même | Des routeurs ou un pare-feu au-delà de ce point rejettent l'ICMP ou les messages Time Exceeded |
| `traceroute` sous Linux échoue, `tracert` sous Windows fonctionne vers le même hôte | Les sondes UDP vers des ports élevés sont bloquées ; essayez `traceroute -I` ou `-T` |
| Le ping fonctionne, mais l'application sur TCP 443 ne répond pas | L'ICMP est autorisé mais le port de l'application est bloqué, ou le service est arrêté |

> **Piège d'examen.** « Le ping échoue, donc l'hôte est arrêté » est faux quand un pare-feu se trouve sur le chemin. Confirmez avec un test qui utilise le protocole et le port de l'application (ouvrir la page, se connecter au service), ou vérifiez les règles du pare-feu, avant de signaler l'hôte comme arrêté.

<!-- section: key-points -->
## Points clés

- Un analyseur de paquets (Wireshark) montre ce qui a réellement circulé ; sur un réseau commuté, il ne voit que le trafic de l'appareil qui capture, plus les diffusions.
- Étapes d'une capture : choisir l'interface, démarrer, reproduire, arrêter, File → Save. Format par défaut `.pcapng` (depuis la 1.8) ; `.pcap` pour les outils libpcap. Ouverture par File → Open ou glisser-déposer ; le type est détecté automatiquement.
- Les filtres de capture écartent des paquets avant l'enregistrement ; les filtres d'affichage les masquent seulement.
- `ping` : 4 requêtes sous Windows, en continu sous Linux et macOS. `Request timed out` peut venir d'un pare-feu ; l'adresse IP répond mais pas le nom = DNS.
- `ipconfig /all` (MAC, DHCP, DNS), `/release`, `/renew`, `/flushdns` ; `ip address` (`ip a`) et `ip route` sous Linux ; `ifconfig` sous macOS. `169.254.x.x` = aucune réponse DHCP.
- `tracert` (ICMP) et `traceroute` (UDP par défaut) augmentent le TTL ; `*` = aucune réponse ; 30 sauts au maximum par défaut.
- `nslookup <name> [<server>]` : `Nonexistent domain` ou `timed out`.
- Les pare-feu bloquent l'ICMP, les sondes UDP ou le DNS : vérifiez avec la vraie application avant de déclarer un hôte arrêté.
