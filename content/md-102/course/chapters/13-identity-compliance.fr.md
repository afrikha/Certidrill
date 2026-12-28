Une fois les appareils inscrits, il reste deux questions : qui peut les gérer, et lesquels peuvent atteindre les données de l'entreprise ? Ce chapitre traite les deux côtés. D'abord les administrateurs : rôles Intune et Windows 365, balises d'étendue, approbation par plusieurs administrateurs. Puis les appareils : stratégies de conformité, accès conditionnel, Windows Hello Entreprise, Windows LAPS et appartenance aux groupes locaux.

<!-- section: intune-roles | objectives: 1.3.1 -->
## Rôles pour Intune et Windows 365

Deux systèmes de rôles coexistent. Les **rôles Microsoft Entra** comme Intune Administrator couvrent tout le locataire et ignorent les balises d'étendue. Les **rôles Intune** (Tenant administration > Roles) sont précis et peuvent être limités à certains utilisateurs, appareils et objets : c'est la réponse du moindre privilège.

| Tâche | Rôle intégré |
| --- | --- |
| Actions à distance sur les utilisateurs et les appareils, affectation d'applications et de stratégies | Help Desk Operator |
| Gérer les applications et les stratégies de protection des applications | Application Manager |
| Gérer les stratégies de configuration et de conformité, l'inscription Apple, les identificateurs d'entreprise | Policy and Profile Manager |
| Gérer les bases de référence de sécurité, Defender for Endpoint, les stratégies Endpoint security | Endpoint Security Manager |
| Gérer les stratégies Endpoint Privilege Management | Endpoint Privilege Manager |
| Créer et attribuer des rôles Intune | Intune Role Administrator |
| Tout voir, ne rien modifier | Read Only Operator |

Les rôles Intune intégrés ne sont pas modifiables. Pour en changer un, **dupliquez-le** et modifiez la copie, ou créez un rôle personnalisé à partir d'autorisations individuelles.

Une attribution de rôle comporte trois parties :

| Partie | Question à laquelle elle répond |
| --- | --- |
| Membres (groupes d'administrateurs) | Qui obtient les autorisations ? |
| Groupes d'étendue (scope groups) | Quels utilisateurs et appareils peuvent-ils gérer et cibler ? |
| Balises d'étendue (scope tags) | Quels objets Intune peuvent-ils voir ? |

Les autorisations s'additionnent d'une attribution à l'autre ; il n'y a pas de refus. Il faut toujours un groupe de sécurité : on n'attribue pas un rôle Intune directement à un utilisateur.

Pour **Windows 365** :

| Rôle | Où | Permet |
| --- | --- | --- |
| Windows 365 Administrator | Rôle Entra | Tout ce qui touche aux PC cloud, Enterprise et Business |
| Cloud PC Administrator | Rôle Intune | Images, stratégies d'approvisionnement, connexions réseau Azure, PC cloud |
| Cloud PC Reader | Rôle Intune | Lecture seule |

Les rôles Intune personnalisés peuvent aussi contenir des autorisations sur les PC cloud. Une connexion réseau Azure demande en plus des droits Azure sur l'abonnement, le groupe de ressources et le réseau virtuel. Windows 365 ne prend pas en charge les groupes imbriqués dans les groupes d'étendue.

> **Piège d'examen.** « Un administrateur doit pouvoir effacer uniquement les appareils du bureau de Lyon. » Intune Administrator le permet, mais pour tout le locataire. La bonne réponse est une attribution Help Desk Operator (ou personnalisée) dont le **groupe d'étendue** contient les appareils de Lyon.

<!-- section: scope-tags | objectives: 1.3.2 -->
## Balises d'étendue et administration étendue

Une **balise d'étendue** (scope tag) est une étiquette posée sur un objet Intune : une stratégie, une application, un appareil, un filtre. Un administrateur dont l'attribution contient des balises ne voit que les objets qui portent au moins l'une d'elles. Créez-les dans **Tenant administration > Roles > Scope (Tags)**.

Fabrikam veut que l'équipe de Seattle ne gère que Seattle :

1. Créez la balise d'étendue *Seattle*.
2. Créez une attribution de rôle pour le groupe *Seattle admins*, avec le groupe d'étendue *Seattle devices and users* et la balise d'étendue *Seattle*.
3. Posez la balise sur les stratégies et applications existantes de Seattle.
4. Posez la balise sur les appareils de Seattle, en l'affectant à un groupe d'appareils.

Les règles qui rapportent des points :

- Les objets sans balise reçoivent automatiquement la balise **Default**. Un objet créé par un administrateur hérite des balises de celui-ci.
- Une attribution **sans** balise d'étendue voit tous les objets que ses autorisations couvrent.
- Une balise affectée à des appareils par un groupe remplace les balises posées à la main.
- Un objet ou une attribution peut porter 100 balises au plus.
- Tout ne peut pas recevoir une balise : ni les identificateurs d'entreprise ni les appareils Windows Autopilot. Les applications Apple achetées en volume héritent des balises de leur jeton.
- Global Administrator et Intune Administrator voient tout, quelles que soient les balises.

Si un administrateur a plusieurs attributions avec des balises différentes, ses autorisations sont fusionnées par défaut. Une option appelée **scoped permissions** (autorisations étendues), en préversion publique, garde les autorisations de chaque attribution dans la limite de ses propres balises ; son activation est irréversible.

> **Piège d'examen.** La **balise** d'étendue limite ce qu'un administrateur voit ; le **groupe** d'étendue limite ceux sur qui il peut agir. « Les administrateurs régionaux voient les stratégies mais ne peuvent pas les affecter à leurs utilisateurs » révèle un groupe d'étendue manquant, pas une balise manquante.

<!-- section: multi-admin-approval | objectives: 1.3.3 -->
## Approbation par plusieurs administrateurs

L'**approbation par plusieurs administrateurs** (multi-admin approval) exige qu'un second administrateur approuve une modification sensible avant qu'elle s'applique : une protection contre une erreur ou un compte compromis. Configurez-la dans **Tenant administration > Multi Admin Approval > Access policies**. Une stratégie d'accès protège un type de ressource : applications, stratégies de conformité, stratégies de configuration du catalogue de paramètres, scripts, RBAC, configuration du locataire (catégories d'appareils) ou actions sur les appareils (effacer, mettre hors service, supprimer).

Il faut au moins deux comptes d'administrateur. Les approbateurs forment un groupe de sécurité, qui doit aussi être un groupe membre d'une attribution de rôle Intune.

1. Le demandeur fait la modification et saisit une **justification professionnelle**.
2. Un approbateur ouvre la demande, lit la différence et l'approuve ou la rejette. Personne ne peut approuver sa propre demande, pas même un Global Administrator.
3. Après l'approbation, le **demandeur** ouvre la demande et sélectionne **Complete**. C'est seulement alors que la modification s'applique.

| Fait | Valeur |
| --- | --- |
| Expiration d'une demande que personne n'a traitée | 3 jours |
| Notifications | Aucune : prévenez l'approbateur vous-même |
| Demandes par objet | Une seule en attente à la fois |
| Modifications des stratégies d'accès | Soumises aussi à approbation |
| Automatisation par Microsoft Graph | Interceptée aussi ; jusqu'à 50 applications d'entreprise peuvent être exclues par stratégie |

> **Piège d'examen.** « La demande a été approuvée mais l'application n'a pas changé. » L'approbateur n'a plus rien à faire : le demandeur doit encore sélectionner **Complete**.

<!-- section: compliance-policies | objectives: 1.3.4 -->
## Stratégies de conformité pour chaque plateforme

La conformité a deux niveaux. Les **paramètres de stratégie de conformité** (compliance policy settings) s'appliquent à tout le locataire (Endpoint security > Device compliance) :

| Paramètre du locataire | Par défaut | Recommandation |
| --- | --- | --- |
| Mark devices with no compliance policy assigned as | Compliant | **Not compliant** si vous utilisez l'accès conditionnel |
| Compliance status validity period | 30 jours (1 à 120) | Un appareil qui n'a pas rendu compte pendant cette période devient non conforme |

Les **stratégies de conformité** se créent par plateforme (Devices > Compliance), puis s'affectent à des utilisateurs ou à des appareils :

| Plateforme | Paramètres courants |
| --- | --- |
| Windows | BitLocker, Secure Boot, intégrité du code, version et builds, TPM, antivirus, pare-feu, niveau de risque Defender for Endpoint |
| iOS/iPadOS | Appareils jailbreakés, version, mot de passe, applications restreintes, niveau de menace |
| macOS | Protection de l'intégrité du système, FileVault, pare-feu, Gatekeeper, version |
| Android Enterprise | Appareils rootés, verdict Play Integrity, niveau du correctif de sécurité, chiffrement, niveau de menace ; un profil pour les profils professionnels personnels, un autre pour les modèles d'entreprise |
| Linux | Distribution et version, chiffrement, mot de passe ; catalogue de paramètres, groupes d'appareils uniquement |

BitLocker, Secure Boot et l'intégrité du code sont mesurés au démarrage : un appareil qui vient d'être chiffré reste non conforme jusqu'à son redémarrage. Pour une vérification qu'aucun paramètre ne couvre, Windows, macOS et Linux acceptent la **conformité personnalisée** (custom compliance) : un script de découverte et un fichier JSON.

Chaque stratégie a des **actions en cas de non-conformité** (actions for noncompliance) :

| Action | Remarque |
| --- | --- |
| Mark device noncompliant | Toujours présente, après 0 jour par défaut ; un délai plus long est une **période de grâce** |
| Send email to end user | Demande un modèle de message de notification |
| Send push notification | iOS/iPadOS et Android, par le Portail d'entreprise |
| Remotely lock | Pas sur Windows |
| Add device to retire list | Un administrateur doit encore confirmer la mise hors service |

> **Piège d'examen.** Une stratégie de conformité ne corrige rien par elle-même. Pour rendre des appareils conformes, associez-la à une stratégie de configuration qui fixe la même valeur : l'une active BitLocker, l'autre le vérifie.

<!-- section: compliance-conditional-access | objectives: 1.3.5 -->
## Accès conditionnel fondé sur la conformité

Intune envoie l'état de conformité à Entra ID, et l'**accès conditionnel** décide. Il demande Entra ID P1 et le rôle Conditional Access Administrator.

1. Créez et affectez les stratégies de conformité, et réglez les appareils sans stratégie sur Not compliant.
2. Créez la stratégie d'accès conditionnel : utilisateurs, ressources cibles, contrôle d'octroi **Require device to be marked as compliant**.
3. Excluez les comptes d'accès d'urgence et les comptes de synchronisation d'annuaires.
4. Commencez en mode **Report-only** (rapport uniquement), vérifiez les journaux de connexion, puis passez à **On**.

| Exigence | Contrôle d'octroi |
| --- | --- |
| Uniquement des appareils gérés par Intune et sains | Require device to be marked as compliant |
| Uniquement des ordinateurs du domaine, même sans Intune | Require Microsoft Entra hybrid joined device |
| Téléphones personnels sans inscription, données de l'entreprise protégées dans les applications | Require app protection policy (iOS et Android) |
| Appareil conforme **ou** joint de façon hybride | Les deux contrôles, avec **Require one of the selected controls** |

L'ancien contrôle **Require approved client app** est en lecture seule depuis le 30 juin 2026 : utilisez Require app protection policy.

Un utilisateur qui n'a pas encore inscrit son appareil n'est pas enfermé dehors : exiger un appareil conforme ne bloque pas l'inscription Intune elle-même. Dans un navigateur, l'appareil doit être identifié : une fenêtre InPrivate d'Edge sous Windows compte comme non conforme.

> **Piège d'examen.** Sélectionner plusieurs contrôles les exige **tous** par défaut. « Conforme ou joint de façon hybride » configuré avec l'option par défaut bloque tout appareil qui n'est que l'un des deux.

<!-- section: windows-hello | objectives: 1.3.6 -->
## Windows Hello Entreprise

Windows Hello Entreprise (Windows Hello for Business) remplace le mot de passe par une clé protégée par le TPM et déverrouillée par un code PIN ou la biométrie. Il satisfait l'exigence d'authentification multifacteur de l'accès conditionnel.

| Portée | Où dans Intune | Quand elle s'applique |
| --- | --- | --- |
| Tout le locataire | Devices > Enrollment > Windows > Windows Hello for Business | À l'inscription, pour tous les utilisateurs ; ne peut pas cibler un groupe |
| Groupes choisis | Endpoint security > **Account protection**, ou le catalogue de paramètres | À la synchronisation de la stratégie, y compris sur les appareils déjà inscrits |

| Paramètre du locataire | Valeur par défaut ou plage |
| --- | --- |
| Utiliser un TPM | Required ; Preferred accepte aussi les appareils qui n'en ont pas |
| Longueur minimale du code PIN | 6 (de 4 à 127) |
| Lettres et caractères spéciaux dans le code PIN | Not allowed |
| Expiration du code PIN | 41 jours |
| Historique des codes PIN | 5 |

Pour un pilote de 50 utilisateurs, laissez la stratégie du locataire sur **Not configured** ou Disabled et affectez une stratégie de protection des comptes au groupe pilote.

<!-- section: windows-laps | objectives: 1.3.7 -->
## Windows LAPS

Windows LAPS donne à chaque appareil un mot de passe d'administrateur local unique, le renouvelle et le sauvegarde. Deux configurations sont nécessaires pour le cloud :

1. Dans Entra ID, **Devices > Device settings**, activez Microsoft Entra Local Administrator Password Solution. Cette étape est exigée pour les appareils joints à Entra, pas pour ceux en jointure hybride.
2. Dans Intune, **Endpoint security > Account protection**, créez un profil **Local admin password solution (Windows LAPS)** et affectez-le à un groupe d'**appareils**.

| Paramètre | Valeurs |
| --- | --- |
| Répertoire de sauvegarde (Backup directory) | Disabled (par défaut), Microsoft Entra ID ou Active Directory : jamais les deux |
| Âge du mot de passe | 30 jours par défaut ; au moins 7 avec Entra ID ; 365 au plus |
| Longueur du mot de passe | 14 par défaut, de 8 à 64 |
| Nom du compte d'administrateur | S'il est vide, l'administrateur intégré est géré. LAPS ne crée pas le compte que vous nommez, sauf avec la gestion automatique des comptes (Windows 11 24H2 ou ultérieur) |
| Actions après authentification | Par défaut, réinitialiser le mot de passe et fermer la session, 24 heures après l'utilisation |

Les appareils joints et joints de façon hybride sont pris en charge, les appareils inscrits (registered) ne le sont pas. La stratégie Intune l'emporte sur la stratégie de groupe et sur les paramètres de l'ancien LAPS.

| Besoin | Droit |
| --- | --- |
| Lire un mot de passe stocké dans Entra ID | Cloud Device Administrator ou Intune Administrator |
| Voir quand il change, sans le lire | Helpdesk Administrator, Security Reader |
| Le renouveler depuis Intune | Rôle Intune personnalisé avec **Rotate Local Admin Password** |

> **Piège d'examen.** Supprimer l'appareil dans Entra ID supprime aussi son mot de passe LAPS. Lisez d'abord le mot de passe si vous risquez d'avoir encore besoin d'ouvrir une session locale.

<!-- section: local-groups | objectives: 1.3.8 -->
## Appartenance aux groupes locaux

Le profil **Local user group membership**, lui aussi dans Endpoint security > Account protection, gère les groupes locaux intégrés de Windows : Administrators, Users, Guests, Power Users, Remote Desktop Users et Remote Management Users.

| Action | Résultat |
| --- | --- |
| Add (Update) | Ajoute les membres listés, garde les autres |
| Remove (Update) | Retire les membres listés, garde les autres |
| Add (Replace) | Le groupe contient **uniquement** les membres listés |

| Appareil | Comment désigner les membres |
| --- | --- |
| Joint à Entra | **Users** : choisissez des utilisateurs ou groupes Entra ; ou **Manual** : SID ou nom d'utilisateur |
| Joint de façon hybride | **Manual** uniquement, avec des noms Active Directory (`CONTOSO\helpdesk`) ou des SID |

Si une stratégie remplace un groupe et qu'une autre le met à jour, Replace l'emporte. Deux stratégies avec des paramètres en conflit pour le même groupe : les paramètres en conflit ne sont pas envoyés à l'appareil ; gardez donc une seule stratégie par groupe et par appareil.

> **Conseil d'examen.** « Retirer tous les administrateurs locaux sauf le groupe du support technique » appelle **Add (Replace)**. « Ajouter le groupe du support technique sans toucher au reste » appelle **Add (Update)**.

<!-- section: key-points -->
## Points clés

- Moindre privilège : un rôle Intune intégré attribué à un groupe, limité par des groupes d'étendue (sur qui) et des balises d'étendue (ce qu'ils voient).
- Les balises d'étendue ne limitent jamais Global Administrator ni Intune Administrator ; une attribution sans balise voit tout.
- Approbation par plusieurs administrateurs : justification, approbation par quelqu'un d'autre, puis **Complete** par le demandeur.
- Réglez les appareils sans stratégie de conformité sur Not compliant ; la période de validité est de 30 jours par défaut.
- La conformité rapporte, la configuration fixe, l'accès conditionnel bloque.
- Windows Hello Entreprise : stratégie du locataire à l'inscription pour tous, stratégie de protection des comptes pour des groupes.
- Windows LAPS : interrupteur dans Entra, stratégie Intune sur les appareils, un seul répertoire de sauvegarde ; peu de rôles lisent le mot de passe.
- Groupes locaux : Update ajoute ou retire, Replace écrase la liste.
