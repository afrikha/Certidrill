Les questions sur les applications donnent un fichier ou un magasin, une plateforme et un public, puis demandent le type d'application, l'affectation ou la cause d'un échec. Ce chapitre couvre la préparation des packages Win32, les affectations, les magasins d'Apple et de Google, Microsoft 365 Apps et son centre d'administration, les stratégies de temps calme et la résolution des problèmes.

<!-- section: app-types | objectives: 4.1.1, 4.1.2 -->
## Choisir le type d'application

| Ce que vous avez | Type d'application dans Intune | Mises à jour |
| --- | --- | --- |
| Un .exe d'installation, ou un programme d'installation à plusieurs fichiers | Windows app (Win32), empaquetée en `.intunewin` | Vous : nouvelle version ou remplacement |
| Un seul fichier simple .msi, .msix ou .appx | Application métier (LOB) Windows | Vous : charger le nouveau fichier |
| Une application publiée dans Microsoft Store | Microsoft Store app (new) | Automatiques |
| Une application Windows tierce courante, sans l'empaqueter | Enterprise App Catalog app (Win32), demande une licence supplémentaire | Nouvelle version du catalogue ou mise à jour automatique |
| Un fichier .ipa | Application métier iOS/iPadOS | Vous |
| Un .pkg signé qui installe une application dans Applications | Application métier macOS | Vous |
| Un .pkg non signé, ou avec des scripts | macOS app (PKG) | Vous |
| Un .dmg qui contient des fichiers .app | macOS app (DMG) | Vous |
| Une application Android publique | Application Google Play géré | Automatiques |
| Un .apk privé | Application privée Google Play géré, ou application métier directe sur les appareils entièrement gérés et dédiés | Vous |

Le catalogue Enterprise App Catalog fait partie d'Enterprise App Management, inclus dans Intune Suite (appelée *Advanced capabilities* dans la documentation).

Les applications du Microsoft Store doivent être gratuites, et les appareils doivent pouvoir joindre le Store. Les applications Win32 du Store sont en préversion.

> **Piège d'examen.** Une application métier Windows n'accepte qu'un seul argument de ligne de commande pour son .msi et n'a pas de règles de détection personnalisées. Si le scénario demande des dépendances, des exigences, un script ou plusieurs fichiers, la réponse est une application Win32.

<!-- section: win32-prepare | objectives: 4.1.1 -->
## Préparer une application Win32

L'outil **Microsoft Win32 Content Prep Tool** compresse tout le dossier source dans un fichier `.intunewin`. Gardez l'outil en dehors de ce dossier.

```powershell
# -c source folder, -s setup file, -o output folder, -q quiet mode
.\IntuneWinAppUtil.exe -c C:\Apps\Reader -s setup.exe -o C:\Packages -q
```

Créez ensuite l'application et remplissez chaque étape :

| Étape | Contenu |
| --- | --- |
| Program | Commandes silencieuses d'installation et de désinstallation, ou script PowerShell de 50 Ko au plus ; contexte System ou User ; codes de retour |
| Requirements | Architecture et système minimal (obligatoires) ; règles de disque, de mémoire, de fichier, de registre ou de script |
| Detection rules | Code produit MSI, fichier, registre ou script personnalisé |
| Dependencies | Autres applications Win32 à installer d'abord, 100 au maximum |
| Supersedence | Anciennes applications Win32 à mettre à jour ou à remplacer, 10 au maximum |

L'installation doit être silencieuse : Intune ne prend pas en charge les installations interactives. Une application peut peser jusqu'à 30 Go. L'installation échoue après 60 minutes, sauf si vous augmentez la limite.

Si vous ajoutez plusieurs règles de détection, elles doivent **toutes** être vraies. Un script de détection personnalisé déclare l'application installée quand il se termine avec le code 0 **et** écrit dans STDOUT, sans rien dans STDERR :

```powershell
$exe = "C:\Program Files\Reader\reader.exe"
if ((Test-Path $exe) -and ((Get-Item $exe).VersionInfo.FileVersionRaw -ge [version]"5.2")) {
    Write-Output "Installed"
    exit 0
}
exit 1
```

> **Piège d'examen.** Une règle de détection fausse est la cause classique d'une application signalée en échec alors qu'elle est installée. Pour une application obligatoire, Intune la propose en outre de nouveau environ toutes les 24 heures.

<!-- section: dependencies-supersedence | objectives: 4.1.1, 4.1.2 -->
## Dépendances et remplacement

| | Dépendance | Remplacement (supersedence) |
| --- | --- | --- |
| Signification | B doit être présent avant A | A met à jour ou remplace B |
| Affectation nécessaire | A seulement : B s'installe automatiquement | La nouvelle application doit être affectée |
| Option clé | Automatically install (Yes par défaut) | Uninstall previous version |
| Entre | Applications Win32 uniquement | Applications Win32 uniquement |

Pour **mettre à jour** une application dont le programme d'installation gère la mise à niveau, laissez *Uninstall previous version* sur No. Pour la **remplacer** par un autre produit, choisissez Yes.

Pour les utilisateurs qui ont installé l'ancienne version depuis le Portail d'entreprise (Company Portal), activez **Auto-update** dans l'affectation *Available* de la nouvelle application.

<!-- section: assignments | objectives: 4.1.2 -->
## Affecter des applications

| Intention | Effet | Appareils non inscrits |
| --- | --- | --- |
| Required | S'installe automatiquement | Non |
| Available for enrolled devices | Apparaît dans le Portail d'entreprise | Non |
| Available with or without enrollment | Les utilisateurs l'installent (iOS/iPadOS et Android) | Oui |
| Uninstall | Retire une application installée par Intune | Non |

*Available* demande normalement un groupe d'**utilisateurs**. Exceptions qui acceptent des groupes d'appareils : les applications Win32, et les applications sur les appareils Android entièrement gérés et appartenant à l'entreprise avec profil professionnel.

| Conflit | Résultat |
| --- | --- |
| Required et Available | Les deux |
| Required et Uninstall | Required |
| Available et Uninstall pour l'utilisateur | Uninstall |

Une exclusion ne l'emporte qu'entre groupes de même nature.

> **Piège d'examen.** Si vous incluez un groupe d'utilisateurs et excluez un groupe d'appareils, Intune n'évalue pas la relation entre les deux, et l'exclusion ne s'applique pas. Pour écarter les appareils personnels, utilisez un filtre d'affectation.

Pour une application Win32, l'affectation peut aussi fixer une heure de début, une échéance d'installation, une période de grâce avant redémarrage (24 heures par défaut) et la priorité de l'optimisation de la distribution. Avec une échéance, le contenu est d'abord téléchargé, puis installé à ce moment-là.

Retirer une affectation ne désinstalle normalement pas l'application : affectez-la en *Uninstall*. Exception : sur les appareils Android Enterprise dédiés, entièrement gérés ou professionnels avec profil professionnel, l'application est supprimée.

<!-- section: platform-stores | objectives: 4.1.8 -->
## Apple Business Manager et Google Play géré

Pour les applications Apple achetées en volume :

1. Dans Apple Business Manager (désormais *Apple Business* dans la documentation d'Intune), acquérez des licences d'application pour un emplacement, même pour les applications gratuites.
2. Téléchargez le **jeton d'emplacement** (location token), aussi appelé jeton VPP.
3. Chargez-le sous **Tenant administration** > **Connectors and tokens** > **Apple VPP tokens**, et activez les mises à jour automatiques si besoin.
4. Synchronisez, puis affectez les applications.

Le jeton est valide **un an**, et une seule solution de gestion des appareils et un seul locataire Intune peuvent l'utiliser.

| Licence | Compte Apple sur l'appareil | Décompte | À choisir pour |
| --- | --- | --- | --- |
| Appareil (par défaut) | Non requis | Une par appareil | Appareils d'entreprise, partagés et kiosques |
| Utilisateur | Requis | Une par utilisateur, jusqu'à cinq appareils | Inscription utilisateur (user enrollment), livres |

> **Conseil d'examen.** « Aucune invite, aucun compte Apple » désigne la licence d'appareil sur un appareil **supervisé**.

Pour récupérer une licence, affectez l'application en *Uninstall*, ou retirez l'affectation et utilisez **Revoke license**.

Pour Android Enterprise, connectez une fois le locataire à **Google Play géré** (Managed Google Play), sélectionnez les applications dans la vue du magasin intégrée à Intune, puis choisissez **Sync**. Il existe trois types : applications du Store, applications privées et liens web. Une application privée publiée depuis Intune demande un APK dont le nom de package est unique dans Google Play, et ne peut jamais devenir publique.

Le chargement direct d'un .apk ne fonctionne que sur les appareils entièrement gérés et dédiés. Si les deux versions sont affectées, c'est la version directe qui est installée.

<!-- section: m365-apps-deployment | objectives: 4.1.4, 4.1.6 -->
## Déployer Microsoft 365 Apps

Le type **Microsoft 365 Apps** pour Windows ne demande aucun package : choisissez les applications, l'architecture, le canal de mise à jour, les langues, l'activation d'ordinateurs partagés et la suppression des versions MSI dans le concepteur, ou collez des données XML. Microsoft 365 Apps **for business** exige le XML. Sur un Mac, la suite s'installe avec Microsoft AutoUpdate.

- Supprimez les versions MSI existantes d'Office, sinon l'installation échoue.
- Un seul déploiement de Microsoft 365 Apps est remis à un appareil.
- Activez l'activation d'ordinateurs partagés pour les PC utilisés par plusieurs personnes.

| Situation | Méthode |
| --- | --- |
| Déploiement ordinaire sur des PC inscrits | Type Microsoft 365 Apps |
| Autopilot, avec la suite suivie par la page d'état de l'inscription (ESP) | **Application Win32** qui contient l'outil de déploiement Office (ODT) |
| Configuration précise, source locale, retrait d'applications | ODT avec un fichier XML issu de l'Office Customization Tool |

Pourquoi Win32 avec Autopilot ? L'extension de gestion Intune installe les applications Win32 l'une après l'autre, mais elle ne gère pas le type Microsoft 365 Apps. Les deux peuvent s'exécuter en même temps pendant l'ESP, et l'une échoue. Pour la même raison, ne mélangez pas applications métier (.msi) et Win32 dans un déploiement Autopilot ; la préparation des appareils Autopilot (device preparation) accepte ce mélange.

Pour construire le package, placez `setup.exe` (l'ODT) et les fichiers XML dans un même dossier, exécutez le Content Prep Tool et utilisez ces commandes :

```text
Install:   setup.exe /configure install.xml
Uninstall: setup.exe /configure uninstall.xml
```

```text
<Configuration>
  <Add OfficeClientEdition="64" Channel="MonthlyEnterprise">
    <Product ID="O365ProPlusRetail">
      <Language ID="MatchOS" />
      <ExcludeApp ID="Access" />
    </Product>
  </Add>
  <RemoveMSI />
  <Display Level="None" AcceptEULA="TRUE" />
</Configuration>
```

Les autres modes de l'ODT sont `/download`, qui télécharge les fichiers vers une source locale, et `/customize`, qui ne modifie que les préférences des applications. Pour ajouter des langues à une installation existante, utilisez le produit `LanguagePack` sans indiquer l'architecture : l'ODT garde celle qui est installée.

> **Piège d'examen.** Les deux méthodes ne cohabitent pas sur un appareil. Choisissez le package Win32 **ou** le type Microsoft 365 Apps, et ajoutez l'application choisie aux applications bloquantes de l'ESP.

<!-- section: m365-apps-management | objectives: 4.1.5, 4.1.7 -->
## Les stratégies et le centre d'administration Microsoft 365 Apps

| Besoin | Outil |
| --- | --- |
| Des paramètres Office qui suivent l'utilisateur, même sur un appareil non géré | **Cloud Policy** |
| Des paramètres Office sur les appareils Windows inscrits, par utilisateur ou par appareil | Catalogue de paramètres |
| Canal, vagues de déploiement, pause et retour arrière des mises à jour | **Cloud update** |
| Versions, builds et compléments sur les appareils | **Inventory** |
| Part des appareils qui ont la dernière mise à jour de sécurité | **Security update status** |
| Créer un fichier XML d'installation | **Office Customization Tool** |

Le centre d'administration se trouve à l'adresse `config.office.com`. Cloud Policy est aussi accessible dans Intune, sous **Apps** > **Policy** > **Policies for Office apps**. Le rôle le moins privilégié est **Office Apps Administrator**.

**Cloud Policy** ne contient que des paramètres utilisateur et cible les utilisateurs : les objets appareil d'un groupe sont ignorés. Si un utilisateur reçoit plusieurs configurations, la priorité décide, et **0** est la plus haute. Cloud Policy l'emporte sur la stratégie de groupe. Office vérifie les stratégies toutes les 90 minutes, ou toutes les 24 heures si l'utilisateur n'en a aucune, et les applique au redémarrage de l'application. Microsoft 365 Apps for business ne prend en charge que les paramètres de confidentialité.

**Cloud update** l'emporte sur les autres outils de mise à jour et couvre aussi les appareils personnels où un compte professionnel est connecté. Les [canaux de mise à jour](https://learn.microsoft.com/en-us/microsoft-365-apps/updates/overview-update-channels) diffèrent surtout par le rythme des nouveautés :

| Canal de mise à jour | Nouvelles fonctionnalités | Retour arrière dans cloud update |
| --- | --- | --- |
| Current Channel | Dès qu'elles sont prêtes | Non |
| Monthly Enterprise Channel | Deuxième mardi de chaque mois | Oui |
| Semi-Annual Enterprise Channel | Depuis juillet 2026 (version 2606), les mêmes mises à jour mensuelles que Monthly Enterprise Channel | Oui, géré comme Monthly Enterprise Channel |

> **Piège d'examen.** Les vagues de déploiement, les fenêtres d'exclusion, la pause et le retour arrière n'existent que pour Monthly Enterprise Channel.

<!-- section: quiet-time | objectives: 4.1.3 -->
## Les stratégies de temps calme (Quiet Time)

Le temps calme coupe les notifications d'Outlook et de Teams sur iOS/iPadOS et Android en dehors des heures de travail. Créez la stratégie sous **Apps** > **Quiet Time** > **Policies** et affectez-la à des groupes d'**utilisateurs**.

| Type | Utilisation |
| --- | --- |
| Date Range | Une fermeture ou un congé, d'une date de début à une date de fin |
| Days of the week | Soirs et week-ends : toute la journée ou certaines heures |
| Non-working time | Teams uniquement, pour les employés de terrain hors service ; demande l'intégration avec la Working Time API |

Avec *Days of the week*, **Allow user to change settings** permet aux utilisateurs de modifier l'horaire. Après la modification d'une stratégie existante, les utilisateurs peuvent attendre 24 heures avant de voir le changement.

> **Piège d'examen.** Le temps calme coupe les notifications ; il ne bloque l'accès ni à la messagerie ni à Teams.

<!-- section: monitor-troubleshoot | objectives: 4.1.9 -->
## Surveiller et résoudre les problèmes

| Question | Où regarder |
| --- | --- |
| Combien d'appareils ont échoué pour une application ? | L'application > **Overview**, puis **Device install status** |
| Pourquoi échoue-t-elle pour un utilisateur ? | **Troubleshoot + support**, puis l'application et les détails de son installation |
| Quelles applications sont présentes sur les appareils ? | **Apps** > **Monitor** > **Discovered apps** |
| Que s'est-il passé sur le PC ? | Journaux de l'extension de gestion Intune |

Les états sont *Installed*, *Not installed*, *Failed*, *Install pending* et *Not applicable*. Le dernier signifie qu'une règle d'exigence, comme l'architecture, n'est pas remplie : ce n'est pas une erreur. Sur les appareils personnels, Discovered apps ne montre que les applications gérées.

Pour une application Win32, utilisez **Collect logs** dans les détails de l'installation, ou lisez `C:\ProgramData\Microsoft\IntuneManagementExtension\Logs` :

- `AppWorkload.log` : téléchargement, applicabilité, détection et installation des applications.
- `IntuneManagementExtension.log` : connexions au service et stratégies.
- `AgentExecutor.log` : scripts PowerShell.

| Symptôme | Cause probable |
| --- | --- |
| Installée, mais signalée en échec | Règle de détection |
| Fonctionne à la main, échoue depuis Intune | L'installation n'est pas silencieuse, ou s'exécute dans le mauvais contexte |
| Échoue seulement pour les utilisateurs standard | Contexte User alors que des droits d'administrateur sont nécessaires : utilisez System |
| Erreur Office 1603 | Version MSI présente, ou version 32 bits installée alors que vous déployez la version 64 bits |
| Rien ne se passe | Appareil absent du groupe, extension non installée, ou vérification horaire encore à venir |

<!-- section: key-points -->
## Points clés

- Plusieurs fichiers, des règles, des dépendances ou des scripts : application Win32, empaquetée avec le Content Prep Tool.
- Script de détection : code de sortie 0 **et** texte dans STDOUT.
- Les dépendances s'installent sans affectation ; une application de remplacement doit être affectée.
- Required l'emporte sur Uninstall ; les exclusions ne fonctionnent qu'entre groupes de même nature.
- La licence d'appareil Apple ne demande pas de compte Apple ; le jeton d'emplacement dure un an.
- Microsoft 365 Apps suivi par l'ESP : package Win32 avec l'ODT.
- Cloud Policy cible les utilisateurs et la priorité 0 l'emporte ; cloud update n'offre vagues et retour arrière que sur Monthly Enterprise.
- Le temps calme coupe les notifications d'Outlook et de Teams sur mobile, et rien d'autre.
