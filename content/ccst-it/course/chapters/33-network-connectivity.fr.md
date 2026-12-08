« Je n'ai pas Internet » est le ticket le plus fréquent du support. L'examen attend de vous que vous lisiez la configuration IP d'un appareil, que vous repériez ce qui manque (une adresse fournie par DHCP, une adresse IPv6 globale, une passerelle par défaut, un serveur DNS, le bon SSID), que vous choisissiez la commande qui le prouve, et que vous sachiez quand la cause est un pare-feu et non le réseau.

<!-- section: wired-vs-wireless | objectives: 3.3.1 -->
## Réseau local filaire (LAN) ou sans fil (WLAN)

Un terminal accède au réseau de deux façons :

| | LAN filaire (Ethernet) | LAN sans fil (Wi-Fi) |
| --- | --- | --- |
| Support | Câble cuivre (RJ45) vers une prise murale ou un port de commutateur | Radio, par un point d'accès (AP) |
| Première vérification | Câble branché aux deux extrémités, **voyant de liaison** allumé sur la carte et sur le port du commutateur | Wi-Fi activé, mode avion désactivé, connexion au **bon SSID** |
| Pannes typiques | Câble abîmé, prise murale erronée ou désactivée, prise non brassée vers un commutateur | Signal faible (distance, murs), interférences, mauvais mot de passe, mauvais SSID, bande non prise en charge par la carte |
| Performances | Débit et latence stables | Support partagé : le débit baisse avec la distance et le nombre d'utilisateurs |
| Sécurité | Accès physique nécessaire | Le chiffrement (WPA2 ou WPA3) et le mot de passe du réseau ou les identifiants de l'utilisateur protègent l'accès |

Un portable peut être connecté aux deux à la fois. Son système d'exploitation privilégie alors une interface (en général la filaire) : un test fait « en Wi-Fi » peut en réalité passer par le câble. Quand un utilisateur dit que le réseau fonctionne à son bureau mais pas en salle de réunion, comparez les deux chemins : le problème se trouve sur celui qui échoue.

> **Conseil d'examen.** Commencez par la couche physique. Sur un PC filaire, l'absence de voyant de liaison désigne le câble, la prise murale ou le port du commutateur : aucune commande IP ne la corrigera. En Wi-Fi, confirmez le SSID et le signal avant tout.

<!-- section: dns | objectives: 3.3.2 -->
## Rôle du DNS

Le **Domain Name System (DNS)** traduit les noms qu'utilisent les personnes (`www.example.com`) en adresses IP qu'utilisent les appareils (`192.0.2.80` ou `2001:db8::80`). Le client interroge les **serveurs DNS** de sa configuration IP (reçus par DHCP ou saisis à la main) ; Windows conserve les réponses récentes dans un **cache du client DNS** local.

Le diagnostic classique :

| Test | Résultat | Conclusion |
| --- | --- | --- |
| `ping 192.0.2.80` | Réponses | La connectivité IP fonctionne |
| `ping www.example.com` | « could not find host » | La résolution de noms échoue : vérifiez les adresses des serveurs DNS, puis `nslookup` |
| `nslookup www.example.com` | Réponse du serveur DNS | Le DNS fonctionne ; examinez l'application, le proxy ou le pare-feu |

`ipconfig /flushdns` vide le cache du client DNS de Windows, utile quand un site a changé d'adresse et que le PC garde l'ancienne.

> **Piège d'examen.** Si un ping vers une adresse IP réussit mais qu'un ping vers le nom échoue, le chemin réseau est bon : la panne est dans la résolution de noms (serveur DNS injoignable, mauvaise adresse DNS, enregistrement manquant, cache périmé). Changer le câble ou renouveler la passerelle n'y fait rien.

<!-- section: dhcp-apipa | objectives: 3.3.3 -->
## DHCP et adresses auto-attribuées (APIPA)

Le **Dynamic Host Configuration Protocol (DHCP)** fournit automatiquement au client sa configuration IPv4 : **adresse IP, masque de sous-réseau, passerelle par défaut, serveurs DNS**, pour une durée limitée (un **bail**). L'échange compte quatre messages : Discover, Offer, Request, Acknowledge (DORA). Le serveur DHCP peut être un serveur dédié, le routeur ou la box du domicile.

Quand un client Windows réglé pour obtenir une adresse automatiquement ne reçoit **aucune réponse** d'un serveur DHCP, il s'attribue lui-même une adresse dans **169.254.0.0/16** (masque 255.255.0.0). Microsoft appelle ce mécanisme **Automatic Private IP Addressing (APIPA)** ; la norme (RFC 3927) parle d'adresse IPv4 link-local. Une telle adresse n'a pas de passerelle par défaut et ne fonctionne qu'avec les voisins du même lien : les routeurs ne la transmettent jamais.

```text
Ethernet adapter Ethernet:

   Connection-specific DNS Suffix  . :
   DHCP Enabled. . . . . . . . . . . : Yes
   Autoconfiguration Enabled . . . . : Yes
   Link-local IPv6 Address . . . . . : fe80::1c2d:3e4f:5a6b:7c8d%12(Preferred)
   Autoconfiguration IPv4 Address. . : 169.254.23.7(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.0.0
   Default Gateway . . . . . . . . . :
```

Que faire, dans l'ordre :

1. Vérifiez la liaison (câble, association Wi-Fi) : un client non connecté ne peut pas joindre le DHCP.
2. Demandez un nouveau bail : `ipconfig /release` puis `ipconfig /renew`.
3. Si d'autres utilisateurs du même réseau ont le même symptôme, le serveur DHCP (ou le relais vers lui) est en panne ou n'a plus d'adresses : **escaladez** vers l'équipe réseau en indiquant l'emplacement touché et l'heure.

> **Piège d'examen.** Une adresse `169.254.x.x` signifie « aucune réponse DHCP ». Ce n'est ni un problème DNS, ni une adresse publique, ni une attaque. Vider le cache DNS n'y change rien.

<!-- section: ipv6-dhcpv6 | objectives: 3.3.4 -->
## Adresses IPv6 et DHCPv6

Chaque interface IPv6 possède **toujours** une **adresse link-local** dans `fe80::/10`, créée par l'appareil lui-même dès qu'IPv6 est actif. Elle n'est valable que sur le lien local, comme APIPA, mais sa présence est normale. Pour joindre d'autres réseaux, l'appareil a aussi besoin d'une adresse **globale** (les adresses de monodiffusion globale utilisées aujourd'hui commencent par `2` ou `3`, dans `2000::/3`).

L'adresse globale dépend des **annonces de routeur** (Router Advertisements) du routeur local :

| L'annonce de routeur indique | Le client obtient son adresse globale par | Les autres paramètres (serveurs DNS) par |
| --- | --- | --- |
| Un préfixe pour l'autoconfiguration | **SLAAC** : il construit lui-même l'adresse à partir du préfixe annoncé | L'annonce, ou DHCPv6 sans état si l'indicateur **O** est positionné |
| Indicateur **M** positionné (géré) | Un serveur **DHCPv6** (avec état) | DHCPv6 |

`ipconfig /renew6` et `ipconfig /release6` agissent sur la configuration DHCPv6 des cartes réseau Windows.

Un client Linux qui n'affiche qu'une adresse link-local n'a pas d'adresse IPv6 globale :

```text
$ ip address show dev eth0
2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP group default qlen 1000
    link/ether 52:54:00:12:34:56 brd ff:ff:ff:ff:ff:ff
    inet 192.168.10.25/24 brd 192.168.10.255 scope global eth0
       valid_lft forever preferred_lft forever
    inet6 fe80::5054:ff:fe12:3456/64 scope link
       valid_lft forever preferred_lft forever
```

`scope link` signale l'adresse link-local ; une adresse IPv6 globale afficherait `scope global`. Ici IPv4 fonctionne, mais aucune annonce de routeur ni aucun serveur DHCPv6 n'a donné d'adresse IPv6 globale à l'hôte : il ne joindra les sites IPv6 qu'une fois ce point corrigé.

> **Piège d'examen.** Une adresse `fe80::` seule est l'équivalent IPv6 d'APIPA : l'appareil n'a pas obtenu d'adresse globale. Une adresse `fe80::` **à côté** d'une adresse globale est normale et ne constitue pas une panne.

<!-- section: ip-ranges | objectives: 3.3.5 -->
## Plages d'adresses IP : bon sous-réseau, publique ou privée

Deux appareils ne communiquent directement que s'ils sont dans le **même sous-réseau** : même partie réseau de l'adresse, donnée par le masque (ou le `/préfixe`). Avec un masque `/24` (255.255.255.0), les trois premiers nombres doivent être identiques.

| PC | Passerelle | Même sous-réseau ? |
| --- | --- | --- |
| `192.168.10.25/24` | `192.168.10.1` | Oui : `192.168.10` dans les deux |
| `192.168.11.25/24` | `192.168.10.1` | Non : le PC ne peut pas joindre sa passerelle (faute de frappe dans une adresse statique, ou mauvais réseau) |

Les adresses privées (RFC 1918) s'utilisent dans les entreprises et les domiciles et ne sont pas routées sur Internet ; un routeur fait de la **NAT** pour y accéder :

| Plage | Préfixe | Type |
| --- | --- | --- |
| `10.0.0.0` – `10.255.255.255` | `10.0.0.0/8` | Privée |
| `172.16.0.0` – `172.31.255.255` | `172.16.0.0/12` | Privée |
| `192.168.0.0` – `192.168.255.255` | `192.168.0.0/16` | Privée |
| `169.254.0.0` – `169.254.255.255` | `169.254.0.0/16` | Link-local (APIPA) |
| `127.0.0.0` – `127.255.255.255` | `127.0.0.0/8` | Bouclage (l'appareil lui-même) |
| Autres adresses de monodiffusion | | Publiques, routées sur Internet |

En IPv6 : `fe80::/10` link-local, `fc00::/7` adresses locales uniques (usage privé), `::1` bouclage, `2000::/3` globales.

> **Piège d'examen.** `172.32.0.1` est **publique** : le bloc privé s'arrête à `172.31.255.255`. Et `169.254.x.x` n'est pas une adresse privée distribuée par un serveur : elle est auto-attribuée.

<!-- section: default-gateway | objectives: 3.3.6 -->
## Passerelle par défaut

La **passerelle par défaut** est l'interface du routeur, dans le sous-réseau de l'appareil, à laquelle celui-ci envoie tout paquet destiné à un autre réseau (autres sites, Internet). Elle doit se trouver dans le même sous-réseau que l'appareil.

| Symptôme | Cause probable |
| --- | --- |
| L'imprimante et le serveur de fichiers du même sous-réseau fonctionnent ; rien à l'extérieur | Passerelle absente, erronée ou en panne |
| Champ de passerelle par défaut vide et adresse `169.254.x.x` | Aucune réponse DHCP (APIPA) |
| Le `ping` vers la passerelle échoue alors que la liaison est active | Mauvais sous-réseau, mauvais VLAN ou port, ou passerelle en panne |
| La passerelle répond, une IP publique répond, les noms échouent | DNS |

Testez dans l'ordre, du plus proche au plus lointain : l'adresse de bouclage (`ping 127.0.0.1`, la pile TCP/IP de l'appareil), la passerelle, une adresse au-delà, puis un nom.

> **Conseil d'examen.** « Accède aux ressources locales mais pas à Internet » désigne la passerelle par défaut ; « accède aux adresses Internet mais pas aux noms » désigne le DNS.

<!-- section: wlan-ssid | objectives: 3.3.7 -->
## SSID du WLAN

Le **Service Set Identifier (SSID)** est le nom d'un réseau sans fil (32 octets au plus). Les points utiles au support :

- Les bureaux diffusent souvent plusieurs SSID sur les mêmes points d'accès : par exemple un SSID **d'entreprise** (appareils de l'entreprise, connexion avec le compte de l'utilisateur ou un certificat) et un SSID **invité** (Internet seulement, isolé des ressources internes). Un utilisateur connecté au SSID invité ne joint ni le serveur de fichiers ni l'intranet : c'est voulu, ce n'est pas une panne.
- Un **SSID masqué** n'est pas diffusé : l'utilisateur doit saisir son nom exact (sensible à la casse) pour le rejoindre. Masquer le nom n'est pas une mesure de sécurité.
- Les appareils mémorisent les réseaux et s'y connectent automatiquement. Un réseau enregistré avec un ancien mot de passe échoue en boucle : **oubliez** le réseau, puis reconnectez-vous avec les nouveaux identifiants.
- Le même SSID peut être proposé en 2,4 GHz et en 5 GHz (et en 6 GHz à partir du Wi-Fi 6E). La bande 2,4 GHz porte plus loin ; les bandes 5 et 6 GHz sont plus rapides mais de portée plus courte. Une carte ancienne peut ne pas voir un réseau proposé uniquement en 5 ou 6 GHz.

> **Piège d'examen.** Une application interne qui échoue « seulement en Wi-Fi » pour un utilisateur relève souvent d'un mauvais SSID : vérifiez si l'appareil a rejoint le réseau invité avant d'ouvrir un ticket pour l'équipe réseau.

<!-- section: addressing-commands | objectives: 3.3.8 -->
## Commandes qui affichent la configuration IP

| Plateforme | Commande | Affiche |
| --- | --- | --- |
| Windows | `ipconfig` | Adresses IPv4 et IPv6, masque, passerelle par défaut de chaque carte |
| Windows | `ipconfig /all` | Configuration complète : adresse MAC (physique), DHCP activé, serveur DHCP, dates du bail, serveurs DNS |
| Windows | `ipconfig /release`, `ipconfig /renew` | Libère et renouvelle le bail DHCP (`/release6`, `/renew6` pour DHCPv6) |
| Windows | `ipconfig /flushdns`, `ipconfig /displaydns` | Vide ou affiche le cache du client DNS |
| macOS ; Linux avec le paquet net-tools | `ifconfig` | Interfaces et leurs adresses (`inet`, `inet6`) |
| Linux | `ip address` (abrégé `ip addr` ou `ip a`) | Adresses et leur portée (`global`, `link`, `host`) |
| Linux | `ip route` | Table de routage, passerelle par défaut comprise (`default via ...`) |

Le paquet Linux **iproute2** fournit `ip` et `ss` ; les noms d'objets peuvent être abrégés (`address` en `addr` ou `a`).

```powershell
ipconfig /all
ipconfig /release
ipconfig /renew
ipconfig /flushdns
```

```bash
ifconfig en0
ip address show
ip route
```

<!-- section: path-commands | objectives: 3.3.8 -->
## Commandes qui testent l'accessibilité, le chemin, les noms et les connexions

| Commande | Rôle | Particularités selon la plateforme |
| --- | --- | --- |
| `ping` | Envoie des demandes d'écho ICMP et affiche les réponses et les temps aller-retour | Windows envoie **4** demandes par défaut (`/t` jusqu'à interruption, `/n` fixe le nombre) ; macOS et Linux continuent jusqu'à Ctrl+C (`-c` fixe le nombre) |
| `ping /6`, `ping -6` | Ping en IPv6 | Windows : `ping /6` ou une adresse IPv6 ; Linux : `ping -6` (l'ancien programme `ping6` est fusionné dans `ping` ; un lien `ping6` donne le même résultat) |
| `tracert` (Windows), `traceroute` (macOS, Linux) | Liste les routeurs du chemin, saut par saut, jusqu'à **30 sauts** par défaut | Une ligne de `*` signifie que ce saut n'a pas répondu à temps ; `/d` (Windows) ou `-n` (Linux) évite la résolution des noms |
| `traceroute6` | Traceroute en IPv6 | Linux : équivalent de `traceroute -6` ; Windows : `tracert /6` |
| `nslookup` | Interroge le DNS : `nslookup nom` utilise le serveur par défaut, `nslookup nom serveur` interroge un serveur donné | Erreur « Nonexistent domain » : le nom n'existe pas ; « timed out » : le serveur n'a pas répondu |
| `netstat` | Liste les connexions TCP et les ports en écoute | Windows : `-a` toutes les connexions et ports en écoute, `-n` numérique, `-o` ID de processus, `-b` exécutable (échoue sans autorisations suffisantes), `-r` table de routage |
| `ss` | Remplaçant de `netstat` sous Linux | `-t` TCP, `-u` UDP, `-l` en écoute seulement, `-n` numérique, `-p` processus, `-a` tout |

```powershell
ping 192.0.2.80
ping /t 192.168.10.1
tracert /d www.example.com
nslookup www.example.com
nslookup www.example.com 198.51.100.53
netstat -ano
```

```bash
ping -c 4 192.0.2.80
ping -6 2001:db8::80
traceroute www.example.com
traceroute6 www.example.com
ss -tlnp
```

Un `tracert` qui ne répond plus après le saut 2 indique où chercher :

```text
Tracing route to www.example.com [203.0.113.10]
over a maximum of 30 hops:

  1     1 ms     1 ms     1 ms  192.168.10.1
  2     9 ms     8 ms     9 ms  198.51.100.1
  3     *        *        *     Request timed out.
  4     *        *        *     Request timed out.
```

La passerelle locale (saut 1) et le premier routeur du fournisseur (saut 2) répondent ; au-delà, plus rien. Certains routeurs ne répondent jamais aux sondes de traceroute : des étoiles au milieu d'un tracé qui atteint quand même la destination ne sont pas une panne.

> **Piège d'examen.** `netstat` et `ss` affichent les connexions et les ports en écoute de l'appareil ; ils ne testent pas l'accessibilité. Pour prouver un chemin, utilisez `ping` et `tracert`/`traceroute` ; pour prouver la résolution de noms, `nslookup`.

<!-- section: firewall | objectives: 3.3.9 -->
## Les pare-feu et leur impact sur la connectivité

Un **pare-feu** autorise ou bloque le trafic selon des règles (adresses, ports, protocoles, applications). Il peut agir à deux endroits :

- **Pare-feu de l'hôte**, sur l'appareil : le Pare-feu Windows (profils **Domaine**, **Privé**, **Public**), le pare-feu de macOS, les pare-feu fondés sur `nftables` sous Linux. Il contrôle surtout les connexions **entrantes** vers l'appareil.
- **Pare-feu réseau**, entre des réseaux (en bordure d'Internet, entre services) : il contrôle ce qui peut sortir d'un réseau entier et y entrer.

Comment un pare-feu se manifeste dans un ticket :

| Symptôme | Explication par le pare-feu |
| --- | --- |
| Le `ping` vers un PC échoue, mais son dossier partagé s'ouvre | Le pare-feu de l'hôte bloque les demandes d'écho ICMP, pas le partage |
| Une nouvelle application fonctionne pour le développeur mais pas pour les autres utilisateurs | Une règle ne l'autorise que sur un poste ou un réseau |
| Un site web fonctionne à la maison mais pas au bureau | Le pare-feu réseau ou le filtre web bloque le site ou le port |
| Une connexion fonctionnait avec le profil **Privé** et échoue sur le réseau d'un café | Windows applique le profil **Public**, plus strict |

Le technicien du support n'ouvre pas de ports seul : il documente l'application, la source, la destination et le port, puis **escalade** vers l'équipe propriétaire du pare-feu. Désactiver un pare-feu « pour tester » expose l'appareil et enfreint la politique de sécurité.

> **Piège d'examen.** Un `ping` en échec ne prouve pas qu'un hôte est arrêté : beaucoup d'hôtes et de pare-feu rejettent l'ICMP. Testez le vrai service (ouvrir le partage ou la page web) avant de conclure.

<!-- section: key-points -->
## Points clés

- Vérifiez d'abord la liaison physique (câble, voyant) ou l'association Wi-Fi (bon SSID, signal).
- Le DNS traduit les noms en adresses : ping par IP réussi, ping par nom en échec = DNS.
- Le DHCP fournit adresse, masque, passerelle et DNS ; `169.254.x.x` (APIPA) = aucune réponse DHCP ; `ipconfig /release` puis `/renew`.
- `fe80::` seule = pas d'adresse IPv6 globale (ni annonce de routeur ni DHCPv6) ; `fe80::` à côté d'une adresse globale est normal.
- Plages privées : `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` ; la passerelle doit être dans le sous-réseau de l'appareil.
- Local qui fonctionne, distant qui échoue = passerelle par défaut ; SSID invité = pas de ressources internes.
- `ipconfig`/`ifconfig`/`ip address` affichent la configuration ; `ping`, `tracert`/`traceroute`, `nslookup` testent ; `netstat`/`ss` listent les connexions.
- Un pare-feu peut bloquer le ping sans bloquer le service ; les changements de règles s'escaladent.
