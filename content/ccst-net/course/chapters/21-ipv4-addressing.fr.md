Chaque paramètre IPv4 que lit un technicien (adresse, masque de sous-réseau, passerelle par défaut) répond à deux questions : cette adresse peut-elle servir sur Internet, et quels autres hôtes se trouvent sur le même réseau local ? L'examen vous demande de distinguer adresses publiques et privées, de reconnaître les anciennes classes d'adresses, d'expliquer ce que fait la NAT, de passer de la notation avec barre oblique (slash) au masque de sous-réseau, de trouver l'adresse de réseau, l'adresse de diffusion et la plage d'hôtes d'un sous-réseau, et de dire où s'arrête un domaine de diffusion.

<!-- section: ipv4-structure | objectives: 2.2.1 -->
## Structure d'une adresse IPv4

Une adresse IPv4 compte **32 bits**, écrits sous forme de quatre **octets** décimaux de 0 à 255 : `192.168.10.77`. Elle a deux parties :

- la partie **réseau**, commune à tous les hôtes du sous-réseau ;
- la partie **hôte**, propre à chaque interface de ce sous-réseau.

Le **masque de sous-réseau** indique la frontière : ses bits à 1 couvrent la partie réseau. Il s'écrit en décimal pointé (`255.255.255.0`) ou en **notation avec barre oblique** (aussi appelée notation CIDR ou notation de préfixe) : `/24` signifie que les 24 premiers bits forment la partie réseau. `192.168.10.77/24` et `192.168.10.77` avec le masque `255.255.255.0` disent la même chose.

Deux adresses de chaque sous-réseau sont réservées :

- l'**adresse de réseau** : tous les bits d'hôte à 0 (la première adresse), qui désigne le sous-réseau ;
- l'**adresse de diffusion** (broadcast) : tous les bits d'hôte à 1 (la dernière adresse), qui atteint tous les hôtes du sous-réseau.

Un sous-réseau qui a **h** bits d'hôte contient donc 2 puissance h adresses et **2 puissance h − 2 hôtes utilisables**.

<!-- section: address-classes | objectives: 2.1.1 -->
## Classes d'adresses

Avant 1993, IPv4 utilisait un adressage **par classes** (classful) : le premier octet fixait la classe et la taille du réseau.

| Classe | Premier octet | Masque par défaut | Usage |
| --- | --- | --- | --- |
| A | 1–126 | `/8` (`255.0.0.0`) | Très grands réseaux |
| B | 128–191 | `/16` (`255.255.0.0`) | Réseaux moyens |
| C | 192–223 | `/24` (`255.255.255.0`) | Petits réseaux |
| D | 224–239 | Aucun | Multidiffusion (multicast) |
| E | 240–255 | Aucun | Réservée (expérimentale) |

`0` et `127` en premier octet ne sont pas des réseaux de classe A pour des hôtes : `127.0.0.0/8` est le **bouclage** (loopback ; `127.0.0.1` désigne l'hôte lui-même).

Aujourd'hui l'adressage est **sans classes** (CIDR) : toute longueur de préfixe est permise, et `10.20.30.0/24` est un sous-réseau valide même si `10` relève de la « classe A ». L'examen emploie encore les classes comme vocabulaire, par exemple « un réseau privé de classe C » pour `192.168.1.0/24`.

> **Piège d'examen.** La classe ne donne pas le masque d'un réseau réel : lisez toujours le masque ou le préfixe configuré. `172.16.5.10/24` est un sous-réseau /24, quoi qu'en dise son premier octet de classe B.

<!-- section: public-private | objectives: 2.1.1 -->
## Adresses publiques, privées et spéciales

Les **adresses publiques** sont uniques sur Internet, attribuées par les registres régionaux et les fournisseurs d'accès, et routées sur Internet. Les **adresses privées** (RFC 1918) peuvent être réutilisées dans chaque organisation et ne sont **jamais routées sur Internet** :

| Bloc privé | Plage | Classe correspondante |
| --- | --- | --- |
| `10.0.0.0/8` | `10.0.0.0` à `10.255.255.255` | A |
| `172.16.0.0/12` | `172.16.0.0` à `172.31.255.255` | B |
| `192.168.0.0/16` | `192.168.0.0` à `192.168.255.255` | C |

Autres plages que vous rencontrerez :

| Plage | Signification |
| --- | --- |
| `127.0.0.0/8` | Bouclage : le trafic reste dans l'hôte |
| `169.254.0.0/16` | Lien local (**APIPA**) : le client n'a trouvé aucun serveur DHCP et s'est attribué une adresse |
| `100.64.0.0/10` | Espace d'adressage partagé utilisé par les opérateurs pour la NAT à grande échelle (carrier-grade NAT) ; ni privé ni public |
| `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` | Réservées à la documentation et aux exemples |

Une adresse APIPA est un symptôme, pas une configuration (extrait de la sortie d'`ipconfig` ; les lignes IPv6 sont omises) :

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . :
   Autoconfiguration IPv4 Address. . : 169.254.83.12
   Subnet Mask . . . . . . . . . . . : 255.255.0.0
   Default Gateway . . . . . . . . . :
```

Cet ordinateur portable ne peut parler qu'aux autres hôtes APIPA de son lien : vérifiez le câble ou l'association Wi-Fi, le VLAN du port et le serveur DHCP.

> **Piège d'examen.** `172.32.0.1` et `192.169.1.1` sont **publiques** : le bloc privé de classe B s'arrête à `172.31.255.255`, et le bloc de classe C se limite à `192.168.x.x`. `169.254.x.x` ne relève pas non plus de la RFC 1918 : c'est APIPA.

<!-- section: nat | objectives: 2.1.1 -->
## Concepts de NAT

Les adresses privées ne peuvent pas circuler sur Internet : le routeur ou le pare-feu de périphérie effectue donc une **traduction d'adresses réseau (NAT)**. Il remplace l'adresse source privée par une adresse publique à la sortie, conserve une table de traduction et réécrit les réponses en sens inverse.

| Type | Traduction | Usage typique |
| --- | --- | --- |
| **NAT statique** | Une adresse privée vers une adresse publique, de façon permanente | Un serveur qui doit être joignable depuis Internet |
| **NAT dynamique** | Des adresses privées vers un pool d'adresses publiques, au premier arrivé | Rare aujourd'hui |
| **PAT** (Port Address Translation, surcharge NAT ou overload) | De nombreuses adresses privées vers **une seule** adresse publique, distinguées par les numéros de port source | Tous les routeurs domestiques et la plupart des bureaux |
| **Redirection de port** (port forwarding) | Une adresse et un port publics vers un hôte et un port internes ; le port interne peut différer du port public | Publier un service derrière un routeur domestique |

Cisco nomme les adresses du point de vue du réseau interne : l'adresse **inside local** est l'adresse attribuée à l'hôte interne (en général privée) ; l'adresse **inside global** est l'adresse publique qui le représente à l'extérieur. **Outside local** et **outside global** décrivent l'hôte distant ; quand le routeur ne traduit aucune adresse externe, le cas habituel, l'adresse outside local est identique à l'adresse outside global.

Conséquences pour un technicien :

- Avec la PAT, les connexions **ouvertes depuis l'extérieur** ne trouvent aucune entrée dans la table et échouent, sauf si une redirection de port ou une NAT statique est configurée.
- Un appareil qui affiche une adresse privée dans `ipconfig` apparaît sur Internet avec l'adresse **publique** du routeur : les sites « quelle est mon IP » montrent l'adresse inside global.
- Les opérateurs à court d'adresses IPv4 ajoutent un niveau de NAT supplémentaire (carrier-grade NAT, `100.64.0.0/10`) : le routeur du client n'a alors aucune adresse publique, et la redirection de port depuis Internet ne fonctionne pas.
- IPv6 dispose de suffisamment d'adresses pour que la NAT ne soit pas nécessaire afin d'en économiser.

<!-- section: subnet-masks | objectives: 2.2.1 -->
## Masques de sous-réseau et notation avec barre oblique

| Préfixe | Masque | Adresses | Hôtes utilisables |
| --- | --- | --- | --- |
| `/8` | `255.0.0.0` | 16 777 216 | 16 777 214 |
| `/16` | `255.255.0.0` | 65 536 | 65 534 |
| `/20` | `255.255.240.0` | 4 096 | 4 094 |
| `/23` | `255.255.254.0` | 512 | 510 |
| `/24` | `255.255.255.0` | 256 | 254 |
| `/25` | `255.255.255.128` | 128 | 126 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/27` | `255.255.255.224` | 32 | 30 |
| `/28` | `255.255.255.240` | 16 | 14 |
| `/29` | `255.255.255.248` | 8 | 6 |
| `/30` | `255.255.255.252` | 4 | 2 |

**Trouver le sous-réseau d'une adresse.** Dans l'octet où le masque ne vaut ni 255 ni 0, soustrayez la valeur du masque de 256 pour obtenir la **taille de bloc** ; les sous-réseaux commencent à ses multiples.

- `192.168.10.77/26` : masque `255.255.255.192`, bloc 256 − 192 = 64. Les sous-réseaux commencent à .0, .64, .128, .192, et 77 se situe entre 64 et 127. Réseau `192.168.10.64`, diffusion `192.168.10.127`, hôtes `.65` à `.126` (62 hôtes).
- `172.16.5.200/20` : masque `255.255.240.0`, bloc de 16 dans le troisième octet. 5 se situe entre 0 et 15. Réseau `172.16.0.0`, diffusion `172.16.15.255`, hôtes `172.16.0.1` à `172.16.15.254` (4 094 hôtes).
- `10.1.1.10/30` : bloc de 4 ; 10 se situe entre 8 et 11. Réseau `10.1.1.8`, diffusion `10.1.1.11`, hôtes `.9` et `.10` : la liaison point à point classique entre deux routeurs.

Un **calculateur de sous-réseau** (Subnet Calculator, site web ou application) fait ce calcul : saisissez l'adresse et le masque ou le préfixe, il renvoie l'adresse de réseau, l'adresse de diffusion, le premier et le dernier hôte utilisables et le nombre d'hôtes. Servez-vous-en au travail pour vérifier votre résultat, mais l'examen attend que vous traitiez les masques simples à la main.

**Même sous-réseau ou non ?** Deux hôtes ne communiquent directement que s'ils sont dans le même sous-réseau ; sinon, ils passent par la **passerelle par défaut**. Les hôtes `192.168.1.100/25` et `192.168.1.130/25` sont dans des sous-réseaux **différents** (`.0` à `.127` et `.128` à `.255`) : il leur faut un routeur, même s'ils sont branchés sur le même commutateur.

Un extrait d'`ipconfig` sur un hôte du sous-réseau `.64/26` :

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . : example.com
   IPv4 Address. . . . . . . . . . . : 192.168.10.77
   Subnet Mask . . . . . . . . . . . : 255.255.255.192
   Default Gateway . . . . . . . . . : 192.168.10.65
```

La passerelle `192.168.10.65` est dans le sous-réseau de l'hôte (`.64/26`) : la configuration est cohérente. Une passerelle `192.168.10.1` avec ce masque serait hors du sous-réseau : le réglage est faux, car une passerelle par défaut doit se trouver dans le sous-réseau de l'hôte. Les destinations distantes échouent alors en général, mais le symptôme exact dépend du système d'exploitation, et un routeur qui répond aux requêtes ARP pour d'autres adresses (proxy ARP) peut masquer l'erreur.

> **Piège d'examen.** Les hôtes utilisables valent 2 puissance h **moins 2** : un `/28` donne 14 hôtes, pas 16. Les adresses de réseau et de diffusion ne peuvent jamais être attribuées à un hôte.

<!-- section: broadcast-domain | objectives: 2.2.1 -->
## Domaines de diffusion

Une **diffusion** (broadcast) est une trame ou un paquet destiné à tous les hôtes du réseau local : l'adresse MAC de destination est `ff:ff:ff:ff:ff:ff`, et la destination IPv4 est `255.255.255.255` (diffusion limitée) ou l'adresse de diffusion du sous-réseau. DHCP Discover et les requêtes ARP sont des diffusions.

Un **domaine de diffusion** est l'ensemble des appareils qui reçoivent les diffusions les uns des autres.

| Appareil | Effet sur les diffusions |
| --- | --- |
| Concentrateur (hub), point d'accès, commutateur de couche 2 (même VLAN) | Les transmet sur tous les ports : un seul domaine de diffusion |
| VLAN | Chaque VLAN est un domaine de diffusion distinct, en général un sous-réseau |
| Routeur, commutateur de couche 3 qui route entre les VLAN | Ne transmet **pas** les diffusions : chaque interface forme son propre domaine de diffusion |

Des sous-réseaux plus petits donnent des domaines de diffusion plus petits : moins de trafic de diffusion pour chaque hôte et une zone plus réduite touchée par un problème. C'est aussi pourquoi un serveur DHCP situé sur un autre sous-réseau a besoin d'un agent de relais : la diffusion Discover du client s'arrête au routeur.

> **Conseil d'examen.** Comptez les domaines de diffusion en comptant les **interfaces de routeur utilisées et les VLAN**, pas les commutateurs. Trois commutateurs dans un même VLAN derrière une seule interface de routeur forment un seul domaine de diffusion.

<!-- section: key-points -->
## Points clés

- IPv4 : 32 bits ; le masque ou le `/préfixe` sépare les bits de réseau et d'hôte ; hôtes utilisables = 2 puissance h − 2.
- Classes A (1–126, /8), B (128–191, /16), C (192–223, /24), D multidiffusion, E réservée ; les réseaux réels sont sans classes : lisez le masque configuré.
- RFC 1918 : `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` ; bouclage `127.0.0.0/8` ; APIPA `169.254.0.0/16` signifie aucun bail DHCP.
- La NAT associe adresses privées et publiques ; la PAT partage une adresse publique grâce aux ports ; l'accès entrant exige une redirection de port ou une NAT statique.
- Taille de bloc = 256 − octet du masque ; trouvez réseau, diffusion et plage d'hôtes ; un calculateur de sous-réseau vérifie le résultat.
- Les commutateurs et les VLAN délimitent les domaines de diffusion en couche 2 ; les routeurs arrêtent les diffusions.
