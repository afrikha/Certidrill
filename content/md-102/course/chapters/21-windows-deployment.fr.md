Les questions sur le déploiement de Windows décrivent un scénario (qui déballe le PC, quel type de jointure, quelqu'un se connecte-t-il ou non) et demandent quelle méthode cloud convient, quel prérequis manque ou dans quel ordre la configurer. Ce chapitre couvre Windows Autopilot et son cadet, la page d'état de l'inscription, le passage à Windows 11, les PC cloud Windows 365 et Windows Backup.

<!-- section: autopilot-or-preparation | objectives: 2.1.1 -->
## Profils Autopilot ou stratégies de préparation des appareils

Les deux méthodes transforment une installation Windows d'usine en appareil géré, sans déployer d'image. Ce sont deux produits distincts, avec des stratégies distinctes.

| Critère | Windows Autopilot (profil de déploiement) | Préparation des appareils Windows Autopilot (stratégie) |
| --- | --- | --- |
| Enregistrement de l'appareil | Obligatoire (hachage matériel ou partenaire) | Pas nécessaire |
| Type de jointure | Jointure Microsoft Entra ou jointure hybride | Jointure Microsoft Entra uniquement |
| Modes | Piloté par l'utilisateur, préprovisionné, déploiement automatique, appareils existants | Piloté par l'utilisateur, automatique (Windows 365) |
| Affectation | À un groupe d'appareils | À un groupe d'utilisateurs ; la stratégie désigne aussi un groupe d'appareils |
| Écran de progression | Page d'état de l'inscription (ESP, Enrollment Status Page) | Son propre écran en pourcentage, sans ESP |
| Applications bloquantes pendant l'installation | Jusqu'à 100 | Jusqu'à 25 applications et 10 scripts PowerShell |
| Applications métier et Win32 ensemble | Non pris en charge | Pris en charge |
| HoloLens, Teams Rooms | Pris en charge | Non pris en charge |
| Version de Windows | Toute version prise en charge | Windows 11 24H2 ou ultérieur (22H2 et 23H2 avec KB5035942) |
| Rapport | Pas en temps réel | Quasiment en temps réel |

Une stratégie de préparation des appareils ne fonctionne que si son **groupe d'appareils** est un groupe de sécurité affecté (statique) dont le propriétaire est le principal de service **Intune Provisioning Client** (AppId `f1346770-5b25-470b-88bd-d5744ab7952c`). L'appareil rejoint ce groupe pendant l'inscription. Une application ou un script ne s'installe pendant la configuration que s'il est **à la fois** affecté à ce groupe d'appareils **et** sélectionné dans la stratégie.

> **Piège d'examen.** Les deux méthodes peuvent coexister dans un locataire. Sur un appareil enregistré dans Autopilot, le profil Autopilot l'emporte et la stratégie de préparation est ignorée, sauf si l'appareil a été associé au locataire (association d'appareils, device association). Sinon, supprimez d'abord l'enregistrement de l'appareil.

Si les restrictions d'inscription bloquent les appareils personnels, un appareil préparé par cette méthode doit être connu comme appareil d'entreprise : ajoutez des identificateurs d'entreprise (fabricant, modèle, numéro de série) ou utilisez l'association d'appareils.

<!-- section: autopilot-modes | objectives: 2.1.2 -->
## Choisir le mode Autopilot

| Mode | À utiliser quand | Prérequis | Limites |
| --- | --- | --- | --- |
| Piloté par l'utilisateur (user-driven) | Un utilisateur reçoit le PC et se connecte | Réseau, identifiants de l'utilisateur | Aucune côté matériel ; fonctionne sur des machines virtuelles |
| Préprovisionné (pre-provisioned) | Un partenaire ou un technicien installe applications et stratégies avant la livraison | TPM 2.0 avec attestation, appareil physique, ESP ciblée sur l'appareil | Pas de machine virtuelle, même avec un TPM virtuel |
| Déploiement automatique (self-deploying) | Kiosque, affichage numérique, appareil partagé | TPM 2.0 avec attestation, jointure Microsoft Entra | Pas de jointure hybride, pas d'utilisateur principal |
| Appareils existants | Réinstaller un PC de domaine et le passer en jointure Entra | Séquence de tâches Configuration Manager et profil JSON | Piloté par l'utilisateur uniquement |

La réinitialisation Autopilot (Autopilot Reset) n'est pas un premier déploiement : elle remet un appareil sain, joint à Microsoft Entra, dans un état prêt à l'emploi et conserve la jointure et l'inscription Intune.

Le préprovisionnement comporte deux phases. Dans le **flux du technicien**, appuyez cinq fois sur la touche Windows au premier écran de configuration, laissez s'installer les applications et stratégies d'appareil, puis sélectionnez **Reseal** (resceller). Dans le **flux de l'utilisateur**, l'employé se connecte et reçoit ses applications. Le profil doit avoir **Allow pre-provisioned deployment** à Oui. En jointure hybride, seul le flux de l'utilisateur doit atteindre un contrôleur de domaine.

> **Piège d'examen.** Après un déploiement automatique ou préprovisionné, l'appareil ne peut pas se réinscrire automatiquement par Autopilot. Supprimez son enregistrement d'appareil Intune avant le déploiement suivant.

Un appareil en déploiement automatique relié en Ethernet ne demande aucune intervention. En Wi-Fi, quelqu'un doit choisir la langue, le clavier et le réseau.

<!-- section: autopilot-implementation | objectives: 2.1.4 -->
## Implémenter Autopilot, dans l'ordre

1. Configurez l'inscription automatique (étendue utilisateur MDM) et autorisez les utilisateurs à joindre des appareils à Microsoft Entra ID.
2. Ajoutez la personnalisation de l'entreprise si vous voulez masquer les options de changement de compte.
3. Enregistrez les appareils.
4. Créez un groupe d'appareils, en général dynamique, pour les appareils enregistrés.
5. Créez le profil de déploiement et l'ESP, puis affectez-les au groupe.
6. Attendez que l'état du profil soit **Affecté** (Assigned), puis démarrez l'appareil.

Un OEM ou un Cloud Solution Provider peut enregistrer les appareils pour vous. Vous-même, vous collectez le hachage matériel et importez un CSV de 500 appareils au plus, avec le rôle Intune Administrator ou Policy and Profile Manager :

```powershell
New-Item -Type Directory -Path "C:\HWID"
Set-Location -Path "C:\HWID"
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
Install-Script -Name Get-WindowsAutopilotInfo
Get-WindowsAutopilotInfo -OutputFile AutopilotHWID.csv
```

Pour les appareils d'entreprise déjà inscrits, le paramètre de profil **Convert all targeted devices to Autopilot** les enregistre ; prévoyez 48 heures. Retirer le profil plus tard ne supprime pas l'enregistrement.

Deux règles tranchent beaucoup de questions :

- Si plusieurs profils ciblent un appareil, c'est le profil **créé en premier** qui s'applique.
- Une modification de profil n'atteint un appareil déjà déployé qu'après une réinitialisation.

Pour la **jointure hybride**, ajoutez l'Intune Connector for Active Directory et un profil de configuration Jonction de domaine (Domain Join). L'appareil doit joindre un contrôleur de domaine sur le réseau, ou utiliser un VPN avec l'option qui ignore le contrôle de connectivité. Microsoft recommande la jointure Microsoft Entra pour les nouveaux appareils.

Avec la préparation des appareils, c'est plus court : inscription automatique, groupe d'appareils dont Intune Provisioning Client est propriétaire, groupe d'utilisateurs, affectation des applications et des scripts au groupe d'appareils, puis la stratégie. Son délai d'expiration va de 15 à 720 minutes.

<!-- section: device-names | objectives: 2.1.3 -->
## Les modèles de nom d'appareil

Dans un profil Autopilot, mettez **Apply device name template** (appliquer un modèle de nom d'appareil) à Oui.

| Règle | Valeur |
| --- | --- |
| Longueur | 15 caractères au plus |
| Caractères | Lettres, chiffres et traits d'union ; pas uniquement des chiffres |
| Variables | `%SERIAL%` (numéro de série), `%RAND:x%` (x chiffres aléatoires) |
| Type de jointure | Jointure Microsoft Entra uniquement |

`CTS-%RAND:5%` donne des noms comme `CTS-40718`. Avec un numéro de série long, `%SERIAL%` peut dépasser la limite de 15 caractères : vérifiez d'abord le matériel.

> **Piège d'examen.** Le modèle ne s'applique pas aux appareils en jointure hybride. Pour eux, le profil de configuration Domain Join n'accepte qu'un **préfixe**, sans variable.

Les stratégies de préparation des appareils n'appliquent un modèle de nom qu'aux appareils associés au locataire.

<!-- section: enrollment-status-page | objectives: 2.1.5 -->
## La page d'état de l'inscription

L'ESP affiche la progression pendant la configuration et peut retenir le bureau jusqu'à ce que les applications et les profils soient en place. Créez-la dans **Appareils > Windows > Inscription > Page d'état de l'inscription**. Elle comporte trois phases : préparation de l'appareil, configuration de l'appareil et configuration du compte.

| Paramètre | À savoir |
| --- | --- |
| Afficher la progression de la configuration des applications et des profils | Doit être à Oui pour que les autres paramètres apparaissent |
| Afficher une erreur quand l'installation dépasse le délai indiqué | 60 minutes par défaut ; la jointure hybride ajoute environ 40 minutes |
| Afficher la page uniquement sur les appareils configurés par l'OOBE | Évite de la montrer à chaque nouvel utilisateur d'un PC partagé |
| Bloquer l'utilisation de l'appareil jusqu'à l'installation de toutes les applications et de tous les profils | Nécessaire pour les options de réinitialisation, de contournement et de choix des applications |
| Bloquer l'utilisation de l'appareil jusqu'à l'installation des applications requises | Toutes, ou **Sélection** (jusqu'à 100 applications) |
| Installer les mises à jour qualité de Windows | Windows 11 ; à Oui par défaut dans les nouveaux profils ; exige le blocage de l'appareil |

La liste **Sélection** (Selected) n'installe rien. Les applications doivent aussi être affectées comme requises à l'utilisateur ou à l'appareil. L'ESP suit les applications, les certificats, les profils VPN et Wi-Fi ; elle n'attend pas les scripts PowerShell.

Un locataire possède une ESP par défaut et jusqu'à 50 autres. Le profil de plus haute priorité ciblé sur l'**appareil** s'applique d'abord, puis celui ciblé sur l'**utilisateur**, puis celui par défaut. Les modes préprovisionné et déploiement automatique n'utilisent qu'une ESP ciblée sur l'appareil.

> **Conseil d'examen.** L'ESP expire et les applications mélangent des packages métier MSI et des applications Win32 ? Les deux programmes d'installation se gênent. Reconditionnez le MSI en Win32.

<!-- section: windows-11-upgrade | objectives: 2.1.6 -->
## Passer à Windows 11

Commencez par l'éligibilité : le rapport **Travailler en tout lieu** (Work from anywhere) d'Endpoint analytics indique, dans son onglet Windows, quels appareils respectent la configuration matérielle et ce qui manque aux autres.

Créez ensuite une **stratégie de mise à jour des fonctionnalités** (Appareils > Mises à jour Windows > Mises à jour des fonctionnalités) qui désigne une version de Windows 11 :

- Les appareils doivent être joints à Microsoft Entra ou en jointure hybride, inscrits, et envoyer au moins les données de diagnostic obligatoires. Les éditions LTSC ne sont pas couvertes.
- Les appareils non éligibles n'installent pas Windows 11 : ils restent sur leur version actuelle.
- Si un anneau de mise à jour s'applique aussi, mettez son report des mises à jour des fonctionnalités à 0 et ne les suspendez pas.
- La stratégie ne rétrograde jamais un appareil, et la créer revient à accepter les termes du contrat de licence pour vos utilisateurs.

Commencez par un groupe pilote, puis passez à des groupes plus larges ou à un déploiement progressif.

> **Piège d'examen.** Changer de **version** et changer d'**édition** sont deux tâches différentes. Le passage de Pro à Enterprise utilise l'activation par abonnement ou le profil *Edition upgrade and mode switch*, jamais une stratégie de mise à jour des fonctionnalités.

La prise en charge de Windows 10 a pris fin le 14 octobre 2025 : remplacez un PC incapable d'exécuter Windows 11, ou passez son utilisateur sur un PC cloud.

<!-- section: windows-365 | objectives: 2.1.7 -->
## Les PC cloud Windows 365

Un PC cloud (Cloud PC) est créé quand trois éléments sont réunis : un utilisateur avec une licence Windows 365, son appartenance à un groupe et une **stratégie d'approvisionnement** (provisioning policy) affectée à ce groupe (Appareils > Approvisionner des PC cloud). Les groupes imbriqués ne sont pas pris en charge et, si plusieurs stratégies ciblent un utilisateur, seule la première affectée est utilisée. Les utilisateurs de l'offre Enterprise ont aussi besoin de licences Windows Enterprise, Intune et Microsoft Entra ID P1.

| Choix de réseau | Type de jointure | Qui gère le réseau |
| --- | --- | --- |
| Réseau hébergé par Microsoft | Jointure Microsoft Entra uniquement | Microsoft ; aucun abonnement Azure |
| Connexion réseau Azure (ANC, Azure network connection) | Jointure Entra ou jointure hybride | Vous ; le PC cloud est rattaché à votre réseau virtuel |

Une **ANC** demande un abonnement, un groupe de ressources, un réseau virtuel et un sous-réseau, plus le domaine, l'unité d'organisation et des identifiants de jonction pour la jointure hybride. Windows 365 reçoit le rôle Reader sur l'abonnement, celui de contributeur d'interface réseau sur le groupe de ressources et celui d'utilisateur réseau sur le réseau virtuel. Le contrôle d'intégrité doit réussir avant que la connexion soit utilisable, et il est répété régulièrement. Ajoutez des ANC de secours dans la stratégie : la première en bon état est utilisée.

Les **images** viennent de la galerie Microsoft (actualisée chaque mois, avec ou sans Microsoft 365 Apps) ou de vous. Une image personnalisée doit être une image généralisée de génération 2 de Windows Enterprise, à session unique, avec un disque de système d'exploitation de 64 Go et sans partition de récupération. Elle ne doit jamais avoir été jointe ni inscrite. La limite est de 20 par locataire.

Le **modèle de nom** compte de 5 à 15 caractères et doit contenir `%RAND:y%` avec y au moins égal à 5, par exemple `CPC-%RAND:8%`.

> **Piège d'examen.** Modifier l'image ou le réseau d'une stratégie d'approvisionnement ne change pas les PC cloud existants. **Réapprovisionnez-les** (Reprovision), ce qui supprime les données et les applications de l'utilisateur sur le PC cloud.

Les **Cloud PC configurations**, affectées à des groupes d'utilisateurs, définissent les droits d'administrateur local, la restauration à un point dans le temps et la récupération d'urgence. Elles remplacent les stratégies **User settings (legacy)**, qui s'appliquent encore mais ne peuvent plus être créées ni modifiées.

La stratégie d'approvisionnement peut aussi sélectionner une stratégie de préparation des appareils (préversion) pour que les applications soient installées avant la première connexion. Windows 365 Frontline s'appelle désormais **Windows 365 Flex** dans la documentation : des PC cloud dédiés utilisés par roulement, ou partagés.

<!-- section: windows-backup | objectives: 2.1.8 -->
## Windows Backup

Windows Backup (Sauvegarde Windows pour les organisations, renommée *Windows settings backup and restore* dans les pages récentes) enregistre les **paramètres** Windows et la **liste des applications du Microsoft Store** avec le compte professionnel. Elle n'enregistre pas les fichiers : c'est le travail de OneDrive.

| Moitié | Où | Portée |
| --- | --- | --- |
| Sauvegarde | Stratégie du catalogue de paramètres, **Enable Windows backup** | Affectée à des groupes ; appareils joints à Entra ou en jointure hybride. Activée par défaut à partir de Windows 11, version 26H2, si la stratégie n'est pas configurée |
| Restauration | Appareils > Inscription > Windows > **Windows Backup and Restore**, *Show restore page* sur Activé | Tout le locataire ; désactivée par défaut |

La page de restauration apparaît pendant la configuration quand un utilisateur se connecte à un appareil **joint à Microsoft Entra** par un déploiement piloté par l'utilisateur et possède au moins une sauvegarde. Elle n'apparaît pas avec le déploiement automatique, le flux du technicien, la réinitialisation Autopilot ou les appareils partagés.

Sur Windows 11 24H2 et 25H2 avec une mise à jour récente, un utilisateur qui possède une sauvegarde et n'a pas vu cette page peut aussi restaurer à la **première connexion après l'inscription**. Cette seconde chance fonctionne sur les appareils joints à Entra et en **jointure hybride**. Pour les appareils déjà inscrits, une stratégie du catalogue de paramètres, **Enable Windows Restore**, active la restauration : le paramètre du locataire ne s'applique qu'à l'inscription.

> **Piège d'examen.** Un PC en jointure hybride peut être sauvegardé, mais la page de restauration pendant la configuration exige la jointure Microsoft Entra ; seule la restauration à la première connexion accepte la jointure hybride. Cela convient à une migration : sauvegardez l'ancien PC hybride, restaurez sur le nouveau, joint à Entra.

Ordre pour un renouvellement vers Windows 11 chez Contoso : affecter la stratégie de sauvegarde aux anciens PC, attendre une sauvegarde (tous les huit jours, ou lancée par l'utilisateur), activer la page de restauration, puis livrer les nouveaux PC avec Autopilot piloté par l'utilisateur.

<!-- section: key-points -->
## Points clés

- Jointure hybride, kiosques ou préparation par un technicien : profils Autopilot. Pas d'enregistrement et jointure Entra : préparation des appareils.
- Les modes préprovisionné et déploiement automatique exigent un appareil physique avec attestation TPM 2.0 ; le mode piloté par l'utilisateur fonctionne sur des machines virtuelles.
- Les profils Autopilot vont à des groupes d'appareils, le plus ancien l'emporte, et toute modification demande une réinitialisation.
- Modèles de nom : 15 caractères, jointure Entra uniquement ; en jointure hybride, un préfixe dans le profil Domain Join.
- ESP : 60 minutes par défaut, jusqu'à 100 applications sélectionnées, qui doivent aussi être affectées comme requises.
- Stratégie de mise à jour des fonctionnalités pour la version de Windows 11 ; profil de mise à niveau d'édition ou activation par abonnement pour l'édition.
- Les PC cloud en jointure hybride ont toujours besoin d'une connexion réseau Azure ; une nouvelle image demande un réapprovisionnement.
- La sauvegarde est une stratégie, activée par défaut à partir de la version 26H2 ; la restauration pendant la configuration est un paramètre du locataire, désactivé par défaut.

Pour aller plus loin : [comparer les solutions Autopilot](https://learn.microsoft.com/en-us/autopilot/device-preparation/compare), [page d'état de l'inscription](https://learn.microsoft.com/en-us/intune/device-enrollment/windows/setup-status-page), [stratégie d'approvisionnement Windows 365](https://learn.microsoft.com/en-us/windows-365/enterprise/create-provisioning-policy).
