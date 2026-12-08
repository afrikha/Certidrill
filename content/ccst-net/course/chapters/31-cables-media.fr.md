Un technicien de support doit reconnaître d'un coup d'œil un câble ou un connecteur, choisir le bon pour une liaison et expliquer pourquoi une liaison est lente ou instable : distance, interférences ou support inadapté. L'examen couvre la paire torsadée en cuivre, le câble coaxial et la fibre avec leurs connecteurs (RJ-45, RJ-11, coaxial, connecteurs fibre), puis compare les technologies filaires, Wi-Fi (802.11, bandes sans licence de 2,4, 5 et 6 GHz) et cellulaires (sous licence) ainsi que leurs sources d'interférences.

<!-- section: twisted-pair | objectives: 3.1.1 -->
## Paire torsadée en cuivre et RJ-45

Le câble Ethernet compte **quatre paires** de fils de cuivre, chaque paire étant **torsadée** pour annuler les interférences. Deux familles :

- **UTP** (paire torsadée non blindée) : le câble de bureau habituel, bon marché et souple.
- **STP** (paire torsadée blindée) : ajoute un blindage métallique autour des paires pour les lieux bruyants comme les usines ; le blindage doit être relié à la terre.

Les câbles sont classés par **catégorie** :

| Catégorie | Usage Ethernet typique | Longueur maximale |
| --- | --- | --- |
| Cat 5e | 1 Gbit/s (1000BASE-T) | 100 m |
| Cat 6 | 1 Gbit/s ; 10 Gbit/s seulement sur de courtes distances | 100 m à 1 Gbit/s ; 55 m à 10 Gbit/s selon le guide d'installation des Catalyst 9200 de Cisco |
| Cat 6a | 10 Gbit/s (10GBASE-T) | 100 m |

La limite de **100 m (328 pieds)** s'applique à l'ensemble du canal cuivre, cordons de brassage compris, quelle que soit la catégorie : le guide des Catalyst 9200 compte au plus 90 m de câble à conducteurs rigides plus deux cordons de brassage de 5 m chacun au maximum. Pour 10 Gbit/s sur 100 m, choisissez la Cat 6a, la catégorie que le tableau donne pour le 10GBASE-T sur toute la longueur. Au-delà, intercalez un commutateur ou passez à la fibre.

Le connecteur est le **RJ-45** (8 positions, 8 contacts). Les fils suivent l'ordre des couleurs **T568A** ou **T568B** :

- Câble **droit** (straight-through) : la même norme aux deux extrémités. Il relie des types d'appareils **différents** : PC vers commutateur, routeur vers commutateur, point d'accès vers commutateur.
- Câble **croisé** (crossover) : T568A à une extrémité, T568B à l'autre. Il était nécessaire entre appareils **de même type** (commutateur vers commutateur, PC vers PC).
- L'**Auto-MDIX**, présent sur la plupart des ports de commutateur actuels, détecte le type de câble et s'adapte : un câble droit fonctionne alors partout. 1000BASE-T utilise les quatre paires.

> **Piège d'examen.** La limite de 100 m n'augmente pas avec la catégorie : le Cat 6a est plus rapide que le Cat 5e, pas plus long. Une liaison de 120 m échoue quelle que soit la catégorie ; ajoutez un commutateur ou utilisez la fibre.

<!-- section: coax-rj11 | objectives: 3.1.1 -->
## Câble coaxial et RJ-11

Le **câble coaxial** comporte un conducteur central en cuivre, un isolant, une tresse de blindage et une gaine. Il amène aujourd'hui l'**internet par câble** et la télévision dans les logements, du fournisseur jusqu'au **modem câble**, avec un connecteur à visser de **type F**. Le connecteur **BNC** se trouve sur l'ancien Ethernet et sur le matériel vidéo.

Le **RJ-11** est un connecteur plus petit, à 6 positions, en général avec 2 contacts (une paire), pour les **lignes téléphoniques analogiques** et les modems **DSL**. Il ressemble à un RJ-45 étroit.

| Connecteur | Câble | Où on le voit |
| --- | --- | --- |
| RJ-45 | Paire torsadée, 4 paires | Ethernet : PC, commutateurs, routeurs, points d'accès, téléphones IP |
| RJ-11 | Fil téléphonique, 1 ou 2 paires | Téléphone analogique, fax, modem DSL vers la prise murale |
| Type F | Coaxial | Modem câble, télévision |
| BNC | Coaxial | Ancien Ethernet, vidéo |

> **Piège d'examen.** Un utilisateur branche son ordinateur portable sur la prise téléphonique et n'obtient aucune liaison : le câble est un cordon téléphonique RJ-11 ou la prise est une ligne téléphonique. Ethernet exige un câble RJ-45 sur un port Ethernet.

<!-- section: fiber | objectives: 3.1.1 -->
## Câble à fibre optique et connecteurs

La **fibre** transporte de la lumière dans un cœur en verre. Elle va beaucoup plus loin que le cuivre, supporte des débits élevés et est **insensible aux interférences électromagnétiques**. Une liaison utilise normalement **deux brins** : un pour émettre, un pour recevoir. Les commutateurs reçoivent la fibre par des modules émetteurs-récepteurs **SFP**, qui doivent correspondre au type de fibre.

| | Multimode (MMF) | Monomode (SMF) |
| --- | --- | --- |
| Cœur | Large : 50 ou 62,5 µm | Petit : environ 9 µm |
| Source lumineuse | En général 850 nm (LED ou laser VCSEL) | Laser, 1310 ou 1550 nm |
| Distance | Centaines de mètres | Kilomètres |
| Usage typique | Dans un bâtiment ou un centre de données | Entre bâtiments, campus, liaisons opérateur |
| Exemple (fiche technique SFP Cisco) | 1000BASE-SX : 220 m à 1 000 m selon la qualité de la fibre | 1000BASE-LX/LH : 10 km (sur multimode, jusqu'à 550 m seulement avec un cordon de conditionnement de mode) |

Connecteurs fibre :

| Connecteur | Aspect | Usage |
| --- | --- | --- |
| **LC** | Petit carré à loquet ; en général par paire (duplex) | Le plus courant aujourd'hui, sur les modules SFP |
| **SC** | Connecteur carré plus grand | Panneaux de brassage, équipements d'opérateur |
| **ST** | Connecteur rond | Installations anciennes |
| **MPO** | Rectangulaire, 12 fibres dans un connecteur (MPO-12) | Optiques parallèles à 40 et 100 Gbit/s dans les centres de données |

> **Conseil d'examen.** Choisissez la fibre quand le besoin mentionne une **longue distance** (au-delà de 100 m), du **bruit électrique** (atelier d'usine, gaine d'ascenseur), une liaison **entre bâtiments** (aucune liaison électrique entre eux) ou un **très haut débit**. Choisissez la monomode pour des kilomètres, la multimode pour des liaisons dans un bâtiment.

<!-- section: wired-interference | objectives: 3.2.1 -->
## Interférences sur le cuivre et la fibre

Le cuivre transporte des signaux électriques et subit donc :

- les **interférences électromagnétiques** (EMI) : moteurs, ascenseurs, éclairage fluorescent, groupes électrogènes et câbles d'alimentation qui longent le câble de données ;
- la **diaphonie** (crosstalk) : le signal d'une paire déborde sur une autre, surtout quand les fils sont détorsadés au niveau d'un connecteur mal serti ;
- l'**atténuation** : le signal s'affaiblit avec la distance, d'où la limite de 100 m.

Les symptômes sont des erreurs et des retransmissions, une liaison qui renégocie une vitesse plus basse, ou une liaison qui tombe et remonte. Remèdes : éloigner les câbles de données des câbles d'alimentation, utiliser du STP près des machines lourdes, refaire les connecteurs ou passer à la fibre.

La **fibre** n'est pas sensible aux EMI, mais elle est fragile : courbures trop serrées, extrémités de connecteur sales, câble écrasé et brins d'émission et de réception inversés sont ses pannes classiques.

<!-- section: wireless | objectives: 3.2.1 -->
## Wi-Fi : 802.11 dans des bandes sans licence

Le Wi-Fi (IEEE **802.11**) utilise des bandes radio **sans licence** : chacun peut y émettre, dans les limites de puissance fixées par le régulateur de chaque pays, sans acheter de fréquences. C'est pourquoi le Wi-Fi est peu coûteux à déployer, et pourquoi les voisins et d'autres appareils partagent les mêmes ondes.

| Bande | Portée et pénétration | Canaux et encombrement | Normes |
| --- | --- | --- | --- |
| **2,4 GHz** | Plus longue portée, traverse mieux les murs | Seulement 3 canaux sans chevauchement (1, 6, 11) ; encombrée | 802.11b/g/n/ax |
| **5 GHz** | Portée plus courte | Beaucoup plus de canaux ; certains doivent éviter les radars (DFS) | 802.11a/n/ac/ax |
| **6 GHz** | Portée la plus courte | Bande la plus large et la plus dégagée ; appareils Wi-Fi 6E et Wi-Fi 7 uniquement ; WPA2 non autorisé (WPA3 ou Enhanced Open) | 802.11ax (Wi-Fi 6E), 802.11be (Wi-Fi 7) |

Noms Wi-Fi : Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 et 6E = 802.11ax, Wi-Fi 7 = 802.11be.

**Sources d'interférences sans fil :**

- Les appareils qui ne sont pas du Wi-Fi : **fours à micro-ondes** et babyphones dans la bande 2,4 GHz, ainsi que les appareils **Bluetooth**, téléphones sans fil et caméras sans fil que Meraki cite parmi les sources d'interférences courantes.
- Les **autres réseaux Wi-Fi** sur le même canal ou sur des canaux qui se chevauchent (interférences cocanal et de canal adjacent), fréquentes dans les immeubles.
- Les **obstacles** qui absorbent ou réfléchissent le signal : murs en béton et en brique, **métal** (ascenseurs, armoires de rangement, vitrages à revêtement métallique), **eau** (aquariums, foule). Les fréquences élevées sont davantage affaiblies.
- Les radars sur les canaux DFS de la bande 5 GHz obligent le point d'accès à changer de canal.

> **Piège d'examen.** Un ordinateur portable dont l'adaptateur Wi-Fi 6 n'est pas compatible 6E (il ne gère que 2,4 et 5 GHz) ne voit pas un réseau proposé uniquement en 6 GHz. Les clients en 6 GHz doivent prendre en charge WPA3 : WPA2 n'est pas autorisé en 6 GHz, même quand le point d'accès propose un SSID en mode de transition WPA2/WPA3 qui n'utilise WPA2 qu'en 2,4 et 5 GHz. Une fréquence plus élevée signifie aussi **moins** de portée, pas plus.

<!-- section: cellular | objectives: 3.2.1 -->
## Technologies cellulaires

Les réseaux cellulaires (**4G LTE**, **5G**) utilisent des fréquences **sous licence** : un opérateur mobile achète des droits exclusifs sur ses fréquences, si bien qu'aucun tiers ne peut y émettre. L'accès exige une carte **SIM** ou une **eSIM** et un forfait de données de l'opérateur.

- La couverture dépend de la distance à l'antenne relais et du bâtiment : sous-sols et structures métalliques affaiblissent le signal.
- Usages : téléphones et tablettes, points d'accès mobiles, sites sans internet filaire et **liaisons WAN de secours** qui prennent le relais quand la connexion filaire tombe. Les passerelles cellulaires Cisco Meraki **MG**, gérées depuis le tableau de bord Meraki, fournissent une telle liaison montante cellulaire à un site.
- Le débit et la latence varient avec la force du signal et le nombre d'utilisateurs de la cellule ; les forfaits peuvent être plafonnés.

<!-- section: choose-medium | objectives: 3.2.1 -->
## Choisir entre filaire, Wi-Fi et cellulaire

| Besoin | Meilleur choix |
| --- | --- |
| PC de bureau ou serveur qui exige un débit stable et maximal | Ethernet filaire (cuivre) |
| Liaison entre deux bâtiments distants de 2 km | Fibre monomode |
| Câblage traversant une usine pleine de moteurs | Fibre (ou cuivre STP) |
| Ordinateurs portables et téléphones qui se déplacent dans un bureau | Wi-Fi (5 ou 6 GHz si les clients le prennent en charge) |
| Ancien lecteur de codes-barres qui ne prend en charge que 802.11g | Wi-Fi 2,4 GHz |
| Borne isolée sans internet filaire, ou secours si la ligne internet tombe | Cellulaire (4G LTE ou 5G) |
| Éviter les interférences du Wi-Fi et des appareils des voisins | Filaire, ou cellulaire sur des fréquences sous licence |

<!-- section: key-points -->
## Points clés

- Paire torsadée : UTP ou STP, RJ-45, 100 m au maximum par canal cuivre ; Cat 5e 1 Gbit/s, Cat 6a 10 Gbit/s sur 100 m.
- Câble droit entre appareils différents, câble croisé entre appareils de même type ; l'Auto-MDIX rend le choix automatique sur la plupart des ports actuels.
- Coaxial avec connecteur de type F pour les modems câble, BNC pour l'ancien matériel ; RJ-11 pour les lignes téléphoniques et le DSL.
- Fibre : insensible aux EMI ; multimode pour des centaines de mètres, monomode pour des kilomètres ; connecteurs LC, SC, ST, MPO ; les modules SFP doivent correspondre à la fibre.
- Interférences sur le cuivre : EMI, diaphonie, atténuation. Interférences Wi-Fi : micro-ondes, Bluetooth, autres réseaux, murs, métal, eau.
- 802.11 est sans licence : 2,4 GHz (portée, 3 canaux, encombrée), 5 GHz (plus de canaux), 6 GHz (Wi-Fi 6E/7 uniquement, pas de WPA2). Le cellulaire est sous licence et exige une SIM ou une eSIM.
