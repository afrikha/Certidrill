Les périphériques génèrent beaucoup de tickets de premier niveau : une imprimante qui n'imprime pas, un casque que personne n'entend, une webcam qui affiche une image noire, une souris qui ne bouge plus, un équipement de salle de réunion qui refuse de partager l'écran d'un portable. L'examen teste l'ordre des vérifications (raccordement, alimentation, sélection du bon appareil, paramètres, pilote) et les tâches courantes d'impression : papier, bourrages, file d'attente d'impression et toner.

<!-- section: printer-connectivity | objectives: 3.2.1 -->
## Se connecter à une imprimante et utiliser un appareil multifonction

| Raccordement | Comment l'ordinateur l'atteint | Premières vérifications |
| --- | --- | --- |
| Local (USB) | Câble vers un seul ordinateur | Câble bien branché aux deux extrémités, imprimante allumée, imprimante listée dans les paramètres du système |
| Réseau (Ethernet ou Wi-Fi) | Adresse IP ou nom d'hôte sur le réseau | Imprimante allumée et connectée au réseau, son adresse IP (imprimée depuis le panneau de commande de l'imprimante) joignable depuis l'ordinateur, même réseau ou VPN |
| Partagée par un serveur d'impression | Une imprimante partagée par un serveur, ajoutée par son chemin UNC `\\server\printer` | Serveur d'impression joignable, utilisateur autorisé à y imprimer |
| Bluetooth ou Wi-Fi Direct | Liaison sans fil directe | Appairage effectué, appareils à portée |

- **Windows 11** : Paramètres > **Bluetooth et appareils** > **Imprimantes et scanners** > **Ajouter un appareil** (Settings > Bluetooth & devices > Printers & scanners > Add device). Sélectionnez l'imprimante pour ouvrir sa file d'attente, imprimer une page de test ou modifier les préférences.
- **macOS** : menu Pomme > **Réglages Système** > **Imprimantes et scanners** > **Ajouter une imprimante, un scanner ou un fax**. Pour une imprimante réseau absente de la liste, cliquez sur le bouton **IP** et saisissez l'adresse IP ou le nom d'hôte, avec un protocole : AirPrint, Internet Printing Protocol (IPP), Line Printer Daemon (LPD) ou HP Jetdirect - Socket. Pour une imprimante partagée par un ordinateur Windows, cliquez sur le bouton **Windows**, sélectionnez l'imprimante, puis choisissez son logiciel dans le menu local **Utiliser** (Use). macOS utilise **AirPrint** avec les imprimantes compatibles, donc aucun pilote n'est en général nécessaire ; sinon, installez le logiciel du fabricant.
- **Appareil multifonction sous Windows** : l'appareil peut n'apparaître qu'une fois, comme imprimante. Pour vérifier que Windows peut aussi numériser avec lui, sélectionnez-le dans Imprimantes et scanners, puis **Gérer** (Manage), et cherchez une entrée qui commence par **Scanner:**.
- Une imprimante affichée **hors ligne** : vérifiez son alimentation, sa connexion réseau et que son adresse IP n'a pas changé ; dans la fenêtre de la file d'attente, vérifiez que l'imprimante n'est pas réglée pour être utilisée hors connexion.

Un **appareil multifonction** (MFD) imprime, copie, numérise et souvent faxe. Aider un utilisateur consiste à le guider sur son panneau de commande : choisir la fonction, saisir son code ou présenter son badge si l'appareil utilise la libération sécurisée des impressions, choisir la destination d'une numérisation (e-mail, dossier réseau, clé USB) et sélectionner recto ou recto verso, couleur ou noir et blanc.

> **Piège d'examen.** Quand un seul utilisateur ne peut pas imprimer sur une imprimante réseau qui fonctionne pour tous les autres, le problème est sur l'ordinateur de cet utilisateur (mauvaise imprimante, pilote, file d'attente) ; quand personne ne peut imprimer, commencez par l'imprimante elle-même (alimentation, réseau, erreur sur son écran).

<!-- section: paper-toner | objectives: 3.2.1 -->
## Charger du papier, éliminer un bourrage et remplacer le toner

**Charger du papier**

- Le format et le type de papier doivent correspondre à ce que l'imprimante attend pour le bac (son écran ou ses paramètres l'indiquent) ; une différence provoque des bourrages.
- Aérez la pile pour réduire l'électricité statique.
- Faites glisser les guides bien contre les bords de la pile.

**Éliminer un bourrage papier**

1. Lisez l'écran de l'imprimante : il indique en général où se trouve le bourrage.
2. Éteignez l'imprimante avec son bouton d'alimentation, puis débranchez le câble d'alimentation et tout câble USB ou réseau, pour que rien ne bouge pendant l'intervention.
3. N'ouvrez que les bacs, portes et capots que l'écran ou le manuel indiquent, libérez les éventuels loquets et retirez lentement le papier coincé.
4. Retirez tous les morceaux : même un minuscule fragment déchiré peut maintenir le capteur de bourrage déclenché. Des rouleaux sales s'essuient avec un chiffon non pelucheux légèrement humidifié à l'eau (pas d'alcool, sauf si le fabricant le recommande).
5. Rebranchez les câbles, rallumez l'imprimante, laissez-la terminer son démarrage, puis imprimez une page de test.

**Remplacer le toner**

1. Utilisez le modèle de cartouche que l'imprimante exige.
2. Suivez les instructions fournies avec la cartouche pour retirer la cartouche vide, puis préparer et insérer la neuve.
3. Refermez la porte et imprimez une page de test.
4. Rapportez la cartouche vide à un programme de recyclage ou de reprise (fabricants et revendeurs en proposent) plutôt que de la jeter avec les ordures ménagères.

> **Conseil d'examen.** Des bourrages répétés au même endroit après le rechargement du papier désignent le papier lui-même (format ou type qui ne correspond pas au réglage du bac) ou une pièce usée : escaladez vers la maintenance matérielle une fois les causes simples écartées.

<!-- section: print-queue | objectives: 3.2.1 -->
## Vider la file d'attente d'impression

Un travail bloqué en tête de file bloque tous les travaux qui le suivent. Sous Windows 11 :

1. Paramètres > **Bluetooth et appareils** > **Imprimantes et scanners**, sélectionnez l'imprimante, **Ouvrir la file d'attente d'impression** (Open print queue), puis annulez les travaux.
2. Si les travaux ne partent pas, redémarrez le service **Spouleur d'impression** (Print Spooler) : ouvrez la console Services (`services.msc`), clic droit sur **Spouleur d'impression**, **Redémarrer**.
3. Si la file reste bloquée : **arrêtez** le service Spouleur d'impression, supprimez les fichiers du dossier de spoule, puis **démarrez** à nouveau le service.
4. Éteignez l'imprimante, attendez au moins 60 secondes, rallumez-la, redémarrez l'ordinateur et imprimez de nouveau.

```text
C:\Windows\System32\spool\PRINTERS
```

> **Piège d'examen.** Les fichiers du dossier de spoule ne se suppriment qu'avec le service Spouleur d'impression **arrêté**, et seulement si l'annulation des travaux n'a pas suffi. Réinstaller l'imprimante n'est pas la première étape pour un travail bloqué.

<!-- section: fax-scanners | objectives: 3.2.1 -->
## Fax et scanners

- Le **fax** d'un MFD envoie par une ligne téléphonique : vérifiez que la ligne est raccordée au port ligne de l'appareil, que le numéro comprend le préfixe éventuel de prise de ligne extérieure et que le fax destinataire répond. Beaucoup d'organisations remplacent la ligne par un serveur de fax ou un service de fax en ligne.
- **Scanners** (autonomes ou dans un MFD) : l'ordinateur a besoin du pilote ou de l'application de numérisation ; Windows inclut **Télécopie et numérisation Windows** (Windows Fax and Scan), et sous macOS un scanner s'ajoute dans **Imprimantes et scanners**.
- La **numérisation vers un e-mail ou un dossier réseau** échoue quand l'entrée du carnet d'adresses de l'appareil est fausse, que les autorisations du dossier de destination ne permettent pas au compte de l'appareil d'écrire, ou que les paramètres de messagerie de l'appareil sont incorrects : comparez avec un utilisateur pour qui cela fonctionne.

<!-- section: audio-video | objectives: 3.2.1 -->
## Casques, microphones et webcams

Vérifiez dans cet ordre :

1. **Raccordement et alimentation** : la fiche est dans la bonne prise jack ou le bon port USB ; un casque sans fil est chargé, allumé et appairé (Windows : Paramètres > **Bluetooth et appareils** > **Ajouter un appareil** ; macOS : Réglages Système > **Bluetooth**).
2. **Sourdine et interrupteurs physiques** : le bouton de sourdine sur le câble du casque, la touche de sourdine, le cache ou l'interrupteur de caméra d'un portable.
3. **L'appareil sélectionné** : les paramètres de son du système (Windows : Paramètres > Système > **Son**, Sortie et Entrée ; macOS : Réglages Système > **Son**) et, séparément, l'appareil sélectionné **dans l'application** (Webex, Teams…). Le casque peut fonctionner alors que l'application de réunion utilise encore les haut-parleurs ou le microphone du portable.
4. **Autorisations de confidentialité** : Windows : Paramètres > **Confidentialité et sécurité** > **Caméra** (activez **Accès à la caméra** et **Autoriser les applications à accéder à votre caméra**) ou **Microphone** ; macOS : Réglages Système > **Confidentialité et sécurité** > **Caméra** ou **Micro**, avec l'app autorisée. Certains logiciels de sécurité peuvent aussi bloquer la caméra.
5. **Pilote** : dans le Gestionnaire de périphériques, **Action** > **Rechercher les modifications sur le matériel** ; **Version précédente du pilote** (Roll Back Driver) si le problème a commencé après une mise à jour ; sinon **Désinstaller l'appareil** et relancer la recherche.

> **Piège d'examen.** Une webcam qui fonctionne dans l'application Caméra mais pas dans une application de réunion relève de la sélection dans l'application ou de son autorisation, pas d'un problème de matériel ou de pilote.

<!-- section: input-storage | objectives: 3.2.1 -->
## Claviers, dispositifs de pointage, écrans tactiles et disques externes

| Appareil | Vérifications habituelles |
| --- | --- |
| Clavier ou souris filaires | Un autre port USB (directement sur l'ordinateur, pas via un concentrateur) ; essai sur un autre ordinateur ; Gestionnaire de périphériques |
| Clavier ou souris sans fil | Piles ; interrupteur marche/arrêt ; récepteur USB branché, ou appairage Bluetooth refait ; distance et interférences ; pour une souris optique, la surface |
| Pavé tactile | Une touche de fonction ou un paramètre l'a peut-être désactivé |
| Écran plat tactile/interactif | La vidéo arrive par HDMI ou DisplayPort, mais le tactile demande en général sa propre liaison USB vers l'ordinateur ; vérifiez ce câble et la source d'entrée de l'écran |
| Disque externe | Alimentation (certains disques ont leur propre adaptateur) et câble ; présence dans la Gestion des disques (Windows) ou l'Utilitaire de disque (macOS) ; lettre de lecteur attribuée ; système de fichiers lisible par l'ordinateur (exFAT fonctionne sous Windows et sous macOS) |

Retirez un disque externe en toute sécurité : **éjectez**-le sous Windows ou macOS avant de le débrancher, pour ne pas perdre des données en cours d'écriture.

> **Conseil d'examen.** Un nouveau disque externe visible dans la Gestion des disques mais pas dans l'Explorateur de fichiers a en général besoin d'une lettre de lecteur, ou d'être initialisé et formaté s'il est neuf. Le formatage efface les données : confirmez d'abord avec l'utilisateur.

<!-- section: desk-pro | objectives: 3.2.1 -->
## Équipements de téléconférence : Cisco Desk Pro

Les objectifs de l'examen nomment le **Webex Desk Pro**, vendu aujourd'hui sous le nom **Cisco Desk Pro**, suivi du **Cisco Desk Pro G2** : un équipement de collaboration tout-en-un avec écran tactile, caméra, microphones et haut-parleurs, pour un bureau individuel ou un petit espace de réunion.

- **Partager l'écran d'un portable** : raccordez le portable au port **USB-C** de l'appareil (sur le Desk Pro G2, il recharge aussi le portable, jusqu'à 80 W) ou à son port **HDMI In**. En USB-C, l'écran du portable s'affiche automatiquement sur l'appareil.
- **Utiliser l'appareil comme caméra, microphone et haut-parleur du portable** : raccordez le portable en USB-C, puis dans l'application de réunion sélectionnez l'appareil comme **caméra, microphone et haut-parleur**. Si les participants entendent le microphone du portable, la sélection du microphone dans l'application est fausse.
- L'étape Webex qui consiste à toucher **Disconnect** sur l'appareil après un appel passé depuis le portable (sinon il reste en mode Ne pas déranger) ne concerne que les appareils sans prise en charge USB-C. Le Desk Pro et le Desk Pro G2 ont une prise en charge USB-C complète : l'application de réunion du portable met fin à l'appel, et aucune étape Disconnect n'est nécessaire.
- Sur le Desk Pro G2, le port USB-C et les deux ports USB-A arrière **réplicateurs de ports du portable** (laptop port replicators) raccordent les périphériques du portable (clavier, souris, clé USB) ; ils atteignent le portable par sa liaison USB-C, puisque HDMI In ne transporte que l'image et le son. L'autre port USB-A arrière sert aux périphériques vidéo (casque, caméra de document).
- Lancez les appels et ouvrez le panneau de contrôle sur l'écran tactile. Escaladez les problèmes de configuration, d'enregistrement et de réseau vers l'équipe qui gère les appareils.

> **Piège d'examen.** Sur un Desk Pro utilisé comme caméra USB, la caméra fonctionne mais les participants distants n'entendent rien : vérifiez le microphone sélectionné dans l'application de réunion du portable avant de soupçonner l'appareil.

<!-- section: key-points -->
## Points clés

- Imprimantes : vérifiez d'abord le type de raccordement, l'alimentation et le réseau ; un seul utilisateur en échec = son ordinateur, tout le monde en échec = l'imprimante. Ajoutez les imprimantes dans Imprimantes et scanners (Windows ; Gérer affiche une entrée « Scanner: » pour un appareil multifonction) ou Imprimantes et scanners (macOS, par IP avec AirPrint, IPP, LPD ou Jetdirect, ou avec le bouton Windows pour une imprimante partagée par un PC).
- Papier : bon format et bon type, bac pas trop rempli, guides réglés. Bourrages : suivre l'écran, éteindre et débrancher, tirer lentement, retirer tous les morceaux. Toner : bon modèle, instructions de la cartouche, recycler l'ancienne.
- File bloquée : annuler les travaux, redémarrer le Spouleur d'impression, puis l'arrêter, vider `C:\Windows\System32\spool\PRINTERS`, le redémarrer.
- Audio et vidéo : raccordement, sourdine, appareil sélectionné dans le système et dans l'application, autorisations de confidentialité, pilote.
- Périphériques d'entrée : piles, récepteur ou appairage, autre port. Les écrans tactiles demandent le câble USB du tactile. Disques externes : alimentation, Gestion des disques, lettre de lecteur, exFAT pour les deux systèmes, éjecter avant de débrancher.
- Desk Pro : USB-C ou HDMI In pour le partage ; USB-C et sélection des appareils dans l'application pour l'utiliser comme caméra, microphone et haut-parleur ; pas d'étape Disconnect en USB-C.
