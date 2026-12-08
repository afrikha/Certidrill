Les commutateurs déplacent les trames à l'intérieur d'un réseau ; les routeurs déplacent les paquets entre les réseaux. Un technicien de support doit savoir auquel des deux appartient un problème : un hôte qui atteint ses voisins mais pas Internet oriente vers la passerelle par défaut, alors qu'un hôte qui n'atteint rien à son propre étage oriente vers le port du commutateur, son VLAN ou la table d'adresses MAC. L'examen teste ces décisions de base, pas les protocoles de routage ni la configuration des commutateurs.

<!-- section: local-remote | objectives: 4.4.1 -->
## Réseau local ou réseau distant

Avant d'envoyer un paquet, un hôte compare l'adresse de destination avec son propre réseau, à l'aide de son **masque de sous-réseau** :

| Destination | Ce que fait l'hôte | Adresse MAC de destination de la trame |
| --- | --- | --- |
| **Locale** : même réseau que l'hôte | Remet directement ; utilise ARP pour trouver l'adresse MAC de la destination | L'hôte de destination |
| **Distante** : tout autre réseau | Envoie le paquet à sa **passerelle par défaut** ; utilise ARP pour trouver l'adresse MAC de la passerelle | La passerelle par défaut |

Exemple : PC1 a l'adresse 192.168.10.25/24 et la passerelle 192.168.10.1.

- Vers 192.168.10.80 : même réseau 192.168.10.0/24, PC1 envoie donc la trame directement à cet hôte.
- Vers 192.168.20.15 ou 203.0.113.7 : autres réseaux, PC1 envoie donc la trame à 192.168.10.1, le routeur.

Le long du chemin, chaque routeur ouvre la trame, lit l'adresse IP de destination, choisit le saut suivant et construit une **nouvelle trame**. Les **adresses IP restent les mêmes** de bout en bout (sauf si le NAT les modifie en bordure) ; les **adresses MAC changent à chaque routeur**, car une trame ne traverse qu'une liaison.

> **Piège d'examen.** Un mauvais masque de sous-réseau fait mal juger à l'hôte ce qui est local ou distant. Avec un masque /16 au lieu de /24, PC1 croit que 192.168.20.15 est local, envoie des requêtes ARP auxquelles personne ne répond et n'utilise jamais sa passerelle pour cette adresse.

<!-- section: default-gateway | objectives: 4.4.1 -->
## La passerelle par défaut

La **passerelle par défaut** est l'adresse de l'interface du routeur (ou du commutateur de couche 3) sur le réseau de l'hôte. Elle doit être dans le **même sous-réseau** que l'hôte. L'hôte la reçoit du DHCP ou d'un paramètre statique.

| Symptôme sur l'hôte | Cause |
| --- | --- |
| Atteint les hôtes de son sous-réseau, rien au-delà | Pas de passerelle par défaut, ou une mauvaise |
| Passerelle réglée sur une adresse d'un autre sous-réseau | Faute de frappe dans un paramètre statique ou mauvaise option DHCP |
| Passerelle correcte mais ne répond pas au `ping` | Interface du routeur hors service, câblage, mauvais VLAN, ou ICMP filtré |
| Tous les hôtes du sous-réseau perdent Internet en même temps | La passerelle elle-même ou sa liaison amont, pas les hôtes |

Un routeur a lui aussi une passerelle par défaut : sa **route par défaut**, utilisée pour toute destination pour laquelle il n'a pas de route plus précise. `show ip route` l'appelle « Gateway of last resort » :

```text
R1# show ip route | begin Gateway
Gateway of last resort is 203.0.113.1 to network 0.0.0.0

S*    0.0.0.0/0 [1/0] via 203.0.113.1
      192.168.10.0/24 is variably subnetted, 2 subnets, 2 masks
C        192.168.10.0/24 is directly connected, GigabitEthernet0/0/1
L        192.168.10.1/32 is directly connected, GigabitEthernet0/0/1
      203.0.113.0/24 is variably subnetted, 2 subnets, 2 masks
C        203.0.113.0/30 is directly connected, GigabitEthernet0/0/0
L        203.0.113.2/32 is directly connected, GigabitEthernet0/0/0
```

`C` marque un réseau connecté à une interface de R1 (local pour le routeur), `L` l'adresse propre du routeur sur ce réseau, et `S*` la route statique par défaut vers l'opérateur en 203.0.113.1. Les hôtes de 192.168.10.0/24 utilisent 192.168.10.1 comme passerelle.

<!-- section: layer2-layer3-switches | objectives: 4.4.1 -->
## Commutateurs de couche 2 et de couche 3

| Équipement | Achemine selon | Entre VLAN | Place typique |
| --- | --- | --- | --- |
| **Commutateur de couche 2** | L'adresse MAC, dans un même VLAN | Non : il faut un routeur ou un commutateur de couche 3 | Couche d'accès, bureaux et téléphones |
| **Commutateur de couche 3** | L'adresse MAC dans un VLAN, l'adresse IP entre VLAN | Oui, à la vitesse du câble, par une interface routée par VLAN (SVI, interface virtuelle commutée) | Cœur ou distribution d'un campus, routage entre VLAN internes |
| **Routeur** | L'adresse IP | Oui | Bordure : liaisons Internet et WAN, NAT, VPN |

Sur un commutateur de couche 3, le routage doit être activé (`ip routing`) et chaque VLAN reçoit une SVI dont l'adresse sert de passerelle par défaut aux hôtes :

```text
SW1# show ip interface brief | include Vlan
Vlan1                  unassigned      YES unset  administratively down down
Vlan10                 192.168.10.1    YES manual up                    up
Vlan20                 192.168.20.1    YES manual up                    up
```

Les hôtes du VLAN 10 utilisent 192.168.10.1 comme passerelle, ceux du VLAN 20 utilisent 192.168.20.1. Un commutateur de couche 2 peut aussi avoir une adresse IP sur une interface VLAN, mais seulement pour être administré (SSH, supervision) : il ne route pas le trafic des utilisateurs.

> **Piège d'examen.** Un commutateur de couche 2 doté d'une adresse IP reste un commutateur de couche 2. Deux VLAN qu'il porte ne communiquent pas tant que le trafic ne passe pas par un routeur ou un commutateur de couche 3.

<!-- section: mac-address-table | objectives: 4.5.1 -->
## La table d'adresses MAC

Un commutateur construit seul sa **table d'adresses MAC** (aussi appelée table CAM) :

1. **Apprendre** : pour chaque trame reçue, il enregistre l'adresse MAC **source**, le port et le VLAN.
2. **Acheminer** : il cherche l'adresse MAC de **destination**. Adresse connue : la trame ne sort que par ce port. Adresse inconnue, diffusion (`ffff.ffff.ffff`) ou la plupart des multidiffusions : la trame est **inondée** sur tous les ports du même VLAN, sauf celui d'arrivée.
3. **Vieillir** : une entrée non rafraîchie est supprimée au bout du délai de vieillissement, **300 secondes** par défaut sur les commutateurs Catalyst.

Un ingénieur peut aussi ajouter des entrées **statiques**, qui ne vieillissent jamais.

```text
SW1# show mac address-table vlan 10
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
  10    0050.56aa.0101    DYNAMIC     Gi1/0/3
  10    0050.56aa.0102    DYNAMIC     Gi1/0/48
  10    0050.56aa.0103    DYNAMIC     Gi1/0/48
Total Mac Addresses for this criterion: 3
```

Une adresse sur Gi1/0/3 correspond à un appareil directement connecté. Plusieurs adresses sur Gi1/0/48 signifient que ce port mène à d'autres appareils : un autre commutateur, un point d'accès, ou un téléphone avec un PC derrière.

> **Piège d'examen.** La table d'adresses MAC (commutateur : adresse MAC → port) n'est pas la table ARP (hôte ou routeur : adresse IP → adresse MAC). Un commutateur inonde une trame destinée à une adresse inconnue ; il n'envoie pas de requête ARP pour elle.

<!-- section: mac-filtering | objectives: 4.5.1 -->
## Filtrage des adresses MAC

Le filtrage des adresses MAC autorise ou bloque des appareils selon leur adresse MAC :

| Où | Fonction | Comportement |
| --- | --- | --- |
| Port de commutateur Cisco | **Port security** (sécurité des ports) | Limite le nombre d'adresses MAC sur un port, éventuellement à des adresses listées ; désactivée par défaut ; une fois activée, les valeurs par défaut sont une adresse et **shutdown** en cas de violation (le port passe en err-disabled) |
| Routeur domestique ou point d'accès | Liste d'autorisation ou de blocage d'adresses MAC | Seuls les appareils listés peuvent se connecter, ou les appareils listés sont refusés |

Limites : une adresse MAC se copie facilement, le filtrage ne remplace donc ni WPA2/WPA3 ni 802.1X ; Apple recommande de le laisser désactivé sur les routeurs Wi-Fi. Les téléphones et portables qui utilisent des **adresses Wi-Fi privées (aléatoires)** ne correspondent plus à la liste. Un appareil déplacé sur un port qui n'autorise qu'une autre adresse déclenche une violation.

> **Conseil d'examen.** Un poste où l'utilisateur a branché un petit commutateur ou un second ordinateur, et dont le port s'est éteint (voyant éteint, `err-disabled`), oriente vers la sécurité des ports, pas vers un câble défectueux.

<!-- section: vlans | objectives: 4.5.1 -->
## VLAN

Un **VLAN** découpe un commutateur physique en réseaux logiques séparés. Chaque VLAN est **son propre domaine de diffusion** et en général son propre sous-réseau IP : une diffusion dans le VLAN 10 n'atteint jamais le VLAN 20, et le trafic entre eux doit être routé.

| Terme | Signification |
| --- | --- |
| **VLAN 1** | VLAN par défaut : chaque port en fait partie tant qu'il n'est pas affecté ailleurs |
| Identifiants de VLAN | Plage normale 1–1005 (1002–1005 réservés), plage étendue 1006–4094 |
| **Port d'accès** | Porte un seul VLAN, pour un terminal |
| **Port trunk** | Porte plusieurs VLAN entre commutateurs, routeurs ou points d'accès, avec une étiquette IEEE 802.1Q qui indique le VLAN de chaque trame |
| VLAN voix | Second VLAN sur un port d'accès, pour un téléphone IP, tandis que le PC branché derrière reste dans le VLAN de données |

Usages typiques : séparer le personnel, les invités, les téléphones, les imprimantes et les appareils IoT pour que chaque groupe ait son propre adressage et ses propres règles de sécurité, et pour limiter la taille des diffusions.

```text
SW1# show interfaces status
Port         Name               Status       Vlan       Duplex  Speed Type
Gi1/0/1      PC-Accounting      connected    10         a-full a-1000 10/100/1000BaseTX
Gi1/0/2      Printer-2F         notconnect   10           auto   auto 10/100/1000BaseTX
Gi1/0/5      Guest-Kiosk        connected    30         a-full  a-100 10/100/1000BaseTX
```

La colonne `Vlan` indique le VLAN de chaque port d'accès (`trunk` pour un trunk). Un ordinateur déplacé sur le port invités Gi1/0/5 reçoit une adresse invité et perd l'accès aux serveurs internes : le câble est bon, c'est le VLAN qui diffère.

<!-- section: key-points -->
## Points clés

- L'hôte compare la destination avec son propre réseau (masque) : locale = ARP vers la destination ; distante = trame vers la passerelle par défaut.
- Les adresses IP restent les mêmes de bout en bout ; les adresses MAC changent à chaque routeur.
- La passerelle par défaut est dans le sous-réseau de l'hôte ; sans elle, seul le trafic local fonctionne. La route par défaut d'un routeur est sa « Gateway of last resort ».
- Commutateur de couche 2 : achemine selon la MAC dans un VLAN. Commutateur de couche 3 : route aussi entre VLAN avec des SVI et `ip routing`. Routeur : bordure, WAN, NAT.
- Table MAC : apprendre la source, acheminer selon la destination, inonder les inconnues et les diffusions dans le VLAN, vieillissement 300 s par défaut.
- Filtrage MAC : port security sur les commutateurs (par défaut une adresse, shutdown), listes d'autorisation ou de blocage sur les routeurs domestiques ; facile à contourner, cassé par les adresses Wi-Fi privées.
- VLAN = domaine de diffusion ; VLAN 1 par défaut ; port d'accès = un VLAN, trunk 802.1Q = plusieurs ; le trafic entre VLAN doit être routé.
