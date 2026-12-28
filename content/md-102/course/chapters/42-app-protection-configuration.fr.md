Ces objectifs se résument à une question : contrôlez-vous l'appareil, ou seulement l'application qui contient les données de l'entreprise ? Ce chapitre couvre les stratégies de protection des applications sur les appareils inscrits et personnels, les stratégies d'accès conditionnel qui les rendent obligatoires, et les stratégies de configuration d'application qui préparamètrent les applications.

<!-- section: mam-or-mdm | objectives: 4.2.1 -->
## Protéger l'application ou gérer l'appareil

| | Stratégie de protection des applications (MAM) | Gestion des appareils (MDM) |
| --- | --- | --- |
| Inscription | Non requise | Requise |
| S'applique à | Le compte professionnel dans une application | Tout l'appareil |
| Paramètres typiques | Code PIN d'application, copier-coller, enregistrer sous, effacement sélectif | Code PIN de l'appareil, Wi-Fi, certificats, installation d'applications |
| Retrait des données | Seulement les données professionnelles de l'application | Mise hors service (Retire) ou effacement (Wipe) |
| Plateformes | iOS/iPadOS, Android, Windows (applications limitées) | Toutes |

Une stratégie de protection des applications s'applique quand **toutes** ces conditions sont réunies :

- L'utilisateur a une licence Intune et un compte Microsoft Entra.
- L'utilisateur appartient à un groupe d'**utilisateurs** ciblé par la stratégie.
- La stratégie inclut l'application.
- L'application intègre l'Intune App SDK, ou a été traitée avec l'Intune App Wrapping Tool : voir la [liste des applications protégées](https://learn.microsoft.com/en-us/intune/app-management/ref-protected-apps).
- L'utilisateur se connecte à l'application avec le compte professionnel.

Sur Android, le **Portail d'entreprise** (Company Portal) doit être installé, même si l'appareil n'est pas inscrit. Il joue le rôle de broker ; l'utilisateur n'a pas à inscrire son appareil.

Les données personnelles de la même application ne sont pas touchées : Outlook avec une boîte professionnelle et une boîte personnelle n'applique la stratégie qu'à la première.

> **Piège d'examen.** La MAM sans inscription ne peut ni installer des applications, ni distribuer des profils Wi-Fi, VPN ou de certificat. Si le scénario en exige un, l'appareil doit être inscrit.

<!-- section: policy-settings | objectives: 4.2.1 -->
## Ce que contient la stratégie

Créez-la sous **Apps** > **Protection**, une stratégie par plateforme.

| Page | Principaux paramètres |
| --- | --- |
| Apps | Toutes les applications, les applications Microsoft, les principales applications Microsoft, ou une sélection d'applications publiques et personnalisées |
| Data protection | Sauvegarde, envoi et réception de données, enregistrement de copies, couper et coller, chiffrement, impression, navigateur pour les liens |
| Access requirements | Code PIN (4 chiffres au minimum par défaut), biométrie, informations d'identification professionnelles, nouvelle vérification après inactivité |
| Conditional launch | Conditions qui avertissent, bloquent l'accès ou effacent les données professionnelles |
| Assignments | Groupes d'utilisateurs, avec des filtres |

| Besoin | Paramètre |
| --- | --- |
| Pas de copie d'Outlook vers une application personnelle | **Restrict cut, copy and paste between other apps** = Policy managed apps |
| Autoriser le collage depuis les applications personnelles vers les applications professionnelles | Policy managed apps with paste in |
| Pièces jointes enregistrées seulement dans OneDrive | **Save copies of org data** = Block, avec OneDrive comme service autorisé |
| Liens professionnels ouverts dans Microsoft Edge | **Restrict web content transfer with other apps** = Microsoft Edge |
| Bloquer les appareils jailbreakés ou rootés | Lancement conditionnel : **Jailbroken/rooted devices** |
| Bloquer les systèmes obsolètes | Lancement conditionnel : **Min OS version** |
| Bloquer, puis effacer, quand l'application reste trop longtemps hors connexion | Lancement conditionnel : **Offline grace period** |
| Bloquer un appareil qu'une application de défense contre les menaces signale comme risqué | Lancement conditionnel : **Max allowed device threat level** |

Deux paramètres de lancement conditionnel sont présents par défaut. Après cinq codes PIN erronés, l'utilisateur réinitialise son code PIN. Après 24 heures hors connexion, l'accès est bloqué jusqu'à ce que l'application joigne le service. Après 90 jours hors connexion, l'utilisateur doit se reconnecter et s'authentifier de nouveau ; sinon, les données professionnelles sont effacées.

Si deux stratégies ciblent la même application et le même utilisateur avec des valeurs différentes, la plus restrictive l'emporte en général.

> **Piège d'examen.** Le *lancement conditionnel* (Conditional launch) appartient à la stratégie de protection des applications et est évalué par l'application. L'*accès conditionnel* (Conditional Access) appartient à Microsoft Entra ID et est évalué à la connexion. Ce sont deux fonctionnalités différentes.

<!-- section: planning-levels | objectives: 4.2.1 -->
## Niveaux de planification et ciblage

Le framework de protection des données de Microsoft propose trois niveaux pour iOS et Android :

| Niveau | Contenu | Pour |
| --- | --- | --- |
| 1, de base | Code PIN, chiffrement, effacement sélectif, attestation des appareils Android | Le minimum pour tous |
| 2, renforcé | Niveau 1, plus la prévention des fuites de données et un système minimal | La plupart des utilisateurs mobiles |
| 3, élevé | Niveau 2, plus un code PIN renforcé et la défense contre les menaces mobiles | Les utilisateurs qui manipulent des données très sensibles |

Sans ciblage, la stratégie de l'utilisateur s'applique à ses appareils d'entreprise comme à ses appareils personnels. Pour les séparer, créez deux stratégies affectées au même groupe d'utilisateurs, chacune avec un **filtre** sur le type de gestion de l'appareil : stricte pour les appareils non gérés, plus souple pour les appareils gérés.

Sur iOS/iPadOS, un appareil inscrit ne compte comme géré pour une application que si celle-ci reçoit les clés `IntuneMAMUPN` et `IntuneMAMOID`. Intune les envoie automatiquement à plusieurs applications Microsoft, comme Outlook, Teams et Word. Pour les autres, distribuez-les avec une stratégie de configuration d'application pour appareils managés.

> **Piège d'examen.** « La stratégie des appareils non gérés s'applique à un iPhone inscrit » désigne des valeurs `IntuneMAMUPN` et `IntuneMAMOID` absentes, pas un mauvais groupe.

Un changement n'est pas immédiat. Une application enregistrée contacte le service environ toutes les 30 minutes pendant son utilisation. Un utilisateur qui n'avait aucune stratégie peut attendre jusqu'à 12 heures.

<!-- section: windows-mam | objectives: 4.2.1 -->
## La protection des applications sur les appareils Windows personnels

Sous Windows, la protection des applications couvre **Microsoft Edge** (et Windows App, en préversion). Elle convient à un employé qui ouvre Microsoft 365 dans le navigateur de son PC personnel.

- L'appareil ne doit **pas** être géré : s'il est joint à Microsoft Entra ou inscrit dans une solution MDM quelconque, la stratégie ne s'applique pas.
- Principaux paramètres : réception de données, envoi de données de l'organisation, couper et coller, impression.
- Les contrôles d'intégrité comprennent la version minimale du système et le niveau de menace fourni par le connecteur Windows Security Center.

Windows Information Protection, la technologie précédente, est retirée : ce n'est jamais la bonne réponse pour un nouveau déploiement.

<!-- section: selective-wipe | objectives: 4.2.1 -->
## Effacement sélectif et surveillance

| Situation | Action |
| --- | --- |
| Téléphone personnel perdu, non inscrit | **Apps** > **App selective wipe** > **Create wipe request**, pour cet utilisateur et cet appareil |
| Départ d'un employé qui a plusieurs appareils | **User-Level Wipe** : toutes les applications sur tous les appareils |
| Téléphone d'entreprise perdu, inscrit | Action sur l'appareil : effacement (Wipe) |

L'application doit être **ouverte** pour que l'effacement s'exécute, et il peut prendre jusqu'à 30 minutes. Les données personnelles et l'application elle-même restent. Un utilisateur présent dans la liste d'effacement au niveau utilisateur continue de recevoir la commande jusqu'à ce que vous l'en retiriez.

Pour voir qui est protégé, ouvrez **Apps** > **Monitor** > **App protection status** : utilisateur, application, appareil, stratégie et dernière synchronisation. Si une application manque, vérifiez la licence, le groupe, la liste des applications et le compte utilisé.

<!-- section: conditional-access | objectives: 4.2.2 -->
## Rendre la protection obligatoire avec l'accès conditionnel

Une stratégie de protection des applications n'empêche à elle seule personne de lire sa messagerie dans une application non protégée. L'accès conditionnel comble cette lacune en exigeant une application protégée. Il demande Microsoft Entra ID P1.

| Besoin | Contrôle d'octroi |
| --- | --- |
| Téléphones personnels, applications protégées uniquement | **Require app protection policy** |
| Seulement des appareils inscrits et sains | **Require device to be marked as compliant** |
| L'un ou l'autre | Les deux contrôles, avec **Require one of the selected controls** |
| Les deux | Les deux contrôles, avec **Require all the selected controls** |

Procédez dans cet ordre :

1. Créez la stratégie de protection des applications, affectez-la et attendez qu'elle atteigne les utilisateurs.
2. Créez une stratégie d'accès conditionnel avec au moins le rôle **Conditional Access Administrator**.
3. Incluez les utilisateurs et excluez les comptes d'accès d'urgence.
4. Ressources cibles : **Office 365**, par exemple.
5. Conditions : plateformes d'appareils **Android** et **iOS**.
6. Octroi : **Require app protection policy**.
7. Commencez en mode **Report-only**, vérifiez les journaux de connexion, puis activez la stratégie.

L'appareil doit être inscrit dans Microsoft Entra ID (registration) par une **application broker** : Microsoft Authenticator sur iOS, le Portail d'entreprise sur Android. Ce n'est pas une inscription dans Intune (enrollment).

Ajoutez deux stratégies pour compléter la protection : une qui bloque les clients **Exchange ActiveSync**, et une qui bloque les plateformes inconnues ou non prises en charge.

Sur les téléphones, incluez aussi l'application cliente **Browser**. Safari ne peut pas satisfaire *Require app protection policy* ; Microsoft Edge le peut.

Sous Windows, créez une stratégie séparée avec la plateforme **Windows** et l'application cliente **Browser**. Microsoft recommande d'accepter soit la protection des applications, soit un appareil conforme, car un PC géré ne peut pas satisfaire le premier contrôle.

> **Piège d'examen.** **Require approved client app** est l'ancien contrôle. Depuis le 30 juin 2026, les stratégies qui l'utilisent sont en lecture seule : elles s'appliquent toujours, mais vous ne pouvez plus en créer ni les modifier. Pour une nouvelle stratégie, choisissez *Require app protection policy*.

<!-- section: app-configuration | objectives: 4.2.3 -->
## Les stratégies de configuration d'application

Une stratégie de configuration d'application préparamètre une application avant son premier lancement : adresse du serveur, compte, langue, fonctionnalités autorisées. Elle configure ; elle ne protège pas les données et n'installe pas l'application. C'est le développeur de l'application qui décide des clés disponibles.

| | Appareils managés (Managed devices) | Applications managées (Managed apps) |
| --- | --- | --- |
| Canal | MDM, fourni par le système d'exploitation | MAM, fourni par l'Intune App SDK |
| Inscription | Requise | Non requise |
| Arrivée de l'application | Déployée par Intune | Peu importe, y compris le magasin public |
| Plateformes | iOS/iPadOS, Android Enterprise | iOS/iPadOS, Android, Windows (Microsoft Edge) |
| Affectée à | Groupes d'utilisateurs ou d'appareils | Groupes d'utilisateurs |
| Format | Concepteur de configuration, XML (iOS) ou JSON (Android) | Paires clé-valeur, ou catalogue de paramètres sous Windows |

Créez les deux sous **Apps** > **Configuration** > **Create**.

| Besoin | Choix |
| --- | --- |
| Configurer le compte de messagerie d'Outlook sur les appareils inscrits | Managed devices |
| N'autoriser que le compte professionnel dans Outlook sur les appareils d'entreprise | Managed devices |
| Définir la page d'accueil d'Edge sur les téléphones personnels | Managed apps |
| Accorder automatiquement des autorisations à une application Android | Managed devices, état d'autorisation **Auto grant** |
| Connecter une application entre les profils professionnel et personnel | Managed devices, **Connected apps** |

Pour une application de terrain de Fabrikam sur iOS, le format XML ressemble à ceci :

```text
<dict>
  <key>serverUrl</key>
  <string>https://field.fabrikam.com</string>
  <key>userEmail</key>
  <string>{{mail}}</string>
</dict>
```

Les jetons comme `{{mail}}` ou `{{userprincipalname}}` sont remplacés par les valeurs de l'utilisateur. Les noms de clé respectent la casse.

> **Piège d'examen.** Sur Android, une stratégie pour appareils managés s'applique à une application issue de **Google Play géré** ou déployée directement par Intune, pas à une application que l'utilisateur a installée depuis le magasin public. Sur iOS, une application gérée par la gestion déclarative des appareils ne peut pas recevoir de stratégie de configuration : gardez le type de gestion MDM.

Si un paramètre n'arrive pas, vérifiez d'abord le canal, puis l'orthographe de la clé, puis le groupe. Avec une stratégie de protection des applications, l'application recherche sa configuration toutes les 30 minutes ; sans elle, toutes les 12 heures.

<!-- section: decision-summary | objectives: 4.2.1, 4.2.2, 4.2.3 -->
## Combiner les trois stratégies

Contoso laisse 400 employés lire leur messagerie sur leur propre téléphone, sans inscription. L'entreprise veut un code PIN, aucune copie vers les applications personnelles, aucune autre application de messagerie, et la boîte de réception Prioritaire (Focused Inbox) désactivée dans Outlook.

| Besoin | Stratégie |
| --- | --- |
| Code PIN et copie restreinte | Stratégie de protection des applications pour iOS et Android |
| Aucune autre application de messagerie | Accès conditionnel avec *Require app protection policy* |
| Boîte de réception Prioritaire désactivée | Stratégie de configuration d'application pour **applications managées** |

Aucun de ces trois besoins ne demande une inscription. Si Contoso voulait aussi un profil Wi-Fi d'entreprise, il lui faudrait un profil professionnel ou l'inscription utilisateur.

<!-- section: key-points -->
## Points clés

- La protection des applications suit le compte professionnel, cible des groupes d'utilisateurs et fonctionne sans inscription.
- Sur Android, le Portail d'entreprise doit être présent, mais l'inscription n'est pas requise.
- Les filtres séparent appareils gérés et non gérés ; iOS a aussi besoin d'`IntuneMAMUPN` et d'`IntuneMAMOID`.
- Sous Windows : Microsoft Edge, uniquement sur des appareils non gérés.
- L'effacement sélectif s'exécute à l'ouverture de l'application et laisse les données personnelles en place.
- Seul l'accès conditionnel rend la protection obligatoire : *Require app protection policy*, testé en mode Report-only.
- Configuration d'application : *appareils managés* par la MDM, *applications managées* par le SDK.
