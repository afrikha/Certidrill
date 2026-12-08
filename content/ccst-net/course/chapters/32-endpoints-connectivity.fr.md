Les terminaux sont les appareils qu'utilisent réellement les personnes : ordinateurs, téléphones, imprimantes, serveurs et un nombre croissant d'appareils IoT. Un technicien de support doit savoir comment chaque type d'appareil se connecte et obtient son adresse, puis vérifier sa connectivité avec les outils de son système d'exploitation : des commandes sous Windows, Linux et macOS, des écrans de réglages sous Android et Apple iOS. L'examen donne un appareil et un symptôme, et demande quel paramètre, quelle commande ou quelle lecture l'explique.

<!-- section: endpoint-types | objectives: 3.3.1 -->
## Les terminaux

Un **terminal** (équipement terminal, hôte) est la source ou la destination finale du trafic. Les commutateurs, routeurs et points d'accès transportent ce trafic ; les terminaux le produisent et le consomment.

| Terminal | Connexion habituelle | Adresse | Ce que le technicien vérifie d'abord |
| --- | --- | --- | --- |
| **Ordinateur** (poste fixe, portable) | Ethernet ou Wi-Fi | DHCP | Liaison ou association Wi-Fi, paramètres IP, passerelle, DNS |
| **Appareil mobile** (smartphone, tablette) | Wi-Fi, cellulaire | DHCP | Bon SSID et bonne sécurité, Wi-Fi activé, adresse MAC privée (aléatoire) |
| **Téléphone IP** | Ethernet, alimenté en PoE par le commutateur | DHCP | Alimentation (PoE), liaison, serveur d'appels auprès duquel il s'enregistre |
| **Imprimante** | Ethernet ou Wi-Fi | Fixe : statique ou réservation DHCP | Même adresse que dans les files d'impression des utilisateurs |
| **Serveur** | Ethernet, souvent deux liaisons | Statique | Service démarré, adresse et enregistrement de nom (DNS) inchangés |
| **Appareil IoT** (caméra, capteur, lecteur de badge, écran connecté) | Ethernet avec PoE, Wi-Fi (souvent 2,4 GHz seulement), parfois d'autres radios | DHCP ou statique | Bande et sécurité prises en charge, firmware, mot de passe par défaut changé |

**Rôles client et serveur.** Un client lance une requête (un navigateur, une application de messagerie) ; un serveur écoute et répond (service web, de fichiers, DHCP ou DNS). Les appareils que les autres doivent trouver, comme les serveurs et les imprimantes, gardent la **même adresse** : une adresse statique, ou une **réservation DHCP** qui donne toujours la même adresse à la même adresse MAC. Quand l'adresse d'une imprimante change, chaque ordinateur qui imprime vers l'ancienne adresse échoue alors que l'imprimante elle-même semble en bon état.

**Téléphones IP.** Un téléphone de bureau tire en général son alimentation du port du commutateur (PoE) et n'a donc pas besoin d'adaptateur secteur. Beaucoup de téléphones ont un second port Ethernet pour un ordinateur : le téléphone se place entre la prise murale et le PC, et le commutateur peut mettre la voix et les données dans des VLAN différents sur le même câble.

**Les appareils IoT** ont peu ou pas d'écran ; on les configure par une application, une page web ou une plateforme de gestion. Ils exécutent souvent un firmware ancien, sont livrés avec des mots de passe par défaut et ne prennent en charge que certaines bandes ou certains modes de sécurité. Les réseaux les placent généralement dans leur propre VLAN ou SSID, séparés des ordinateurs des utilisateurs.

**Appareils mobiles et adresses privées.** Les appareils Apple et Android (depuis Android 10) utilisent une **adresse MAC aléatoire** propre à chaque réseau Wi-Fi au lieu de l'adresse matérielle. Sur un iPhone, le réglage **Private Wi-Fi Address** (adresse Wi-Fi privée) a trois valeurs : **Off** (adresse matérielle), **Fixed** (par défaut sur les réseaux WPA2 ou plus sûrs) et **Rotating** (change toutes les deux semaines, par défaut sur les réseaux ouverts ou faiblement sécurisés). Une adresse aléatoire casse tout ce qui dépend d'une adresse MAC : filtrage MAC, réservations DHCP, sessions de portail captif.

> **Piège d'examen.** Un téléphone « connu » du réseau (MAC autorisée, adresse réservée) qui se voit soudain refusé ou reçoit une nouvelle adresse n'est pas forcément en panne : vérifiez s'il présente désormais une adresse Wi-Fi privée ou tournante pour ce réseau.

<!-- section: client-utilities | objectives: 3.4.1 -->
## Utilitaires réseau par système d'exploitation

Sur les systèmes de bureau, on lance les utilitaires depuis une ligne de commande : **Invite de commandes** ou **PowerShell** sous Windows, **Terminal** sous Linux et macOS. Android et Apple iOS n'ont pas de ligne de commande intégrée : on lit et on modifie les paramètres réseau dans l'application **Réglages** (Settings). Les chemins de menus ci-dessous sont ceux de l'interface en anglais.

| Tâche | Windows | Linux | macOS |
| --- | --- | --- | --- |
| Afficher adresse IP, masque, passerelle | `ipconfig` (`/all` ajoute MAC, DHCP, DNS) | `ip address` (formes courtes `ip addr`, `ip a`), `ip route` | `ifconfig`, `netstat -rn` |
| Renouveler une adresse DHCP | `ipconfig /release`, puis `ipconfig /renew` | Reconnecter l'interface (par exemple avec `nmcli`) | Renouveler le bail dans Réglages Système, ou se reconnecter |
| Tester l'accessibilité | `ping` (4 échos) | `ping` (tourne jusqu'à Ctrl+C ; `-c 4` pour quatre) | `ping` (tourne jusqu'à Ctrl+C) |
| Afficher le chemin | `tracert` | `traceroute` | `traceroute` |
| Interroger le DNS | `nslookup` | `nslookup`, `dig` | `nslookup`, `dig` |
| Détails Wi-Fi | `netsh wlan show interfaces` | `nmcli device wifi list` | Option-clic sur l'icône Wi-Fi |

| Système mobile | Où regarder |
| --- | --- |
| **Android** | Settings > Network & internet > Internet, puis toucher le réseau (détails de connexion, confidentialité, paramètres IP). L'adresse MAC Wi-Fi est sous Settings > About phone ; les noms de menus varient selon le fabricant |
| **Apple iOS / iPadOS** | Settings > Wi-Fi, puis le bouton **More Info** à côté du réseau : paramètres IP, DNS, proxy, Private Wi-Fi Address |

> **Conseil d'examen.** Associez la commande au système cité dans la question : `tracert` n'existe que sous Windows, `traceroute` sous Linux et macOS ; `ipconfig /release` et `/renew` sont des commandes Windows ; `ip address` est une commande Linux. Sur un téléphone, la réponse est un chemin dans les réglages, pas une commande.

<!-- section: checking-connectivity | objectives: 3.4.1 -->
## Exécuter les vérifications dans l'ordre

Vérifiez de l'appareil vers l'extérieur, et arrêtez-vous à la première étape qui échoue :

1. **Liaison ou association** : câble branché et voyant de liaison allumé, ou Wi-Fi connecté au bon SSID.
2. **Configuration IP** : adresse, masque, passerelle par défaut et serveur DNS valides.
3. **Passerelle** : `ping` vers la passerelle par défaut.
4. **Adresse distante** : `ping` vers une adresse hors du réseau, puis `tracert` ou `traceroute` pour voir où le chemin s'arrête.
5. **Noms** : `nslookup` sur un nom ; si les adresses fonctionnent mais pas les noms, le problème vient du DNS.

Un portable Windows en Wi-Fi n'atteint rien. Dans la sortie d'`ipconfig` pour son adaptateur Wi-Fi, le technicien lit une **Autoconfiguration IPv4 Address** de 169.254.37.112, un masque de sous-réseau 255.255.0.0 et une ligne **Default Gateway** vide.

Une adresse dans **169.254.0.0/16** (APIPA, adressage IP privé automatique) sans passerelle signifie que le portable a demandé une adresse et qu'**aucun serveur DHCP n'a répondu**. L'association Wi-Fi a fonctionné ; cherchez du côté du DHCP, pas du mot de passe Wi-Fi. Lancez `ipconfig /release` et `ipconfig /renew` une fois la cause corrigée.

Un client Linux, vérifié avec trois commandes :

```bash
ip address show dev wlan0
ip route
ping -c 4 192.168.1.1
```

La première commande affiche l'adresse 192.168.1.40/24 sur `wlan0` ; la deuxième affiche une route `default` via 192.168.1.1. L'adresse est dans 192.168.1.0/24 et la route par défaut pointe vers 192.168.1.1, dans le même sous-réseau : la configuration est cohérente, le test suivant porte donc sur la passerelle elle-même.

| Lecture | Signification |
| --- | --- |
| Adresse 169.254.x.x | Pas de réponse du DHCP |
| Adresse valide, pas de passerelle par défaut | Le trafic local fonctionne, rien au-delà du sous-réseau |
| Passerelle dans un autre sous-réseau que l'adresse | Mauvais paramètre statique ou mauvaise option DHCP |
| Les ping vers des adresses IP fonctionnent, les noms échouent | Serveur DNS absent ou inaccessible |
| `ping` échoue mais la page web s'affiche | ICMP bloqué par un pare-feu : l'hôte fonctionne |

<!-- section: wireless-settings | objectives: 3.4.1 -->
## Paramètres des clients sans fil

Un client ne rejoint un réseau sans fil que si trois paramètres correspondent à ceux du réseau :

| Paramètre | Ce que c'est | Erreur typique |
| --- | --- | --- |
| **SSID** | Le nom du réseau, sensible à la casse | Mauvais réseau choisi (invités au lieu du personnel), ou faute de frappe pour un SSID masqué |
| **Authentification** | **Personal** : une phrase secrète partagée par tous. **Enterprise** : chaque utilisateur se connecte avec un compte ou un certificat, vérifié par un serveur RADIUS (802.1X) | Saisir un mot de passe partagé sur un réseau Enterprise, ou l'inverse |
| **Mode WPA** | WPA3, transition WPA2/WPA3, ou WPA2 (AES) | Profil enregistré resté en WPA2 alors que le réseau est passé en WPA3 seul ; ancien appareil sans prise en charge de WPA3 |

Sécurité recommandée, de la plus forte à la plus faible : **WPA3-Personal** ; **WPA2/WPA3 transitionnel** quand d'anciens appareils doivent se connecter ; **WPA2-Personal avec AES** seulement quand aucun mode WPA3 ne fonctionne. WEP, WPA (version 1), TKIP et les modes mixtes WPA/WPA2 ne sont plus sûrs.

**Rejoindre un réseau masqué.** Un SSID masqué n'apparaît pas dans la liste ; on le saisit à la main : sous Android, Settings > Network & internet > Internet > **Add network**, puis le SSID, le type de sécurité et, sous **Advanced options**, **Hidden Network** réglé sur **Yes** ; sous Windows et sur les appareils Apple, la boîte de dialogue équivalente « autre réseau » ou « ajouter un réseau ». Masquer le SSID ne sécurise pas le réseau.

**Oublier et rejoindre.** Quand la phrase secrète ou le mode de sécurité a changé, le profil enregistré garde les anciennes valeurs : oubliez le réseau sur l'appareil et rejoignez-le avec les nouveaux paramètres.

| Symptôme | Cause probable |
| --- | --- |
| Redemande le mot de passe sans cesse | Phrase secrète erronée, ou phrase secrète changée |
| Réseau absent sur cet appareil, visible sur les autres | Bande non prise en charge (par exemple un réseau 6 GHz ou 5 GHz pour un appareil IoT limité à 2,4 GHz) ou SSID masqué |
| Connecté, puis adresse 169.254.x.x | L'association a réussi ; le DHCP n'a pas répondu |
| Réseau Enterprise : mot de passe correct, toujours refusé | Problème de compte, de certificat ou de RADIUS, pas de phrase secrète Wi-Fi |

> **Piège d'examen.** Le filtrage des adresses MAC et le masquage du SSID ne sont pas des paramètres de sécurité : une adresse MAC se copie, et un SSID masqué est quand même envoyé par les clients. La sécurité vient du mode WPA et de l'authentification.

<!-- section: key-points -->
## Points clés

- Terminaux : ordinateurs, appareils mobiles, téléphones IP (PoE, port PC), imprimantes et serveurs (adresses fixes), appareils IoT (interface limitée, firmware, mots de passe par défaut, VLAN ou SSID séparé).
- Les appareils mobiles utilisent des adresses MAC privées et aléatoires par réseau (iPhone : Off, Fixed, Rotating), ce qui casse le filtrage MAC et les réservations.
- Windows : `ipconfig /all`, `/release`, `/renew`, `ping`, `tracert`, `nslookup`, `netsh wlan show interfaces`. Linux : `ip address`, `ip route`, `ping -c`, `traceroute`, `nmcli`. macOS : `ifconfig`, `netstat -rn`, `traceroute`.
- Android : Settings > Network & internet > Internet. Apple iOS : Settings > Wi-Fi > More Info.
- Ordre : liaison, configuration IP, passerelle, adresse distante, noms. 169.254.x.x signifie aucune réponse du DHCP.
- Un client sans fil a besoin du bon SSID, de la bonne authentification (Personal ou Enterprise) et du bon mode WPA ; préférez WPA3-Personal, puis WPA2/WPA3 transitionnel, puis WPA2 AES.
