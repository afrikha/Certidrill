Une action à distance (la documentation dit *action d'appareil*) est un ordre envoyé une fois à un appareil inscrit : synchroniser, redémarrer, effacer, renouveler une clé, collecter des journaux. Les questions vérifient trois choses : l'action qui conserve ou supprime les bonnes données, le rôle qui peut l'exécuter, et si elle fonctionne en bloc. Le chapitre se termine par la requête sur l'appareil et le volet Dépannage.

<!-- section: basic-actions | objectives: 2.4.1 -->
## Synchroniser, redémarrer, mettre hors service, effacer

Ouvrez **Appareils > Tous les appareils**, sélectionnez l'appareil et choisissez l'action dans la barre d'outils. L'appareil doit être en ligne pour la recevoir. Suivez les résultats dans **Appareils > Actions d'appareil**.

| Action | Données de l'entreprise | Données personnelles | Inscription | Cas typique |
| --- | --- | --- | --- | --- |
| Synchroniser (Sync) | Conservées | Conservées | Conservée | Appliquer une nouvelle stratégie maintenant |
| Redémarrer (Restart) | Conservées | Conservées | Conservée | Terminer une mise à jour |
| Mettre hors service (Retire) | Supprimées | Conservées | Supprimée | Appareil personnel, départ d'un employé |
| Effacer (Wipe) | Supprimées | Supprimées, sauf si vous conservez l'état d'inscription (Windows) | Supprimée, sauf si vous conservez l'état d'inscription | Appareil perdu ou volé, réutilisation |
| Redémarrage à zéro (Fresh Start) | Windows réinstallé sans les applications du fabricant | Au choix | Conservée si vous gardez les données utilisateur | Nettoyer un PC plein d'applications préinstallées |
| Réinitialisation Autopilot (Autopilot Reset) | Réappliquées | Supprimées | Conservée, avec la jointure Entra | Donner un PC à l'utilisateur suivant |
| Supprimer (Delete) | Lance Retire ou Wipe, selon la plateforme | Variable | Retiré aussitôt de la liste | Nettoyer l'inventaire |

Détails de **Mettre hors service** repris dans les questions :

- Sur Android, l'action existe pour les appareils personnels avec profil professionnel, pas pour ceux de l'entreprise : utilisez Effacer pour ces derniers.
- Sur Windows, les applications Win32 installées par Intune et Microsoft 365 Apps **restent** sur le PC.
- Un PC joint à Microsoft Entra est déconnecté d'Entra ID. Sans compte d'administrateur local connu, plus personne ne peut se connecter. Relevez d'abord le mot de passe local et la clé de récupération BitLocker.

Options d'**Effacer** sur Windows :

- *Effacer l'appareil, mais conserver l'état d'inscription et le compte d'utilisateur associé* : supprime les applications et les paramètres, garde les données de l'utilisateur, les comptes, la jointure et l'inscription. Ne l'utilisez pas pour un PC volé.
- *Continuer à effacer même si l'appareil n'est plus alimenté* : empêche un voleur d'interrompre l'effacement, mais peut laisser le PC incapable de démarrer.

Sur un Mac, Effacer demande un code PIN à six chiffres. Sur les appareils Zebra, l'action ne supprime que les données de l'entreprise.

> **Piège d'examen.** Ni Mettre hors service ni Effacer ne supprime l'**enregistrement Autopilot**, ni l'affectation d'un appareil Apple dans Apple Business Manager (désormais *Apple Business*). Un PC vendu doit aussi être retiré d'Autopilot, sinon il revient dans votre locataire au premier démarrage.

Un locataire peut lancer au plus **500 effacements, 1 000 mises hors service et 1 000 suppressions par jour**, en comptant les demandes unitaires, en bloc et par Graph. Si l'approbation par plusieurs administrateurs (Multi Admin Approval) protège ces actions, un second administrateur doit les approuver.

<!-- section: bulk-actions | objectives: 2.4.2 -->
## Les actions en bloc

**Appareils > Tous les appareils > Actions d'appareil en bloc** envoie une action à **100 appareils** au plus. Choisissez la plateforme, l'action, puis les appareils.

| Action Windows | En bloc ? |
| --- | --- |
| Synchroniser, Redémarrer, Renommer | Oui |
| Mettre hors service, Effacer, Supprimer, Réinitialisation Autopilot | Oui |
| Collecter les diagnostics | Oui, **25** appareils au plus |
| Rotation de la clé BitLocker | Non |
| Rotation du mot de passe d'administrateur local | Non |
| Analyses Defender et mise à jour de la veille de sécurité | Non, absentes de cette liste |

Les rapports **Active malware** et **Unhealthy endpoints** ont leurs propres actions en bloc : Restart, Quick scan et Full scan, pour 100 appareils sélectionnés au plus.

> **Piège d'examen.** Pour renouveler les clés de 60 PC, *Actions d'appareil en bloc* n'est pas la réponse. Utilisez une stratégie qui effectue la rotation automatiquement, ou un script qui appelle Microsoft Graph pour chaque appareil.

La liste des actions change avec la plateforme : Android n'a ni Synchroniser ni Mettre hors service en bloc, et les appareils Apple ajoutent les notifications personnalisées. Pour cibler des appareils par une condition plutôt qu'à la main, lancez une requête sur plusieurs appareils, ajoutez les résultats à un groupe et affectez-lui une stratégie ou une correction.

<!-- section: defender-update | objectives: 2.4.3 -->
## Mettre à jour la veille de sécurité de Defender

La veille de sécurité (security intelligence, anciennement *définitions* ou *signatures*) indique à l'antivirus Microsoft Defender ce qu'il doit détecter.

| Méthode | Quand |
| --- | --- |
| Action à distance **Update Windows Defender security intelligence** | Un appareil, maintenant |
| **Sécurité du point de terminaison > Tous les appareils**, puis l'appareil | Même action, pour un administrateur de la sécurité |
| Stratégie antivirus avec un intervalle et des sources de mise à jour | Tout le parc, en permanence |
| Microsoft Graph | Automatisation |

```text
POST https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/{managedDeviceId}/windowsDefenderUpdateSignatures
```

> **Piège d'examen.** L'action de mise à jour **ne lance pas d'analyse**. *Analyse rapide* et *Analyse complète* sont des actions distinctes. Après une alerte, mettez d'abord à jour, puis analysez.

Les rôles intégrés *Help Desk Operator* et *Endpoint Security Manager* peuvent lancer des analyses.

<!-- section: bitlocker-rotation | objectives: 2.4.4 -->
## Effectuer la rotation des clés de récupération BitLocker

Utilisez **Rotation de clés BitLocker** (BitLocker key rotation) après avoir dicté une clé de récupération à un utilisateur par téléphone. L'appareil crée un nouveau mot de passe de récupération pour le lecteur du système d'exploitation et l'enregistre dans Microsoft Entra ID.

L'action ne fonctionne que si la stratégie BitLocker a été préparée :

| Paramètre de stratégie | Valeur nécessaire |
| --- | --- |
| Rotation du mot de passe de récupération pilotée par le client | Activée pour les appareils joints à Entra, ou pour les appareils joints à Entra et en jointure hybride |
| Enregistrer les informations de récupération BitLocker dans Microsoft Entra ID | Activé |
| Stocker les informations de récupération dans Microsoft Entra ID avant d'activer BitLocker | Obligatoire |

Avec la rotation pilotée par le client, l'appareil change aussi lui-même son mot de passe de récupération après son utilisation. L'appareil doit être en ligne. *Help Desk Operator* et *Endpoint Security Manager* ont l'autorisation **Remote tasks > Rotate BitLockerKeys**.

> **Conseil d'examen.** La rotation n'échoue que sur les PC en jointure hybride ? Regardez le premier paramètre : il a été activé pour les appareils joints à Entra, pas pour les deux types de jointure.

Sur macOS, l'équivalent est la rotation de la clé de récupération FileVault.

<!-- section: laps-rotation | objectives: 2.4.5 -->
## Effectuer la rotation des mots de passe d'administrateur local

Windows LAPS garde un mot de passe aléatoire par appareil pour un compte d'administrateur local. **Rotate Local admin password** le change immédiatement.

Prérequis, dans l'ordre :

1. Activez LAPS dans les paramètres d'appareil de Microsoft Entra ID (exigé pour les appareils joints à Entra, pas pour ceux en jointure hybride).
2. Affectez une stratégie LAPS (Sécurité du point de terminaison > Protection du compte) à des **groupes d'appareils**, avec **Microsoft Entra ID** comme répertoire de sauvegarde.
3. Vérifiez que l'appareil appartient à l'entreprise, est joint ou en jointure hybride, et est en ligne.

L'action remet le calendrier à zéro. Avec une durée de vie de 30 jours, une rotation manuelle le 10 mars repousse la prochaine rotation automatique au 9 avril.

| Tâche | Qui peut la faire |
| --- | --- |
| Effectuer la rotation du mot de passe | Un **rôle Intune personnalisé** avec *Remote tasks > Rotate Local Admin Password*, plus la lecture des appareils et de l'organisation |
| Lire le mot de passe | Cloud Device Administrator ou Intune Administrator |

> **Piège d'examen.** Aucun rôle intégré ne contient l'autorisation de rotation, pas même Intune Administrator d'après la documentation. Pour le moindre privilège, la réponse est un rôle personnalisé.

<!-- section: device-query | objectives: 2.4.6 -->
## La requête sur l'appareil avec KQL

La requête sur l'appareil (device query) fait partie d'Intune Advanced Analytics. Il en existe deux versions :

| Point | Un appareil | Plusieurs appareils |
| --- | --- | --- |
| Où | L'appareil, puis **Surveiller > Requête sur l'appareil** | **Appareils > Requête sur l'appareil** |
| Données | Lues en direct sur l'appareil | Inventaire déjà collecté |
| Appareils | Windows d'entreprise, joints ou en jointure hybride, en ligne | Windows d'entreprise, Android Enterprise, appareils Apple |
| Prérequis | Notifications Push Windows autorisées | Sur Windows, une stratégie de **catalogue de propriétés** (properties catalog) qui collecte les données |
| Entités | Dont des entités en direct : `Process`, `WindowsService`, `WindowsEvent`, `WindowsRegistry` | Inventaire uniquement |
| Limites | 15 requêtes par minute, 2 048 caractères, 128 Ko de résultats | Export de 50 000 lignes au plus |

Une requête commence par une **entité**, puis chaque `|` transmet le résultat à un opérateur. Quels processus utilisent le plus de mémoire sur ce PC ?

```kusto
Process
| project ProcessName, ProcessId, WorkingSetSizeBytes
| top 10 by WorkingSetSizeBytes desc
```

Quels services automatiques ne sont pas en cours d'exécution ?

```kusto
WindowsService
| where StartMode == 'AUTO_START' and State != 'RUNNING'
| project ServiceName, DisplayName, State
```

Dans tout le parc, combien d'appareils exécutent chaque version du système d'exploitation ?

```kusto
OsVersion | summarize DevicesCount = count() by OsVersion
```

| Opérateur | Effet |
| --- | --- |
| `where` | Garde les lignes qui correspondent |
| `project` | Choisit les colonnes |
| `summarize` | Regroupe et agrège, avec `count()` par exemple |
| `order by`, `top`, `take` | Trie ; garde les premières lignes d'un tri ; garde des lignes quelconques jusqu'à un nombre donné |
| `join` | Combine deux entités |

Seule une partie de KQL est prise en charge. Pour un seul appareil, l'autorisation est **Managed devices > Query** ; pour plusieurs appareils, le rôle Help Desk Operator suffit, ou un rôle personnalisé qui peut lire l'organisation et les appareils gérés. Depuis une requête sur un appareil, vous pouvez lancer aussitôt une action à distance ; depuis une requête sur plusieurs appareils, vous pouvez ajouter tous les résultats à un groupe.

> **Piège d'examen.** « Le service est-il en cours d'exécution **en ce moment** ? » désigne la requête sur un appareil. La requête sur plusieurs appareils répond d'après l'inventaire et ne connaît ni les processus ni les événements.

<!-- section: diagnostics | objectives: 2.4.7 -->
## Les diagnostics et le volet Dépannage

**Collecter les diagnostics** (Collect diagnostics) rassemble des journaux, des clés de registre et des résultats de commandes d'un appareil Windows sans déranger l'utilisateur. Téléchargez l'archive depuis l'appareil, dans **Surveiller > Diagnostics de l'appareil**.

| Point | Valeur |
| --- | --- |
| Appareils | Windows d'entreprise, HoloLens |
| Conservation | 28 jours, 10 collectes par appareil au plus |
| En bloc | 25 appareils |
| Échec d'Autopilot | Capture automatique, si elle est activée dans **Administration du locataire > Diagnostics d'appareil** |
| Rôles | Help Desk Operator, School Administrator |

Un téléphone non inscrit avec des applications protégées n'a pas d'objet appareil à ouvrir. Partez de l'**utilisateur**.

**Dépannage + support > Dépannage** (Troubleshoot) est la vue par utilisateur du support technique. Sélectionnez un utilisateur, puis lisez les onglets :

| Onglet | Question à laquelle il répond |
| --- | --- |
| Résumé, Appareils | Quels appareils, et sont-ils conformes ? |
| Groupes, Stratégie | Quelles affectations atteignent cet utilisateur, et lesquelles ont échoué ? |
| Applications | Quelles installations d'applications ont échoué ? |
| Stratégie de protection des applications | L'application s'est-elle synchronisée ; collecter les diagnostics de l'application |
| Restrictions d'inscription | Pourquoi l'utilisateur ne peut-il pas inscrire un appareil ? |
| Diagnostics | Quelles archives existent pour les appareils de l'utilisateur ? |

Le rôle *Help Desk Operator* suffit pour ce volet : l'équipe de support n'a donc pas besoin d'Intune Administrator.

> **Conseil d'examen.** Une question qui part d'un **nom d'appareil** mène à Collecter les diagnostics. Celle qui part d'un **utilisateur** avec plusieurs problèmes mène à Dépannage.

<!-- section: key-points -->
## Points clés

- Mettre hors service garde les données personnelles, Effacer non ; la réinitialisation Autopilot garde la jointure et l'inscription.
- L'enregistrement Autopilot survit à un effacement : supprimez-le avant que l'appareil quitte l'entreprise.
- En bloc : 100 appareils, ou 25 pour les diagnostics ; pas de rotation de clé ni de mot de passe.
- Mettre à jour la veille de sécurité de Defender ne lance pas d'analyse.
- La rotation BitLocker dépend de la rotation pilotée par le client et de la sauvegarde dans Entra ID.
- La rotation LAPS demande un rôle personnalisé et relance la durée de vie du mot de passe.
- La requête sur un appareil est en direct ; celle sur plusieurs appareils utilise l'inventaire du catalogue de propriétés.
- Les diagnostics sont conservés 28 jours ; Dépannage part de l'utilisateur.

Pour aller plus loin : [actions d'appareil](https://learn.microsoft.com/en-us/intune/device-management/actions/), [requête sur l'appareil](https://learn.microsoft.com/en-us/intune/advanced-analytics/device-query), [collecter les diagnostics](https://learn.microsoft.com/en-us/intune/device-management/actions/collect-diagnostics), [volet Dépannage](https://learn.microsoft.com/en-us/intune/fundamentals/it-pro-support/help-desk-operators).
