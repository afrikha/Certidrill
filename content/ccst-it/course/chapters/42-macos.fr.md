Le support de macOS suit la même logique que celui de Windows avec d'autres outils : les **Réglages Système** (System Settings, anciennement Préférences Système) remplacent les Paramètres, le **Moniteur d'activité** (Activity Monitor) remplace le Gestionnaire des tâches, l'**Utilitaire de disque** (Disk Utility) gère les disques, et **iCloud** et **Time Machine** protègent les données de l'utilisateur. L'examen nomme l'outil ou le réglage qui corrige un symptôme courant sur Mac, et vérifie que vous savez l'utiliser sans risque.

<!-- section: displays | objectives: 4.2.1 -->
## Réglages d'affichage, écrans multiples et luminosité

Les réglages d'affichage se trouvent dans **menu Pomme > Réglages Système > Moniteurs** (Displays).

| Besoin | Réglage |
| --- | --- |
| Modifier la luminosité | Curseur **Luminosité**, ou les touches de luminosité du clavier |
| Luminosité qui suit l'éclairage de la pièce | **Ajuster automatiquement la luminosité** (Mac dotés d'un capteur de lumière ambiante) |
| Couleurs adaptées à la lumière ambiante | **True Tone** |
| Couleurs plus chaudes le soir | **Night Shift** |
| Un moniteur externe recopie ou étend le bureau, ou devient le moniteur principal | **Utiliser comme** (Use as, affiché seulement quand un moniteur externe est connecté) |
| Position des moniteurs, recopie, moniteur qui porte la **barre des menus** | **Organiser** (Arrange) |
| Plus de détails ou un texte plus grand | **Résolution** |
| Moniteur non détecté | Maintenez **Option** : **Détecter les moniteurs** apparaît à la place de Night Shift |
| Moniteur monté de côté | **Rotation** |

Le **moniteur principal** est celui qui porte la barre des menus et le Dock ; dans **Organiser**, faites glisser la barre des menus vers un autre moniteur pour en faire le moniteur principal. Comme sous Windows, la luminosité d'un écran externe se règle en général avec ses propres boutons.

> **Piège d'examen.** Un utilisateur dont le nouvel écran reste noir après branchement : vérifiez le câble et l'entrée de l'écran, puis maintenez **Option** dans les réglages Moniteurs pour faire apparaître **Détecter les moniteurs**. Réinstaller macOS n'est jamais la première étape.

<!-- section: app-permissions | objectives: 4.2.2 -->
## Accorder aux applications les autorisations nécessaires

macOS demande l'accord de l'utilisateur avant qu'une application utilise des ressources sensibles. Les choix se trouvent dans **Réglages Système > Confidentialité et sécurité** (Privacy & Security), une liste par ressource, avec un interrupteur par application :

| Symptôme | Autorisation à vérifier |
| --- | --- |
| Les autres ne voient pas la vidéo de l'utilisateur dans une application de réunion | **Caméra** (Camera) |
| Les autres n'entendent pas l'utilisateur | **Microphone** |
| Le partage d'écran montre un écran noir ou seulement le fond d'écran | Enregistrement de l'écran et de l'audio du système (**Screen & System Audio Recording**) |
| Un outil de sauvegarde ou de sécurité ne peut pas lire certains dossiers | Accès complet au disque (**Full Disk Access**) |
| Un outil d'assistance à distance ou d'automatisation ne peut pas piloter le Mac | **Accessibilité** (Accessibility) |

La liste Caméra n'affiche que les applications qui ont demandé l'accès. Après la modification d'une autorisation, il peut falloir quitter puis rouvrir l'application. Sur un Mac géré par l'organisation (MDM), certaines autorisations sont fixées par le service informatique et ne peuvent pas être modifiées localement.

**Ouvrir des applications venant d'ailleurs que l'App Store.** Gatekeeper, chez Apple, contrôle les applications téléchargées. Dans **Confidentialité et sécurité**, sous **Sécurité**, le réglage **Autoriser les applications téléchargées de** (Allow apps downloaded from) propose **App Store** ou **App Store et développeurs identifiés** ; un Mac géré peut ne pas afficher ces réglages. Quand macOS bloque une application non notariée ou d'un développeur non identifié, l'utilisateur peut aller dans **Confidentialité et sécurité**, faire défiler et cliquer sur **Ouvrir quand même** (Open Anyway), puis confirmer avec **Ouvrir** ; l'application est enregistrée comme exception. Ne le faites que pour un logiciel approuvé par l'organisation : l'App Store reste la source la plus sûre.

> **Piège d'examen.** « Webex affiche un carré noir au lieu de ma caméra » sur un Mac est d'abord un problème d'autorisation **Caméra** : vérifiez Confidentialité et sécurité avant de réinstaller l'application ou de remplacer la caméra.

<!-- section: external-drives | objectives: 4.2.3 -->
## Monter des disques externes

Un disque connecté se **monte** normalement tout seul et apparaît dans la barre latérale du Finder (et sur le bureau si les réglages du Finder affichent les disques externes). Sinon :

1. Vérifiez le câble, le port et l'alimentation du disque (les disques de bureau ont leur propre alimentation).
2. Ouvrez l'**Utilitaire de disque** (Applications > Utilitaires). Choisissez l'affichage de tous les appareils (**View > Show All Devices**) pour voir l'appareil physique, pas seulement ses volumes.
3. Si le volume est listé mais grisé (il a été éjecté), sélectionnez-le et cliquez sur **Monter** (Mount).
4. Si le volume a des erreurs, lancez **S.O.S.** (First Aid) sur chaque volume, puis sur chaque conteneur, puis sur le périphérique de stockage lui-même.

Les problèmes d'écriture viennent en général du **format** :

| Format | Le Mac lit | Le Mac écrit | Remarques |
| --- | --- | --- | --- |
| **APFS** | Oui | Oui | Format Mac actuel |
| **Mac OS Extended** | Oui | Oui | Ancien format Mac |
| **ExFAT** | Oui | Oui | Partagé avec Windows ; adapté aux gros fichiers |
| **MS-DOS (FAT)** | Oui | Oui | Partagé avec Windows ; ancien et limité |
| **NTFS** | Oui | Non | Format Windows : lecture seule sur un Mac |

Autres causes quand le Mac ne peut pas enregistrer sur un disque : le disque est plein, c'est un disque de sauvegarde **Time Machine** (utilisable seulement pour les sauvegardes), ou la propriété bloque l'écriture (Finder, **Lire des informations** (Get Info), **Partage et permissions**, **Ignorer les autorisations de ce volume** (Ignore ownership on this volume)). Reformater avec l'Utilitaire de disque **efface** le disque : sauvegardez d'abord ses données.

Avant de débrancher, **éjectez** le disque (bouton d'éjection dans la barre latérale du Finder) : une déconnexion pendant une écriture peut corrompre des fichiers.

> **Piège d'examen.** Une clé USB formatée pour Windows (NTFS) dont les fichiers s'ouvrent sur le Mac mais ne peuvent pas être modifiés n'est pas endommagée : NTFS est en lecture seule sous macOS. Utilisez un disque exFAT pour partager des fichiers entre Mac et Windows.

<!-- section: browser-cache | objectives: 4.2.4 -->
## Vider le cache du navigateur

Dans **Safari** :

- **Historique > Effacer l'historique** (History > Clear History), puis choisissez la période. Cela supprime l'historique des pages visitées, les recherches récentes et les données associées ; les fichiers que l'utilisateur a téléchargés restent sur le Mac. Avec iCloud pour Safari, la suppression s'applique aussi aux autres appareils de l'utilisateur.
- **Safari > Réglages > Confidentialité**, puis la gestion des données des sites web (**Manage Website Data**) : sélectionnez un ou plusieurs sites, puis **Supprimer** ou **Tout supprimer** (Remove, Remove All). Cela efface les cookies et les données stockées par ces sites ; l'utilisateur peut être **déconnecté** et le comportement des sites peut changer.

Supprimer les données du seul site qui pose problème est la correction la moins gênante. Chrome, Edge et Firefox sur Mac ont leurs propres réglages pour supprimer les fichiers en cache, comme sous Windows.

> **Conseil d'examen.** Pour un seul site défaillant, supprimez les données de ce site dans **Manage Website Data** plutôt que **Tout supprimer** : l'utilisateur garde ses connexions à tous les autres sites.

<!-- section: airdrop | objectives: 4.2.5 -->
## AirDrop

**AirDrop** envoie des fichiers, des photos et des liens entre appareils Apple proches (Mac, iPhone, iPad) sans réseau ni câble.

- **Conditions** : **Wi-Fi et Bluetooth activés** sur les deux appareils, à environ **10 mètres (30 pieds)** l'un de l'autre.
- **Qui peut envoyer au Mac** : dans le **Centre de contrôle**, cliquez longuement sur l'icône AirDrop (ou sur la flèche à côté), puis **Contacts uniquement** ou **Tout le monde** (Contacts Only, Everyone). Sur iPhone et iPad, les choix sont **Contacts uniquement** ou **Tout le monde pendant 10 minutes** (Everyone for 10 Minutes).
- **Envoyer** : bouton **Partager** > **AirDrop** dans l'application, ou cliquez sur **AirDrop** dans la barre latérale du Finder et faites glisser le fichier sur le destinataire.
- **Recevoir** : cliquez sur **Accepter** dans la notification. Sur un Mac, certains éléments sont enregistrés dans le dossier **Téléchargements** ; d'autres s'ouvrent dans l'application correspondante.

Dépannage : vérifiez le Wi-Fi et le Bluetooth des deux côtés, rapprochez les appareils et vérifiez le réglage de réception. Avec **Contacts uniquement**, l'expéditeur doit figurer dans les contacts du destinataire.

> **Piège d'examen.** AirDrop ne fonctionne qu'entre appareils Apple. Pour envoyer un fichier à un PC Windows ou à un téléphone Android, utilisez un lecteur partagé, OneDrive, la messagerie ou une autre méthode approuvée.

<!-- section: activity-monitor | objectives: 4.2.6 -->
## Arrêter des processus avec le Moniteur d'activité

Le **Moniteur d'activité** (Applications > Utilitaires, ou recherche Spotlight) liste les processus avec leur utilisation du **processeur**, de la **mémoire**, de l'**énergie**, du **disque** et du **réseau**, un onglet chacun (CPU, Memory, Energy, Disk, Network). Une application qui ne répond plus est signalée en rouge **(Ne répond pas)**.

Pour arrêter un processus : sélectionnez-le, cliquez sur le bouton **Arrêter** (Stop) en haut de la fenêtre, puis :

| Choix | Comportement |
| --- | --- |
| **Quitter** (Quit) | Le processus se ferme quand c'est sans risque ; il ne se ferme pas si cela peut perdre des données ou perturber une autre application |
| **Forcer à quitter** (Force Quit) | Le processus se ferme immédiatement : les données non enregistrées sont perdues, et les processus qui en dépendent peuvent être touchés |

Quitter un processus appartenant à un autre utilisateur ou au système peut demander un mot de passe d'administrateur. Pour voir ce qui dépend d'un processus, choisissez **Présentation > Toutes les op., hiérarchiquement** (View > All Processes, Hierarchically).

Pour une application figée, l'utilisateur peut aussi appuyer sur **Option-Commande-Échap** (ou choisir **menu Pomme > Forcer à quitter**), sélectionner l'application et cliquer sur **Forcer à quitter**.

> **Piège d'examen.** Le Moniteur d'activité est l'équivalent macOS du Gestionnaire des tâches : « quelle application consomme toute la mémoire ou la batterie ? » se lit dans ses onglets **Mémoire** et **Énergie**, pas dans les Réglages Système.

<!-- section: icloud-time-machine | objectives: 4.2.7 -->
## Sauvegarder et restaurer les données personnelles : iCloud et Time Machine

**iCloud Drive** conserve les fichiers dans le cloud d'Apple et les synchronise sur les appareils Apple de l'utilisateur :

- **Dossiers Bureau et Documents** (Desktop & Documents Folders) : dans **Réglages Système > [nom de l'utilisateur] > iCloud > Drive**, cette option déplace les dossiers Bureau et Documents dans iCloud Drive. Désactivez tout autre service qui synchronise déjà ces dossiers.
- **Optimiser le stockage du Mac** (Optimize Mac Storage) : quand l'espace manque, le Mac garde certains fichiers uniquement dans iCloud et les télécharge à la demande.
- **Récupérer des fichiers supprimés** : sur iCloud.com, **Suppressions récentes** (Recently Deleted) dans iCloud Drive, ou **Récupération de données** (Data Recovery, `icloud.com/recovery`) pour les fichiers supprimés dans d'autres applications, dans un délai de **30 jours**. Les fichiers supprimés définitivement ne sont pas récupérables.

**Time Machine** sauvegarde tout le Mac sur un **disque externe** (USB ou Thunderbolt, idéalement d'au moins deux fois la capacité du Mac) ou un emplacement réseau ; elle est locale, pas dans le cloud :

- Configuration : **Réglages Système > Général > Time Machine**, ajout d'un disque de sauvegarde (**Add Backup Disk**), sélection du disque, **Set Up Disk** ; le chiffrement de la sauvegarde (**Encrypt Backup**) est facultatif (le mot de passe de sauvegarde est alors nécessaire pour restaurer).
- Calendrier : sauvegardes **horaires** pour les dernières 24 heures, **quotidiennes** pour le mois écoulé, **hebdomadaires** pour tous les mois précédents ; les sauvegardes **les plus anciennes** sont supprimées quand le disque est plein.
- Restaurer un fichier ou une version antérieure : parcourez les sauvegardes Time Machine depuis le dossier où se trouvait le fichier, sélectionnez-le, cliquez sur **Restaurer**.
- Restaurer un Mac entier ou passer à un nouveau Mac : l'**Assistant migration** (Migration Assistant), en choisissant un transfert depuis un Mac, une sauvegarde Time Machine ou un disque de démarrage, puis la sauvegarde et sa date.

| Besoin | Outil |
| --- | --- |
| Mêmes fichiers sur le Mac, l'iPhone et l'iPad | iCloud Drive |
| Récupérer un fichier supprimé d'iCloud Drive dans les 30 derniers jours | iCloud.com, Suppressions récentes |
| Récupérer la version d'hier d'un document, ou tout le Mac après une panne de disque | Time Machine |

> **Piège d'examen.** iCloud Drive synchronise : un fichier supprimé sur le Mac disparaît partout, et n'est récupérable que pendant 30 jours. **Time Machine** conserve un historique des versions sur un disque séparé : c'est la réponse pour « restaurer tout le Mac » ou « revenir à la version de la semaine dernière ».

<!-- section: power | objectives: 4.2.8 -->
## Gestion de l'alimentation

Sur un Mac portable, **Réglages Système > Batterie** :

- Le **Mode économie d'énergie** (Low Power Mode) réduit la consommation pour allonger l'autonomie ; le **Mode d'énergie** (Energy Mode) propose **Économie d'énergie**, **Automatique** ou **Performance** (Low Power, Automatic, High Power), sur batterie et sur l'adaptateur secteur.
- **État de santé de la batterie** (Battery Health) : l'état de la batterie (normal, ou réparation recommandée) et la capacité maximale par rapport à une batterie neuve.
- **Recharge** : la **Recharge optimisée de la batterie** (Optimized Battery Charging) apprend les habitudes de l'utilisateur pour limiter le vieillissement de la batterie ; la **Limite de recharge** (Charge Limit) arrête la charge à un niveau choisi. Une batterie qui s'arrête de charger avant 100 % peut simplement suivre l'un de ces réglages.
- **Options** : **Empêcher la suspension d'activité automatique sur adaptateur secteur lorsque l'écran est éteint**, **Réactivation pour accès réseau** (Wake for network access : toujours, sur adaptateur secteur, ou jamais), assombrissement léger de l'écran sur batterie (**Slightly dim the display on battery**).

Sur un Mac de bureau, les mêmes options de veille et de réactivation se trouvent dans **Réglages Système > Énergie** (Energy). Le délai d'extinction de l'**écran** après inactivité se règle dans les réglages **Écran verrouillé** (Lock Screen).

> **Piège d'examen.** Un Mac qui se réveille seul la nuit a peut-être la **Réactivation pour accès réseau** activée (un autre appareil accède à une ressource partagée). Réglez-la sur **Jamais** si l'utilisateur n'en a pas besoin.

<!-- section: accessibility | objectives: 4.2.9 -->
## Fonctionnalités d'accessibilité

Les réglages d'accessibilité se trouvent dans **Réglages Système > Accessibilité**.

| Besoin de l'utilisateur | Fonctionnalité | Raccourci |
| --- | --- | --- |
| Aveugle ou malvoyant : écran lu à voix haute | **VoiceOver** | Commande-F5 |
| Agrandir l'écran | **Zoom** | Option-Commande-8 (quand les raccourcis clavier du zoom sont activés) |
| Plus de contraste, moins d'animations, pointeur plus grand | **Affichage** (Display : augmenter le contraste, réduire les animations, taille du pointeur) | |
| Texte lu à voix haute à la demande | **Contenu énoncé** (Spoken Content) | |
| Piloter le Mac à la voix | **Contrôle vocal** (Voice Control) | |
| Difficulté à appuyer sur plusieurs touches à la fois | **Touches rémanentes** (Sticky Keys, dans Clavier) | |
| Activer ou désactiver rapidement une fonction d'accessibilité | Panneau des **raccourcis d'accessibilité** (Accessibility Shortcuts) | Option-Commande-F5 (ou trois appuis sur Touch ID) |

> **Conseil d'examen.** **Option-Commande-F5** ouvre un panneau pour activer ou désactiver les fonctionnalités d'accessibilité : utile quand un utilisateur ne trouve pas comment une fonction (comme le Zoom ou VoiceOver) s'est activée.

<!-- section: key-points -->
## Points clés

- Moniteurs : Utiliser comme, Organiser (barre des menus = moniteur principal), Option pour Détecter les moniteurs ; True Tone et Night Shift changent les couleurs.
- Confidentialité et sécurité : Caméra, Microphone, enregistrement de l'écran et de l'audio, accès complet au disque, Accessibilité ; Ouvrir quand même seulement pour les applications approuvées.
- Disques : Utilitaire de disque, affichage de tous les appareils, Monter, S.O.S. ; NTFS en lecture seule ; exFAT pour Mac et Windows ; éjecter avant de débrancher.
- Safari : Historique > Effacer l'historique ; Réglages > Confidentialité > données des sites web (peut déconnecter).
- AirDrop : Wi-Fi et Bluetooth activés, environ 10 m ; Contacts uniquement ou Tout le monde ; Accepter ; dossier Téléchargements.
- Moniteur d'activité : bouton Arrêter, Quitter ou Forcer à quitter ; Option-Commande-Échap pour les applications figées.
- iCloud Drive synchronise (Bureau et Documents, Optimiser le stockage du Mac, récupération sur 30 jours) ; Time Machine : horaire, quotidienne, hebdomadaire, plus anciennes supprimées quand le disque est plein ; l'Assistant migration restaure un Mac.
- Batterie : mode économie d'énergie, mode d'énergie, état de santé, recharge optimisée, réactivation pour accès réseau.
- Accessibilité : VoiceOver Commande-F5, Zoom Option-Commande-8, raccourcis d'accessibilité Option-Commande-F5.
