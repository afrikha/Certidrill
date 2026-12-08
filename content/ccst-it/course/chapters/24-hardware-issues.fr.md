La plupart des tickets matériels se terminent par une cause simple : un câble, un interrupteur, un pilote manquant, un ordinateur trop faible pour l'application ou une mise à jour qui a mal tourné. L'examen donne un court symptôme et demande la première vérification, l'outil qui montre le problème, la signification d'un code d'erreur ou d'un voyant, ou la bonne décision sur une mise à jour du microprogramme.

<!-- section: basic-checks | objectives: 2.5.1 -->
## Dépannage de base : branché, alimenté, allumé

Commencez par les vérifications physiques les plus simples, dans l'ordre où circule le courant, avant toute étape logicielle :

1. **Branché** : le cordon d'alimentation est bien enfoncé **aux deux extrémités** (prise murale ou multiprise, et appareil) ; les câbles de données et vidéo sont bien raccordés aux deux extrémités.
2. **Raccordé à l'alimentation** : la prise fonctionne (testez-la avec un autre appareil), la multiprise ou le parafoudre est allumé, l'interrupteur du bloc d'alimentation à l'arrière d'un ordinateur de bureau est en marche, l'adaptateur d'un portable est branché sur le portable et son voyant de charge est allumé.
3. **Sous tension** : l'appareil lui-même est allumé, pas en veille. Pour un appel « pas d'affichage », l'**écran** est allumé et réglé sur la bonne source d'entrée (HDMI, DisplayPort…).
4. Appareils sans fil : piles ou batterie chargées, appareil allumé, récepteur ou appairage Bluetooth en place.
5. Redémarrez ensuite l'appareil, et seulement après passez aux pilotes, aux paramètres et au remplacement du matériel.

Demandez à l'utilisateur de décrire ce qu'il voit (voyants, sons, messages) et, quand c'est sans danger, de vérifier un câble pendant que vous êtes au téléphone. Notez chaque vérification dans le ticket :

```text
Ticket 4521 - Monitor shows "No signal" (user: accounting, desk 3B)
- Monitor power light on (amber). PC power light on (white).
- Video cable reseated at PC and monitor: no change.
- Monitor input set to HDMI; cable is DisplayPort. Input changed to DisplayPort: picture OK.
Result: resolved. Cause: wrong monitor input selected.
```

> **Piège d'examen.** Quand un appareil ne donne aucun signe de vie, la première action est de vérifier le raccordement électrique, pas de réinstaller un pilote, d'ouvrir le boîtier ou de remplacer l'appareil. « Avez-vous vérifié qu'il est branché ? » est une vraie étape de dépannage, posée avec courtoisie.

<!-- section: app-requirements | objectives: 2.5.2 -->
## Exigences de compatibilité des applications

Avant d'installer une application (ou quand elle refuse de s'installer ou fonctionne mal), comparez l'ordinateur avec la **configuration requise** de l'application.

| Exigence | Ce qu'il faut comparer | Où vérifier sous Windows | Où vérifier sous macOS |
| --- | --- | --- | --- |
| Architecture du processeur | Version x64, x86 (32 bits) ou Arm64 de l'application | Paramètres > Système > Informations système (About), Type du système | À propos de ce Mac : Puce (Apple silicon) ou Processeur (Intel) |
| RAM | Mémoire installée par rapport au minimum (et à la quantité recommandée) | Paramètres > Système > Informations système ; Gestionnaire des tâches > Performances > Mémoire | À propos de ce Mac |
| GPU | Modèle du processeur graphique, mémoire vidéo, version de DirectX ou Metal prise en charge | Gestionnaire des tâches > Performances > GPU | À propos de ce Mac |
| Espace disque | Espace libre sur le lecteur cible, plus de la place pour les données et les mises à jour | Explorateur de fichiers > Ce PC ; Paramètres > Système > Stockage | Réglages Système > Général > Stockage |

**Règles d'architecture**

- Windows 64 bits exécute les applications 32 bits (x86) grâce à sa couche WOW64. Un système d'exploitation 32 bits ne peut pas exécuter d'applications 64 bits.
- Windows 11 exige un processeur **64 bits** compatible.
- **Windows 11 on Arm** exécute nativement les applications Arm64 et émule les applications x86 et x64. Depuis Windows 11 version 24H2, l'émulateur s'appelle **Prism**. L'émulation ne couvre que les applications : les pilotes et autres composants en mode noyau doivent être Arm64, donc un périphérique ou un outil de sécurité sans pilote Arm64 ne fonctionne pas.
- Sur un **Mac à puce Apple silicon**, **Rosetta** traduit en arrière-plan les applications conçues pour les processeurs Intel. Dans le Finder, sélectionnez l'app et choisissez **Fichier > Lire des informations** (Get Info) : **Type** indique Application (Apple silicon), Application (Intel) ou Application (Universal, pour les deux). Apple indique qu'à partir de macOS 28, Rosetta ne prendra plus en charge que certains anciens jeux qui reposent sur des frameworks Intel : les apps uniquement Intel doivent être mises à jour.

**Configuration matérielle minimale de Windows 11**, une référence courante pour « ce PC peut-il l'exécuter ? » :

| Composant | Minimum |
| --- | --- |
| Processeur | 1 GHz ou plus, au moins deux cœurs, processeur 64 bits ou système sur puce (SoC) compatible |
| Mémoire | 4 Go |
| Stockage | 64 Go ou plus d'espace disque disponible |
| Microprogramme système | UEFI, compatible Secure Boot (démarrage sécurisé) |
| TPM | Module de plateforme sécurisée (TPM) version 2.0 |
| Carte graphique | Compatible DirectX 12 ou ultérieur, avec un pilote WDDM 2.0 |
| Écran | Haute définition (720p), 9 pouces ou plus, 8 bits par canal de couleur |

> **Piège d'examen.** Une application qui s'installe mais fonctionne lentement manque en général de RAM ou de GPU ; une application qui refuse de s'installer ou de démarrer a souvent la mauvaise architecture ou une exigence non satisfaite, comme l'espace disque. Lisez l'exigence que l'énoncé indique avant d'accuser l'application.

<!-- section: device-manager-issues | objectives: 2.5.3 -->
## Utiliser le Gestionnaire de périphériques pour identifier les problèmes matériels

Quand un périphérique qui n'est pas nécessaire au démarrage de Windows a un problème, le **Gestionnaire de périphériques** place un **point d'exclamation jaune** sur son icône. Ouvrez les **Propriétés** du périphérique : l'onglet **Général** affiche l'**État du périphérique** avec un code d'erreur.

| Code | Message (abrégé) | Correction habituelle |
| --- | --- | --- |
| 1 | Ce périphérique n'est pas configuré correctement | Mettre à jour le pilote |
| 3 | Le pilote est peut-être endommagé, ou le système manque de mémoire ou d'autres ressources | Fermer des applications, réinstaller le pilote ou ajouter de la RAM |
| 10 | Ce périphérique ne peut pas démarrer | Mettre à jour le pilote |
| 14 | Ce périphérique ne peut pas fonctionner correctement tant que vous n'avez pas redémarré l'ordinateur | Redémarrer |
| 22 | Ce périphérique est désactivé | Activer le périphérique |
| 28 | Les pilotes de ce périphérique ne sont pas installés | Désinstaller le périphérique et rechercher les modifications sur le matériel, ou installer le pilote |
| 31 | Windows ne peut pas charger les pilotes requis pour ce périphérique | Mettre à jour le pilote |
| 39 | Windows ne peut pas charger le pilote ; il est peut-être endommagé ou manquant | Désinstaller le périphérique et rechercher les modifications sur le matériel |
| 43 | Windows a arrêté ce périphérique car il a signalé des problèmes | Consulter la documentation du matériel ou contacter le fabricant ; désinstaller l'appareil et rechercher les modifications sur le matériel |
| 45 | Ce périphérique matériel n'est pas connecté à l'ordinateur | Rien à corriger : rebrancher le périphérique |

Un périphérique affiché sans nom correct (souvent sous **Autres périphériques**) n'a pas de pilote : Windows ne sait pas ce que c'est. Un périphérique qui n'apparaît pas du tout n'est pas détecté : vérifiez d'abord son raccordement, son alimentation et son emplacement, puis **Action** > **Rechercher les modifications sur le matériel**.

```powershell
Get-PnpDevice -PresentOnly -Status ERROR,DEGRADED,UNKNOWN
```

Cette commande liste les périphériques connectés dont l'état est erreur, dégradé ou inconnu : les mêmes problèmes que ceux que signale le Gestionnaire de périphériques.

> **Conseil d'examen.** Le code 43 signifie que le périphérique a signalé une défaillance : une réinstallation du pilote peut la corriger, mais le matériel peut aussi être défectueux. Le code 28 signifie qu'il n'y a pas de pilote du tout. Le code 22 signifie que quelqu'un a désactivé le périphérique : l'activer suffit.

<!-- section: status-indicators | objectives: 2.5.4 -->
## Voyants d'état des appareils

Les voyants, les sons et les icônes à l'écran indiquent l'état d'un appareil. Leurs couleurs et séquences exactes **dépendent du fabricant** : confirmez avec la documentation de l'appareil avant de conclure.

| Voyant | Ce qu'il indique en général |
| --- | --- |
| Voyant d'alimentation | Éteint : le courant n'arrive pas à l'appareil. Fixe : allumé. Clignotant ou d'une autre couleur : souvent veille ou défaut, selon le fabricant |
| Voyant d'activité du disque | Clignote quand le disque lit ou écrit ; allumé en continu avec un système figé, il suggère une forte activité disque |
| Voyants du port réseau (RJ-45) | Voyant de liaison éteint : pas de connexion physique (câble, port du commutateur ou carte). Le voyant d'activité clignote quand du trafic passe |
| Voyants ou touches Wi-Fi, Bluetooth, mode avion | Radios sans fil activées ou désactivées ; le mode avion coupe les radios, mais le Wi-Fi ou le Bluetooth peuvent être réactivés pendant qu'il est actif (Windows retient ce choix pour la fois suivante) |
| Voyant de batterie ou de charge | En charge, chargée ou faible ; aucun voyant avec l'adaptateur branché désigne l'adaptateur, la prise ou la batterie |
| Bips de démarrage ou voyants de diagnostic d'une carte mère | Un défaut matériel détecté avant le démarrage du système (mémoire, carte graphique, processeur) ; cherchez la séquence dans le manuel du fabricant |
| Écran et voyants de l'imprimante | Plus de papier, bourrage, toner faible, hors ligne, erreur |
| Voyant de caméra ou de microphone, voyant de sourdine | Caméra en cours d'utilisation ; microphone coupé |
| Icônes du système d'exploitation | Point d'exclamation jaune du Gestionnaire de périphériques ; icône réseau de la barre des tâches ou de la barre des menus indiquant l'absence de connexion |

> **Piège d'examen.** Les codes sonores et les séquences des voyants de diagnostic diffèrent d'un fabricant à l'autre. La bonne action est de chercher la séquence dans la documentation de ce fabricant, pas d'appliquer une séquence apprise sur une autre marque.

<!-- section: firmware-updates | objectives: 2.5.5 -->
## Mises à jour du microprogramme : avantages et dangers

Le **microprogramme** (firmware) est le logiciel stocké dans la puce de l'appareil lui-même : l'UEFI ou le BIOS de l'ordinateur, et le microprogramme des SSD, stations d'accueil, imprimantes, équipements réseau et périphériques.

| Avantages | Dangers |
| --- | --- |
| Corrige des bogues et des vulnérabilités de sécurité | Une interruption (coupure de courant, débranchement) pendant la mise à jour peut empêcher l'appareil de démarrer |
| Ajoute la prise en charge de nouveau matériel (nouveau processeur, mémoire ou stockage plus grands) | Un fichier destiné à un autre modèle peut endommager l'appareil |
| Améliore la stabilité, la compatibilité et les performances | Une nouvelle version peut apporter de nouveaux bogues, et revenir à l'ancienne est souvent impossible ou difficile |
| Exigée par certaines nouvelles fonctionnalités ou par le fabricant avant toute prise en charge | Une mise à jour du microprogramme de l'ordinateur peut déclencher la **récupération BitLocker** au démarrage suivant |

Bonnes pratiques :

1. Ne mettre à jour le microprogramme que pour corriger un problème connu, fermer une vulnérabilité de sécurité ou satisfaire une exigence établie, en suivant le processus de gestion des changements de l'organisation.
2. Le télécharger uniquement chez le **fabricant de l'appareil** (ou par son outil de mise à jour ou Windows Update) et vérifier qu'il correspond au modèle exact.
3. Lire les notes de version et les instructions ; sauvegarder les données.
4. Garder l'appareil sur une **alimentation stable** : portable branché sur le secteur avec une batterie chargée ; ne jamais l'éteindre pendant la mise à jour.
5. Sur un ordinateur protégé par BitLocker, **suspendre BitLocker** avant une mise à jour planifiée du microprogramme : le lecteur reste chiffré, et la protection reprend automatiquement après le redémarrage (sauf si un nombre de redémarrages est indiqué). Gardez quand même la clé de récupération à portée de main.

> **Piège d'examen.** Une mise à jour du microprogramme n'est pas une première étape de dépannage de routine. Suspendre BitLocker n'est pas le déchiffrer : la suspension garde le lecteur chiffré et évite la demande de récupération après une modification planifiée du microprogramme.

<!-- section: key-points -->
## Points clés

- Premières vérifications : branché aux deux extrémités, prise et multiprise qui fonctionnent, appareil et écran allumés, bonne entrée de l'écran.
- Comparez la configuration requise de l'application : architecture, RAM, GPU, espace disque. Windows 11 : processeur 64 bits, 4 Go de RAM, 64 Go de stockage, UEFI avec Secure Boot, TPM 2.0.
- Windows on Arm émule les applications x86 et x64 (Prism) mais exige des pilotes Arm64. Rosetta traduit les apps Intel sur Apple silicon.
- Gestionnaire de périphériques : point d'exclamation jaune, codes de l'État du périphérique : 10 ne peut pas démarrer, 22 désactivé, 28 pas de pilote, 43 problème signalé par le périphérique, 45 non connecté.
- Les voyants d'état et les codes sonores dépendent du fabricant : consultez sa documentation.
- Microprogramme : du fabricant uniquement, pour une raison, sur une alimentation stable, BitLocker suspendu, jamais interrompu.
