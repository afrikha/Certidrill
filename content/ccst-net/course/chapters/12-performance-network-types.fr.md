Quand un utilisateur dit « le réseau est lent », le technicien doit savoir quel chiffre ne va pas : la capacité de la liaison, le débit réellement obtenu, le délai ou sa variation. Ce chapitre distingue bande passante, débit, latence et gigue, compare un test de vitesse internet et un test Iperf, puis nomme les types de réseaux (PAN, LAN, WLAN, CAN, MAN, WAN) et les topologies physiques et logiques que l'examen vous demande de reconnaître.

<!-- section: bandwidth-throughput | objectives: 1.2.1 -->
## Bande passante et débit

| Terme | Signification | Exemple |
| --- | --- | --- |
| **Bande passante** (bandwidth) | La capacité maximale d'une liaison : combien de bits elle peut transporter par seconde | Un port Ethernet à 1 Gbit/s ; un abonnement internet à 300/50 Mbit/s |
| **Débit** (throughput) | Le débit réellement obtenu, mesuré sur une période | Une copie de fichier qui atteint 620 Mbit/s sur ce port à 1 Gbit/s |
| **Débit utile** (goodput) | Les données utiles de l'application par seconde, sans en-têtes ni retransmissions | Ce qu'affiche un compteur de téléchargement |

Le débit est toujours inférieur à la bande passante. Les raisons habituelles :

- **La surcharge des protocoles.** Chaque trame porte des en-têtes, la FCS, le préambule et un intervalle entre trames. En Ethernet gigabit, un transfert TCP unique plafonne vers 940 Mbit/s, même sans autre trafic.
- **Le goulot d'étranglement.** Un chemin de bout en bout n'est pas plus rapide que sa liaison la plus lente : un portable branché sur un port à 1 Gbit/s derrière une ligne internet à 100 Mbit/s ne peut pas télécharger depuis internet à plus de 100 Mbit/s.
- **Les supports partagés.** Les clients Wi-Fi se partagent le temps d'antenne de leur point d'accès, et un signal faible réduit le débit du client.
- **La congestion et les erreurs.** Des files pleines suppriment des paquets ; les trames endommagées sont supprimées ; TCP retransmet et ralentit.
- **Une non-concordance de duplex ou un port négocié à une vitesse inférieure** (par exemple 100 Mbit/s au lieu de 1 Gbit/s à cause d'une paire de câble endommagée).
- **Les terminaux.** Un disque lent, un processeur occupé ou une ancienne carte réseau limitent le résultat.

> **Piège d'examen.** La bande passante s'exprime en **bits** par seconde, la taille des fichiers souvent en **octets**. Divisez les bits par 8 : 100 Mbit/s font au plus 12,5 Mo/s, et un fichier de 1 Go demande au moins 80 secondes sur cette liaison.

<!-- section: latency-delay | objectives: 1.2.1 -->
## Latence, délai et gigue

La **latence** est le temps dont un paquet a besoin pour aller de la source à la destination. Les objectifs de l'examen parlent aussi de **délai** (delay) ; les deux mots désignent la même idée, et « délai » sert souvent pour chacune des composantes qui s'additionnent dans la latence :

| Délai | Cause | Augmente avec |
| --- | --- | --- |
| **Propagation** | Le signal voyage à une vitesse finie (environ 200 000 km/s dans la fibre, soit environ 5 ms par 1 000 km) | La distance |
| **Sérialisation** (transmission) | Placer tous les bits d'une trame sur le support | La taille de la trame, une vitesse de liaison plus faible (1 500 octets prennent 12 µs à 1 Gbit/s, 1,2 ms à 10 Mbit/s) |
| **Mise en file d'attente** | L'attente dans la mémoire tampon de sortie d'un routeur ou d'un commutateur chargé | La congestion |
| **Traitement** | Un équipement qui lit l'en-tête et choisit la sortie | La charge de l'équipement |

Termes associés :

- **Temps aller-retour** (RTT, round-trip time) : l'aller et le retour. `ping` affiche le RTT en millisecondes.
- **Gigue** (jitter) : la **variation** du délai d'un paquet à l'autre. La voix et la vidéo ont besoin d'un délai faible et régulier ; les fichiers ne s'intéressent qu'au débit.
- **Perte de paquets** : des paquets qui n'arrivent jamais. TCP les retransmet (transfert plus lent) ; la voix et la vidéo sur UDP les perdent (trous dans le son ou l'image).

Une bande passante élevée ne signifie pas une latence faible : une liaison par satellite géostationnaire peut offrir une bonne bande passante mais un aller-retour d'environ une demi-seconde ou plus, car le signal parcourt environ 36 000 km pour monter jusqu'au satellite et 36 000 km pour redescendre, dans chaque sens.

```text
C:\> ping 192.0.2.10

Pinging 192.0.2.10 with 32 bytes of data:
Reply from 192.0.2.10: bytes=32 time=24ms TTL=54
Reply from 192.0.2.10: bytes=32 time=60ms TTL=54
Reply from 192.0.2.10: bytes=32 time=24ms TTL=54
Reply from 192.0.2.10: bytes=32 time=88ms TTL=54

Ping statistics for 192.0.2.10:
    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss),
Approximate round trip times in milli-seconds:
    Minimum = 24ms, Maximum = 88ms, Average = 49ms
```

Aucun paquet n'est perdu, mais le RTT oscille entre 24 et 88 ms : une gigue élevée, qui correspond à un utilisateur qui se plaint d'appels saccadés alors que les pages web se chargent bien.

> **Piège d'examen.** « Les téléchargements sont rapides mais les appels vidéo se coupent » désigne la **latence, la gigue ou la perte**, pas un manque de bande passante. « Les appels sont bons mais les gros fichiers se copient lentement » désigne le **débit**.

<!-- section: speed-test-iperf | objectives: 1.2.1 -->
## Test de vitesse ou Iperf

| | Test de vitesse internet | Iperf (iperf3) |
| --- | --- | --- |
| Ce qu'il mesure | Le débit descendant et montant et la latence entre votre appareil et un serveur de test sur internet | Le débit entre **deux hôtes que vous contrôlez**, et en UDP la gigue et la perte |
| Mise en place | Une page web ou une application, rien à installer à l'autre bout | Lancer `iperf3` en **serveur** sur un hôte et en **client** sur l'autre |
| Chemin testé | Appareil, réseau local, connexion internet, fournisseur, serveur de test | Seulement le chemin entre les deux hôtes (un LAN, un WLAN, une liaison WAN) |
| Usage type | « L'utilisateur obtient-il le débit internet promis par l'abonnement ? » | « Ce réseau Wi-Fi, cette liaison montante de commutateur ou cette liaison entre sites est-il le goulot d'étranglement ? » |
| Limites | Le résultat dépend du serveur choisi, du Wi-Fi de l'appareil et du trafic du moment | Il faut accéder aux deux extrémités ; un pare-feu doit autoriser son port |

Lancer iperf3 (le serveur écoute par défaut sur le **port TCP 5201** ; un test dure **10 secondes** par défaut, et c'est le client qui envoie au serveur) :

```bash
iperf3 -s                          # on the server host
iperf3 -c 192.168.10.50            # on the client: TCP test, 10 seconds
iperf3 -c 192.168.10.50 -R         # reverse: the server sends to the client
iperf3 -c 192.168.10.50 -u -b 50M  # UDP at 50 Mbit/s: shows jitter and lost datagrams
```

Les dernières lignes de `iperf3 -c 192.168.10.50`, lancé entre deux hôtes d'un LAN gigabit :

```text
- - - - - - - - - - - - - - - - - - - - - - - - -
[ ID] Interval           Transfer     Bitrate         Retr
[  5]   0.00-10.00  sec  1.10 GBytes   941 Mbits/sec    0             sender
[  5]   0.00-10.00  sec  1.09 GBytes   938 Mbits/sec                  receiver

iperf Done.
```

Le LAN fournit environ 940 Mbit/s sans retransmission (`Retr` 0). Si un test de vitesse internet sur le même client affiche 95 Mbit/s, le LAN n'est pas le goulot d'étranglement : c'est la connexion internet.

> **Conseil d'examen.** Un test de vitesse répond aux questions sur la **connexion internet** ; Iperf répond aux questions sur un **chemin précis** entre deux de vos propres appareils. Si le client Iperf ne parvient pas à se connecter, vérifiez que le serveur est lancé et qu'aucun pare-feu ne bloque le port 5201 avant de conclure que le réseau est en panne.

<!-- section: network-types | objectives: 1.3.1 -->
## Les types de réseaux selon leur étendue

| Type | Nom | Étendue | Technologie type | Propriétaire des liaisons |
| --- | --- | --- | --- | --- |
| **PAN** | Réseau personnel (personal area network) | Quelques mètres autour d'une personne | Bluetooth, USB | L'utilisateur |
| **LAN** | Réseau local (local area network) | Une pièce, un étage, un bâtiment | Commutateurs Ethernet (IEEE 802.3) | L'organisation |
| **WLAN** | Réseau local sans fil (wireless LAN) | La même étendue, sans câbles | Points d'accès Wi-Fi (IEEE 802.11) | L'organisation |
| **CAN** | Réseau de campus (campus area network) | Plusieurs bâtiments d'un même site (université, hôpital, usine) | LAN reliés par de la fibre | L'organisation |
| **MAN** | Réseau métropolitain (metropolitan area network) | Une ville ou une région | Anneaux ou liaisons fibre d'un fournisseur | Un fournisseur ou une ville |
| **WAN** | Réseau étendu (wide area network) | Pays et continents | Circuits d'opérateur, internet, VPN sur internet | Surtout des fournisseurs de services |

Internet est le plus grand des WAN. Une entreprise qui a des bureaux dans deux villes relie ses LAN par un WAN, en général loué à un fournisseur de services ; à l'intérieur de chaque bureau, le LAN appartient à l'entreprise.

> **Piège d'examen.** Un clavier sans fil ou des écouteurs appairés à un téléphone forment un **PAN**, pas un WLAN. Plusieurs bâtiments d'une université reliés par la fibre de l'université forment un **CAN** ; des bureaux situés dans des villes différentes forment un **WAN**.

<!-- section: physical-topologies | objectives: 1.3.1 -->
## Les topologies physiques

La **topologie physique** est la disposition réelle des appareils et des câbles.

| Topologie | Disposition | Point fort | Point faible |
| --- | --- | --- | --- |
| **Étoile** | Chaque appareil est câblé à un commutateur central | Facile d'ajouter des appareils et d'isoler un câble défectueux | L'équipement central est un point de défaillance unique |
| **Étoile étendue (hiérarchique)** | Des étoiles reliées à un commutateur de niveau supérieur | S'étend à des bâtiments et à des campus | Dépend des liaisons montantes |
| **Bus** | Tous les appareils sur un même câble partagé | Peu de câble | Une coupure arrête tout le monde ; ancienne (Ethernet coaxial) |
| **Anneau** | Chaque appareil relié à deux voisins, en boucle | Chemin prévisible | Une coupure perturbe l'anneau, sauf s'il est doublé |
| **Maillage complet** | Chaque appareil relié à tous les autres | Redondance maximale | Beaucoup de liaisons : n × (n − 1) / 2, soit 10 liaisons pour 5 sites |
| **Maillage partiel** | Certains appareils ont plusieurs liaisons | Redondance là où elle compte, moins de liaisons | Moins redondant qu'un maillage complet |
| **Point à point** | Une liaison entre deux appareils | Simple | Seulement deux extrémités |
| **En étoile (hub-and-spoke)** | Chaque site distant relié à un site central | Peu de liaisons, contrôle centralisé | Le trafic entre sites distants traverse le site central |

La plupart des réseaux réels sont **hybrides** : accès en étoile dans chaque bâtiment, maillage partiel entre les équipements de cœur, WAN en étoile (hub-and-spoke) vers les agences. Les conceptions de campus de Cisco empilent trois couches de commutateurs, **accès** (où se branchent les utilisateurs), **distribution** et **cœur** (core) ; un petit site fusionne cœur et distribution en un **cœur réduit** (collapsed core, deux niveaux).

```text
        CORE1 -------- CORE2
          |   \      /   |
          |     \  /     |
          |      \/      |
          |      /\      |
          |     /  \     |
        DIST1          DIST2
        /   \          /   \
     ACC1   ACC2    ACC3   ACC4
      |      |       |      |
   PCs, IP phones, access points
```

Le schéma montre une liaison montante par commutateur d'accès ; en pratique, chaque commutateur d'accès a en général une seconde liaison montante vers l'autre commutateur de distribution, pour qu'une seule panne ne coupe pas les utilisateurs.

<!-- section: logical-topologies | objectives: 1.3.1 -->
## Les topologies logiques

La **topologie logique** est le trajet des données et l'ensemble des appareils qui peuvent se joindre directement, quel que soit le câblage.

- Une étoile **câblée sur un concentrateur (hub)** est physiquement une étoile mais logiquement un **bus** : le concentrateur répète chaque trame sur tous ses ports, et tous les appareils partagent le support. La même étoile câblée sur un **commutateur** ne transmet chaque trame qu'au port de sa destination.
- Un **WLAN** est un support partagé logique : les clients d'un point d'accès utilisent le même canal à tour de rôle.
- Les **VLAN** découpent un commutateur physique en plusieurs réseaux logiques : deux PC branchés sur le même commutateur mais dans des VLAN différents ne peuvent pas communiquer sans routeur.
- Un **VPN en étoile (hub-and-spoke)** construit une étoile logique par-dessus internet, quel que soit le chemin physique des paquets.

Pour « illustrer » une topologie à l'examen, dessinez ou reconnaissez l'équipement central (commutateur, site central), comptez les liaisons et dites ce qui se passe quand une liaison ou un équipement tombe en panne.

> **Piège d'examen.** Si la question porte sur les câbles et leur trajet, la réponse est une topologie **physique** ; si elle porte sur la façon dont circulent les trames ou les paquets, ou sur les appareils qui partagent un réseau, c'est une topologie **logique**.

<!-- section: key-points -->
## Points clés

- Bande passante = capacité ; débit = ce que vous obtenez réellement ; la liaison la plus lente fixe le débit de bout en bout.
- Bits ou octets : divisez par 8.
- Latence (délai) = propagation + sérialisation + mise en file d'attente + traitement ; gigue = sa variation ; `ping` affiche le temps aller-retour.
- Test de vitesse : de votre appareil vers un serveur sur internet. Iperf : un client et un serveur sur deux hôtes que vous contrôlez, port TCP 5201, test de 10 secondes par défaut.
- PAN (Bluetooth), LAN et WLAN (un bâtiment), CAN (un campus), MAN (une ville), WAN (entre villes et pays ; internet).
- Topologie physique = câblage (étoile, étoile étendue, bus, anneau, maillage, hub-and-spoke) ; topologie logique = circulation des données (une étoile sur concentrateur se comporte comme un bus ; les VLAN créent des réseaux logiques).
- Maillage complet de n appareils = n × (n − 1) / 2 liaisons.
