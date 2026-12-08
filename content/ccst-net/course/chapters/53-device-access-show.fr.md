Avant de vérifier un commutateur ou un routeur, le technicien doit l'atteindre : par un câble sur son port console, à travers le réseau en SSH, depuis chez lui par un VPN, ou pas du tout parce que l'équipement est géré depuis le cloud. Une fois connecté, quelques commandes `show` répondent à la plupart des questions sur les ports, les adresses, les voisins et le matériel. L'examen vous demande de choisir une méthode d'accès selon la situation, de reconnaître l'invite et le niveau de privilège, d'utiliser l'aide de la CLI et de choisir la commande `show` qui répond à une question.

<!-- section: access-methods | objectives: 5.4.1 -->
## Moyens d'atteindre un équipement réseau

| Méthode | Fonctionnement | Port | Remarques |
| --- | --- | --- | --- |
| **Console** | Câble du PC vers le port console de l'équipement (RJ-45 ou USB), émulateur de terminal sur le PC | Aucun : liaison série | **Hors bande** : fonctionne sans configuration IP et quand le réseau est en panne ; présence physique nécessaire |
| **SSH** | Session CLI à distance chiffrée, à travers le réseau | TCP **22** | La méthode à distance standard ; l'équipement doit avoir une adresse IP et SSH configuré |
| **Telnet** | Session CLI à distance, à travers le réseau | TCP **23** | **En clair** : nom d'utilisateur, mot de passe et commandes peuvent être capturés. À éviter |
| **RDP** | Remote Desktop Protocol : le bureau graphique d'un ordinateur Windows | TCP **3389** | Atteint un serveur Windows ou un PC d'administration (serveur de rebond), pas la CLI d'un commutateur |
| **VPN** | Tunnel chiffré d'un ordinateur distant vers le réseau de l'entreprise | Dépend du type de VPN | Pas une méthode d'accès à l'équipement lui-même : il vous place sur le réseau, puis vous utilisez SSH ou une interface web |

Un **émulateur de terminal** est le programme qui ouvre la session : PuTTY, Tera Term ou SecureCRT pour la console et SSH sous Windows, ou la commande `ssh` dans un terminal sous macOS, Linux et les versions actuelles de Windows. Pour la console, choisissez le port série (COM) du câble console et les paramètres habituels : **9600 bauds, 8 bits de données, sans parité, 1 bit d'arrêt**, sans contrôle de flux.

```bash
ssh admin@192.168.10.2
```

La gestion **dans la bande** (in-band) passe par le réseau de production (SSH, Telnet, web, SNMP) ; la gestion **hors bande** (out-of-band) passe par un chemin séparé (port console, réseau de gestion dédié). Quand une session SSH échoue parce que l'équipement a perdu sa connectivité IP, la console fonctionne toujours.

> **Piège d'examen.** Telnet et SSH donnent la même CLI, mais seul SSH la chiffre. Quand une question évoque des identifiants qui traversent un réseau non fiable, ou demande la méthode à distance sécurisée, la réponse est SSH sur TCP 22, jamais Telnet sur TCP 23.

<!-- section: nms-cloud-scripts | objectives: 5.4.1 -->
## Systèmes de gestion de réseau, gestion dans le cloud et scripts

Se connecter équipement par équipement ne passe pas à l'échelle. Trois autres approches collectent des données sur de nombreux équipements :

| Approche | Ce qu'elle fait | Exemple |
| --- | --- | --- |
| **Système de gestion de réseau (NMS)** | Interroge les équipements (SNMP), reçoit les alertes (traps SNMP, syslog), dessine des cartes et des graphiques, tient les inventaires | Cisco Catalyst Center (anciennement DNA Center) pour les réseaux de campus, ou un NMS tiers |
| **Réseau géré dans le cloud** | Les équipements se connectent à un service cloud ; vous les configurez et les surveillez depuis un tableau de bord web | **Cisco Meraki** : le tableau de bord (dashboard) Meraki, dans un navigateur web |
| **Scripts** | Un programme se connecte à de nombreux équipements (souvent en SSH ou par une API), exécute les mêmes commandes et rassemble les résultats | Scripts Python, playbooks Ansible |

Pour **Meraki**, retenez trois faits :

- Le **tableau de bord** est un outil web : ni câble console ni session CLI pour le travail courant, et il affiche des analyses et le détail des clients de chaque site.
- Seules les **données de gestion** vont dans le cloud Meraki ; **le trafic des utilisateurs n'y passe pas**.
- Si un équipement perd sa connexion au cloud, il **continue de fonctionner avec sa dernière configuration connue** jusqu'au retour de la connexion.

| Situation | Meilleure méthode |
| --- | --- |
| Nouveau commutateur sans configuration, ou équipement injoignable par le réseau | Console |
| Vérification courante d'un commutateur du réseau de l'entreprise | SSH |
| Travail depuis chez soi sur un équipement du réseau interne | VPN, puis SSH |
| Contrôle de l'état de 200 commutateurs chaque matin | NMS ou script |
| Petits sites sans informaticien sur place, équipements configurés de n'importe où | Gestion dans le cloud (Meraki) |

<!-- section: cli-modes | objectives: 5.5.1 -->
## Invites et niveaux de privilège

Cisco IOS XE compte **16 niveaux de privilège**, de 0 à 15. Deux comptent en pratique :

| Mode | Invite | Niveau | Ce que vous pouvez faire |
| --- | --- | --- | --- |
| **EXEC utilisateur** (user EXEC) | `SW1>` | 1 | Surveillance de base : `ping`, un jeu limité de commandes `show` |
| **EXEC privilégié** (privileged EXEC) | `SW1#` | 15 | Toutes les commandes `show`, dont `show running-config` ; accès au mode configuration |

`enable` fait passer du mode EXEC utilisateur au mode EXEC privilégié (en général après un mot de passe) ; `disable` revient en arrière. `show privilege` affiche le niveau actuel. Les modes de configuration (`SW1(config)#`) sont réservés aux ingénieurs et sortent du périmètre du technicien.

```text
SW1> enable
Password:
SW1# show privilege
Current privilege level is 15
SW1# disable
SW1>
```

> **Piège d'examen.** L'invite indique le niveau : `>` correspond au mode EXEC utilisateur, `#` au mode EXEC privilégié. Si `show running-config` est refusée, regardez d'abord l'invite : vous êtes probablement encore en `>`.

<!-- section: cli-help | objectives: 5.5.1 -->
## Aide des commandes et saisie semi-automatique

| Vous tapez | Résultat |
| --- | --- |
| `?` | Liste toutes les commandes disponibles dans le mode courant |
| `sh?` | Liste les commandes qui commencent par `sh` |
| `show ?` | Liste les mots-clés qui peuvent suivre `show` |
| `show ip ?` | Liste les mots-clés suivants après `show ip` |
| `sh` puis **Tab** | Complète le nom de la commande en `show` |
| `sh ip int br` | Fonctionne : toute **abréviation unique** de chaque mot est acceptée |
| Ctrl+P ou flèche Haut | Rappelle la commande précédente |

Les longs résultats s'arrêtent sur `--More--` : appuyez sur la **barre d'espace** pour l'écran suivant, sur **Entrée** pour la ligne suivante. Filtrez un résultat avec un pipe : `show running-config | include hostname`, `| begin`, `| exclude`.

Messages d'erreur à reconnaître :

```text
SW1# show ip interface bref
                         ^
% Invalid input detected at '^' marker.
```

Le caret (`^`) désigne le caractère où l'équipement a cessé de reconnaître la saisie (`bref` au lieu de `brief`). `% Incomplete command.` signifie qu'il manque des mots-clés ; `% Ambiguous command` signifie que l'abréviation correspond à plusieurs commandes (tapez plus de lettres).

<!-- section: show-commands | objectives: 5.5.1 -->
## Commandes show utilisées par tout technicien

| Commande (forme courte) | Répond à la question |
| --- | --- |
| `show running-config` (`show run`) | Quelle est la configuration actuelle en mémoire ? (EXEC privilégié) |
| `show version` | Quelle version d'IOS XE, quel modèle, quel numéro de série, depuis combien de temps en marche, et pourquoi le dernier redémarrage ? |
| `show inventory` | Quel matériel est installé ? Nom, description, référence produit (PID) et numéro de série (SN) du châssis, des alimentations et des modules comme les SFP |
| `show switch` | Quels commutateurs forment la pile, avec quel rôle, quelle priorité et quel état ? |
| `show cdp neighbors` | Quels équipements Cisco sont connectés à quel port local ? Device ID, Local Intrfce, Platform, Port ID |
| `show ip interface brief` | Quelles interfaces ont une adresse IP, et sont-elles actives ? |
| `show interfaces status` | Pour chaque port du commutateur : description, connecté ou non, VLAN, duplex, vitesse, type |
| `show interfaces` | État détaillé et compteurs de chaque interface (erreurs, pertes) |
| `show interfaces GigabitEthernet1/0/5` | La même chose pour une seule interface (le « show interface x » des objectifs) |
| `show mac address-table` | Quelle adresse MAC a été apprise sur quel port et dans quel VLAN ? |
| `show ip route` | Quels réseaux l'équipement peut-il atteindre, et par quel tronçon suivant ? |

Les objectifs écrivent « show interface » ; IOS XE l'accepte comme abréviation de `show interfaces`.

`show ip interface brief` donne l'état de chaque interface en deux colonnes : **Status** (couche 1 : `up`, `down`, `administratively down` quand un administrateur l'a désactivée) et **Protocol** (couche 2).

```text
SW1# show ip interface brief
Interface              IP-Address      OK? Method Status                Protocol
Vlan1                  unassigned      YES unset  administratively down down
Vlan10                 192.168.10.2    YES manual up                    up
GigabitEthernet1/0/1   unassigned      YES unset  up                    up
GigabitEthernet1/0/2   unassigned      YES unset  down                  down
```

`show interfaces status` est la vue la plus rapide des ports utilisateurs. `notconnect` signifie aucune liaison (câble, appareil éteint) ; `err-disabled` signifie que le commutateur a lui-même désactivé le port après une violation.

```text
SW1# show interfaces status
Port         Name               Status       Vlan       Duplex  Speed Type
Gi1/0/1      PC-Reception       connected    10         a-full a-1000 10/100/1000BaseTX
Gi1/0/2                         notconnect   10           auto   auto 10/100/1000BaseTX
Gi1/0/3      Printer-2          err-disabled 10           auto   auto 10/100/1000BaseTX
```

`show mac address-table` trouve où un appareil est branché :

```text
SW1# show mac address-table address 0050.56aa.0101
          Mac Address Table
-------------------------------------------

Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
  10    0050.56aa.0101    DYNAMIC     Gi1/0/1
Total Mac Addresses for this criterion: 1
```

Dans `show ip route`, `C` marque un réseau connecté, `L` l'adresse propre de l'équipement, `S` une route statique, et `S*` avec « Gateway of last resort » la route par défaut :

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

Une **pile de commutateurs** (jusqu'à huit Catalyst 9300 reliés par des câbles de pile) se gère comme un seul équipement par son commutateur **actif** (active) ; les autres sont en attente (standby) ou membres. `show switch` liste pour chaque membre son numéro, son rôle, son adresse MAC, sa priorité (de 1 à 15, 1 par défaut), sa version et son état (`Ready` quand il fonctionne). Le numéro de membre est le premier chiffre des noms d'interface : `GigabitEthernet2/0/1` se trouve sur le commutateur 2.

> **Conseil d'examen.** Associez la question à la commande : « est-il connecté et dans quel VLAN » → `show interfaces status` ; « a-t-il une adresse IP et est-il actif » → `show ip interface brief` ; « où est cette adresse MAC » → `show mac address-table` ; « qu'y a-t-il au bout du câble » → `show cdp neighbors` ; « numéro de série pour le retour matériel (RMA) » → `show inventory` ou `show version`.

<!-- section: key-points -->
## Points clés

- Console : hors bande, sans IP, 9600 8N1. SSH (TCP 22) chiffre ; Telnet (TCP 23) est en clair ; RDP (TCP 3389) donne un bureau Windows ; un VPN vous place sur le réseau, puis vous utilisez SSH.
- NMS, gestion dans le cloud et scripts collectent des données sur de nombreux équipements. Meraki : tableau de bord dans le navigateur, seules les données de gestion dans le cloud, les équipements gardent leur dernière configuration si le cloud est injoignable.
- `>` = EXEC utilisateur (niveau 1), `#` = EXEC privilégié (niveau 15) ; `enable`, `disable`, `show privilege` ; 16 niveaux (0–15).
- `?`, `commande ?`, complétion par Tab, abréviations uniques ; `% Invalid input` (caret), `% Incomplete command.`, `% Ambiguous command`.
- Savoir quelle commande `show` répond à quelle question : `run`, `version`, `inventory`, `switch`, `cdp neighbors`, `ip interface brief`, `interfaces status`, `interfaces`, `mac address-table`, `ip route`.
