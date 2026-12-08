La plupart des tickets Windows sont simples : un deuxième écran qui reste noir, un écran de récupération BitLocker, une application figée, un fichier supprimé, un portable qui vide sa batterie. L'examen vérifie que vous savez où se trouve le paramètre ou l'outil dans Windows 11, lequel correspond au symptôme, et comment agir sans risque (vérifier l'identité avant de donner une clé de récupération, enregistrer le travail avant d'arrêter un processus, sauvegarder avant une réparation plus lourde).

<!-- section: display | objectives: 4.1.1 -->
## Paramètres d'affichage, écrans multiples et luminosité

Les paramètres d'affichage se trouvent dans **Paramètres > Système > Affichage**.

| Besoin | Où |
| --- | --- |
| Deuxième écran non affiché | **Plusieurs écrans > Détecter** (Multiple displays > Detect) ; vérifiez ensuite le câble, la source d'entrée de l'écran et son alimentation |
| Savoir quel écran est « 1 » et lequel est « 2 » | **Identifier** (Identify) : un numéro s'affiche sur chaque écran |
| La souris sort par le mauvais bord de l'écran | Faites glisser les rectangles des écrans pour reproduire leur position réelle, puis **Appliquer** |
| Choisir l'écran qui porte l'horloge de la barre des tâches et les nouvelles fenêtres | Sélectionnez l'écran, puis l'option qui en fait l'écran principal (**Make this my main display**) |
| Texte trop petit ou trop grand | **Échelle** (Scale) ; **Résolution de l'écran** (la valeur recommandée est la résolution native de l'écran) |
| Image couchée sur le côté | **Orientation de l'écran** (l'écran doit aussi être tourné physiquement) |
| Projecteur ou écran de salle de réunion | **Windows+P** : **Écran du PC uniquement**, **Dupliquer**, **Étendre**, **Deuxième écran uniquement** (PC screen only, Duplicate, Extend, Second screen only) |

**Luminosité** de l'écran intégré d'un portable : le curseur **Luminosité** des paramètres rapides (sélectionnez l'icône réseau de la barre des tâches), **Paramètres > Système > Affichage**, ou les touches de luminosité du clavier. Certains PC proposent aussi le réglage automatique de la luminosité selon l'éclairage ambiant (**Change brightness automatically when lighting changes**) et selon le contenu (**Off**, **Always**, **On battery only**). La luminosité d'un **écran externe** se règle avec les boutons de l'écran. L'**éclairage nocturne** (Night light) affiche des couleurs plus chaudes le soir : un écran jaunâtre en soirée n'est pas une panne.

> **Piège d'examen.** Un projecteur qui n'affiche que le fond d'écran, sans fenêtre, est en mode **Étendre** : le présentateur a besoin de **Dupliquer** (la même image sur les deux) avec Windows+P, pas d'un nouveau pilote.

<!-- section: bitlocker | objectives: 4.1.2 -->
## Clés de récupération BitLocker

**BitLocker** chiffre le disque. Au démarrage, il le déverrouille normalement de façon automatique. Lorsqu'il détecte un risque de sécurité possible ou un changement matériel (par exemple un paramètre du microprogramme modifié, un disque déplacé dans un autre PC), il affiche l'écran de **récupération BitLocker** et demande la **clé de récupération** : un nombre de **48 chiffres**. L'écran affiche aussi un **ID de clé de récupération** : comparez ses 8 premiers caractères avec l'ID enregistré avec la clé, pour utiliser la bonne clé quand il en existe plusieurs.

Où peut se trouver la clé :

| Appareil | Où chercher |
| --- | --- |
| Appareil personnel, compte Microsoft | `https://aka.ms/myrecoverykey` depuis un autre appareil, connecté avec le même compte Microsoft |
| Appareil professionnel ou scolaire (Microsoft Entra ID) | `https://aka.ms/aadrecoverykey` : **Appareils**, sélectionnez l'appareil, **View BitLocker Keys** ; ou le support la lit dans la console de gestion |
| Tout appareil | Une impression papier ou un fichier texte sur une clé USB enregistrés à l'activation de BitLocker |

Procédure du support, dans l'ordre de Microsoft : **vérifiez l'identité de l'appelant** selon la procédure de l'organisation, notez le nom de l'appareil et l'ID de clé, localisez la clé, cherchez pourquoi la récupération s'est déclenchée (mise à jour du microprogramme, changement matériel) **avant** de communiquer la clé, puis communiquez-la et documentez l'appel dans le ticket. La clé ayant été divulguée, le processus de Microsoft remplace ensuite (fait pivoter) le mot de passe de récupération. Le support Microsoft ne peut ni retrouver ni recréer une clé perdue : sans elle, les données du disque sont perdues et l'appareil doit être réinitialisé.

> **Piège d'examen.** Une clé de récupération est aussi sensible qu'un mot de passe. La lire à un appelant non vérifié est une réussite d'ingénierie sociale, pas un bon service. Et l'ID de clé n'est pas la clé : l'utilisateur saisit les 48 chiffres.

<!-- section: updates | objectives: 4.1.3 -->
## Mises à jour de Windows et des applications

**Windows Update** se trouve dans **Paramètres > Windows Update** :

| Action | Où ou comment |
| --- | --- |
| Installer les mises à jour disponibles | **Rechercher des mises à jour** (Check for updates), puis télécharger et installer ; **redémarrer** si c'est demandé |
| Éviter les redémarrages pendant que l'utilisateur travaille | **Options avancées > Heures d'activité** (Active hours) |
| Retarder les mises à jour pour une courte durée | **Suspendre les mises à jour** (Pause updates) |
| Installer un pilote proposé par Windows Update | **Options avancées > Mises à jour facultatives** (Optional updates) |
| Un problème est apparu après une mise à jour | **Historique des mises à jour > Désinstaller des mises à jour** ; si Windows ne démarre plus, **Uninstall Updates** dans l'environnement de récupération Windows |

Sur les appareils de l'entreprise, le service informatique pilote en général les mises à jour de façon centralisée : l'utilisateur peut voir un message indiquant que certains paramètres sont gérés par son organisation. Le technicien suit cette politique au lieu de suspendre ou d'ignorer les mises à jour en local.

Les **applications** se mettent à jour de plusieurs façons : les applications du Microsoft Store depuis le Store ; Microsoft Edge depuis **Paramètres > À propos de Microsoft Edge** ; les applications Microsoft 365 depuis **Fichier > Compte > Options de mise à jour > Mettre à jour** (File > Account > Update Options > Update Now ; quand **Options de mise à jour** est absent, l'organisation gère les mises à jour d'Office : escaladez au lieu de chercher un contournement) ; beaucoup d'autres applications depuis leur propre menu de recherche de mises à jour. Le Gestionnaire de package Windows (winget) liste et installe en ligne de commande les mises à niveau disponibles :

```powershell
winget upgrade
winget upgrade --all
winget upgrade --id Microsoft.PowerToys
```

`winget upgrade` seul liste les applications qui ont une mise à niveau ; `--all` les met toutes à niveau ; `--id` cible un seul package.

> **Conseil d'examen.** Les mises à jour corrigent des vulnérabilités et des bogues : tenir Windows et les applications à jour est la première réponse quand « l'éditeur indique que ce bogue est corrigé dans la dernière version ». Un redémarrage en attente explique souvent qu'une mise à jour installée « n'a pas fonctionné ».

<!-- section: browser-cache | objectives: 4.1.4 -->
## Vider le cache du navigateur

Le **cache** du navigateur conserve des copies des pages, images et scripts pour charger les sites plus vite. Un cache périmé ou corrompu explique des pages mal affichées, un contenu ancien après la mise à jour d'un site, ou une application web qui échoue pour un seul utilisateur. Les **cookies** sont autre chose : ils maintiennent l'utilisateur connecté et mémorisent les préférences des sites.

Dans Microsoft Edge : **Paramètres et plus** (les trois points) **> Paramètres > Confidentialité, recherche et services > Effacer les données de navigation**, puis le bouton qui choisit les éléments à effacer (Choose what to clear) ; choisissez un intervalle de temps (Time range), cochez les images et fichiers en cache (**Cached images and files**), et les cookies et autres données de site (**Cookies and other site data**) seulement si nécessaire, puis effacez (Clear now). Dans Edge, Ctrl+Maj+Suppr ouvre directement les mêmes options. Les autres navigateurs ont un réglage équivalent pour les fichiers en cache.

| Effacer | Effet pour l'utilisateur |
| --- | --- |
| Images et fichiers en cache seulement | Les sites rechargent leurs fichiers ; l'utilisateur reste connecté |
| Cookies et autres données de site | L'utilisateur est déconnecté des sites web et perd leurs préférences |
| Historique de navigation | La liste des pages visitées disparaît ; ne corrige pas à lui seul les problèmes d'affichage |

Si la synchronisation est active, les éléments qu'Edge synchronise sont effacés sur tous les appareils synchronisés, pas seulement sur celui-ci. Les images et fichiers mis en cache ne sont pas un élément synchronisé : les effacer ne concerne que cet appareil.

> **Piège d'examen.** Videz d'abord le **cache** pour un problème d'affichage. Effacer les **cookies** déconnecte aussi l'utilisateur de tous les sites : prévenez-le avant de le faire.

<!-- section: task-manager | objectives: 4.1.5 -->
## Arrêter des processus avec le Gestionnaire des tâches

Ouvrez le **Gestionnaire des tâches** (Task Manager) avec **Ctrl+Maj+Échap** (ou Ctrl+Alt+Suppr, puis Gestionnaire des tâches). Pages utiles :

| Page | Usage |
| --- | --- |
| **Processus** (Processes) | Applications et processus d'arrière-plan avec leur utilisation du processeur, de la mémoire, du disque et du réseau ; une application figée affiche **Ne répond pas** (Not responding). Sélectionnez-la, puis **Fin de tâche** (End task) |
| **Performances** (Performance) | Utilisation globale du processeur, de la mémoire, du disque, du réseau et du GPU |
| **Applications de démarrage** (Startup apps) | Programmes lancés à l'ouverture de session, avec leur impact ; en désactiver un accélère l'ouverture de session |
| **Détails** (Details) | Chaque processus avec son **PID** ; **Terminer l'arborescence du processus** (End process tree) arrête un processus et ceux qu'il a lancés |
| **Services** | Les services Windows et leur état |

Mettre fin à une tâche ferme l'application **sans enregistrer** : demandez d'abord à l'utilisateur d'enregistrer ce qu'il peut. N'arrêtez pas un processus système de Windows que vous ne connaissez pas ; arrêter le mauvais peut rendre Windows instable ou le faire redémarrer.

En ligne de commande, `tasklist` liste les processus avec leur PID, et `taskkill` les arrête par nom d'image ou par PID :

```powershell
tasklist
taskkill /im notepad.exe
taskkill /pid 4312 /f
taskkill /pid 4312 /t
```

`/f` force l'arrêt du processus ; `/t` arrête aussi les processus enfants qu'il a lancés.

> **Piège d'examen.** Le Gestionnaire des tâches arrête un **processus** figé ; l'**Observateur d'événements** (Event Viewer) affiche les erreurs journalisées et le **Gestionnaire de périphériques** (Device Manager) gère les pilotes matériels. « Une application est figée » appelle le Gestionnaire des tâches, pas les deux autres.

<!-- section: onedrive | objectives: 4.1.6 -->
## Sauvegarder et restaurer les données personnelles avec OneDrive

**OneDrive** stocke les fichiers dans le cloud Microsoft et les synchronise sur les appareils de l'utilisateur.

- **Sauvegarder les dossiers du PC** : dans les paramètres de OneDrive, **Synchronisation et sauvegarde > Gérer la sauvegarde** (Sync and backup > Manage backup), activez les dossiers (Bureau, Documents, Images…) et enregistrez les modifications. Les dossiers sont alors protégés dans OneDrive et disponibles sur les autres appareils de l'utilisateur. Sur les appareils professionnels, le service informatique peut activer ou bloquer cette fonction.
- **Fichiers à la demande** (Files On-Demand) : un fichier peut être **en ligne uniquement** (icône de nuage, aucun espace local, Internet nécessaire pour l'ouvrir), **disponible localement** (téléchargé à l'ouverture) ou **toujours conservé sur cet appareil**.
- Limites qui provoquent des erreurs de synchronisation : fichiers de plus de **250 Go**, chemin complet (dossiers et nom de fichier) de **260 caractères** ou plus, certains caractères spéciaux dans les noms.

Restaurer :

| Situation | Outil |
| --- | --- |
| Un fichier supprimé par erreur | La **corbeille** de OneDrive sur le web (ou la Corbeille de Windows pour les fichiers supprimés sur le PC) : les comptes personnels conservent les éléments **30 jours**, les comptes professionnels ou scolaires **93 jours** sauf si l'administrateur a modifié ce réglage |
| Une version antérieure d'un document | L'**historique des versions** du fichier |
| De nombreux fichiers endommagés ou supprimés (rançongiciel, suppression massive) | **Restaurer votre OneDrive** (Restore your OneDrive) à une date des **30 derniers jours** (abonnement Microsoft 365 requis pour les comptes personnels) |

> **Piège d'examen.** La synchronisation n'est pas à elle seule une sauvegarde : un fichier supprimé ou chiffré sur le PC est aussi supprimé ou chiffré dans OneDrive. La récupération passe alors par la corbeille, l'historique des versions ou **Restaurer votre OneDrive**, dans leurs délais.

<!-- section: boot-safe-mode | objectives: 4.1.7 -->
## Séquence de démarrage et mode sans échec

À la mise sous tension du PC :

1. Le **microprogramme** (UEFI, ou BIOS sur les PC anciens) teste le matériel (**POST**) et cherche un périphérique de démarrage selon son **ordre de démarrage**.
2. Le **Gestionnaire de démarrage Windows** (Windows Boot Manager) lance le chargeur de Windows ; **BitLocker** déverrouille le disque (ou demande la clé de récupération).
3. Windows charge son noyau et ses **pilotes**, puis démarre ses **services**.
4. L'utilisateur ouvre sa session ; les **applications de démarrage** se lancent.

Une panne à chaque étape désigne une cause différente : pas de POST ou des bips = matériel ; « aucun périphérique de démarrage » = disque ou ordre de démarrage ; plantage pendant le chargement = pilote ou mise à jour ; lenteur après l'ouverture de session = applications de démarrage.

Le **mode sans échec** démarre Windows avec un ensemble minimal de pilotes et de services. Si le problème disparaît en mode sans échec, un pilote, une application de démarrage ou un paramètre en est probablement la cause. Pour y accéder, ouvrez l'**environnement de récupération Windows (Windows RE)** :

- depuis Windows : **Paramètres > Système > Récupération > Démarrage avancé > Redémarrer maintenant**, ou maintenez **Maj** en sélectionnant **Redémarrer** ;
- automatiquement, quand Windows ne parvient pas à démarrer correctement plusieurs fois de suite.

Ensuite **Résoudre les problèmes > Options avancées > Paramètres de démarrage > Redémarrer**, et appuyez sur :

| Touche | Mode |
| --- | --- |
| 4 ou F4 | Mode sans échec |
| 5 ou F5 | Mode sans échec avec prise en charge réseau |
| 6 ou F6 | Invite de commandes en mode sans échec |

Windows RE propose aussi la réparation du démarrage (**Startup Repair**), la **Restauration du système**, la désinstallation des mises à jour (**Uninstall Updates**), l'**Invite de commandes**, les paramètres du microprogramme UEFI (**UEFI Firmware Settings**) et la réinitialisation du PC (**Reset this PC**). Un redémarrage normal fait sortir du mode sans échec ; si le PC continue de démarrer en mode sans échec, décochez **Démarrage sécurisé** dans l'onglet **Démarrage** de `msconfig`.

> **Piège d'examen.** Choisissez le **mode sans échec avec prise en charge réseau** quand la correction exige Internet (télécharger un pilote, joindre l'outil à distance du support) ; le mode sans échec simple n'a pas de réseau.

<!-- section: power | objectives: 4.1.8 -->
## Gestion de l'alimentation

Les paramètres d'alimentation se trouvent dans **Paramètres > Système > Alimentation et batterie** (Power & battery) :

- **Mode d'alimentation** (Power mode) : **Best power efficiency**, **Balanced** ou **Best performance**, réglés séparément sur batterie et sur secteur.
- Délais d'extinction de l'écran, de mise en veille et de mise en veille prolongée (**Screen, sleep, & hibernate timeouts**).
- **Économiseur d'énergie** (Energy saver) : s'active quand la batterie est faible ; il réduit la luminosité de l'écran et limite l'activité en arrière-plan.
- L'action de la fermeture du **capot** ou de l'appui sur le **bouton d'alimentation** : Panneau de configuration, **Options d'alimentation**.

| État | Ce qui se passe | Reprise |
| --- | --- | --- |
| **Veille** (Sleep) | Le travail reste en mémoire, qui consomme un peu d'énergie | Quelques secondes |
| **Veille prolongée** (Hibernate) | La mémoire est écrite sur le disque, le PC s'éteint | Plus lente que la veille, sans consommer la batterie |
| **Arrêt** (Shut down) | Applications fermées, PC éteint | Démarrage complet |

Diagnostiquer les problèmes de batterie et de mise en veille avec `powercfg` :

```powershell
powercfg /batteryreport
powercfg /energy
powercfg /requests
powercfg /lastwake
powercfg /availablesleepstates
```

`/batteryreport` crée un rapport HTML de l'utilisation et de la capacité de la batterie dans le temps ; `/energy` analyse les problèmes courants d'efficacité énergétique et d'autonomie (à lancer sur un PC inactif) ; `/requests` liste les applications et pilotes qui empêchent l'écran de s'éteindre ou le PC de se mettre en veille ; `/lastwake` indique ce qui a sorti le PC de veille ; `/availablesleepstates` liste les états de veille que le PC prend en charge.

> **Conseil d'examen.** « Le portable ne se met pas en veille » appelle `powercfg /requests` ; « la batterie tient moins longtemps que l'an dernier » appelle `powercfg /batteryreport` (capacité nominale comparée à la capacité de charge complète).

<!-- section: accessibility | objectives: 4.1.9 -->
## Fonctionnalités d'accessibilité

Les paramètres d'accessibilité se trouvent dans **Paramètres > Accessibilité** (**Windows+U**).

| Besoin de l'utilisateur | Fonctionnalité | Raccourci |
| --- | --- | --- |
| Aveugle ou malvoyant : écran lu à voix haute | **Narrateur** (Narrator) | Windows+Ctrl+Entrée |
| Agrandir une partie de l'écran | **Loupe** (Magnifier) | Windows+signe plus ; Windows+Échap pour la fermer |
| Texte difficile à lire | **Taille du texte**, **Thèmes de contraste** | Alt gauche+Maj gauche+Impr. écran (contraste élevé) |
| Daltonisme | **Filtres de couleur** | Windows+Ctrl+C |
| Difficulté à appuyer sur plusieurs touches à la fois | **Touches rémanentes** (Sticky keys) | Appuyer cinq fois sur Maj |
| Frappes répétées ou accidentelles | **Touches filtres** (Filter keys) | Maintenir Maj droite huit secondes |
| Entendre un son à l'appui sur Verr. maj ou Verr. num | **Touches bascules** (Toggle keys) | Maintenir Verr. num cinq secondes |
| Dicter du texte au lieu de le taper | **Saisie vocale** (Voice typing) | Windows+H |

Les raccourcis d'accessibilité peuvent s'activer par accident : un utilisateur dont le clavier « tape bizarrement » ou dont l'écran est soudain passé en contraste élevé a peut-être déclenché les touches rémanentes, les touches filtres ou un thème de contraste.

> **Piège d'examen.** Un utilisateur qui appuie cinq fois sur Maj en jouant et voit apparaître une invite a déclenché le raccourci des **touches rémanentes** ; la solution est de désactiver ce raccourci dans les paramètres d'accessibilité, pas de changer le clavier.

<!-- section: key-points -->
## Points clés

- Affichage : Paramètres > Système > Affichage (Détecter, Identifier, disposition, écran principal, échelle) ; Windows+P pour Dupliquer ou Étendre ; luminosité d'un écran externe sur l'écran lui-même.
- Clé de récupération BitLocker : 48 chiffres, repérée par l'ID de clé ; compte Microsoft ou Entra ID ; vérifier l'identité, noter l'ID de clé, chercher la cause, puis la donner.
- Windows Update : rechercher, heures d'activité, suspendre, mises à jour facultatives, désinstaller des mises à jour ; `winget upgrade --all` pour les applications.
- Videz le cache pour les problèmes d'affichage ; effacer les cookies déconnecte l'utilisateur.
- Gestionnaire des tâches (Ctrl+Maj+Échap) : Fin de tâche, Applications de démarrage, Détails ; `taskkill /im` ou `/pid`, `/f`, `/t`.
- OneDrive : sauvegarde des dossiers, Fichiers à la demande, corbeille 30 ou 93 jours, Restaurer votre OneDrive sur 30 jours.
- Mode sans échec depuis Windows RE : 4 mode sans échec, 5 avec prise en charge réseau, 6 avec invite de commandes.
- Alimentation et batterie, mode d'alimentation, économiseur d'énergie ; `powercfg /batteryreport`, `/energy`, `/requests`.
- Paramètres > Accessibilité : Narrateur, Loupe, thèmes de contraste, filtres de couleur, touches rémanentes, filtres et bascules.
