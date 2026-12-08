Les adresses décident de qui peut joindre quoi : règles de pare-feu, ACL, journaux et investigations reposent sur elles. L'examen vous demande de lire les adresses IPv4, IPv6 et MAC avec un regard de sécurité, de dimensionner une plage en notation CIDR, d'expliquer pourquoi on segmente un réseau, ce que la NAT cache et ne protège pas, et ce qui distingue réseaux publics et privés.

<!-- section: ip-addresses | objectives: 2.2.1 -->
## Adresses IPv4 et IPv6

Une adresse **IPv4** compte 32 bits, écrits en décimal pointé (`192.0.2.10`) ; une adresse **IPv6** compte 128 bits, écrits en groupes hexadécimaux (`2001:db8:10::25`). Les contrôles de sécurité (ACL, règles de pare-feu, listes d'autorisation) et les journaux identifient les hôtes par ces adresses, avec deux conséquences :

- Une adresse source peut être **usurpée** : une adresse seule est une preuve d'identité faible.
- Les adresses attribuées par DHCP changent : pour attribuer un événement à un appareil, rapprochez l'**horodatage** du journal du bail DHCP ou du journal NAT.

| Plage | Signification | Remarque de sécurité |
| --- | --- | --- |
| `127.0.0.0/8`, `::1` | Bouclage (loopback) | Le trafic ne quitte jamais l'hôte |
| `169.254.0.0/16` | Lien local IPv4 (APIPA) | Le client n'a trouvé aucun serveur DHCP : vérifiez DHCP, ou une attaque par épuisement |
| `fe80::/10` | Lien local IPv6 | Présente sur chaque interface IPv6, même si personne n'a configuré IPv6 |
| `fc00::/7` | Adresses locales uniques IPv6 | Usage privé, non routées sur Internet |
| `2000::/3` | Monodiffusion globale IPv6 | Joignable depuis Internet sauf si un pare-feu la bloque |

IPv6 apporte des points spécifiques :

- Il n'y a en général **pas de NAT** en IPv6 : chaque appareil peut avoir une adresse routable mondialement, c'est donc la politique du **pare-feu**, et non la traduction d'adresses, qui décide de ce qui est joignable.
- Un identifiant d'interface dérivé de l'adresse MAC permet de suivre un appareil d'un réseau à l'autre ; les systèmes d'exploitation actuels utilisent plutôt des identifiants **aléatoires ou temporaires**.
- Les hôtes apprennent leur passerelle par les **annonces de routeur** (Router Advertisements) : un routeur non autorisé peut s'annoncer. Les commutateurs les filtrent avec **RA Guard**.
- Les systèmes d'exploitation activent IPv6 par défaut. Sur un réseau **double pile** (dual stack), le trafic IPv6 doit être filtré et surveillé aussi strictement qu'IPv4, sinon il devient un chemin qui contourne les contrôles.

> **Piège d'examen.** Un hôte avec une adresse `169.254.x.x` n'a pas reçu de bail DHCP ; ce n'est ni une adresse publique ni une adresse d'attaquant. Une adresse `fe80::` sur un client est normale et ne signifie pas qu'IPv6 a été déployé.

<!-- section: mac-addresses | objectives: 2.2.2 -->
## Adresses MAC

Une **adresse MAC** est l'adresse matérielle de 48 bits d'une interface réseau, écrite `00-1a-2b-3c-4d-5e` (Windows) ou `00:1a:2b:3c:4d:5e`. Dans une adresse attribuée par le fabricant, les 24 premiers bits (l'**OUI**) identifient le fabricant ; une adresse aléatoire ne l'identifie pas.

- Elle ne sert que sur le **segment local** : les routeurs réécrivent la trame, si bien qu'un serveur ne voit jamais l'adresse MAC d'un client distant.
- Elle se **modifie facilement par logiciel** : ce n'est pas une preuve d'identité (filtrage MAC, listes d'accès fondées sur la MAC).
- Les téléphones et ordinateurs portables utilisent des **adresses MAC aléatoires (privées)** en Wi-Fi, ce qui protège la vie privée des utilisateurs mais casse les inventaires et les filtres fondés sur les adresses MAC.
- **Inondation MAC (MAC flooding)** : un attaquant envoie des trames depuis des milliers de fausses adresses MAC pour remplir la table d'adresses MAC du commutateur, qui diffuse alors les trames sur tous les ports du VLAN, et l'attaquant voit le trafic des autres. **Port security** limite le nombre d'adresses MAC sur un port d'accès.

<!-- section: cidr | objectives: 2.2.4 -->
## Notation CIDR

La notation **CIDR** écrit un réseau sous la forme d'une adresse suivie de `/` et de la **longueur de préfixe** : le nombre de bits qui identifient le réseau. Le reste identifie les hôtes : un bloc IPv4 `/n` contient 2 puissance (32 − n) adresses ; la première est l'adresse du réseau et la dernière l'adresse de diffusion.

| Préfixe | Masque | Adresses | Hôtes utilisables |
| --- | --- | --- | --- |
| `/8` | `255.0.0.0` | 16 777 216 | 16 777 214 |
| `/16` | `255.255.0.0` | 65 536 | 65 534 |
| `/24` | `255.255.255.0` | 256 | 254 |
| `/26` | `255.255.255.192` | 64 | 62 |
| `/28` | `255.255.255.240` | 16 | 14 |
| `/30` | `255.255.255.252` | 4 | 2 |
| `/32` | `255.255.255.255` | 1 | Un seul hôte |

Exemple : `192.168.10.64/26` couvre `192.168.10.64` à `192.168.10.127` ; les hôtes utilisent `.65` à `.126`. Les réseaux locaux IPv6 utilisent des sous-réseaux `/64`.

Pourquoi c'est important pour la sécurité : une règle n'est pas plus précise que son préfixe. Autoriser `203.0.113.0/24` ouvre un service à 256 adresses alors qu'un seul hôte partenaire (`203.0.113.25/32`) en avait besoin, et `0.0.0.0/0` signifie **n'importe quelle** adresse IPv4.

<!-- section: segmentation | objectives: 2.2.3 -->
## Segmentation du réseau

La **segmentation** divise un réseau en zones plus petites (des sous-réseaux, en général un **VLAN** chacun) et contrôle le trafic entre elles avec des **ACL ou des pare-feu**. Elle applique le moindre privilège au réseau.

| Sans segmentation | Avec segmentation |
| --- | --- |
| Un ordinateur portable compromis atteint chaque serveur et chaque appareil | L'attaquant doit traverser un point de filtrage pour se déplacer latéralement |
| Les logiciels malveillants et les diffusions se propagent sur tout le réseau | Les incidents restent contenus dans une zone |
| Chaque système relève des règles de conformité les plus strictes | Les données sensibles (par exemple les cartes de paiement) se trouvent dans une petite zone auditée |

Zones typiques : utilisateurs, serveurs, administration, **Wi-Fi invités** (Internet uniquement), **objets connectés (IoT)** (caméras, imprimantes), voix, et une **DMZ** pour les serveurs publics. La **microsegmentation** va plus loin et filtre le trafic entre charges de travail individuelles. L'**isolement physique (air gap)**, sans aucune connexion réseau, en est la forme extrême, pour les systèmes les plus critiques.

> **Conseil d'examen.** Les VLAN séparent le trafic à la couche 2, mais la segmentation ne protège que si le trafic **entre** VLAN est filtré. Un routeur qui route tout entre les VLAN apporte peu de sécurité.

<!-- section: nat | objectives: 2.2.5 -->
## NAT

La **traduction d'adresses réseau** (NAT) réécrit les adresses en bordure du réseau, en général pour que des hôtes à adresse privée utilisent l'adresse publique du routeur.

| Type | Traduction | Usage type |
| --- | --- | --- |
| **NAT statique** | Une adresse privée vers une adresse publique, en permanence | Un serveur qui doit être joignable depuis Internet |
| **NAT dynamique** | Des adresses privées vers un pool d'adresses publiques, au premier arrivé | Rare aujourd'hui |
| **PAT** (NAT overload) | De nombreuses adresses privées vers une seule adresse publique, distinguées par les numéros de port | Chaque routeur domestique ou de petit bureau |
| **Redirection de port (port forwarding)** | Une adresse et un port publics vers un hôte et un port internes | Publier un service depuis un routeur SoHo |

Cisco nomme les adresses **inside local** (l'adresse privée de l'hôte interne), **inside global** (son adresse publique après traduction), **outside local** et **outside global** (l'hôte distant) :

```text
R1# show ip nat translations
Pro Inside global      Inside local       Outside local      Outside global
tcp 203.0.113.5:1024   192.168.1.10:49812 198.51.100.20:443  198.51.100.20:443
tcp 203.0.113.5:1025   192.168.1.11:50120 198.51.100.20:443  198.51.100.20:443
```

Effets sur la sécurité :

- La NAT **cache l'adressage interne** et, avec la PAT, les connexions entrantes non sollicitées ne trouvent aucune traduction et sont donc rejetées. C'est un effet secondaire, **pas un pare-feu** : il n'y a ni inspection ni politique.
- **La redirection de port et la NAT statique exposent** un hôte interne à tout Internet. La NAT statique traduit l'adresse entière : chaque port de l'hôte est joignable si un pare-feu ne le filtre pas ; la redirection de port n'expose que le port redirigé. L'hôte doit être à jour et, idéalement, placé dans une DMZ.
- De nombreux utilisateurs partagent une même adresse publique : pour savoir qui a fait quoi, il faut les **journaux de traduction NAT** avec horodatage et ports.

> **Piège d'examen.** « Nous utilisons la NAT, nous n'avons donc pas besoin de pare-feu » est faux. La NAT n'inspecte pas le trafic, n'arrête pas les connexions sortantes d'un logiciel malveillant et n'existe pas pour la plupart du trafic IPv6.

<!-- section: public-private | objectives: 2.2.6 -->
## Réseaux publics et réseaux privés

**Adresses publiques et privées.** Les adresses publiques sont uniques sur Internet et y sont routables. Les adresses privées (RFC 1918) peuvent être réutilisées dans chaque organisation et **ne sont pas routées sur Internet** ; pour joindre Internet, il faut la NAT.

| Bloc IPv4 privé | Plage |
| --- | --- |
| `10.0.0.0/8` | `10.0.0.0` à `10.255.255.255` |
| `172.16.0.0/12` | `172.16.0.0` à `172.31.255.255` |
| `192.168.0.0/16` | `192.168.0.0` à `192.168.255.255` |

`172.32.0.1` est une adresse publique. Une adresse source privée qui arrive depuis Internet est usurpée : les filtres de bordure la rejettent.

**Réseaux de confiance et réseaux non fiables.** Un réseau privé (domicile, bureau) est géré et bénéficie d'un certain niveau de confiance ; un réseau public (Wi-Fi d'hôtel, d'aéroport, de café) non : d'autres utilisateurs peuvent capturer le trafic ou installer un faux point d'accès. Sur un réseau public, utilisez un **VPN**, uniquement HTTPS, et désactivez le partage de fichiers. Windows l'applique avec les **profils réseau** : **Public** est le profil par défaut des réseaux non identifiés et le plus restrictif, **Privé** sert aux réseaux domestiques, **Domaine** s'applique automatiquement quand un contrôleur de domaine est joignable.

```powershell
Get-NetConnectionProfile
Set-NetConnectionProfile -InterfaceAlias "Wi-Fi" -NetworkCategory Public
```

<!-- section: key-points -->
## Points clés

- Les adresses IP identifient les hôtes dans les règles et les journaux mais peuvent être usurpées ; rapprochez les journaux DHCP et NAT par l'horodatage.
- `169.254.0.0/16` : pas de bail DHCP. `fe80::/10` : lien local IPv6. IPv6 n'a pas de NAT : le pare-feu décide de ce qui est joignable ; surveillez les annonces de routeur non autorisées et la double pile.
- Les adresses MAC restent sur le segment local, se modifient facilement et sont souvent aléatoires ; port security limite l'inondation MAC.
- CIDR `/n` : 2 puissance (32 − n) adresses ; `/32` désigne un seul hôte, `0.0.0.0/0` n'importe lequel.
- La segmentation (des VLAN et un filtrage entre eux) limite les déplacements latéraux et le périmètre de conformité.
- La NAT et la PAT cachent les adresses mais ne sont pas un pare-feu ; la redirection de port expose un hôte.
- RFC 1918 : `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Wi-Fi public : VPN et profil Public de Windows.
