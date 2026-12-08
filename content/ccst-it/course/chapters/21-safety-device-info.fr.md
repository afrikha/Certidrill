Avant d'ouvrir un ordinateur, un technicien protège deux choses : lui-même (choc électrique, incendie, blessures) et les composants (décharges électrostatiques). Avant de corriger quoi que ce soit, il doit souvent savoir ce qu'est l'appareil : son nom, son processeur, sa mémoire, son espace disque libre, la version de son système d'exploitation et ses adresses réseau. L'examen demande quelle mesure de sécurité convient à une situation et quel outil Windows ou macOS affiche une information donnée.

<!-- section: electrical-safety | objectives: 2.1.1 -->
## Sécurité électrique

| Règle | Pourquoi |
| --- | --- |
| Arrêter l'ordinateur et le **débrancher** avant d'ouvrir le boîtier ou de remplacer une pièce | Même éteint, le bloc d'alimentation d'un ordinateur de bureau maintient une alimentation de veille sur la carte mère tant qu'il est branché |
| Retirer la batterie d'un portable ou la déconnecter comme l'indique le manuel de maintenance | La batterie alimente la carte même sans le chargeur |
| **Ne jamais ouvrir un bloc d'alimentation** ni l'adaptateur secteur d'un portable ; remplacer l'unité entière | Les condensateurs internes peuvent garder une charge dangereuse après le débranchement |
| Retirer bagues, bracelets, montres et colliers avant de travailler sur un équipement sous tension | Le métal conduit, chauffe et peut brûler ou se souder aux bornes |
| Vérifier les cordons : remplacer un cordon effiloché, écrasé ou qui a chauffé, ne jamais le réparer au ruban adhésif | Un isolant abîmé signifie risque de choc et d'incendie |
| Éloigner les liquides des équipements ; ne pas toucher un équipement avec les mains mouillées | L'eau conduit |
| Ne pas surcharger les multiprises ni les brancher en cascade | Risque de surchauffe et d'incendie |
| Ne pas toucher un équipement sur lequel une personne est peut-être électrisée ; couper d'abord le courant | Vous feriez partie du circuit |

> **Piège d'examen.** « Laisser l'ordinateur branché pour qu'il reste relié à la terre » est une idée ancienne et une mauvaise réponse pour un technicien de support : débranchez l'ordinateur pour votre sécurité, et utilisez un bracelet antistatique pour les composants.

<!-- section: esd | objectives: 2.1.1 -->
## Décharges électrostatiques (ESD)

Une **décharge électrostatique (ESD)** est le passage brutal de l'électricité statique de votre corps ou de vos vêtements vers un composant quand vous le touchez. Une décharge bien trop faible pour être ressentie peut endommager des barrettes de mémoire, des processeurs, des cartes d'extension et des disques. Les dégâts peuvent être immédiats ou apparaître plus tard sous forme de pannes intermittentes.

| Mesure | Utilisation |
| --- | --- |
| **Bracelet antistatique** (ou bracelet de cheville) | Porté au contact de la peau, sa pince fixée au châssis de l'ordinateur (métal non peint) ; vous maintient au même potentiel que l'ordinateur |
| **Tapis antistatique** | Surface de travail pour l'ordinateur et les pièces retirées |
| **Sachets antistatiques (blindés)** | Stocker et transporter les composants ; laisser les pièces neuves dans leur sachet jusqu'à leur installation |
| Manipulation | Tenir cartes et barrettes par les bords ; ne jamais toucher broches, contacts ou puces |
| Toucher le châssis | Toucher le métal non peint du boîtier vous décharge, mais seulement à cet instant : un bracelet est plus fiable |
| Environnement | L'air sec augmente l'électricité statique ; éviter de travailler sur de la moquette et en vêtements synthétiques |

Un bracelet ne protège que contre la charge de votre corps : les vêtements peuvent encore porter une charge, gardez donc manches et tissus synthétiques loin des composants.

> **Conseil d'examen.** Quand un scénario parle d'installer de la RAM, une carte graphique ou un disque interne, la réponse de sécurité est le bracelet antistatique fixé au châssis, avec l'ordinateur arrêté et débranché.

<!-- section: fire-personal-safety | objectives: 2.1.1 -->
## Incendie et sécurité des personnes

**Incendie.** Un feu d'origine électrique se combat avec un extincteur adapté aux équipements sous tension : dans la classification américaine utilisée par l'OSHA, c'est la **classe C**, avec un agent qui ne conduit pas l'électricité, comme le **dioxyde de carbone (CO2)** ou la **poudre chimique**. D'autres pays utilisent d'autres lettres : lisez sur l'étiquette la mention « équipements électriques ».

- **N'utilisez jamais d'eau** sur un feu électrique : l'eau conduit l'électricité.
- Si c'est possible sans danger, coupez le courant de l'équipement.
- Utilisez l'extincteur selon la méthode PASS : **Pull**, tirer la goupille ; **Aim**, viser la base du feu ; **Squeeze**, presser la poignée ; **Sweep**, balayer de gauche à droite.
- Si le feu s'étend ou si la pièce se remplit de fumée, sortez, donnez l'alerte et appelez les secours. Repérez les sorties et les extincteurs avant d'en avoir besoin.

**Sécurité des personnes.**

| Danger | Bonne pratique |
| --- | --- |
| Équipements lourds (ordinateurs de bureau, imprimantes, onduleurs) | Soulever avec les jambes, dos droit, charge près du corps ; se faire aider ou utiliser un chariot |
| Câbles au sol | Les faire passer le long des murs ou sous des goulottes : risque de chute |
| Ventilateurs, rouleaux d'imprimante, pièces chaudes | Vêtements amples, cheveux longs et bijoux tenus à l'écart ; laisser refroidir les pièces chaudes (unité de fusion de l'imprimante) |
| Batterie lithium-ion gonflée ou endommagée | Cesser d'utiliser l'appareil, ne pas la percer ni la charger, suivre la procédure d'élimination |
| Toner, produits de nettoyage | Suivre la fiche de données de sécurité (FDS, SDS en anglais) du produit |
| Travail en hauteur, dans les faux plafonds | Échelle adaptée, jamais seul dans un endroit à risque |

> **Piège d'examen.** Le choc électrique menace le technicien ; l'ESD menace les composants. « Porter un bracelet antistatique » ne protège pas des condensateurs d'un bloc d'alimentation, et « débrancher l'ordinateur » ne protège pas une barrette de mémoire de l'électricité statique.

<!-- section: device-information | objectives: 2.2.1 -->
## Quelles informations, et où les trouver

Quand un utilisateur appelle, le technicien doit souvent identifier d'abord l'appareil. Demandez à l'utilisateur de lire les informations ; ne lui demandez pas de mot de passe.

| Information | Windows | macOS |
| --- | --- | --- |
| Nom d'hôte (nom de l'ordinateur) | Paramètres, Système, Informations système (Nom de l'appareil) ; `hostname` ; `ipconfig /all` (Host Name) | Réglages Système, Général, Informations (Nom) ; Général, Partage (nom d'hôte local) |
| Processeur | Paramètres, Système, Informations système ; Informations système (msinfo32) ; Gestionnaire des tâches, Performances, Processeur | À propos de ce Mac (Puce ou Processeur) |
| Mémoire (RAM) | Paramètres, Système, Informations système (Mémoire RAM installée) ; Gestionnaire des tâches, Performances, Mémoire | À propos de ce Mac (Mémoire) ; Moniteur d'activité, Mémoire |
| Espace disque | Explorateur de fichiers (Ce PC) ; Paramètres, Système, Stockage | Réglages Système, Général, Stockage |
| Version du système | Paramètres, Système, Informations système (Spécifications de Windows : édition et version) ; Informations système (msinfo32) | À propos de ce Mac (macOS) ; Réglages Système, Général, Informations |
| Adresses IPv4 et IPv6 | `ipconfig` ; Paramètres, Réseau et Internet | `ifconfig` ; Réglages Système, Réseau |
| Adresse MAC | `ipconfig /all` (Physical Address) | `ifconfig` (ether) ; Réglages Système, Réseau, Détails |

Sous Windows en français, la page Paramètres « Informations système » et l'outil « Informations système » (msinfo32) portent le même nom : la première est la page About des Paramètres, le second l'outil d'inventaire complet.

Reconnaissez les formats :

- **IPv4** : quatre nombres décimaux de 0 à 255, par exemple 192.168.10.57.
- **IPv6** : jusqu'à huit groupes de chiffres hexadécimaux séparés par des deux-points, par exemple 2001:db8:10::57. Une adresse qui commence par **fe80::** est **link-local** : toujours présente, valable uniquement sur la liaison locale.
- **Adresse MAC** : 48 bits écrits en 12 chiffres hexadécimaux, gravés dans la carte réseau. Windows sépare les paires par des tirets (3C-22-FB-41-7A-10), macOS et Linux par des deux-points (3c:22:fb:41:7a:10). Chaque carte (Wi-Fi, Ethernet) a la sienne.

<!-- section: windows-tools | objectives: 2.2.2 -->
## Les outils Windows

| Outil | Ouverture | Affiche |
| --- | --- | --- |
| **Gestionnaire des tâches** (Task Manager) | Ctrl+Maj+Échap, ou clic droit sur Démarrer | Vue en direct : Processus (applications et processus en arrière-plan avec leur utilisation du processeur, de la mémoire, du disque et du réseau), Performances (graphiques du processeur, de la mémoire, des disques, des cartes réseau, du GPU), Utilisateurs, Détails, Services |
| **Informations système** (System Information) | `msinfo32` | Inventaire : Résumé système (nom et version du système, nom du système, processeur, mémoire physique installée, BIOS), Composants (lecteurs, cartes réseau, périphériques à problème), Environnement logiciel |
| **Observateur d'événements** (Event Viewer) | `eventvwr.msc` | Historique : Journaux Windows (Application, Sécurité, Installation, Système) avec le niveau de chaque événement (Critique, Erreur, Avertissement, Information), sa date, sa source et son ID |
| **ipconfig** | Invite de commandes ou PowerShell | Configuration IP de chaque carte |

Choisir l'outil :

- « L'ordinateur est lent en ce moment, quel programme en est responsable ? » → **Gestionnaire des tâches**, Processus, trié par processeur ou mémoire.
- « Quel processeur et combien de RAM, pour une exigence logicielle ? » → **Informations système** (ou Paramètres, Système, Informations système).
- « L'ordinateur a redémarré de façon inattendue cette nuit, pourquoi ? » → **Observateur d'événements**, journal Système, erreurs autour de cette heure.
- « Quelle est l'adresse IP, la passerelle, le serveur DNS ou l'adresse MAC ? » → **ipconfig**.

`ipconfig` sans paramètre affiche les adresses IPv4 et IPv6, le masque de sous-réseau et la passerelle par défaut de chaque carte ; `ipconfig /all` affiche la configuration complète, dont le nom d'hôte, l'adresse physique (MAC), l'activation ou non du DHCP et les serveurs DNS.

```text
C:\> ipconfig /all

Windows IP Configuration

   Host Name . . . . . . . . . . . . : PC-ACCT-07

Wireless LAN adapter Wi-Fi:

   Physical Address. . . . . . . . . : 3C-22-FB-41-7A-10
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv6 Address. . . . . . . . . . . : 2001:db8:10::57(Preferred)
   Link-local IPv6 Address . . . . . : fe80::1c2b:5f9e:7d10:4a3b%12(Preferred)
   IPv4 Address. . . . . . . . . . . : 192.168.10.57(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.10.1
   DNS Servers . . . . . . . . . . . : 192.168.10.10
```

> **Piège d'examen.** Le Gestionnaire des tâches montre ce qui se passe maintenant ; il ne garde aucun historique des erreurs passées. Pour « ce qui s'est passé hier », la réponse est l'Observateur d'événements. Et `ipconfig` sans `/all` n'affiche ni l'adresse MAC ni les serveurs DNS.

<!-- section: macos-tools | objectives: 2.2.3 -->
## Les outils macOS

| Outil | Ouverture | Affiche |
| --- | --- | --- |
| **À propos de ce Mac** (About This Mac) | Menu Pomme, À propos de ce Mac | Puce (Apple silicon) ou processeur (Intel), mémoire, numéro de série, version de macOS ; Plus d'infos ouvre Réglages Système, Général, Informations |
| **Réglages Système** (System Settings) | Menu Pomme, Réglages Système | Général, Informations (nom, puce, mémoire, numéro de série, macOS, stockage, Rapport système) ; Général, Stockage ; Réseau (adresse IP et détails matériels) |
| **Moniteur d'activité** (Activity Monitor) | Applications, Utilitaires (ou Spotlight) | Vue en direct par catégorie : Processeur, Mémoire, Énergie, Disque, Réseau ; permet de quitter un processus |
| **Console** | Applications, Utilitaires (ou Spotlight) | Messages de journal et rapports, consultables par recherche, pour dépanner |
| **ifconfig** | Terminal | Interfaces réseau : `en0`, `en1`… avec adresse MAC, adresses IPv4 et IPv6 et état |

Pour un inventaire complet du matériel et des logiciels, Réglages Système, Général, Informations, puis **Rapport système** ouvre l'app Informations système (matériel installé et connecté, réseau, logiciels).

```bash
ifconfig en0 | grep -E "ether|inet|status"
```

```text
        ether 3c:22:fb:41:7a:10
        inet6 fe80::1c8a:3b2f:9e41:7d20%en0 prefixlen 64 secured scopeid 0xb
        inet 192.168.1.42 netmask 0xffffff00 broadcast 192.168.1.255
        inet6 2001:db8:1::42 prefixlen 64 autoconf secured
        status: active
```

Lisez-la ainsi : `ether` est l'adresse MAC, `inet` l'adresse IPv4 (le masque est en hexadécimal : 0xffffff00 = 255.255.255.0), `inet6` les adresses IPv6 (fe80:: est link-local, 2001:db8:1::42 une adresse globale), `status: active` une liaison qui fonctionne.

> **Conseil d'examen.** Associez chaque outil Windows à son équivalent Mac : Gestionnaire des tâches et Moniteur d'activité (processus en direct), Observateur d'événements et Console (journaux), Informations système et À propos de ce Mac ou Rapport système (inventaire), `ipconfig` et `ifconfig` (adresses). Sur un Mac, la commande est `ifconfig`, pas `ipconfig`.

<!-- section: key-points -->
## Points clés

- Arrêter et débrancher avant d'ouvrir un ordinateur ; ne jamais ouvrir un bloc d'alimentation ; retirer ses bijoux ; remplacer les cordons abîmés.
- ESD : bracelet antistatique fixé au châssis, tapis et sachets antistatiques, pièces tenues par les bords. Le bracelet protège les composants, le débranchement vous protège.
- Feu électrique : extincteur de classe C (États-Unis) comme le CO2 ou la poudre, jamais d'eau ; PASS ; sortir si le feu s'étend.
- Soulever avec les jambes, ranger les câbles, suivre la fiche de données de sécurité, traiter une batterie gonflée comme dangereuse.
- Windows : Gestionnaire des tâches (maintenant), Observateur d'événements (historique), Informations système (inventaire), `ipconfig /all` (nom d'hôte, MAC, adresses, DNS).
- macOS : Moniteur d'activité (maintenant), Console (journaux), À propos de ce Mac et Réglages Système (inventaire), `ifconfig` (ether, inet, inet6).
