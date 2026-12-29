Les questions sur la sécurité des points de terminaison décrivent une protection à mettre en place et demandent le type de stratégie, le profil, le prérequis ou l'ordre des étapes. Ce chapitre couvre les stratégies du nœud **Endpoint security** du centre d'administration Microsoft Intune : antivirus, chiffrement de disque, pare-feu, réduction de la surface d'attaque, bases de référence de sécurité, App Control for Business, et l'intégration avec Microsoft Defender for Endpoint.

<!-- section: endpoint-security-node | objectives: 3.1.1, 3.1.5 -->
## Le nœud Endpoint security

| Besoin | Type de stratégie |
| --- | --- |
| Paramètres d'analyse, protection cloud, exclusions, protection contre les falsifications (tamper protection) | Antivirus |
| BitLocker, Personal Data Encryption, FileVault | Chiffrement de disque (Disk encryption) |
| État du pare-feu par profil réseau, règles de port et d'application | Pare-feu (Firewall) |
| Bloquer les comportements à risque, les périphériques USB, les exploits | Réduction de la surface d'attaque (Attack surface reduction) |
| Intégrer les appareils dans Defender for Endpoint | Endpoint detection and response (EDR) |
| N'autoriser que l'exécution d'applications approuvées | App Control for Business |
| Windows Hello for Business, administrateurs locaux, Windows LAPS | Protection de compte (Account protection) |
| Des centaines de paramètres recommandés d'un coup | Bases de référence de sécurité (Security baselines) |

Le même paramètre peut aussi exister dans le catalogue de paramètres, un modèle ou une base de référence. Intune ne donne la priorité à aucune de ces sources : deux valeurs différentes créent un **conflit**. Gérez chaque paramètre à un seul endroit.

Le rôle intégré le moins privilégié pour ce nœud est **Endpoint Security Manager**. Help Desk Operator et Read Only Operator ne peuvent que le consulter.

> **Piège d'examen.** Ces stratégies configurent les appareils. Elles ne marquent pas un appareil comme non conforme : il faut pour cela une stratégie de conformité, et seul l'accès conditionnel bloque l'accès.

<!-- section: antivirus | objectives: 3.1.1 -->
## Les stratégies antivirus

| Profil (Windows) | Ce qu'il règle |
| --- | --- |
| Microsoft Defender Antivirus | Protection en temps réel et dans le cloud, analyses, correction |
| Microsoft Defender Antivirus exclusions | Uniquement les chemins, extensions et processus exclus |
| Windows Security experience | Ce que l'utilisateur voit dans l'application Sécurité Windows, et la **protection contre les falsifications** |
| Defender Update controls | Canal de publication des mises à jour du moteur, de la plateforme et de la veille de sécurité |

macOS et Linux ont aussi des profils antivirus. Un Mac a d'abord besoin de l'application Defender for Endpoint.

Quand plusieurs stratégies ciblent un appareil, les exclusions **fusionnent** : l'appareil reçoit tous les chemins, extensions et processus de toutes les stratégies. Les autres paramètres dont les valeurs diffèrent entrent en conflit. Un profil d'exclusions séparé permet donc d'ajouter une exclusion pour un groupe sans recopier toute la stratégie.

La **protection contre les falsifications** empêche les administrateurs locaux, les stratégies de groupe et les scripts de désactiver la protection. Elle demande un appareil intégré à Defender for Endpoint (Plan 1 ou 2). Dans les profils récents, c'est la valeur *Tamper Protection (On)* du paramètre **Controlled Configuration (Device)**.

Pour le suivi, ouvrez **Endpoint security** > **Antivirus** > **Unhealthy endpoints**, ou les rapports **Antivirus agent status** et **Detected malware**.

<!-- section: disk-encryption | objectives: 3.1.2 -->
## Les stratégies de chiffrement de disque

Pour activer BitLocker sans aucune interaction de l'utilisateur (chiffrement silencieux), combinez ces paramètres :

| Paramètre | Valeur |
| --- | --- |
| Require Device Encryption | Enabled |
| Allow Warning For Other Disk Encryption | Disabled |
| Allow Standard User Encryption | Enabled, si les utilisateurs ne sont pas administrateurs |
| Code PIN de démarrage, clé de démarrage, clé et code PIN avec le TPM | Do not allow |

L'appareil doit être joint à Microsoft Entra ou joint de façon hybride, avec un TPM 1.2 ou ultérieur, l'UEFI natif, le démarrage sécurisé et l'environnement de récupération Windows.

> **Piège d'examen.** Exiger un code PIN ou une clé de démarrage bloque le chiffrement silencieux, car une personne doit le choisir. Si des appareils restent non chiffrés, vérifiez qu'une autre stratégie, par exemple une base de référence, ne l'exige pas.

Il existe deux autres profils. **Personal Data Encryption** (Windows 11 22H2 ou ultérieur) chiffre des fichiers jusqu'à ce que l'utilisateur ouvre sa session avec Windows Hello for Business ; il complète BitLocker. **FileVault** chiffre les Mac et peut confier la clé de récupération personnelle à Intune.

<!-- section: recovery-keys | objectives: 3.1.2 -->
## Les clés de récupération et l'état du chiffrement

| Besoin | Réponse |
| --- | --- |
| Un administrateur lit une clé BitLocker | Page de l'appareil > **Recovery keys** > **Show Recovery Key** ; l'accès est audité |
| Les utilisateurs lisent la clé de leur propre appareil | Site web Portail d'entreprise (Company Portal) ou portail Mon compte (My Account) |
| L'interdire aux utilisateurs | Paramètre d'appareil Microsoft Entra **Restrict non-admin users from recovering the BitLocker key(s) for their owned devices** = Yes (No par défaut) |
| Les utilisateurs ne lisent les clés que depuis un appareil conforme | Accès conditionnel avec exigence d'un appareil conforme |
| Remplacer une clé qui a été divulguée | Action à distance **BitLocker key rotation** |
| Voir quels appareils sont chiffrés ou prêts à l'être | Rapport **Device encryption status** |

L'action de rotation demande trois réglages dans la stratégie : la rotation du mot de passe de récupération pilotée par le client activée, les informations de récupération enregistrées dans Microsoft Entra ID, et cet enregistrement effectué **avant** l'activation de BitLocker.

Les clés sont conservées dans Microsoft Entra ID, 200 au maximum par appareil. Au-delà, le chiffrement silencieux échoue sur l'appareil. Supprimer l'objet appareil d'Entra supprime ses clés : sauvegardez-les d'abord.

Lire une clé demande l'autorisation Entra `microsoft.directory/bitlockerKeys/key/read`, incluse par exemple dans Cloud Device Administrator et Helpdesk Administrator.

Le rapport **Device encryption status** (**Devices** > **Manage devices** > **Configuration** > **Monitor**) indique la version du TPM, la préparation au chiffrement et l'état de chiffrement du lecteur du système d'exploitation. Les données peuvent mettre 24 heures à apparaître. *Not ready* ne prouve pas qu'un appareil ne peut pas être chiffré. Pour bloquer les appareils non chiffrés, utilisez une stratégie de conformité.

Pour FileVault, les administrateurs ne voient la clé que pour les Mac marqués comme **appartenant à l'entreprise** ; les utilisateurs trouvent la leur sur le site web Portail d'entreprise, ou dans l'application Portail d'entreprise d'un téléphone.

<!-- section: firewall | objectives: 3.1.3 -->
## Les stratégies de pare-feu

| Profil | À utiliser pour |
| --- | --- |
| Windows Firewall | Activer le pare-feu par type de réseau (domaine, privé, public) et fixer les actions par défaut |
| Windows Firewall Rules | Autoriser ou bloquer un port, un protocole, une application ou une adresse ; 150 règles au maximum par profil |
| Windows Hyper-V Firewall Rules | Filtrer les conteneurs Hyper-V comme Windows Subsystem for Linux |
| macOS firewall | Activer le pare-feu, bloquer les connexions entrantes, mode furtif, règles par application |

Par défaut, le Pare-feu Windows bloque le trafic entrant non sollicité et autorise le trafic sortant. Pour ouvrir le port TCP 3389 à un sous-réseau, créez un profil de **règles** : direction entrante, protocole TCP, port local 3389, plage d'adresses distantes. Un port ne peut être défini que si le protocole est TCP ou UDP.

Au-delà de 150 règles, créez plusieurs profils : les règles de tous les profils affectés se cumulent. À l'inverse, deux profils *Windows Firewall* qui donnent des valeurs différentes à un paramètre entrent en conflit, et le paramètre n'est pas appliqué.

**Endpoint security** > **Firewall** affiche la liste des appareils MDM dont le pare-feu est désactivé.

<!-- section: attack-surface-reduction | objectives: 3.1.4 -->
## Réduction de la surface d'attaque et Confiance Zéro

| Besoin | Profil |
| --- | --- |
| Empêcher Office de créer des processus enfants, bloquer les scripts obfusqués, protéger LSASS | Attack Surface Reduction Rules |
| N'autoriser que les périphériques de stockage USB approuvés | Device Control |
| Appliquer des protections contre les exploits au système et par application | Exploit Protection |

Les règles de réduction de la surface d'attaque (règles ASR) ne fonctionnent que si Microsoft Defender Antivirus est l'antivirus **principal**, en mode actif. Chaque règle a un mode :

- **Audit** : journalise ce qui aurait été bloqué.
- **Warn** : bloque, et l'utilisateur peut sélectionner **Unblock** (débloquer) pour passer outre pendant 24 heures. À partir de la version 4.18.26060 de la plateforme Defender, Unblock demande l'approbation d'un administrateur. Pour une exception durable, utilisez une exclusion. Toutes les règles ne le prennent pas en charge : voir la [référence des règles](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-reference).
- **Block** : bloque.

L'ordre est le suivant : auditer, examiner les rapports, ajouter les exclusions, puis bloquer, un groupe à la fois. Trois règles de *protection standard* peuvent en général être bloquées sans test : vol d'informations d'identification dans LSASS, exploitation de pilotes signés vulnérables et persistance par WMI.

Les règles de plusieurs stratégies fusionnent tant qu'elles ne se contredisent pas. Excluez un fichier de toutes les règles avec **Attack Surface Reduction Only Exclusions**, ou d'une seule avec l'exclusion par règle.

Le même profil contient l'**accès contrôlé aux dossiers** (controlled folder access), qui empêche les applications non approuvées de modifier les fichiers des dossiers protégés : c'est la réponse quand l'énoncé parle de rançongiciel. Commencez en mode audit, puis autorisez les applications nécessaires.

> **Piège d'examen.** Le profil App and browser isolation reposait sur Application Guard, que Windows 11 24H2 ne contient plus. Ne le choisissez pas pour des appareils actuels.

Les principes de Confiance Zéro (Zero Trust) se traduisent ainsi dans Intune :

| Principe | Sur les points de terminaison |
| --- | --- |
| Vérifier explicitement | Conformité et risque de l'appareil contrôlés par l'accès conditionnel à chaque accès |
| Utiliser le moindre privilège | Utilisateurs standard, Endpoint Privilege Management, Windows LAPS |
| Supposer une violation | Règles ASR, EDR, chiffrement, isolement du réseau et de l'appareil |

<!-- section: security-baselines | objectives: 3.1.5 -->
## Les bases de référence de sécurité

Une base de référence est un groupe préconfiguré de paramètres, avec les valeurs recommandées par les équipes produit de Microsoft. Il en existe notamment pour Windows, Defender for Endpoint, Microsoft 365 Apps, Microsoft Edge et Windows 365. Vous pouvez modifier chaque valeur.

| Situation | Que faire |
| --- | --- |
| Partir vite des recommandations de Microsoft | Base de référence, d'abord sur un groupe pilote |
| Modifier un ou deux paramètres | Catalogue de paramètres ou stratégie de sécurité des points de terminaison précise |
| La base de référence et une autre stratégie se contredisent | Conflit : ne définissez la valeur que dans l'une des deux |
| Une nouvelle version de la base est publiée | Les profils existants ne changent pas d'eux-mêmes |

Pour changer de version, sélectionnez le profil, puis **Update Version**, et gardez ou abandonnez vos personnalisations. Intune crée un **nouveau** profil sans affectation. Testez-le, affectez-le, puis retirez les affectations de l'ancien. Dès qu'une version plus récente est publiée, les paramètres d'un ancien profil passent en lecture seule, mais il continue de s'appliquer.

Le rôle le moins privilégié est **Policy and Profile Manager**. La base de référence Defender for Endpoint n'est pas prévue pour les machines virtuelles ni les bureaux virtuels.

> **Piège d'examen.** Une base de référence Microsoft n'est pas une configuration certifiée CIS ou NIST. La base CIS d'Intune est une préversion qui se limite à l'audit.

<!-- section: defender-integration | objectives: 3.1.6, 3.1.7 -->
## Connecter Intune à Defender for Endpoint

Pour bloquer les appareils à risque, configurez dans cet ordre :

1. Dans le portail Microsoft Defender, activez **Intune connection** (**Settings** > **Endpoints** > **Advanced features**). Dans Intune, sous **Endpoint security** > **Microsoft Defender for Endpoint**, activez les plateformes à évaluer.
2. **Intégrez** les appareils (onboarding).
3. Créez une stratégie de conformité avec **Require the device to be at or under the machine risk score** (Clear, Low, Medium ou High).
4. Créez une stratégie d'accès conditionnel qui exige un appareil conforme.

| Appareils | Méthode d'intégration |
| --- | --- |
| Windows inscrit dans Intune, connexion active | Stratégie EDR, type de package **Auto from connector** |
| Windows, sans connexion entre les locataires | Stratégie EDR avec un package d'intégration téléchargé depuis le portail Defender |
| macOS | Déployer l'application Defender, ses profils de configuration et le fichier d'intégration, dans un profil personnalisé |
| Android, iOS/iPadOS | Déployer l'application Defender, avec une stratégie de configuration d'application |

L'onglet **EDR Onboarding Status** montre quels appareils sont intégrés et peut déployer une stratégie préconfigurée sur tous les appareils Windows.

La **gestion des paramètres de sécurité** (security settings management) applique les stratégies antivirus, pare-feu, ASR et EDR aux appareils intégrés à Defender mais **non inscrits** dans Intune, y compris Windows Server et Linux. Parmi les profils ASR, seul Attack Surface Reduction Rules passe par ce canal, pas Device Control. Ces appareils apparaissent comme gérés par **MDE**. Un appareil inscrit reçoit ses stratégies par Intune et ignore ce canal.

> **Conseil d'examen.** Le *mode bloc de l'EDR* (EDR in block mode) concerne les appareils dont l'antivirus principal est un produit tiers : Defender Antivirus est passif, mais l'EDR peut tout de même corriger. Il demande Defender for Endpoint Plan 2.

<!-- section: threats-incidents | objectives: 3.1.6 -->
## Examiner les menaces et trier les incidents

Un **incident** regroupe des alertes, des appareils, des utilisateurs et des preuves liés entre eux. Dans le portail Defender, ouvrez **Investigation & response** > **Incidents & alerts** > **Incidents**, triez par gravité, puis pour chaque incident :

1. Affectez un propriétaire et passez l'état à *In progress*.
2. Lisez le récit de l'attaque, les alertes et la chronologie de l'appareil.
3. Contenez la menace avec une action de réponse.
4. Classez-le (vrai positif, activité informative ou attendue, faux positif) et passez-le à *Resolved*. Pour un faux positif, annulez la quarantaine dans le Centre de notifications (Action center) et créez un indicateur **Allow** pour le fichier.

| Besoin | Action de réponse |
| --- | --- |
| Couper un appareil du réseau en gardant la connexion à Defender | Isolate device |
| Se protéger d'un appareil non géré | Contain device |
| Ne laisser s'exécuter que les programmes signés par Microsoft | Restrict app execution |
| Exécuter des commandes à distance | Live response |
| Collecter des journaux pour analyse | Collect investigation package |

Plan 1 n'offre que quelques-unes de ces actions, comme l'isolement et l'analyse antivirus. Live response et l'investigation automatisée demandent Plan 2.

Quand l'équipe de sécurité demande une correction depuis la gestion des vulnérabilités, la demande apparaît dans Intune sous **Endpoint security** > **Security tasks**. L'administrateur Intune accepte la tâche, applique la correction et termine la tâche : l'acceptation ne change rien sur les appareils.

<!-- section: app-control | objectives: 3.1.8 -->
## App Control for Business

App Control for Business (anciennement Windows Defender Application Control, WDAC) décide quel code peut s'exécuter sous Windows. Il existe deux formats :

| Format | Quand |
| --- | --- |
| Built-in controls | Approuver les composants Windows et les applications du Store, avec deux options : applications de bonne réputation, applications issues de **programmes d'installation gérés** (managed installers) |
| Enter XML data | Règles personnalisées, ou stratégie supplémentaire qui étend une stratégie de base |

Un **programme d'installation géré** marque les applications qu'il installe, pour que la stratégie puisse les approuver. Dans l'onglet **Managed installer**, définissez l'extension de gestion Intune (Intune Management Extension) comme programme d'installation géré **avant** de déployer des applications : celles qui sont déjà installées ne sont pas marquées.

Ordre recommandé : programme d'installation géré, applications, stratégie en **Audit only**, examen des événements, puis application réelle.

> **Piège d'examen.** Activer le programme d'installation géré n'a aucun effet seul : une stratégie doit l'approuver. Et le profil *Application control* de la réduction de la surface d'attaque utilise AppLocker ; ce n'est pas App Control for Business.

Pour retirer une stratégie personnalisée, déployez d'abord une version qui autorise tout, puis supprimez-la. Une stratégie supprimée peut rester active jusqu'au redémarrage de l'appareil.

<!-- section: key-points -->
## Points clés

- Aucune source n'est prioritaire : des valeurs différentes entrent en conflit, mais les exclusions antivirus et les règles ASR compatibles fusionnent.
- BitLocker silencieux : exiger le chiffrement, désactiver l'avertissement, autoriser les utilisateurs standard, aucun code PIN ni clé de démarrage.
- Les utilisateurs peuvent lire leurs clés BitLocker par défaut ; un paramètre d'appareil Microsoft Entra l'interdit.
- Règles ASR : Defender Antivirus actif, auditer d'abord, bloquer ensuite.
- Une nouvelle version de base de référence crée un nouveau profil non affecté.
- Risque de l'appareil : connexion, intégration, stratégie de conformité, accès conditionnel, dans cet ordre.
- Les appareils intégrés mais non inscrits reçoivent les stratégies de sécurité par la gestion des paramètres de sécurité.
- App Control : programme d'installation géré d'abord, audit, puis application réelle.
