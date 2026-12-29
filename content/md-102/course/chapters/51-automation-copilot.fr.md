Intune est une API surmontée d'un portail : le centre d'administration lui-même passe par Microsoft Graph, donc ce que vous y faites peut être scripté. Ce chapitre traite de PowerShell et de Graph, de ce que Security Copilot et son agent apportent à l'analyse des menaces et des performances, de la suite à donner à leurs recommandations et de l'extension des stratégies de conformité avec vos propres contrôles PowerShell. Les questions d'examen demandent une autorisation, un point de terminaison, le bon type de script ou l'étape suivante d'une procédure.

<!-- section: graph-powershell | objectives: 5.1.1 -->
## Automatiser Intune avec PowerShell et Microsoft Graph

Les objets Intune se trouvent sous deux branches de `https://graph.microsoft.com` : `deviceManagement` (appareils, stratégies, scripts, rapports) et `deviceAppManagement` (applications, protection et configuration des applications). Utilisez `v1.0` en production. Certaines ressources, comme les scripts de plateforme et les Remédiations, n'existent qu'en `beta`, version qui peut changer.

| Objet dans Intune | Ressource Graph |
| --- | --- |
| Appareils inscrits et actions à distance | `deviceManagement/managedDevices` |
| Scripts de plateforme Windows | `deviceManagement/deviceManagementScripts` |
| Scripts shell macOS | `deviceManagement/deviceShellScripts` |
| Remédiations (Remediations) | `deviceManagement/deviceHealthScripts` |
| Scripts de découverte de la conformité personnalisée | `deviceManagement/deviceComplianceScripts` |
| Exportations de rapports | `deviceManagement/reports/exportJobs` |
| Applications | `deviceAppManagement/mobileApps` |

Le SDK Microsoft Graph PowerShell enveloppe ces appels. `Connect-MgGraph` vient toujours en premier, avec le type d'authentification adapté au travail :

| Situation | Authentification |
| --- | --- |
| Un administrateur exécute le script et il est présent | **Déléguée** : `Connect-MgGraph -Scopes ...`. Le script ne peut faire que ce que permettent à la fois l'étendue demandée et le rôle Intune de l'administrateur |
| Le script s'exécute sans surveillance sur un serveur | **Application seule (app-only)** : inscription d'application, autorisations d'application, consentement administrateur, connexion par certificat (à préférer à un secret client) |
| Le script s'exécute dans Azure, par exemple dans un runbook Azure Automation | **Application seule** avec une identité managée : `Connect-MgGraph -Identity`, aucun identifiant à stocker ni à renouveler |

```powershell
# Attended session: request only the scopes the task needs
Connect-MgGraph -Scopes "DeviceManagementManagedDevices.Read.All",
  "DeviceManagementManagedDevices.PrivilegedOperations.All"

# -All follows the paging links; without it you get only the first page
$devices = Get-MgDeviceManagementManagedDevice -All `
  -Filter "complianceState eq 'noncompliant'"

$devices | Select-Object DeviceName, OperatingSystem, LastSyncDateTime |
  Export-Csv -Path .\noncompliant.csv -NoTypeInformation

# Remote action: a POST without a body
foreach ($d in $devices) {
  Invoke-MgGraphRequest -Method POST -Uri `
    "https://graph.microsoft.com/v1.0/deviceManagement/managedDevices/$($d.Id)/syncDevice"
}
```

Les noms d'autorisations suivent un seul modèle : le domaine, puis `Read.All` ou `ReadWrite.All`.

| Tâche | Autorisation |
| --- | --- |
| Lire l'inventaire des appareils | `DeviceManagementManagedDevices.Read.All` |
| Synchroniser, mettre hors service, effacer, verrouiller à distance, redémarrer, réinitialiser un code secret | `DeviceManagementManagedDevices.PrivilegedOperations.All` |
| Créer des stratégies de configuration ou de conformité | `DeviceManagementConfiguration.ReadWrite.All` |
| Créer ou modifier des scripts de tout type, Remédiations comprises | `DeviceManagementScripts.ReadWrite.All` |
| Gérer les applications, leur protection et leur configuration | `DeviceManagementApps.ReadWrite.All` |
| Gérer l'inscription, les jetons Apple, la personnalisation | `DeviceManagementServiceConfig.ReadWrite.All` |
| Gérer les rôles Intune | `DeviceManagementRBAC.ReadWrite.All` |

Toutes exigent le consentement d'un administrateur. Une erreur 403 (Forbidden) signale une autorisation, un consentement ou un rôle manquant ; ce n'est pas un problème de syntaxe.

> **Piège d'examen.** `DeviceManagementManagedDevices.ReadWrite.All` ne permet pas à un script d'effacer un appareil ni de le mettre hors service. Les actions qui touchent l'utilisateur demandent `PrivilegedOperations.All`. De même, les points de terminaison des scripts n'acceptent plus les autorisations `Configuration` : il faut celles de `DeviceManagementScripts`.

**Quel mécanisme de script sur l'appareil ?** Graph automatise le service ; trois autres fonctionnalités exécutent PowerShell sur les appareils Windows, par l'extension de gestion Intune (Intune Management Extension) :

| Exigence | Fonctionnalité | Comportement |
| --- | --- | --- |
| Exécuter une fois une action de préparation | Script de plateforme | S'exécute une fois, puis de nouveau seulement si le script ou la stratégie change. Trois nouvelles tentatives après un échec, délai maximal de 30 minutes, moins de 200 Ko |
| Détecter un problème selon une planification et le corriger | Remédiations | Script de détection, puis script de correction si le code de sortie est 1 |
| Fonder l'accès sur une valeur qu'Intune ne contrôle pas | Conformité personnalisée | Script de découverte et fichier JSON ; signale, ne corrige jamais |

<!-- section: vulnerability-agent | objectives: 5.1.2 -->
## Examiner les menaces avec l'agent de correction des vulnérabilités

Les agents Security Copilot sont des assistants qui exécutent une tâche complète et vous remettent un résultat à examiner. La liste des agents Intune a changé en 2026 : en décembre 2026, Microsoft Learn n'en cite qu'un, l'**agent de correction des vulnérabilités (Vulnerability Remediation Agent)**, en préversion publique. Il lit les CVE (vulnérabilités connues) que Gestion des vulnérabilités Microsoft Defender (Microsoft Defender Vulnerability Management) trouve sur vos appareils, les classe et explique comment corriger chacune avec Intune. Il se trouve sous **Agents** ou sous **Sécurité du point de terminaison** dans le centre d'administration.

| Prérequis | Détail |
| --- | --- |
| Licences | Intune Plan 1, Security Copilot avec assez d'unités de calcul de sécurité (SCU), et Defender Vulnerability Management (dans Defender for Endpoint P2, ou autonome) |
| Plug-ins | Microsoft Intune et Microsoft Defender, activés dans Security Copilot |
| Configurer et gérer | Rôle **propriétaire** (owner) de Security Copilot, plus Read Only Operator dans Intune ou un rôle personnalisé équivalent |
| Cloud et portée | Cloud public uniquement. Appareils clients Windows et applications dans Intune ; Windows Server n'est pas compté |
| Identité | L'agent s'exécute sous sa propre **identité agentique (agentic identity)**, créée dans Microsoft Entra ID à la configuration, et non sous votre compte |

Ordre des opérations :

1. Sélectionnez **Configurer l'agent (Set up Agent)**, vérifiez les prérequis, puis **Démarrer l'agent (Start agent)**. La configuration crée l'identité agentique et son utilisateur agentique.
2. Déléguez les autorisations à l'utilisateur agentique : Read Only Operator (ou un rôle personnalisé) dans Intune, et un rôle équivalent à Security Reader dans Defender. Si vous utilisez des groupes d'appareils Defender, donnez-lui aussi accès à ces groupes.
3. Réussissez la vérification de disponibilité (**Run Readiness Check**). Les exécutions restent désactivées tant que les autorisations manquent.
4. Exécutez l'agent. Une exécution ne peut être ni suspendue ni arrêtée.

Pour examiner une menace, ouvrez **Suggestions** et explorez une ligne. Vous y voyez les CVE associées, une analyse d'impact fondée sur le score d'exposition de Defender, les appareils exposés, le type de correction (application ou système d'exploitation) et les actions suggérées. Le classement tient compte du score CVSS, de l'exposition et du nombre d'appareils : commencez donc par la première ligne.

> **Piège d'examen.** L'agent ne prend pas en charge les balises d'étendue en préversion. Un administrateur qui peut l'ouvrir peut voir des appareils hors de son étendue. Copilot dans Intune, lui, respecte toujours les rôles Intune et les balises d'étendue.

<!-- section: respond-recommendations | objectives: 5.1.4 -->
## Examiner les recommandations et prendre une décision

L'agent conseille ; il ne modifie jamais un appareil. La décision et le déploiement vous reviennent :

| Suggestion | Ce que vous faites dans Intune |
| --- | --- |
| Application vulnérable | Déployer la version à jour, ou une stratégie qui restreint l'application |
| Vulnérabilité de Windows | Déployer une stratégie de mise à jour qualité, avec des anneaux de mise à jour pour un déploiement progressif |
| Suggestion qui commence par **Accélérer (Expedite)** (CVSS de 9,0 ou plus) | Déployer dès maintenant une stratégie de mise à jour accélérée au lieu d'attendre les anneaux |
| Section **Configurations** | Créer une stratégie du catalogue de paramètres avec les paramètres et les valeurs indiqués |

Un bon examen suit toujours le même chemin : vérifiez les appareils exposés et l'impact, lisez la description de chaque paramètre recommandé (icône de citation), testez sur un groupe pilote, déployez largement, puis sélectionnez **Marquer comme appliqué (Mark as applied)**.

**Marquer comme appliqué** est une déclaration de l'administrateur. Elle enregistre une date, ne déclenche rien sur les appareils et ne prouve pas que la vulnérabilité a disparu. Les suggestions marquées restent dans la liste, ce qui permet de leur comparer les exécutions suivantes ; si les conseils ont changé, sélectionnez **Marquer la mise à jour comme appliquée (Mark update as applied)**. Vérifiez le résultat dans Defender Vulnerability Management et dans les rapports de mises à jour ou d'applications.

> **Piège d'examen.** La suppression de l'agent supprime toutes ses suggestions, y compris celles marquées comme appliquées. Ses journaux Security Copilot enregistrent la création, l'exécution et la suppression, pas les vulnérabilités trouvées.

Ne confondez pas les suggestions de l'agent avec les **tâches de sécurité (security tasks)**, qui sont en disponibilité générale et n'ont pas besoin de Copilot :

| | Suggestion de l'agent | Tâche de sécurité |
| --- | --- | --- |
| Origine | L'agent analyse les données de Defender | Un administrateur de la sécurité envoie une demande de correction dans le portail Defender |
| Emplacement dans Intune | **Agents** | **Sécurité du point de terminaison > Tâches de sécurité** |
| Nécessite | Security Copilot et des SCU | La connexion entre Intune et Defender for Endpoint |
| Votre réponse | Corriger, puis **Marquer comme appliqué** | **Accepter** ou **Rejeter**, corriger, puis **Terminer la tâche** |
| État renvoyé à Defender | Non | Oui, visible par l'équipe de sécurité |

L'énoncé tranche : « l'équipe de sécurité doit demander la correction et suivre son état » désigne les tâches de sécurité ; « une liste priorisée avec des instructions pas à pas générées par l'IA » désigne l'agent.

<!-- section: copilot-performance | objectives: 5.1.3 -->
## Analyser les performances des appareils avec Copilot dans Intune

Aucun agent Intune de la liste actuelle de Learn n'est consacré aux performances. Pour cet objectif, combinez **Copilot dans Intune**, qui explique et interroge, avec l'analyse des points de terminaison (Endpoint analytics), qui mesure (chapitre suivant).

Il existe deux façons d'utiliser Copilot avec les données Intune :

| | Copilot dans Intune | Portail Security Copilot |
| --- | --- | --- |
| Public | Administrateurs informatiques, dans le centre d'administration Intune | Centre des opérations de sécurité (SOC) |
| Données | Intune et Windows 365 uniquement | Tous les services activés : Defender, Entra, Purview, Intune |
| Requêtes (prompts) | Requêtes intégrées, proposées selon ce que vous tapez | Requêtes libres et promptbooks |
| Historique des requêtes | Non | Oui, y compris celles faites depuis Intune |

Copilot dans Intune demande Security Copilot avec des SCU et le plug-in Microsoft Intune, mais aucune licence Intune supplémentaire. Par défaut, Intune Administrator reçoit l'accès **propriétaire** (owner) et tous les autres rôles Intune l'accès **contributeur** (contributor). Vérifiez l'état sous **Administration du locataire > Copilot**.

| Besoin | Fonctionnalité de Copilot |
| --- | --- |
| Vue d'ensemble d'un appareil lent | **Résumer avec Copilot (Summarize with Copilot)** sur l'appareil |
| Trouver ce qui distingue un bon appareil d'un mauvais | Requête **Compare two Intune devices** |
| Comprendre un code d'erreur d'installation ou de stratégie | La requête d'analyse d'erreur |
| Poser une question sur tout le parc, puis agir | **Explorateur (Explorer)** : exporter le résultat, ou ajouter les appareils ou les utilisateurs à un groupe |
| Examiner les processus ou les incidents sans connaître KQL | Demander à Copilot d'écrire la **requête sur l'appareil (device query)** (nécessite une licence qui comprend Advanced Analytics) |

À la question « quels processus utilisent le plus de mémoire sur cet appareil ? », Copilot propose une requête comme celle-ci. Relisez-la avant de sélectionner **Exécuter** :

```kusto
Process
| project ProcessName, WorkingSetSizeBytes, ProcessorTimePercent
| order by WorkingSetSizeBytes desc
| take 10
```

Une analyse type part d'un score d'appareil faible dans l'analyse des points de terminaison, compare l'appareil à un appareil sain du même modèle, interroge ses processus et ses incidents récents, puis aboutit à une décision : mettre à jour l'application, exécuter une correction ou remplacer le matériel.

> **Conseil d'examen.** Copilot ne peut écrire des requêtes que sur les propriétés prises en charge par la requête sur l'appareil, et il ne montre que les données autorisées par votre rôle et vos balises d'étendue. Une réponse vide traduit plus souvent une limite d'autorisation ou de données qu'un parc en bonne santé.

<!-- section: custom-compliance | objectives: 5.1.5 -->
## Étendre la conformité avec PowerShell

Quand les paramètres intégrés ne couvrent pas une exigence (un service qui doit s'exécuter, une version minimale d'agent, une version du BIOS), utilisez la **conformité personnalisée**. Elle réunit deux fichiers dans une même stratégie de conformité :

- un **script de découverte (discovery script)** qui lit des valeurs sur l'appareil : PowerShell sous Windows, script shell sous macOS et Linux ;
- un **fichier JSON** qui énonce les valeurs attendues et le message montré à l'utilisateur.

```powershell
$svc = Get-Service -Name "ContosoAgent" -ErrorAction SilentlyContinue
$exe = "C:\Program Files\Contoso\agent.exe"
$ver = if (Test-Path $exe) { (Get-Item $exe).VersionInfo.FileVersion } else { "0.0" }

$hash = @{ AgentRunning = ($svc.Status -eq "Running"); AgentVersion = $ver }
return $hash | ConvertTo-Json -Compress
```

```json
{
  "Rules": [
    {
      "SettingName": "AgentRunning",
      "Operator": "IsEquals",
      "DataType": "Boolean",
      "Operand": true,
      "MoreInfoUrl": "https://support.contoso.com/agent",
      "RemediationStrings": [
        {
          "Language": "en_US",
          "Title": "The Contoso agent must be running.",
          "Description": "Restart the device or contact the help desk."
        }
      ]
    },
    {
      "SettingName": "AgentVersion",
      "Operator": "GreaterEquals",
      "DataType": "Version",
      "Operand": "4.2",
      "MoreInfoUrl": "https://support.contoso.com/agent",
      "RemediationStrings": [
        {
          "Language": "en_US",
          "Title": "Agent version {ActualValue} is too old.",
          "Description": "Install version 4.2 or later from Company Portal."
        }
      ]
    }
  ]
}
```

Les règles que l'examen utilise :

- `SettingName` **respecte la casse** et doit correspondre à la sortie du script. Au moins un message en `en_US` est obligatoire.
- Opérateurs : `IsEquals`, `NotEquals`, `GreaterThan`, `GreaterEquals`, `LessThan`, `LessEquals`. Types de données : Boolean, Int64, Double, String, DateTime, Version.
- Le script Windows doit se terminer par `return $hash | ConvertTo-Json -Compress`, qui produit une seule ligne.
- Un script par stratégie, et une stratégie par script ; un script peut renvoyer plusieurs paramètres.
- Limites : JSON de 100 Ko et 100 règles, script de 1 Mo, 10 minutes d'exécution sous Windows et macOS, 5 minutes sous Linux. Windows Famille n'est pas pris en charge.
- Par défaut, le script Windows s'exécute dans le contexte System et dans PowerShell 32 bits. Sélectionnez l'hôte 64 bits pour lire la vue 64 bits du Registre.

Ordre des opérations :

1. Chargez le script : **Sécurité du point de terminaison > Conformité de l'appareil > Scripts > Ajouter**.
2. Créez la stratégie de conformité, activez la conformité personnalisée, sélectionnez le script et chargez le fichier JSON.
3. Définissez les actions en cas de non-conformité et affectez la stratégie.
4. Exigez un appareil conforme dans une stratégie d'accès conditionnel ; sans elle, rien n'est bloqué.

Sous Windows, l'extension de gestion Intune exécute le script toutes les huit heures : un appareil réparé peut donc rester non conforme jusqu'à huit heures. Un utilisateur peut accélérer l'opération depuis le Portail d'entreprise.

| Code d'erreur | Signification |
| --- | --- |
| 65007 | Le script a renvoyé un échec |
| 65008 | Un paramètre manque dans le résultat du script |
| 65009 | JSON non valide pour le paramètre |
| 65010 | Type de données non valide pour le paramètre |

> **Piège d'examen.** Le fichier JSON se charge dans la stratégie de conformité, mais le script doit déjà être dans Intune avant la création de cette stratégie. Et un script de découverte ne répare rien : ajoutez une Remédiation si l'appareil doit se corriger lui-même.

<!-- section: key-points -->
## Points clés

- Script avec administrateur présent : étendues déléguées. Sans surveillance : application uniquement avec un certificat ou une identité managée, autorisations d'application et consentement administrateur.
- Les actions à distance demandent `PrivilegedOperations.All` ; les scripts et les Remédiations demandent `DeviceManagementScripts.ReadWrite.All`.
- L'agent de correction des vulnérabilités (préversion) utilise les données de Defender, s'exécute sous une identité agentique et ne modifie jamais les appareils. **Marquer comme appliqué** n'est qu'une trace.
- Tâche de sécurité : demandée dans Defender, acceptée et terminée dans Intune. Suggestion de l'agent : générée par Copilot, traitée dans Intune.
- Copilot dans Intune respecte les rôles et les balises d'étendue, consomme des SCU et peut écrire le KQL des requêtes sur l'appareil si vous avez Advanced Analytics.
- Conformité personnalisée = script de découverte chargé d'abord, JSON dans la stratégie, une seule ligne JSON compressée en sortie, évaluation toutes les huit heures.
