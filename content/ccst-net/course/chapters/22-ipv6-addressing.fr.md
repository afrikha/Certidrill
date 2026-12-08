IPv6 remplace l'adresse IPv4 de 32 bits par une adresse de 128 bits, et tous les systèmes d'exploitation actuels l'activent par défaut : un technicien voit donc des adresses IPv6 dans chaque sortie d'`ipconfig`. L'examen vous demande de lire et d'abréger une adresse IPv6, de comprendre ce que sont un préfixe et une longueur de préfixe, et de reconnaître les types d'adresses : monodiffusion globale (global unicast), lien local (link-local), locale unique (unique local), multidiffusion (multicast), anycast, bouclage et non spécifiée.

<!-- section: ipv6-format | objectives: 2.3.1 -->
## Format d'une adresse IPv6

Une adresse IPv6 compte **128 bits**, écrits sous forme de **huit groupes de quatre chiffres hexadécimaux** (0–9, a–f) séparés par des deux-points. Chaque groupe (parfois appelé hextet) fait 16 bits.

`2001:0db8:0000:0000:0000:ff00:0042:8329`

Deux règles permettent de l'abréger :

1. Les **zéros de tête** d'un groupe peuvent être supprimés : `0db8` devient `db8`, `0042` devient `42`, `0000` devient `0`.
2. **Une** suite de groupes consécutifs entièrement nuls peut être remplacée par `::`. Ce symbole ne peut apparaître **qu'une seule fois** dans une adresse, sinon on ne pourrait pas retrouver la longueur de chaque suite.

| Adresse complète | Abrégée |
| --- | --- |
| `2001:0db8:0000:0000:0000:ff00:0042:8329` | `2001:db8::ff00:42:8329` |
| `2001:0db8:0a0b:0000:0000:0000:0000:0001` | `2001:db8:a0b::1` |
| `fe80:0000:0000:0000:0000:0000:0000:0001` | `fe80::1` |
| `0000:0000:0000:0000:0000:0000:0000:0001` | `::1` |

L'usage actuel écrit les lettres en minuscules et place `::` sur la plus longue suite de groupes nuls.

> **Piège d'examen.** Seuls les zéros **de tête** peuvent être supprimés. `2001:db8:a0b0::1` et `2001:db8:a0b::1` sont deux adresses différentes. Une adresse qui contient deux `::`, comme `2001:db8::1::5`, est invalide.

<!-- section: prefixes | objectives: 2.3.1 -->
## Préfixes et longueur de préfixe

IPv6 n'a pas de masque de sous-réseau en décimal pointé : la partie réseau s'indique toujours par une **longueur de préfixe**, en notation avec barre oblique, comme le CIDR en IPv4. `2001:db8:acad:10::25/64` signifie que les 64 premiers bits (`2001:db8:acad:10`) forment le préfixe et que les 64 derniers bits (`::25`) identifient l'interface. Le sous-réseau lui-même s'écrit `2001:db8:acad:10::/64`.

Une adresse de monodiffusion globale comporte en général trois parties :

| Partie | Taille habituelle | Qui la fixe |
| --- | --- | --- |
| Préfixe de routage global | 48 bits (un `/48` pour un site) | Le fournisseur d'accès ou le registre |
| Identifiant de sous-réseau | 16 bits | L'organisation, une valeur par sous-réseau (VLAN) |
| Identifiant d'interface | 64 bits | L'hôte (automatiquement) ou l'administrateur |

Tailles à connaître :

- Un **`/64`** est la taille standard d'un sous-réseau local (un VLAN) : la configuration automatique des adresses (SLAAC) exige un identifiant d'interface de 64 bits. Il contient 2 puissance 64 adresses ; personne ne compte d'« hôtes utilisables » en IPv6.
- Un site qui reçoit un **`/48`** peut créer 2 puissance 16 = **65 536** sous-réseaux `/64`. Un domicile qui reçoit un `/56` peut en créer **256**. La RFC 6177 ne recommande plus un `/48` comme taille unique par défaut pour tous les sites et suggère des blocs plus petits, comme un `/56`, pour les domiciles.
- Chaque bit déplacé vers la droite divise la taille par deux : un `/63` contient deux sous-réseaux `/64`.

**Comment les hôtes obtiennent une adresse.** Chaque interface IPv6 crée d'elle-même une adresse **de lien local**. Un routeur du lien envoie des **annonces de routeur** (Router Advertisements) qui contiennent le préfixe du sous-réseau ; les hôtes construisent alors eux-mêmes une adresse globale (**SLAAC** : Stateless Address Autoconfiguration), en obtiennent une d'un serveur **DHCPv6**, ou en reçoivent une configurée manuellement. L'identifiant d'interface est soit dérivé de l'adresse MAC (EUI-64), soit aléatoire ; les systèmes d'exploitation actuels utilisent des identifiants aléatoires et temporaires pour protéger la vie privée.

<!-- section: address-types | objectives: 2.3.1 -->
## Types d'adresses

IPv6 a trois sortes d'adresses : **monodiffusion** (unicast, une interface), **multidiffusion** (multicast, un groupe d'interfaces) et **anycast** (la plus proche de plusieurs interfaces). Il n'y a **pas de diffusion (broadcast)** en IPv6 : la multidiffusion remplit ce rôle.

| Type | Préfixe | Comment la reconnaître | Usage |
| --- | --- | --- | --- |
| **Monodiffusion globale** (global unicast) | `2000::/3` | Commence par `2` ou `3` (sauf les blocs de documentation ci-dessous) | Routable sur Internet, comme une adresse IPv4 publique |
| **Lien local** (link-local) | `fe80::/10` | Commence par `fe80` | Automatique sur chaque interface IPv6 ; valable uniquement sur le lien local, jamais routée ; utilisée par la découverte des voisins et comme adresse de passerelle par défaut |
| **Locale unique** (ULA) | `fc00::/7` | Commence par `fd` en pratique | Usage interne, non routée sur Internet, comme la RFC 1918 en IPv4 |
| **Multidiffusion** (multicast) | `ff00::/8` | Commence par `ff` | Un vers plusieurs : `ff02::1` tous les nœuds du lien, `ff02::2` tous les routeurs du lien |
| **Anycast** | Prise dans l'espace de monodiffusion | Ressemble à une adresse de monodiffusion | La même adresse sur plusieurs appareils ; le trafic va au plus proche |
| **Bouclage** (loopback) | `::1/128` | `::1` | L'hôte lui-même, comme `127.0.0.1` |
| **Non spécifiée** (unspecified) | `::/128` | `::` | « Pas encore d'adresse », utilisée comme source avant l'attribution d'une adresse |

`2001:db8::/32` est réservé à la **documentation** : il figure dans les exemples, jamais sur un réseau réel. Depuis 2024, la RFC 9637 réserve aussi `3fff::/20` à la documentation ; les deux blocs sont dans la plage `2000::/3` mais ne sont jamais routés sur Internet.

> **Piège d'examen.** Un client qui n'a qu'une adresse `fe80::` exécute IPv6 mais n'a **aucune connectivité globale** : les adresses de lien local sont créées automatiquement et ne franchissent jamais un routeur. N'avoir **que** le lien local revient à n'avoir qu'une adresse APIPA en IPv4, mais en avoir une **en plus** d'une adresse globale est normal.

<!-- section: reading-ipv6 | objectives: 2.3.1 -->
## Lire IPv6 sur un client

Un extrait d'`ipconfig` sur un portable en double pile (la ligne de la passerelle IPv4 par défaut est omise) :

```text
C:\> ipconfig

Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . : example.com
   IPv6 Address. . . . . . . . . . . : 2001:db8:acad:10::25
   Temporary IPv6 Address. . . . . . : 2001:db8:acad:10:5d1c:9a2e:71b0:4f3c
   Link-local IPv6 Address . . . . . : fe80::5d1c:9a2e:71b0:4f3c%12
   IPv4 Address. . . . . . . . . . . : 192.168.10.77
   Subnet Mask . . . . . . . . . . . : 255.255.255.192
   Default Gateway . . . . . . . . . : fe80::1%12
```

Comment la lire :

- L'hôte est en **double pile** (dual stack) : il a des paramètres IPv4 et IPv6 en même temps.
- `2001:db8:acad:10::25` est une adresse de monodiffusion globale du sous-réseau `2001:db8:acad:10::/64` ; l'adresse **temporaire** du même préfixe change régulièrement pour protéger la vie privée, et l'hôte peut la préférer pour les connexions qu'il ouvre (RFC 8981).
- L'adresse de lien local se termine par `%12` : l'**index de zone**, le numéro de l'interface, nécessaire parce que chaque interface a une adresse `fe80::`.
- La passerelle par défaut IPv6 est l'adresse **de lien local** du routeur (`fe80::1`), ce qui est normal : les hôtes l'apprennent par les annonces de routeur.

| IPv4 | Équivalent IPv6 |
| --- | --- |
| 32 bits, décimal pointé | 128 bits, groupes hexadécimaux |
| Masque ou `/préfixe` | `/préfixe` uniquement, `/64` pour un réseau local |
| Adresse publique | Monodiffusion globale (`2000::/3`) |
| Privée (RFC 1918) | Locale unique (`fc00::/7`) |
| APIPA `169.254.0.0/16` | Lien local `fe80::/10` (toujours présente) |
| Bouclage `127.0.0.1` | `::1` |
| Diffusion | Multidiffusion (`ff02::1`) |
| ARP | Découverte des voisins (Neighbor Discovery, ICMPv6) |
| NAT pour économiser des adresses | Inutile : assez d'adresses globales |

> **Conseil d'examen.** Pour classer rapidement une adresse IPv6, lisez ses premiers chiffres : `2` ou `3` monodiffusion globale (sauf dans un bloc de documentation, `2001:db8::/32` ou `3fff::/20`), `fe80` lien local, `fd` locale unique, `ff` multidiffusion, `::1` bouclage.

<!-- section: key-points -->
## Points clés

- 128 bits, huit groupes de quatre chiffres hexadécimaux ; supprimez les zéros de tête ; `::` remplace une seule suite de groupes nuls, une seule fois.
- La longueur de préfixe s'écrit toujours avec une barre oblique ; un sous-réseau local est un `/64` (identifiant d'interface de 64 bits) ; un `/48` donne 65 536 sous-réseaux `/64`.
- Monodiffusion globale `2000::/3`, lien local `fe80::/10` (automatique, non routée), locale unique `fc00::/7` (`fd` en pratique), multidiffusion `ff00::/8`, bouclage `::1`, non spécifiée `::`, documentation `2001:db8::/32` et `3fff::/20`.
- Pas de diffusion en IPv6 ; l'anycast livre au plus proche de plusieurs interfaces.
- Les hôtes obtiennent leurs adresses par SLAAC, DHCPv6 ou manuellement ; Windows affiche des adresses temporaires et un index de zone `%` sur les adresses de lien local.
