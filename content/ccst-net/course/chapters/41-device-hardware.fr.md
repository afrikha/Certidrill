Dans le local technique, le technicien de support est souvent les yeux et les mains de l'ingénieur : « branchez le nouveau commutateur sur le port 48 du panneau de brassage et dites-moi ce que fait le voyant du port ». L'examen vérifie que vous savez lire les voyants d'état d'un appareil Cisco, reconnaître ses ports et câbler une petite baie d'après un schéma. Les exemples utilisent un commutateur d'accès Cisco Catalyst 9200 ; les couleurs des voyants peuvent différer d'un modèle à l'autre, et la référence reste le guide d'installation matérielle du modèle exact.

<!-- section: status-lights | objectives: 4.1.1 -->
## Voyants d'état

Un commutateur Catalyst a des **voyants système** (pour tout l'appareil) et un **voyant de port** par port. Le bouton **Mode** change ce qu'affichent les voyants de port : appuyez jusqu'à ce que le mode voulu s'allume. Le mode par défaut est **STAT** (état du port) ; les autres sont **SPEED** (vitesse), **DUPLX** (duplex), **ACTV** (commutateur actif d'une pile), **STACK** (numéro de membre de la pile) et **PoE+** sur les modèles PoE+. Dans une pile, appuyer sur Mode sur un membre fait passer tous les membres dans le même mode.

**Voyant système**

| Couleur | Signification |
| --- | --- |
| Éteint | Système non alimenté |
| Vert | Fonctionnement normal |
| Vert clignotant | Chargement du logiciel |
| Orange | Système alimenté mais ne fonctionnant pas correctement |

**Voyant de port en mode STAT** (par défaut)

| Couleur | Signification |
| --- | --- |
| Éteint | Pas de liaison, ou port désactivé par l'administrateur (shutdown) |
| Vert fixe | Liaison présente, pas d'activité |
| Vert clignotant | Activité : le port envoie ou reçoit des données |
| Alternance vert-orange | Propre au modèle : les guides Cisco ne donnent pas le même sens à ce motif pour tous les modèles, lisez-le donc dans le guide d'installation matérielle du modèle exact |
| Orange | Port bloqué par le protocole Spanning Tree (STP), sans transmission ; peut rester orange jusqu'à 30 secondes après un changement, le temps que STP vérifie l'absence de boucle |

**Autres modes**

| Mode | Lecture du voyant de port |
| --- | --- |
| SPEED | Éteint = 10 Mb/s, vert = 100 Mb/s, clignotements brefs = 1 Gb/s et plus (le rythme indique la vitesse) |
| DUPLX | Éteint = half duplex, vert = full duplex |
| PoE+ | Vert = alimentation fournie ; alternance vert-orange = alimentation refusée (budget dépassé) ; orange clignotant = défaut ou limite dépassée ; orange = PoE désactivé sur le port ; éteint = PoE inactif |

Le commutateur a aussi un **voyant console** (vert quand le port console USB est utilisé) et une **balise** bleue (beacon) qu'un administrateur peut allumer, par le bouton ou la CLI, pour signaler le commutateur qui demande une intervention.

> **Piège d'examen.** Vert fixe ne veut pas dire « données en circulation » : c'est une liaison sans activité. Le vert clignotant indique du trafic. Un port orange juste après le branchement d'un câble n'est pas forcément en défaut : le Spanning Tree vérifie peut-être encore l'absence de boucle.

> **Conseil d'examen.** « Fixe ou clignotant » tranche la plupart des questions sur les voyants : vert clignotant = activité normale, orange clignotant en mode PoE = défaut, orange fixe sur le voyant système = appareil alimenté mais en échec.

<!-- section: device-ports | objectives: 4.3.1 -->
## Ports des équipements réseau

| Port | Connecteur | Usage |
| --- | --- | --- |
| **Ethernet** (accès) | RJ-45, 10/100/1000 Mb/s (Multigigabit sur certains modèles) | Ordinateurs, téléphones, imprimantes, points d'accès, panneau de brassage |
| **Fibre / SFP** (liaison montante) | Logement vide pour un transceiver enfichable : SFP (1 Gb/s), SFP+ (10 Gb/s), SFP28 (25 Gb/s), QSFP+ (40 Gb/s) | Liaisons vers d'autres commutateurs et routeurs, longues distances |
| **Console** | RJ-45 et USB mini-Type B | Accès local à la CLI avec un câble console et un émulateur de terminal, même sans configuration réseau |
| **Ethernet de gestion** | RJ-45, marqué MGMT | Réseau de gestion hors bande uniquement ; ne jamais le relier à un port du même commutateur |
| **USB Type A** | Clé USB | Stockage : copie d'images logicielles et de fichiers de configuration |
| **Série** | Module de routeur (par exemple NIM-2T, connecteurs Cisco Smart Serial) | Anciens circuits WAN sur les routeurs ISR 4000 et Catalyst 8000 |
| **PoE** | Port Ethernet qui fournit aussi l'alimentation | Téléphones, points d'accès, caméras |

**Transceivers SFP.** Le commutateur fournit le logement ; on y insère le **transceiver** choisi pour la liaison. Il doit correspondre au type de fibre (monomode ou multimode) et au transceiver de l'autre extrémité, et une liaison fibre utilise deux brins, émission et réception. Un port SFP sans transceiver n'a pas de liaison.

**Console.** Un Catalyst 9200 a deux connecteurs console. La sortie va vers les deux, mais l'entrée n'est active que sur un seul, et la **console USB est prioritaire** sur la console RJ-45. La console fonctionne même quand le commutateur n'a pas d'adresse IP : c'est pourquoi les ingénieurs la demandent pendant l'installation ou quand le réseau est en panne.

**PoE.** Le commutateur fournit l'alimentation par le câble Ethernet ; le téléphone ou le point d'accès est l'**appareil alimenté** (powered device).

| Norme | Nom | Puissance par port au commutateur |
| --- | --- | --- |
| IEEE 802.3af | PoE | 15,4 W |
| IEEE 802.3at | PoE+ | 30 W |
| IEEE 802.3bt Type 3 | Cisco UPOE | 60 W |
| IEEE 802.3bt Type 4 | Cisco UPOE+ | 90 W |

Le commutateur a aussi un **budget PoE** total : une fois épuisé, les nouveaux appareils se voient refuser l'alimentation alors que leur port fonctionne pour les données.

> **Piège d'examen.** Un port console n'est pas un port Ethernet, même si les deux utilisent un RJ-45. Brancher un cordon réseau sur le port console ne donne aucune liaison, et la console demande son propre câble vers un port USB ou série d'ordinateur.

<!-- section: cabling-from-diagram | objectives: 4.2.1 -->
## Câbler d'après un schéma réseau

L'ingénieur fournit un **schéma** (équipements et liaisons) et souvent une **table de brassage** (quel port va vers quel port). Lisez les noms d'interface exactement : sur un commutateur Catalyst 9000, `GigabitEthernet1/0/24` (abrégé `Gi1/0/24`) désigne le commutateur 1 de la pile, les ports fixes (0), le port 24 ; `Gi1/1/1` ou `Te1/1/1` est une liaison montante du module réseau (1). Un port de routeur comme `Gi0/0/1` suit la même logique emplacement/module/port.

Table de brassage d'une petite agence :

| De | Vers | Câble |
| --- | --- | --- |
| Panneau de brassage PP1, ports 1 à 20 (bureaux) | SW1 Gi1/0/1 à Gi1/0/20 | Cordons de brassage cuivre, Cat 6 |
| AP1 (plafond, PoE+) via le port 21 de PP1 | SW1 Gi1/0/21 | Cordon de brassage cuivre |
| SW1 Gi1/1/1 (SFP, 1000BASE-SX) | R1 Gi0/0/1 (SFP, 1000BASE-SX) | Fibre multimode, connecteurs LC |
| R1 Gi0/0/0 | Équipement de l'opérateur | Selon les indications de l'opérateur |
| Console de SW1 et de R1 | Portable de mise en service | Câble console (RJ-45 ou USB) |

**Cordons de brassage.** De courts cordons cuivre relient un port du panneau de brassage à un port du commutateur ; le câble horizontal derrière le panneau va jusqu'à la prise murale. Utilisez des cordons droits : les ports Catalyst détectent eux-mêmes le type de câble (Auto-MDIX, actif par défaut), si bien qu'un câble croisé n'est plus nécessaire entre commutateurs. Respectez le code couleur du site s'il existe, et étiquetez les deux extrémités.

**Alimentation.** Sur un Catalyst 9200 doté de deux blocs d'alimentation, le guide d'installation permet d'alimenter les deux blocs depuis deux phases différentes. Sur un Catalyst 9200, un emplacement d'alimentation doit recevoir un bloc ou un cache : ne laissez jamais un emplacement vide. Vérifiez que le budget PoE du commutateur couvre les appareils qu'il alimentera.

**Disposition dans la baie.** Montez l'équipement le plus lourd (onduleur, gros commutateurs) en bas et remplissez la baie de bas en haut. Placez le panneau de brassage à côté du commutateur qu'il dessert pour garder des cordons courts. Respectez le sens de circulation d'air de chaque appareil, prévoyez la place du rangement des câbles et ne bouchez pas les aérations. Les hauteurs se comptent en unités de baie (U).

Étapes types d'une nouvelle installation (le guide d'installation du modèle fixe les détails, par exemple brancher le câble console avant la mise sous tension quand l'ingénieur veut suivre le premier démarrage) :

1. Vérifier le schéma, la table de brassage et les étiquettes sur place.
2. Monter les équipements dans la baie.
3. Brancher l'alimentation, les cordons et la fibre comme l'indique la table de brassage.
4. Une fois le voyant système au vert, vérifier les voyants de port (liaison, activité, PoE) et les signaler à l'ingénieur.
5. Mettre à jour la documentation et les étiquettes.

> **Conseil d'examen.** Quand le schéma et le câblage ne concordent pas, le schéma fourni par l'ingénieur fait foi : câblez selon le schéma et signalez l'écart, n'improvisez pas un autre port.

<!-- section: key-points -->
## Points clés

- Voyant système : éteint = pas d'alimentation, vert = normal, vert clignotant = démarrage, orange = alimenté mais en défaut.
- Voyant de port (STAT) : éteint = pas de liaison ou port désactivé, vert = liaison, vert clignotant = activité, orange = bloqué par STP ; l'alternance vert-orange dépend du guide du modèle.
- Le bouton Mode choisit STAT, SPEED, DUPLX, ACTV, STACK ou PoE+ ; en mode PoE+, alternance vert-orange = alimentation refusée, orange clignotant = défaut.
- Ports : Ethernet RJ-45, logements SFP pour transceivers (SFP 1G, SFP+ 10G, SFP28 25G, QSFP+ 40G), console (RJ-45 et USB, l'USB l'emporte), MGMT, stockage USB Type A, modules série sur les routeurs, PoE.
- PoE 15,4 W, PoE+ 30 W, 802.3bt 60 W et 90 W par port, dans la limite d'un budget total.
- `Gi1/0/24` : commutateur 1, ports fixes, port 24. Cordons droits, Auto-MDIX, étiquettes aux deux extrémités.
- Équipement le plus lourd en bas, aucun emplacement d'alimentation vide, circulation d'air et aérations dégagées.
