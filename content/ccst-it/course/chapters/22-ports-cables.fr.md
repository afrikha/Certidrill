Beaucoup d'appels au support se terminent par « branchez-le sur l'autre port ». Pour en arriver là, le technicien doit reconnaître un port à partir de la description de l'utilisateur ou d'une photo, savoir quel signal il transporte (vidéo numérique ou analogique, audio, données, alimentation) et choisir le bon câble ou le bon adaptateur. L'examen demande d'identifier les ports et les câbles, de les associer aux appareils et de choisir le convertisseur qui fonctionne.

<!-- section: video-ports | objectives: 2.3.1 -->
## Les ports vidéo

| Port | Signal | Audio | Où le trouver |
| --- | --- | --- | --- |
| **HDMI** | Vidéo, audio et données numériques | Oui | Téléviseurs, vidéoprojecteurs, écrans, portables, stations d'accueil ; versions plus petites Mini HDMI et Micro HDMI sur certains petits appareils |
| **DisplayPort** | Vidéo et audio numériques | Oui | Écrans professionnels, cartes graphiques, stations d'accueil ; le **Mini DisplayPort** est un connecteur plus petit pour la même interface |
| **DVI** | Vidéo ; **DVI-D** numérique uniquement (simple ou double liaison), **DVI-A** analogique uniquement, **DVI-I** les deux | Non | Anciens écrans et anciennes cartes graphiques |
| **VGA** | Vidéo **analogique** uniquement | Non | Écrans et vidéoprojecteurs anciens : connecteur à 15 broches sur trois rangées, en général avec deux vis |
| **USB-C** | Vidéo numérique quand le port prend en charge le **mode alternatif DisplayPort (DisplayPort Alt Mode)** ou Thunderbolt | Selon le port | Portables, tablettes, téléphones, écrans récents |

Ce que l'examen vous demande de décider :

- Un seul câble pour l'image et le son vers un téléviseur ou un vidéoprojecteur : **HDMI** (ou DisplayPort vers un écran).
- Le seul connecteur vidéo analogique de la liste : **VGA**. La qualité analogique se dégrade sur les câbles longs et aux hautes résolutions ; préférez une connexion numérique quand les deux extrémités en proposent une.
- Un ordinateur de bureau avec une carte graphique séparée : branchez l'écran sur les **ports de la carte graphique**, en général horizontaux en bas du panneau arrière, pas sur les ports vidéo de la carte mère.
- Pas d'image après le branchement d'un écran : vérifiez que la **source d'entrée** de l'écran correspond au port utilisé (HDMI 1, DisplayPort…).

> **Piège d'examen.** Un port USB-C ne transporte pas toujours la vidéo. Sur un portable, un port USB-C n'alimente un écran que s'il prend en charge le mode alternatif DisplayPort ou Thunderbolt ; le fabricant marque en général ces ports d'un symbole d'écran ou du symbole Thunderbolt.

<!-- section: usb-thunderbolt | objectives: 2.3.1 -->
## Les connecteurs USB et Thunderbolt

| Connecteur | Forme | Utilisation courante |
| --- | --- | --- |
| **USB-A** | Rectangle plat, ne s'insère que dans un sens | Ordinateurs, chargeurs, concentrateurs (côté hôte) ; claviers, souris et clés USB s'y branchent |
| **USB-B** | Carré aux coins supérieurs biseautés | Imprimantes, scanners, certains disques externes et stations d'accueil (côté appareil) |
| **Micro USB** | Petit, en forme de trapèze | Anciens téléphones Android, petits appareils, accessoires |
| **USB-C** | Petit ovale, **réversible** | Portables, téléphones, tablettes, stations d'accueil et écrans actuels : données, alimentation et, sur certains ports, vidéo |

L'USB-C est une **forme de connecteur** ; ce que fait un port USB-C dépend du port et du câble :

- **Données** : l'USB 3.2 définit 5, 10 et 20 Gbit/s ; l'USB4 atteint jusqu'à 80 Gbit/s avec des câbles certifiés. L'USB 2.0 est beaucoup plus lent. Les ports USB 3.x de type A pleine taille ont souvent une languette bleue.
- **Alimentation** : l'USB Power Delivery charge les portables par l'USB-C, jusqu'à 100 W avec la spécification précédente et jusqu'à 240 W depuis sa révision 3.1, avec un câble prévu pour cette puissance.
- **Vidéo** : uniquement sur les ports dotés du mode alternatif DisplayPort ou de Thunderbolt.

**Thunderbolt 3 et Thunderbolt 4** utilisent le **connecteur USB-C** et transportent données, écrans et alimentation par un seul port, pour les stations d'accueil, le stockage externe rapide et les écrans. Un port Thunderbolt est marqué du **symbole Thunderbolt (un éclair)**. La compatibilité fonctionne vers le bas : un port Thunderbolt 4 accepte les appareils Thunderbolt 3 et USB-C, un port Thunderbolt 3 accepte les appareils USB-C, et l'USB4 est compatible avec Thunderbolt 3. L'inverse n'est pas garanti : un appareil Thunderbolt branché sur un port USB-C sans le symbole peut ne pas fonctionner.

> **Piège d'examen.** « Ça rentre, donc ça marche » est faux avec l'USB-C. Deux ports d'apparence identique peuvent différer en débit, en charge et en vidéo, tout comme deux câbles USB-C. Vérifiez le symbole à côté du port et les caractéristiques du câble.

<!-- section: serial-network-ports | objectives: 2.3.1 -->
## Les ports série et réseau

**Ports série.** Le port série classique des ordinateurs (RS-232) utilise un **connecteur en D à 9 broches** sur deux rangées (DB-9). Peu d'ordinateurs en ont encore un, mais les techniciens utilisent toujours des liaisons série pour accéder à la **console** des équipements réseau : le port console d'un commutateur Cisco est un port RJ-45 utilisé avec un câble RJ-45 vers DB-9, ou un port console USB (mini-B ou micro-B selon le modèle). Sur un portable sans port série, un **adaptateur USB-série** avec son pilote en fournit un. Les réglages du terminal pour une console Cisco sont 9600 bit/s, 8 bits de données, pas de parité, 1 bit d'arrêt, pas de contrôle de flux.

Le **RJ-45** est le connecteur modulaire à 8 broches des câbles Ethernet à paires torsadées. Ne le confondez pas avec le connecteur téléphonique plus étroit (RJ-11) utilisé par les lignes téléphoniques, les télécopieurs (fax) et les modems DSL. Un port Ethernet a en général des voyants de liaison et d'activité : aucun voyant signifie aucune liaison physique (câble débranché, abîmé, ou port du commutateur désactivé).

| Câble | Construction | Utilisation |
| --- | --- | --- |
| **UTP**, paire torsadée non blindée | Quatre paires torsadées, sans blindage ; la torsade annule l'essentiel des interférences | Presque tout l'Ethernet de bureau et domestique |
| **STP**, paire torsadée blindée | Feuillard ou tresse autour des paires ou du câble entier, qui doit être relié à la terre | Lieux à fortes interférences électromagnétiques (moteurs, machines industrielles, lignes électriques proches) |

L'Ethernet à paires torsadées est limité à **100 m** par câble, du commutateur à l'appareil. La catégorie du câble fixe le débit : **catégorie 5 ou supérieure** pour 1 Gbit/s (1000BASE-T, les quatre paires ; les catégories 5e et 6 conviennent), **catégorie 6A** pour 10 Gbit/s sur 100 m. La catégorie 6 ne porte 10 Gbit/s que jusqu'à 55 m.

> **Conseil d'examen.** Des interférences près de machines lourdes appellent du STP (ou de la fibre) ; une longueur de plus de 100 m appelle un commutateur intermédiaire ou de la fibre, pas une meilleure catégorie de cuivre.

<!-- section: power-cables | objectives: 2.3.1 -->
## Les câbles d'alimentation

| Appareil | Câble d'alimentation | Vérification |
| --- | --- | --- |
| **Ordinateur de bureau** | Cordon secteur amovible branché dans l'embase du bloc d'alimentation (connecteur IEC C13, le même type que celui des écrans et de nombreux équipements réseau) ; certains blocs d'alimentation ont leur propre interrupteur à l'arrière | Cordon bien enfoncé aux deux extrémités, prise ou multiprise sous tension, interrupteur du bloc d'alimentation en marche |
| **Portable** | Adaptateur secteur (bloc chargeur) : cordon secteur vers l'adaptateur, câble continu vers le portable par un connecteur cylindrique (jack), **USB-C** (USB Power Delivery) ou **MagSafe** sur les portables Mac | Puissance de l'adaptateur au moins égale aux besoins du portable ; le bon connecteur (MagSafe 3 n'est pas compatible avec MagSafe et MagSafe 2) |
| **Mobile** | Chargeur et câble USB : **USB-C** sur les téléphones et tablettes actuels, **Micro USB** sur les anciens appareils Android, **Lightning** sur les anciens iPhone et iPad | Câble et chargeur qui fonctionnent avec un autre appareil ; saleté dans le port |

Un adaptateur moins puissant que ce dont le portable a besoin peut charger lentement, ou pas du tout quand le portable travaille beaucoup. Remplacez un cordon ou un adaptateur abîmé ; ne le réparez jamais.

> **Piège d'examen.** Un portable qui fonctionne sur batterie mais ne charge pas n'a pas forcément une batterie morte : vérifiez d'abord la prise, les deux extrémités des câbles de l'adaptateur, le connecteur et la puissance de l'adaptateur.

<!-- section: converters | objectives: 2.3.1 -->
## Convertisseurs et adaptateurs

Un adaptateur change le connecteur ; un convertisseur change aussi le signal. Le sens compte :

| Besoin | Solution |
| --- | --- |
| Portable USB-C vers un écran HDMI, DisplayPort, DVI ou VGA | Adaptateur ou câble USB-C vers HDMI, DisplayPort, DVI ou VGA ; le port USB-C doit prendre en charge le mode alternatif DisplayPort ou Thunderbolt |
| Sortie numérique (HDMI, DisplayPort) vers un vidéoprojecteur VGA | Convertisseur **actif** : il contient une puce qui transforme le signal numérique en analogique |
| Sortie VGA vers une entrée numérique (HDMI, DVI-D) | Convertisseur **actif** : analogique vers numérique |
| Sortie DVI-I vers un écran VGA | Simple adaptateur passif : le DVI-I combine signaux numériques et analogiques dans le même connecteur, l'adaptateur ne change donc que le connecteur |
| Sortie DVI-D vers un écran VGA | Un adaptateur passif ne fonctionne pas : le DVI-D n'a pas de signal analogique |
| Portable uniquement USB-C, réseau filaire nécessaire | Adaptateur USB-C vers Ethernet |
| Clé USB-A sur un portable uniquement USB-C | Adaptateur USB-C vers USB-A |
| Portable sans port série, accès console à un commutateur | Adaptateur USB-série (avec son pilote) et câble console |
| Appareil Thunderbolt 2 sur un port Thunderbolt 3 | Adaptateur Thunderbolt 3 vers Thunderbolt 2 |

Une **station d'accueil** ou un adaptateur multiport combine plusieurs de ces solutions : un seul câble USB-C ou Thunderbolt vers le portable, et vidéo, Ethernet, USB-A et alimentation sur la station.

> **Piège d'examen.** Un adaptateur n'ajoute jamais une capacité qui manque au port : un adaptateur USB-C vers HDMI sur un port USB-C sans prise en charge vidéo n'affiche aucune image, et un adaptateur passif ne peut pas transformer de l'analogique en numérique.

<!-- section: locating-ports | objectives: 2.3.1 -->
## Aider un utilisateur à localiser et identifier un port

Au téléphone, l'utilisateur ne sait pas toujours nommer un port. Guidez-le avec ce qu'il peut voir :

1. **Où** : côté du portable, arrière de l'ordinateur de bureau (le groupe de ports de la carte mère en haut, les cartes d'extension en dessous), arrière ou dessous de l'écran, station d'accueil.
2. **Forme et taille** : rectangle plat (USB-A), petit ovale (USB-C), carré (USB-B), trapèze large à 15 broches sur trois rangées (VGA), large avec de nombreuses broches et deux vis (DVI), la fiche plus large qu'une fiche téléphonique, avec un clip (RJ-45).
3. **Symbole ou libellé** imprimé à côté du port : éclair Thunderbolt, HDMI, icône d'écran, icône réseau.
4. **Couleur** : connecteurs VGA bleus, languettes bleues dans beaucoup de ports USB 3.x.
5. En cas de doute, demandez une **photo** du port et de l'extrémité du câble.

Vérifiez ensuite **les deux extrémités** du câble, et que l'appareil à l'autre bout est allumé et réglé sur la bonne entrée.

> **Conseil d'examen.** Dans un scénario, la réponse centrée sur l'utilisateur décrit le port avec des mots simples (« le petit port ovale sur le côté gauche, à côté du symbole en forme d'éclair ») plutôt que de nommer une norme que l'utilisateur ne connaît pas.

<!-- section: key-points -->
## Points clés

- HDMI et DisplayPort : vidéo et audio numériques. DVI : vidéo, DVI-D numérique, DVI-A analogique, DVI-I les deux. VGA : vidéo analogique uniquement, 15 broches.
- USB-A côté hôte, USB-B côté appareil (imprimantes), Micro USB anciens téléphones, USB-C réversible ; les capacités de l'USB-C (débit, alimentation jusqu'à 240 W, vidéo) dépendent du port et du câble.
- Thunderbolt 3/4 utilisent le connecteur USB-C, sont marqués du symbole éclair et acceptent les appareils USB-C ; l'inverse n'est pas garanti.
- Le port série (DB-9, RS-232) survit pour les consoles d'équipements réseau, souvent via des adaptateurs USB-série ; console Cisco : 9600, 8 bits de données, pas de parité, 1 bit d'arrêt.
- RJ-45 pour l'Ethernet (RJ-11 pour le téléphone) ; UTP dans la plupart des cas, STP là où les interférences sont fortes ; 100 m au maximum ; catégorie 5 ou supérieure pour 1 Gbit/s, 6A pour 10 Gbit/s sur 100 m (catégorie 6 : 55 m).
- Ordinateur de bureau : cordon secteur IEC ; portable : bloc chargeur avec connecteur jack, USB-C ou MagSafe et une puissance suffisante ; mobile : USB-C, Micro USB ou Lightning.
- Du numérique vers l'analogique (ou l'inverse), il faut un convertisseur actif ; un adaptateur n'ajoute jamais une capacité qui manque au port.
