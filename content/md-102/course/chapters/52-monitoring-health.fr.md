Une fois les appareils inscrits, configurés et protégés, il faut savoir comment ils se portent, réparer les problèmes courants avant que les utilisateurs n'appellent et apprendre vite qu'une dérive se produit. Ce chapitre traite des rapports Intune et de l'exportation des données, de l'analyse des points de terminaison et de ses scores, des Remédiations, de l'état du locataire et du service, et des alertes. Les questions d'examen énoncent en général un besoin et demandent l'outil.

<!-- section: reports-data | objectives: 5.2.1 -->
## Rapports, tableaux de bord et exportations

Intune classe ses rapports en quatre types. Le type indique où chercher :

| Type | Usage | Exemple et emplacement |
| --- | --- | --- |
| Opérationnel | Données récentes pour agir maintenant | Appareils non conformes, Échecs d'inscription : **Appareils > Surveiller** |
| Organisationnel | État d'ensemble, pour les responsables | Conformité de l'appareil : **Rapports > Conformité de l'appareil > Rapports** |
| Historique | Tendances dans le temps | Tendances de conformité des appareils, sur 30 jours |
| Spécialiste | Données brutes pour vos propres rapports | Log Analytics et classeurs : **Rapports > Azure Monitor** |

Les rapports organisationnels montrent les dernières données générées. Définissez les filtres (état de conformité, système d'exploitation, propriété), puis sélectionnez **Générer un rapport** ou **Générer à nouveau**. Une exportation conserve vos filtres et votre recherche. Le rôle intégré le moins privilégié qui lit les rapports est **Read Only Operator**.

Trois rapports de conformité sont souvent confondus :

| Question | Rapport |
| --- | --- |
| Quel paramètre rend chaque appareil non conforme ? | Appareils et paramètres non conformes (une ligne par appareil et par paramètre) |
| Quels appareils n'ont aucune stratégie de conformité ? | Appareils sans stratégie de conformité |
| Combien d'appareils réussissent ou échouent pour chaque stratégie ? | Conformité à la stratégie |

**Tableaux de bord.** La page **Tableau de bord** est faite de vignettes. Modifiez le tableau de bord par défaut, ou créez-en de privés à partir de la galerie de vignettes et partagez-les.

**Sortir des données d'Intune :**

| Exigence | Outil |
| --- | --- |
| Un fichier ponctuel pour un collègue | Bouton **Exporter** du rapport (CSV) |
| Une exportation planifiée par un script | API Graph `exportJobs` |
| Des requêtes KQL personnalisées, des rapports interactifs, des alertes | Paramètres de diagnostic vers **Log Analytics**, puis **classeurs (workbooks)** |
| Alimenter un SIEM tiers comme Splunk | Paramètres de diagnostic vers **Event Hubs** |
| Conserver des journaux pendant des années à faible coût | Paramètres de diagnostic vers un **compte de stockage** |
| Des rapports Power BI historiques sur les appareils, les applications et les stratégies | **Entrepôt de données Intune (Intune Data Warehouse)** (flux OData, actualisé chaque jour) |

Les paramètres de diagnostic (**Rapports > Paramètres de diagnostic**) demandent un abonnement Azure et le rôle Intune Administrator. Quatre catégories de journaux sont disponibles :

| Catégorie | Contenu | Délai |
| --- | --- | --- |
| `AuditLogs` | Qui a créé, modifié, supprimé ou affecté quoi | Envoi immédiat |
| `OperationalLogs` | Réussites et échecs d'inscription, appareils non conformes | Envoi immédiat |
| `DeviceComplianceOrg` | État de conformité de chaque appareil | Exportation une fois toutes les 24 heures, jusqu'à 48 heures |
| `IntuneDevices` | Inventaire et état des appareils | Exportation une fois toutes les 24 heures, jusqu'à 48 heures |

Dans Log Analytics, chaque catégorie alimente une table dont le nom commence par `Intune`. Cette requête, utilisable dans un classeur, compte les appareils selon leur dernier état connu :

```kusto
IntuneDeviceComplianceOrg
| where TimeGenerated > ago(3d)
| summarize arg_max(TimeGenerated, ComplianceState, OS) by DeviceId
| summarize Devices = count() by OS, ComplianceState
| order by Devices desc
```

Une exportation par Graph est asynchrone : créez la tâche, interrogez-la jusqu'à ce que son `status` soit `completed`, puis téléchargez le fichier ZIP depuis son `url` temporaire.

```powershell
$uri  = "https://graph.microsoft.com/v1.0/deviceManagement/reports/exportJobs"
$body = @{
  reportName = "Devices"
  format     = "csv"
  select     = @("DeviceName", "OS", "OSVersion", "LastContact", "UPN")
} | ConvertTo-Json

$job = Invoke-MgGraphRequest -Method POST -Uri $uri -Body $body
do {
  Start-Sleep -Seconds 10
  $job = Invoke-MgGraphRequest -Method GET -Uri "$uri/$($job.id)"
} until ($job.status -in "completed", "failed")
```

Indiquez toujours les colonnes dans `select` : les colonnes par défaut peuvent changer. L'API accepte 100 requêtes par minute pour le locataire, dont 48 par application et 8 par utilisateur.

> **Piège d'examen.** Les classeurs ont besoin de données dans Log Analytics : un abonnement Azure et un paramètre de diagnostic viennent donc en premier. L'entrepôt de données ne demande ni l'un ni l'autre.

<!-- section: endpoint-analytics | objectives: 5.2.2, 5.2.4 -->
## Analyse des points de terminaison : mise en place et scores

L'**analyse des points de terminaison (Endpoint analytics)** mesure l'expérience utilisateur sur les appareils Windows gérés par Intune, cogérés ou attachés depuis Configuration Manager. À la première ouverture de **Rapports > Analyse des points de terminaison**, vous choisissez les appareils qui envoient des données, et Intune leur affecte un profil de surveillance de l'intégrité de Windows nommé **Intune data collection policy** (stratégie de collecte de données Intune). Autres prérequis :

- Windows Professionnel, Professionnel Éducation, Entreprise ou Éducation, avec jointure ou jointure hybride à Microsoft Entra ID.
- Le service Connected User Experiences and Telemetry en cours d'exécution, et l'accès à `*.events.data.microsoft.com`.
- Au moins un redémarrage, puis jusqu'à 24 heures avant l'apparition des données.

Chaque score va de 0 (mauvais) à 100 (excellent). Le **score d'analyse des points de terminaison** est une moyenne pondérée de trois rapports :

| Rapport | Ce qu'il mesure | Période de données |
| --- | --- | --- |
| Performances de démarrage (Startup performance) | Durée du démarrage et de la connexion | Événements des 29 derniers jours |
| Fiabilité des applications (Application reliability) | Incidents des applications de bureau rapportés à leur utilisation | 14 derniers jours |
| Travailler en tout lieu (Work from anywhere) | Part des appareils prêts pour le travail à distance : version de Windows, gestion cloud, identité cloud, approvisionnement cloud | Appareils actifs au cours des 29 derniers jours |

Lisez un score avec son contexte :

- **Bases de référence (baselines).** Comparez avec **Toutes les organisations (médiane)** ou avec votre propre base de référence, un instantané de vos métriques actuelles. Un locataire peut en contenir 20. Un score passe au rouge quand il tombe sous la base de référence de plus que le **seuil de régression** (10 % par défaut).
- **Insights et recommandations.** Une liste priorisée, avec le nombre de points que rapporterait chaque correction.
- **Scores des appareils et scores des modèles.** Trouvez les mauvais appareils, ou le modèle à remplacer en premier.
- **Données insuffisantes** signifie que moins de cinq appareils envoient des données.

**Advanced Analytics** (licence supplémentaire) ajoute les performances des ressources (processeur et mémoire), l'intégrité de la batterie, les anomalies, la chronologie de l'appareil, la requête sur l'appareil et les **étendues d'appareil (device scopes)**, qui limitent les rapports aux appareils portant une balise d'étendue donnée.

> **Piège d'examen.** Les balises d'étendue limitent les listes d'appareils qu'un administrateur voit, mais les scores globaux sont calculés sur tous les appareils du locataire. Pour obtenir les scores d'une seule filiale, utilisez une étendue d'appareil (Advanced Analytics).

<!-- section: performance-reliability | objectives: 5.2.2, 5.2.4 -->
## Lire les métriques de démarrage, de redémarrage et d'applications

**Performances de démarrage.** Le score de démarrage global (startup score) combine deux scores :

| Score | Mesure | Exclusions |
| --- | --- | --- |
| Score d'amorçage (boot score) | De la mise sous tension à l'écran de connexion | Phases de mise à jour |
| Score de connexion (sign-in score) | De la saisie des informations d'identification à un bureau réactif | Première connexion, et celle qui suit une mise à jour des fonctionnalités |

| Constat | Action |
| --- | --- |
| Amorçage lent sur des appareils équipés d'un disque dur | Remplacer le disque par un SSD |
| Temps de stratégie de groupe élevé | Déplacer les paramètres vers Intune (analytique des stratégies de groupe, bases de référence de sécurité) |
| Bureau lent, fort impact dans **Processus de démarrage** | Retirer ou différer l'application qui se lance à la connexion |

La **fréquence de redémarrage (Restart frequency)** est un onglet du même rapport. Elle montre les redémarrages par appareil sur 30 jours, en six catégories :

| Catégorie | Type | Comment la lire |
| --- | --- | --- |
| Erreurs d'arrêt (Stop errors) | Anormal | Windows s'est bloqué ; la plus grave. Consultez le code d'arrêt dans l'historique de redémarrage de l'appareil |
| Appui long sur le bouton d'alimentation | Anormal | L'utilisateur a forcé un redémarrage, souvent après un blocage |
| Inconnu | Anormal | Tout autre arrêt anormal |
| Mise à jour | Normal | Environ un par mois est attendu. Moins : les appareils ne reçoivent pas les correctifs. Plus : trop d'interruptions |
| Arrêt (sans mise à jour) | Normal | Économise l'énergie ; pas le signe d'un problème |
| Redémarrage (sans mise à jour) | Normal | Devrait être proche de zéro |

**Fiabilité des applications.** La métrique centrale est le **temps moyen avant défaillance (mean time to failure)** : la durée totale d'utilisation divisée par le nombre d'incidents sur 14 jours. Elle rend les applications comparables : 20 incidents en 10 000 heures valent mieux que 5 incidents en 100 heures. Le score d'une application tient aussi compte de la durée totale d'utilisation : les applications très utilisées pèsent donc davantage.

L'onglet **Versions de l'application** compare les incidents par version, pour décider d'une mise à jour ou d'un retour arrière ; **Versions du système d'exploitation** montre si une version de Windows est en cause.

> **Piège d'examen.** Un appareil qui se bloque tous les jours peut avoir un excellent score de démarrage : vérifiez aussi la fréquence de redémarrage et les erreurs d'arrêt.

<!-- section: remediations | objectives: 5.2.2, 5.2.3 -->
## Détecter et corriger les problèmes avec les Remédiations

Les **Remédiations (Remediations)**, anciennement Proactive Remediations, sont des packages de scripts : un script de détection et, en option, un script de correction. Elles se trouvent sous **Appareils > Gérer les appareils > Scripts et corrections**.

| Résultat du script de détection | Ce qui se passe |
| --- | --- |
| `exit 1` | Problème trouvé : le script de correction s'exécute |
| `exit 0` ou tout autre code (même sans sortie) | Problème non trouvé : rien ne s'exécute |

```powershell
# Detection: is the Print Spooler service stopped?
$svc = Get-Service -Name "Spooler" -ErrorAction SilentlyContinue
if ($svc -and $svc.Status -ne "Running") {
  Write-Output "Spooler is $($svc.Status)"
  exit 1
}
Write-Output "OK"
exit 0
```

```powershell
# Remediation: start the service
try {
  Start-Service -Name "Spooler" -ErrorAction Stop
  Write-Output "Spooler started"
  exit 0
}
catch {
  Write-Output $_.Exception.Message
  exit 1
}
```

Prérequis et limites :

- Licence Windows Entreprise E3 ou E5, Éducation A3 ou A5, ou VDA pour les utilisateurs (Microsoft 365 F3, E3 et E5 la comprennent). Un Intune Administrator confirme les licences avant la première utilisation.
- Appareils avec jointure ou jointure hybride à Microsoft Entra ID, inscrits dans Intune ou cogérés.
- 200 packages de scripts, 2 048 caractères de sortie, fichiers UTF-8 (sans BOM si la vérification de signature est activée). Ni commande de redémarrage ni secret dans les scripts.

Chaque affectation a une planification :

| Planification | Usage |
| --- | --- |
| Une fois | Une exécution à une date et une heure données |
| Toutes les heures | Toutes les n heures, moins de 24 |
| Quotidienne | À une heure donnée, avec un intervalle en jours pour les scripts lourds |

Les heures sont celles de l'appareil, sauf si vous sélectionnez **Utiliser UTC**. Une exécution manquée a lieu dès que possible quand l'appareil est en ligne. Les appareils récupèrent les nouveaux packages toutes les huit heures, après un redémarrage et à la connexion.

Pour un seul appareil et tout de suite, utilisez l'action d'appareil **Exécuter la correction (Run remediation)**. Le package n'a pas besoin d'être affecté, mais l'appareil doit être en ligne et joignable par les services de notifications Push Windows (WNS) ; Help Desk Operator a l'autorisation.

**Surveillance.** La vue d'ensemble du package montre les résultats de détection et de correction ; **État de l'appareil** donne le détail et la sortie, que vous pouvez exporter en CSV. Pour les scripts récurrents, un appareil signale les changements, et sinon seulement tous les sept jours.

> **Piège d'examen.** Un script de plateforme s'exécute une fois. Si l'énoncé dit « tous les jours » ou « seulement si le problème existe », la réponse est Remédiations. S'il dit « bloquer l'accès », la réponse est la conformité personnalisée avec l'accès conditionnel.

<!-- section: tenant-health | objectives: 5.2.5 -->
## Surveiller l'état du locataire et les communications du service

**Administration du locataire > État du locataire** comporte trois onglets :

| Onglet | Contenu |
| --- | --- |
| Détails du locataire | Nom, emplacement, autorité MDM, version du service, utilisateurs disposant d'une licence |
| État du connecteur | Intégrité d'Apple VPP, du certificat push Apple, de Windows Autopilot et d'autres connexions |
| État d'intégrité du service et centre de messages | Incidents et avis, problèmes qui demandent une action de votre part, changements annoncés |

| État du connecteur | Certificat ou jeton | Dernière synchronisation |
| --- | --- | --- |
| Sain (Healthy) | N'expire pas dans les 7 prochains jours | Il y a moins de 1 jour |
| Avertissement (Warning) | Expire dans les 7 jours | Il y a plus de 1 jour |
| Non sain (Unhealthy) | Expiré | Il y a 3 jours ou plus |

Deux sources d'information sur le service répondent à des questions différentes :

| | État d'intégrité du service (Service health) | Centre de messages (Message center) |
| --- | --- | --- |
| Question | Quelque chose est-il en panne maintenant ? | Qu'est-ce qui va changer ? |
| Contenu | **Incident** (service ou fonction majeure indisponible), **avis** (advisory : impact limité, service disponible) | Nouvelles fonctionnalités, maintenance planifiée, retraits, actions requises |
| E-mail | **Personnaliser > E-mail** : jusqu'à deux adresses, par service et par type | **Préférences > E-mail** : résumé hebdomadaire, mises à jour majeures, confidentialité des données |

Les préférences d'e-mail se définissent dans le **Centre d'administration Microsoft 365** (**Intégrité**), pas dans Intune. Dans Intune, Service Support Administrator suffit pour lire les deux ; Message Center Reader ne lit que les messages.

Les **journaux d'audit** (**Administration du locataire > Journaux d'audit**) enregistrent qui a modifié quoi. L'audit est toujours actif et ne peut pas être désactivé. Le filtre de date du centre d'administration remonte à un an au plus ; Graph peut renvoyer deux ans d'événements.

**Bases de référence opérationnelles.** Pour reconnaître une valeur anormale, il en faut une normale. Notez une référence après une période stable : une base de référence de l'analyse des points de terminaison avec la date dans son nom, le taux de conformité habituel (Tendances de conformité des appareils), le nombre habituel d'échecs d'inscription. Créez-en une nouvelle avant un déploiement majeur, puis comparez.

> **Conseil d'examen.** Quand un problème touche beaucoup d'appareils au même moment et que rien n'a changé de votre côté, vérifiez d'abord l'état d'intégrité du service, puis les journaux d'audit, et seulement ensuite les stratégies.

<!-- section: alerts-notifications | objectives: 5.2.6 -->
## Alertes et notifications

Intune n'a pas de moteur d'alerte unique. Choisissez selon la personne à prévenir et le sujet :

| Exigence | Solution |
| --- | --- |
| Prévenir l'**utilisateur** que l'appareil n'est pas conforme | Stratégie de conformité, action en cas de non-conformité : e-mail ou notification Push |
| Prévenir aussi les **administrateurs** | La même action d'e-mail, avec un ou plusieurs groupes Entra comme destinataires supplémentaires |
| Alerter sur la dérive de conformité, les échecs d'inscription ou les modifications de stratégie dans tout le parc | Journaux vers Log Analytics, puis **règle d'alerte de recherche dans les journaux Azure Monitor** avec un groupe d'actions |
| Alerter sur les échecs d'approvisionnement ou de connexion des PC cloud | Règles d'alerte Windows 365 : **Administration du locataire > Alertes de PC cloud (Cloud PC Alerts)** (console et e-mail) |
| Être prévenu d'une panne chez Microsoft | E-mail de l'état d'intégrité du service |
| Repérer des régressions d'incidents sans définir de seuils | Rapport **Anomalies** (Advanced Analytics) |

**Actions en cas de non-conformité.** Chaque stratégie de conformité contient **Marquer l'appareil comme non conforme** au jour 0 ; un jour ultérieur accorde une période de grâce. Vous pouvez ajouter :

- **Envoyer un e-mail à l'utilisateur final** : créez d'abord le modèle de message de notification. L'e-mail part vers l'adresse du profil de l'utilisateur, et non vers l'UPN, normalement dans les 6 heures.
- **Envoyer une notification Push** : Android et iOS/iPadOS uniquement, texte fixe, remise non garantie.
- **Verrouiller à distance** l'appareil (pas sous Windows), ou l'**ajouter à la liste de mise hors service**, où un administrateur doit encore confirmer la mise hors service.

La planification est en jours, par pas de 0,25 (6 heures). Répétez une action avec plusieurs planifications pour envoyer des rappels.

**Règle d'alerte Azure Monitor.** Les étapes, dans l'ordre :

1. Créez un paramètre de diagnostic qui envoie la bonne catégorie vers un espace de travail Log Analytics.
2. Écrivez et testez la requête KQL.
3. Créez la règle d'alerte de recherche dans les journaux : requête, seuil, fréquence (de 1 minute à 24 heures), gravité.
4. Attachez un **groupe d'actions** : e-mail, SMS, webhook, fonction Azure ou application logique. Il peut aussi envoyer un e-mail à tous ceux qui possèdent un rôle donné sur l'abonnement.

**Split by dimensions** déclenche une alerte par valeur, par exemple par plateforme. Pendant une maintenance planifiée, une **règle de traitement des alertes** (alert processing rule) supprime les notifications, et les alertes restent enregistrées.

| Pour détecter | Table à interroger |
| --- | --- |
| La dérive de conformité | `IntuneDeviceComplianceOrg` |
| Les échecs d'inscription | `IntuneOperationalLogs` |
| Une stratégie modifiée ou supprimée | `IntuneAuditLogs` |

Regardez les valeurs de votre propre locataire avant de fixer un filtre et un seuil :

```kusto
IntuneOperationalLogs
| where TimeGenerated > ago(1d)
| summarize Events = count() by OperationName, Result
| order by Events desc
```

**Conflits de configuration.** Un conflit apparaît quand deux stratégies donnent des valeurs différentes au même paramètre et qu'Intune ne peut pas choisir. Utilisez le rapport **Échecs d'affectation de la stratégie de configuration** (**Appareils > Surveiller**), puis ouvrez l'appareil, **Configuration de l'appareil**, et la ligne à l'état **Conflit** : Intune énumère toutes les stratégies qui contiennent le paramètre. Corrigez les valeurs ou les affectations. Pour être prévenu tôt, créez une alerte sur les modifications de stratégie dans les journaux d'audit.

> **Piège d'examen.** Une règle sur `IntuneDeviceComplianceOrg` ne peut pas être en temps réel : ces données sont exportées une fois par jour et peuvent prendre 48 heures. Pour un message rapide sur un appareil, utilisez l'action en cas de non-conformité ; pour les échecs d'inscription et les modifications, les journaux sont envoyés immédiatement.

<!-- section: key-points -->
## Points clés

- Les rapports opérationnels sont sous **Appareils > Surveiller**, les rapports organisationnels et historiques sous **Rapports**. Log Analytics, les classeurs et les alertes demandent un paramètre de diagnostic et un abonnement Azure.
- Score d'analyse des points de terminaison = performances de démarrage + fiabilité des applications + travailler en tout lieu, comparés à une base de référence (seuil de régression de 10 %).
- Temps moyen avant défaillance = durée d'utilisation divisée par les incidents. Les erreurs d'arrêt sont les redémarrages les plus graves ; environ un redémarrage de mise à jour par mois est normal.
- Remédiations : `exit 1` déclenche la correction ; planification unique, horaire ou quotidienne ; **Exécuter la correction** pour un appareil en ligne.
- État d'intégrité du service = incidents en cours ; Centre de messages = changements à venir ; les e-mails se configurent dans le Centre d'administration Microsoft 365.
- Notification de l'utilisateur = action en cas de non-conformité. Alerte aux administrateurs sur tout le parc = règle d'alerte Azure Monitor sur les journaux Intune.
