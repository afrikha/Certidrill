Un technicien de support identifie ce qui se trouve dans un ordinateur de bureau, ajoute ou remplace la mémoire, le stockage et les cartes d'extension, maintient les pilotes en état avec le Gestionnaire de périphériques et se débarrasse des anciennes pièces de façon responsable. L'examen vous demande de nommer un composant d'après sa description, de choisir la pièce qui convient à un emplacement donné, de choisir la bonne action du Gestionnaire de périphériques pour un problème de pilote et de reconnaître la bonne façon de se défaire d'un matériel qui contient des données ou des batteries.

<!-- section: cpu-motherboard | objectives: 2.4.1 -->
## Processeur et carte mère

La **carte mère** (system board) est le circuit imprimé principal : tous les autres composants s'y branchent.

| Élément de la carte mère | Rôle |
| --- | --- |
| Socket du processeur | Reçoit le processeur ; un processeur ne s'installe que dans le type de socket prévu pour lui |
| Emplacements mémoire (RAM) | Reçoivent les barrettes de mémoire |
| Emplacements d'extension PCIe | Reçoivent les cartes d'extension : graphiques, sans fil, réseau, contrôleurs de stockage |
| Emplacements M.2 | Reçoivent de petites cartes : SSD et, sur certaines cartes mères, cartes Wi-Fi et Bluetooth |
| Ports SATA | Raccordent les disques de 2,5 et 3,5 pouces par un câble de données SATA |
| Connecteurs d'alimentation | Reçoivent le courant du bloc d'alimentation (PSU) : un connecteur principal et un connecteur séparé pour le processeur |
| Puce du microprogramme | Stocke le microprogramme UEFI (ou le BIOS hérité) qui démarre l'ordinateur |
| Panneau d'E/S arrière | Les ports à l'arrière du boîtier : USB, réseau, audio et sorties vidéo de la carte graphique intégrée au processeur |

Les cartes mères existent en plusieurs **formats** (form factors), comme ATX, microATX et Mini-ITX : le boîtier et le bloc d'alimentation doivent correspondre au format.

Le **processeur** (CPU) exécute les instructions du système d'exploitation et des applications. Il est placé dans son socket sous un ventirad (dissipateur et ventilateur), avec de la pâte thermique entre les deux. Son **architecture** décide des logiciels qui peuvent s'y exécuter : **x64** (processeurs Intel et AMD 64 bits), **x86** (32 bits), **Arm64** (appareils Windows on Arm, Mac à puce Apple silicon). Ne démontez pas un ventirad pour lire le modèle d'un processeur : le système d'exploitation vous l'indique.

| Pour trouver | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Modèle et cœurs du processeur | Gestionnaire des tâches (Task Manager), onglet **Performances** > Processeur ; Paramètres > Système > Informations système (Settings > System > About) | Menu Pomme > **À propos de ce Mac** : **Puce** (Apple silicon) ou **Processeur** (Intel) | `lscpu` |
| Modèle de la carte mère | Informations système (System Information, `msinfo32`), Résumé système (indiqué comme BaseBoard) | À propos de ce Mac indique le modèle du Mac | La carte elle-même ou la documentation de l'ordinateur |
| Architecture | Paramètres > Système > Informations système, Type du système | À propos de ce Mac (Puce ou Processeur) | `uname -m` |

```powershell
msinfo32
Get-CimInstance -ClassName Win32_Processor | Select-Object Name, NumberOfCores
Get-CimInstance -ClassName Win32_BaseBoard | Select-Object Manufacturer, Product
```

```bash
uname -m
lscpu
```

`uname -m` affiche le nom du matériel de la machine, par exemple `x86_64` sur un système Linux 64 bits Intel ou AMD.

> **Piège d'examen.** Le modèle de la carte mère est aussi imprimé sur la carte elle-même, en général entre les emplacements. Le modèle du processeur est sous le ventirad : lisez-le dans le système d'exploitation, jamais en démontant le ventirad.

<!-- section: ram-storage-cards | objectives: 2.4.2 -->
## RAM, stockage interne et cartes d'extension

La **mémoire (RAM)** contient les programmes et les données en cours d'utilisation ; elle se vide quand l'ordinateur s'éteint.

- Les barrettes **DIMM** équipent les ordinateurs de bureau ; les barrettes **SO-DIMM**, plus courtes, équipent les ordinateurs portables et les PC compacts.
- N'achetez que le type de mémoire indiqué par le manuel de la carte mère ou de maintenance (par exemple DDR4 ou DDR5), et vérifiez-y la capacité maximale, l'ordre de remplissage des emplacements et si les barrettes doivent être identiques (même capacité et même vitesse).
- Les barrettes ont un détrompeur : alignez l'encoche sur l'emplacement, puis enfoncez la barrette uniformément jusqu'à ce qu'elle soit complètement en place (elle s'enclenche avec un déclic). Vérifiez ensuite la mémoire RAM installée dans Paramètres > Système > Informations système ou dans le Gestionnaire des tâches (**Performances** > Mémoire).

**Stockage interne**

| Périphérique | Interface et raccordement | Remarques |
| --- | --- | --- |
| Disque dur (HDD) | SATA : câble de données vers la carte mère, câble d'alimentation SATA depuis le PSU | Plateaux en rotation ; grande capacité et bon marché, le plus lent |
| SSD SATA 2,5 pouces | SATA, les deux mêmes câbles | Mémoire flash ; bien plus rapide qu'un HDD ; limité par l'interface SATA |
| SSD M.2 SATA | Emplacement M.2, sans câble | M.2 est la forme de la carte ; celle-ci utilise toujours le protocole SATA |
| SSD M.2 NVMe | Emplacement M.2, lignes PCIe, sans câble | Le plus rapide de la liste ; l'emplacement doit prendre en charge NVMe |

**M.2** désigne un format (la carte et son emplacement), pas une vitesse : une carte M.2 est soit SATA, soit NVMe, et un emplacement M.2 donné peut accepter l'un, l'autre ou les deux. Les cartes M.2 existent en plusieurs longueurs, indiquées dans leur nom de format (une carte **M.2 2280** mesure 80 mm de long) : l'emplacement doit accepter cette longueur. Un nouveau disque doit être initialisé et partitionné dans la **Gestion des disques** (Disk Management, `diskmgmt.msc`) avant que l'Explorateur de fichiers l'affiche.

**Cartes d'extension**

- **Carte graphique** : dans l'emplacement PCIe x16 ; beaucoup demandent des connecteurs d'alimentation supplémentaires depuis le PSU et une puissance suffisante du PSU. Branchez l'écran sur les sorties de la **carte graphique**, pas sur celles de la carte mère.
- **Carte sans fil (Wi-Fi) et carte Bluetooth** : carte PCIe ou carte M.2, souvent les deux fonctions sur une même carte ; rebranchez les antennes. Un adaptateur USB est l'alternative sans outil.

Ordre d'installation : sauvegarder si le stockage est concerné, arrêter l'ordinateur, **débrancher le cordon d'alimentation**, porter un bracelet antistatique (ESD), installer la pièce, refermer le boîtier, mettre sous tension, installer le pilote, vérifier.

> **Piège d'examen.** Un utilisateur installe une nouvelle carte graphique et constate toujours de faibles performances graphiques : le câble de l'écran est encore branché sur le port vidéo de la carte mère, qui utilise la carte graphique intégrée au processeur.

<!-- section: expansion-compatibility | objectives: 2.4.3 -->
## Interfaces et compatibilité des cartes d'extension

| Interface | Utilisée par | Règle de compatibilité |
| --- | --- | --- |
| PCIe x1, x4, x8, x16 | Cartes réseau, sans fil, son, contrôleurs de stockage, cartes graphiques | Le nombre est le nombre de lignes de l'emplacement ; la taille physique d'un emplacement et les lignes qu'il fournit peuvent différer, donc le manuel de la carte mère indique les cartes que chaque emplacement accepte. Les grandes cartes graphiques (double largeur) demandent un emplacement x16 |
| M.2 | SSD, cartes Wi-Fi et Bluetooth | Le protocole pris en charge par l'emplacement (SATA, NVMe ou les deux) et la longueur de la carte doivent correspondre à la carte |
| SATA | HDD, SSD 2,5 pouces, lecteurs optiques | Demande un port SATA libre et un connecteur d'alimentation SATA |
| USB (panneau arrière ou connecteurs internes du panneau avant) | Périphériques externes, adaptateurs USB | Pas d'ouverture du boîtier ; vérifiez la version USB pour le débit |

Avant de commander ou d'installer une carte, vérifiez :

1. **Un emplacement libre** du bon type et de la bonne largeur, et qu'il est disponible dans cette configuration : le manuel de la carte mère ou du serveur indique quand un emplacement dépend d'un autre composant ou est désactivé quand un autre connecteur est utilisé (sur le serveur Cisco UCS C240 M5, par exemple, certains emplacements de riser demandent le second processeur).
2. **L'encombrement** : longueur et hauteur de la carte (équerre pleine hauteur ou low-profile) par rapport au boîtier.
3. **L'alimentation** : puissance du PSU et connecteurs dont la carte a besoin.
4. **La prise en charge du pilote** par le système d'exploitation et son architecture. Sous Windows on Arm, les applications x86 et x64 s'exécutent par émulation, mais les pilotes ne sont jamais émulés : un périphérique a besoin d'un **pilote Arm64**.
5. **La prise en charge par le microprogramme** : certaines cartes demandent une mise à jour du microprogramme (UEFI) de la carte mère.

> **Conseil d'examen.** « Cette carte fonctionnera-t-elle dans ce PC ? » se règle par l'emplacement, l'encombrement, l'alimentation et le pilote, dans cet ordre. Une carte qui entre physiquement mais n'a pas de pilote pour le système d'exploitation ne fonctionne pas.

<!-- section: device-manager-drivers | objectives: 2.4.4 -->
## Gérer les pilotes avec le Gestionnaire de périphériques

Un **pilote** est le logiciel qui permet à Windows d'utiliser un périphérique. Le **Gestionnaire de périphériques** (Device Manager) liste chaque périphérique par type avec son état et son pilote. Ouvrez-le depuis Démarrer (recherchez « Gestionnaire de périphériques »), par un clic droit sur Démarrer ou avec `devmgmt.msc`.

| Besoin | Action dans le Gestionnaire de périphériques |
| --- | --- |
| Installer un pilote plus récent | Clic droit sur le périphérique > **Mettre à jour le pilote** (Update driver) > recherche automatique (Search automatically for drivers), ou recherche sur l'ordinateur (Browse my computer for drivers) pour désigner un pilote téléchargé chez le fabricant |
| Un périphérique ne fonctionne plus après une mise à jour du pilote | **Propriétés** du périphérique > onglet **Pilote** > **Version précédente du pilote** (Roll Back Driver), droits d'administrateur requis |
| Réinstaller un pilote endommagé | Clic droit > **Désinstaller l'appareil** (Uninstall device), redémarrer (ou **Action** > **Rechercher les modifications sur le matériel**, Scan for hardware changes) : Windows tente de réinstaller le pilote ; certains appareils, comme les imprimantes, peuvent demander une réinstallation manuelle |
| Désactiver un périphérique sans le supprimer | Clic droit > **Désactiver l'appareil** (Disable device) ; **Activer l'appareil** pour le réactiver |
| Voir le fournisseur, la date et la version du pilote | **Propriétés** > onglet **Pilote** |
| Lire le problème d'un périphérique | **Propriétés** > **Général** > **État du périphérique** (Device status) |

Procurez-vous les pilotes d'abord par Windows Update, puis sur le site du fabricant du périphérique ou de l'ordinateur. Jamais sur un site de « téléchargement de pilotes » trouvé par une recherche : ces fichiers sont une source courante de logiciels malveillants.

```powershell
devmgmt.msc
Get-PnpDevice -Class 'DiskDrive'
```

> **Piège d'examen.** La version précédente du pilote (Roll Back Driver) est la réponse quand le problème a commencé juste après une mise à jour du pilote. Quand cette option n'est pas disponible, désinstallez l'appareil et recherchez les modifications sur le matériel, ou installez le pilote du fabricant.

<!-- section: e-waste | objectives: 2.4.5 -->
## Déchets électroniques : se défaire des composants

Les équipements électroniques contiennent des métaux, des plastiques et du verre de valeur, ainsi que des substances dangereuses : ils ne vont jamais dans les ordures ménagères ou les poubelles du bureau.

| Élément | Bonne pratique |
| --- | --- |
| Disques et tout appareil qui stocke des données | Supprimer d'abord les données : effacement sécurisé (sanitization) ou destruction physique du support selon la politique de l'entreprise (la référence habituelle est NIST SP 800-88, Guidelines for Media Sanitization) ; garder une trace |
| Batteries, surtout lithium-ion | Les retirer et les recycler à part ; jamais dans les ordures ménagères ni les bacs de recyclage ; manipuler avec précaution une batterie gonflée et ne pas la percer |
| Cartouches de toner et d'encre | Programmes de reprise ou de recyclage des fabricants et des revendeurs |
| Ordinateurs et pièces en état de marche | Réemploi, mise à niveau ou don (après suppression des données) avant le recyclage |
| Tout le reste | Un recycleur d'équipements électroniques certifié ou le programme de reprise du fabricant |

- Aux États-Unis, l'EPA reconnaît deux normes de certification pour les recycleurs d'équipements électroniques : **R2** (Responsible Recycling) et **e-Stewards**. Demandez au recycleur quelle certification il détient.
- Dans l'Union européenne, la directive DEEE (déchets d'équipements électriques et électroniques, WEEE en anglais) organise la collecte et le recyclage.
- Respectez la réglementation locale et la politique de l'entreprise, et mettez à jour l'inventaire des actifs quand un équipement sort.

> **Piège d'examen.** Supprimer des fichiers ou formater un disque ne le rend pas sûr à donner. La suppression des données (effacement sécurisé ou destruction) vient **avant** le recyclage, le don ou le retour d'un appareil.

<!-- section: key-points -->
## Points clés

- Carte mère : socket, emplacements RAM, emplacements PCIe et M.2, ports SATA, connecteurs d'alimentation, microprogramme. Formats ATX, microATX, Mini-ITX.
- Lisez le processeur et la carte mère dans le Gestionnaire des tâches, les Informations système (`msinfo32`), À propos de ce Mac, `lscpu` et `uname -m`, pas en démontant le ventirad.
- DIMM pour les ordinateurs de bureau, SO-DIMM pour les portables ; acheter le type de mémoire indiqué par le manuel, encoche alignée, barrette complètement enfoncée.
- M.2 est une forme : SATA ou NVMe, en plusieurs longueurs (2280 = 80 mm). NVMe est le plus rapide. Les nouveaux disques s'initialisent dans la Gestion des disques.
- Compatibilité : type et largeur de l'emplacement (d'après le manuel), disponibilité de l'emplacement, encombrement, alimentation, pilote pour le système et l'architecture (pilotes Arm64 sous Windows on Arm), microprogramme.
- Gestionnaire de périphériques : Mettre à jour le pilote, Version précédente du pilote, Désinstaller l'appareil puis rechercher les modifications, Désactiver, État du périphérique.
- Déchets électroniques : suppression des données d'abord, batteries à part, recycleurs certifiés (R2, e-Stewards), jamais la poubelle.
