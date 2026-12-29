Tout scénario sur un point de terminaison commence par une question : qu'est-ce que cet appareil pour Microsoft Entra ID ? La réponse décide qui peut ouvrir une session, si la stratégie de groupe s'applique, comment l'appareil entre dans Intune et ce que l'accès conditionnel peut vérifier. Ce chapitre présente les trois identités d'appareil, la façon de choisir entre elles, les paramètres du locataire qui contrôlent la jointure et l'inscription, les deux procédures, et les groupes qui ciblent les appareils, y compris les règles d'appartenance dynamique.

<!-- section: device-identities | objectives: 1.1.1 -->
## Inscrit, joint, joint de façon hybride

| | Inscrit à Microsoft Entra (registered) | Joint à Microsoft Entra (joined) | Joint de façon hybride (hybrid joined) |
| --- | --- | --- | --- |
| Appareil type | Ordinateur ou téléphone personnel (BYOD) | Appartient à l'organisation, tourné vers le cloud | Appartient à l'organisation, déjà dans un domaine local |
| Ouverture de session sur l'appareil | Compte local ou personnel | Compte Entra | Compte de domaine, synchronisé avec Entra ID |
| Plateformes | Windows 10 ou ultérieur, macOS, iOS/iPadOS, Android, Linux | Windows 10 et 11 sauf Home, machines virtuelles Windows Server 2019 ou ultérieur dans Azure (pas Server Core), macOS 13 ou ultérieur, Linux | Windows 10 et 11 sauf Home, Windows Server 2016 ou ultérieur |
| Mode de création | Paramètres, Portail d'entreprise, Microsoft Authenticator | OOBE, Paramètres, inscription en bloc, Windows Autopilot | Configuration de Microsoft Entra Connect ou d'AD FS, Autopilot |
| Stratégie de groupe | Non | Non : utilisez Intune | Oui |
| Authentification unique | Ressources cloud | Ressources cloud, et ressources locales quand un contrôleur de domaine est joignable | Ressources cloud et locales |
| Type d'approbation (`trustType`) | `Workplace` | `AzureAD` | `ServerAD` |

Deux conséquences reviennent dans les questions :

- **L'inscription dans Entra ID n'est pas l'inscription dans Intune.** La première (registration) donne à un téléphone une identité dans Entra ID. Intune ne le gère qu'après la seconde (enrollment). Une stratégie de protection des applications a besoin de la première, pas de la seconde.
- **Un appareil joint n'est pas dans Active Directory.** Il n'a pas d'objet ordinateur : une application locale qui repose sur l'authentification de l'ordinateur ne fonctionne pas, ni un serveur RADIUS qui recherche cet objet. Pour le Wi-Fi, déployez plutôt des certificats avec Intune.

> **Piège d'examen.** « Les utilisateurs ont besoin de l'authentification unique sur des partages de fichiers locaux » n'impose pas la jointure hybride. Un appareil joint à Microsoft Entra peut toujours les ouvrir tant qu'il peut joindre un contrôleur de domaine. La jointure hybride est nécessaire pour la stratégie de groupe ou pour des applications qui authentifient l'ordinateur.

<!-- section: choose-join-type | objectives: 1.1.1 -->
## Choisir le type de jointure

| Exigence | Choix |
| --- | --- |
| Les employés lisent leurs e-mails professionnels sur leur propre portable | Inscrit |
| Nouveaux portables Windows 11, expédiés à du personnel distant et gérés uniquement par Intune | Joint |
| Ordinateurs de domaine existants qui doivent garder leurs stratégies de groupe et satisfaire aussi l'accès conditionnel | Joint de façon hybride |
| Applications Win32 qui utilisent l'authentification de l'ordinateur auprès d'Active Directory | Joint de façon hybride |
| Organisation sans Active Directory local | Joint |
| Appareils déployés par image avec Sysprep | Joint de façon hybride : le déploiement par image n'est pas pris en charge pour la jointure Entra |
| Windows édition Home | Inscrit uniquement |
| Prestataires qui se connectent en tant qu'utilisateurs invités | Pas de jointure : un invité ne peut pas ouvrir de session sur un appareil joint |

Contraintes à vérifier avant de répondre :

- Un appareil joint de façon hybride a besoin de joindre périodiquement un contrôleur de domaine ; sinon, les changements de mot de passe et les ouvertures de session finissent par échouer. Pour du personnel qui n'est jamais sur le réseau, c'est un argument en faveur de la jointure Entra.
- Avec un fournisseur d'identité fédéré, la jointure demande le protocole WS-Fed et l'ouverture de session Windows demande WS-Trust.
- TPM 2.0 en mode FIPS est pris en charge ; TPM 1.2 en mode FIPS ne l'est pas : désactivez-le avant la jointure.

Contoso possède 800 postes fixes joints au domaine et achète 200 portables pour ses commerciaux, qui ne viennent jamais au bureau. Les postes fixes restent dans le domaine et deviennent joints de façon hybride ; les portables sont joints à Entra avec Autopilot. Un locataire peut contenir les trois identités à la fois : choisissez par population d'appareils, pas par entreprise.

<!-- section: device-settings | objectives: 1.1.2, 1.1.3 -->
## Les paramètres d'appareil du locataire

Les paramètres se trouvent dans le Centre d'administration Microsoft Entra, sous **Entra ID > Devices > Device settings**. **Cloud Device Administrator** suffit pour la plupart d'entre eux ; Intune Administrator peut seulement les lire.

| Paramètre | Par défaut | À savoir |
| --- | --- | --- |
| Users may join devices to Microsoft Entra ID | All | All, Selected ou None. Ne s'applique pas à la jointure hybride, au mode de déploiement automatique (self-deploying) d'Autopilot ni aux machines virtuelles Azure jointes à Entra |
| Users may register their devices with Microsoft Entra ID | All avec Intune | Forcé à All, None étant indisponible, dès que l'inscription Intune est configurée, car elle a besoin de l'inscription dans Entra ID |
| Require multifactor authentication to register or join devices | No | Microsoft recommande plutôt une stratégie d'accès conditionnel sur l'action utilisateur **Register or join devices** ; ce paramètre doit alors rester sur **No** |
| Maximum number of devices per user | 50 | Compte les appareils joints et inscrits, pas ceux joints de façon hybride ; peut aller jusqu'à 100 ou Unlimited |
| Additional local administrators on joined devices | Aucun ajouté | Membres du rôle Microsoft Entra Joined Device Local Administrator, sur **tous** les appareils joints ; demande Entra ID P1 ou P2 |
| Registering user is added as local administrator during join | Utilisateur ajouté | Peut être limité pour que les utilisateurs qui joignent un appareil restent des utilisateurs standard |
| Enable Microsoft Entra Local Administrator Password Solution | No | Prérequis pour stocker les mots de passe Windows LAPS dans Entra ID |
| Restrict users from recovering the BitLocker keys of their devices | No | Supprime la récupération en libre-service ; la modification demande Privileged Role Administrator |

Au moment de la jointure, trois identités deviennent administrateurs locaux de l'appareil : l'utilisateur qui le joint, le rôle Global Administrator et le rôle Microsoft Entra Joined Device Local Administrator. Quand un utilisateur déjà connecté à l'appareil est ajouté à un rôle, il n'obtient le droit que lorsque l'appareil reçoit un nouveau jeton d'actualisation principal (primary refresh token), ce qui peut prendre jusqu'à quatre heures, et après une déconnexion suivie d'une reconnexion. Un utilisateur qui ne s'est jamais connecté à l'appareil l'obtient à sa première connexion.

| Exigence | Solution |
| --- | --- |
| L'utilisateur qui joint l'appareil doit rester un utilisateur standard | Profil Autopilot avec un compte standard, inscription en bloc, ou le paramètre d'appareil ci-dessus |
| Le support technique doit administrer tous les appareils joints à Entra | Rôle Microsoft Entra Joined Device Local Administrator |
| Le support technique doit administrer seulement les appareils du site de Paris | Stratégie Intune **Local user group membership** affectée à un groupe d'appareils : le rôle Entra ne peut pas être limité à une étendue |

> **Piège d'examen.** Le rôle Entra et les paramètres d'appareil d'Entra ne touchent pas les ordinateurs joints de façon hybride. Pour ceux-ci, gérez le groupe local Administrators avec une stratégie de groupe ou avec une stratégie Intune qui utilise les comptes Active Directory.

<!-- section: join-devices | objectives: 1.1.2 -->
## Joindre des appareils

| Méthode | Quand | Interaction de l'utilisateur | L'utilisateur est administrateur local | Effort pour l'équipe informatique |
| --- | --- | --- | --- | --- |
| Libre-service | OOBE ou **Settings > Accounts > Access work or school > Join this device to Microsoft Entra ID** | Oui | Oui, par défaut | Aucun |
| Windows Autopilot | OOBE | Réduite | Configurable | Enregistrement des appareils et profil |
| Inscription en bloc | OOBE, avec un package d'approvisionnement | Non | Non | Package à créer |

Si l'utilisateur est dans l'**étendue utilisateur MDM** (MDM user scope) et possède les licences nécessaires, la jointure inscrit aussi l'appareil dans Intune. Si cette inscription échoue, la jointure est annulée. Si l'utilisateur est hors de l'étendue, l'appareil est joint mais non géré : une explication classique de « le portable apparaît dans Entra ID mais pas dans Intune ».

La **jointure hybride** se configure une fois, puis les appareils font le reste. Les ordinateurs restent joints au domaine et Microsoft Entra Connect synchronise leurs objets ordinateur :

1. Dans Microsoft Entra Connect, ouvrez **Configure device options** et sélectionnez la jointure hybride. Il vous faut Hybrid Identity Administrator dans Entra ID et Enterprise Admin pour la forêt.
2. Configurez le **point de connexion de service** (service connection point, SCP), qui indique aux ordinateurs quel locataire utiliser.
3. Vérifiez que les unités d'organisation des ordinateurs sont synchronisées.
4. Les ordinateurs s'inscrivent eux-mêmes à la prochaine ouverture de session ou au prochain redémarrage, quand ils joignent à la fois le domaine et Internet.

Un appareil dont la colonne **Registered** affiche **Pending** dans Entra ID a été synchronisé mais n'a pas terminé sa propre inscription. Pour vérifier l'état sur le client :

```powershell
dsregcmd /status
```

| `AzureAdJoined` | `DomainJoined` | Signification |
| --- | --- | --- |
| YES | NO | Joint à Microsoft Entra |
| YES | YES | Joint de façon hybride |
| NO | YES | Joint au domaine seulement |

L'état inscrit apparaît sous `WorkplaceJoined`, dans la section utilisateur de la même sortie. Pour réparer un appareil joint de façon hybride, exécutez `dsregcmd /debug /leave` dans une invite avec élévation de privilèges, puis redémarrez ; pour un appareil joint, utilisez `dsregcmd /forcerecovery`.

> **Conseil d'examen.** Pour neutraliser un appareil joint de façon hybride, désactivez l'objet ordinateur dans Active Directory. Si vous le désactivez seulement dans Entra ID, la synchronisation suivante peut le réactiver.

<!-- section: register-devices | objectives: 1.1.3 -->
## Inscrire des appareils et gérer leur cycle de vie

| Plateforme | Comment l'utilisateur inscrit l'appareil |
| --- | --- |
| Windows | **Settings > Accounts > Access work or school > Connect**, ou en ajoutant le compte dans une application |
| iOS/iPadOS, Android | Microsoft Authenticator ou Portail d'entreprise |
| macOS | Portail d'entreprise |
| Linux | Application Microsoft Intune |

L'utilisateur garde sa propre ouverture de session sur l'appareil et obtient l'authentification unique sur les ressources cloud. Si l'accès conditionnel exige un appareil conforme, l'inscription dans Entra ID ne suffit pas : l'appareil doit aussi être inscrit dans Intune et conforme.

| Action dans Entra ID | Effet | Qui |
| --- | --- | --- |
| Disable (désactiver) | Révoque le jeton d'actualisation principal et bloque l'accès aux ressources Entra ; peut prendre jusqu'à une heure. L'utilisateur peut encore ouvrir une session Windows avec les informations d'identification mises en cache | Cloud Device Administrator, Intune Administrator |
| Delete (supprimer) | Irréversible ; supprime aussi les clés de récupération BitLocker et le mot de passe LAPS stockés sur l'objet | Cloud Device Administrator, Intune Administrator, Windows 365 Administrator |

Pour un appareil géré, mettez-le d'abord hors service ou effacez-le dans Intune, puis supprimez l'objet Entra. Pour un appareil Autopilot qui quitte l'entreprise, supprimez l'appareil d'Intune, puis son enregistrement Windows Autopilot, et ne supprimez pas l'objet Entra à la main. S'il est joint de façon hybride, supprimez son objet ordinateur dans Active Directory.

> **Piège d'examen.** Supprimer un appareil obsolète semble anodin, mais cela détruit les clés de récupération BitLocker conservées sur l'objet. Quand le scénario dit « pourrait resservir », désactivez l'appareil et supprimez-le plus tard.

<!-- section: device-groups | objectives: 1.1.4 -->
## Planifier des groupes pour les appareils

Seuls les **groupes de sécurité** peuvent contenir des appareils ; les groupes Microsoft 365 ne contiennent que des utilisateurs.

| Type d'appartenance | Quand l'utiliser |
| --- | --- |
| Affecté (Assigned) | La liste est courte ou décidée par une personne ; obligatoire pour le regroupement au moment de l'inscription (enrollment time grouping) et pour les groupes qui reçoivent des rôles Entra |
| Appareil dynamique (Dynamic device) | L'appartenance suit un attribut : système d'exploitation, propriété, catégorie, profil d'inscription, étiquette Autopilot |
| Utilisateur dynamique (Dynamic user) | L'appartenance suit un attribut de l'utilisateur, comme `department` |

Règles des groupes d'appartenance dynamique :

- Une règle cible des utilisateurs **ou** des appareils, jamais les deux, et une règle d'appareil ne peut pas lire les attributs du propriétaire de l'appareil.
- Vous ne pouvez ni ajouter ni retirer des membres à la main.
- Les groupes d'utilisateurs dynamiques demandent une licence Entra ID P1 pour chaque membre unique ; les appareils n'ont pas besoin de licence.
- Le générateur de règles ne gère que les règles d'utilisateur. Écrivez les règles d'appareil dans la zone de texte de la **syntaxe de la règle** (3 072 caractères au plus).
- L'appartenance est recalculée après un changement, pas instantanément : ne comptez pas sur un groupe dynamique pour des paramètres nécessaires dans les premières minutes de l'inscription.

| Cible | Préférez |
| --- | --- |
| Paramètres qui suivent une personne sur tous ses appareils | Groupe d'utilisateurs |
| Appareils partagés, kiosques ou sans utilisateur | Groupe d'appareils |
| Une stratégie Intune limitée à certains appareils d'une grande population | Affectez à un groupe large et ajoutez un **filtre d'affectation**, évalué quand l'appareil se synchronise |
| Un profil Autopilot, une stratégie d'accès conditionnel, plusieurs charges de travail à la fois | Groupe dynamique |

<!-- section: dynamic-rules | objectives: 1.1.4 -->
## Écrire des règles dynamiques d'appareil

Une règle se compose de `device.<property> -operator value`, avec les liaisons `-and` et `-or`. Sans parenthèses, `-and` est évalué avant `-or`.

| Besoin | Règle |
| --- | --- |
| Tous les appareils | `device.objectId -ne null` |
| Appareils Windows appartenant à l'entreprise | `(device.deviceOSType -eq "Windows") -and (device.deviceOwnership -eq "Company")` |
| iPhone et iPad | `(device.deviceOSType -eq "iPad") -or (device.deviceOSType -eq "iPhone")` |
| Tous les appareils enregistrés dans Autopilot | `(device.devicePhysicalIDs -any _ -startsWith "[ZTDId]")` |
| Appareils Autopilot avec l'étiquette de groupe Kiosk | `(device.devicePhysicalIds -any _ -eq "[OrderID]:Kiosk")` |
| Appareils inscrits avec un profil Apple, Android ou Autopilot donné | `device.enrollmentProfileName -eq "Fabrikam-Dedicated"` |
| Appareils d'une catégorie Intune | `device.deviceCategory -eq "HR"` |
| Appareils joints de façon hybride | `device.deviceTrustType -eq "ServerAD"` |

Les détails qui décident d'une question :

- La valeur de propriété est `Company` dans la règle, alors qu'Intune affiche **Corporate**. L'autre valeur est `Personal`.
- `deviceTrustType` prend `AzureAD` (joint), `ServerAD` (joint de façon hybride) ou `Workplace` (inscrit).
- `devicePhysicalIds` est une collection, d'où `-any _`. L'étiquette de groupe d'Autopilot (group tag) y est stockée sous `[OrderID]`.
- `organizationalUnit` n'est pas utilisable pour les appareils. Servez-vous de `extensionAttribute1` à `extensionAttribute15` pour votre propre classement.

> **Piège d'examen.** « Créez un groupe de tous les appareils dont le propriétaire est au service Sales » n'a pas de règle dynamique d'appareil. Affectez la stratégie à un groupe dynamique d'**utilisateurs** fondé sur `user.department`, ou donnez aux appareils une catégorie ou un attribut d'extension.

<!-- section: key-points -->
## Points clés

- Inscrit : appareil personnel, session locale. Joint : appareil de l'organisation, session Entra, pas de stratégie de groupe. Joint de façon hybride : appareil de domaine connu aussi d'Entra ID.
- La jointure hybride se justifie par la stratégie de groupe, l'authentification de l'ordinateur ou le déploiement par image, pas par l'authentification unique sur les ressources locales.
- Paramètres d'appareil : jointure permise à tous par défaut, 50 appareils par utilisateur, authentification multifacteur à exiger plutôt par une action utilisateur de l'accès conditionnel.
- L'utilisateur qui joint l'appareil est administrateur local, sauf si Autopilot, l'inscription en bloc ou le paramètre d'appareil en décide autrement.
- Le rôle Joined Device Local Administrator couvre tous les appareils joints ; pour un sous-ensemble, utilisez la stratégie Intune sur les groupes locaux.
- L'inscription Intune ne suit la jointure que pour les utilisateurs de l'étendue utilisateur MDM.
- Désactivez avant de supprimer : la suppression fait perdre les clés BitLocker et le mot de passe LAPS.
- Les règles dynamiques d'appareil s'écrivent à la main, utilisent `Company` pour la propriété et ne lisent pas les attributs d'utilisateur ; les appareils n'ont pas besoin de licence P1.
