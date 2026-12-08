« Je n'arrive pas à accéder au dossier partagé » est l'un des appels les plus fréquents au support. La réponse se trouve dans une courte chaîne : l'identité de l'utilisateur dans un annuaire, la façon dont il la prouve (mot de passe et MFA), la connexion au partage, les stratégies appliquées à l'ordinateur, les groupes dont l'utilisateur est membre et les autorisations sur la ressource. L'examen demande quel annuaire ou quel outil convient à une situation, quelle étape vient en premier, et pourquoi l'accès échoue alors que le compte semble correct.

<!-- section: directory-services | objectives: 3.1.1 -->
## Services d'annuaire : Active Directory, Entra ID et AWS IAM

Un **service d'annuaire** stocke les comptes d'une organisation (utilisateurs, groupes, ordinateurs) et vérifie qui ils sont (authentification) et ce qu'ils ont le droit de faire (autorisation).

| Service | Où il s'exécute | Ce qu'il gère | Outils d'administration que rencontre un technicien |
| --- | --- | --- | --- |
| **Active Directory Domain Services (AD DS)** | Serveurs locaux appelés **contrôleurs de domaine** | Comptes d'utilisateurs et d'ordinateurs du domaine, groupes, unités d'organisation (UO), **stratégies de groupe** (Group Policy) des ordinateurs Windows joints au domaine | Utilisateurs et ordinateurs Active Directory (Active Directory Users and Computers, fourni avec les outils d'administration de serveur distant RSAT), stratégies de groupe |
| **Microsoft Entra ID** (anciennement Azure AD) | Cloud Microsoft | Identités pour Microsoft 365 et les autres applications cloud : utilisateurs, groupes, appareils, MFA, réinitialisation de mot de passe en libre-service | Centre d'administration Microsoft Entra |
| **AWS Identity and Access Management (IAM)** | Amazon Web Services | Qui peut se connecter à un compte AWS et quelles ressources AWS il peut utiliser : utilisateurs IAM, groupes d'utilisateurs, rôles et stratégies (policies) | AWS Management Console |

- Beaucoup d'organisations sont **hybrides** : les comptes sont créés dans AD DS et synchronisés vers Entra ID. Les groupes synchronisés depuis l'AD local ne peuvent être gérés qu'en local.
- Dans AWS, l'**utilisateur racine** (root user) créé avec le compte a un accès complet à tout ; AWS recommande fortement de ne pas l'utiliser pour les tâches courantes. Les autorisations viennent de **stratégies** (policies) attachées aux utilisateurs, aux groupes d'utilisateurs ou aux rôles. Les groupes d'utilisateurs IAM ne contiennent que des utilisateurs : ils ne peuvent pas être imbriqués.

> **Piège d'examen.** Entra ID n'est pas « Active Directory dans le cloud » pour les PC joints à un domaine : il n'a pas de contrôleurs de domaine à joindre avec des stratégies de groupe. Un paramètre qui doit atteindre des ordinateurs joints au domaine par stratégie de groupe vient d'AD DS.

<!-- section: mfa | objectives: 3.1.2 -->
## Authentification multifacteur

L'**authentification multifacteur (MFA)** demande au moins deux preuves de nature différente : ce que vous **savez** (mot de passe, code PIN), ce que vous **possédez** (téléphone, clé de sécurité, jeton) et ce que vous **êtes** (empreinte digitale, visage). Deux mots de passe restent un seul facteur.

| Méthode | Fonctionnement | Remarques |
| --- | --- | --- |
| Notification push d'une application d'authentification (Microsoft Authenticator) | L'application demande à l'utilisateur d'approuver la connexion | Avec la **correspondance des nombres** (number matching), l'utilisateur saisit dans l'application le nombre affiché sur l'écran de connexion ; elle est activée pour toutes les notifications push d'Authenticator dans Entra ID |
| Jeton OATH logiciel (code d'une application d'authentification) | L'application affiche un code à usage unique basé sur le temps | Fonctionne sans connexion de données sur le téléphone |
| Jeton OATH matériel | Un petit appareil affiche le code | Pour les utilisateurs sans smartphone ; encore signalé en préversion dans Entra ID |
| SMS ou appel vocal | Un code par SMS, ou un appel téléphonique pour approuver | Simple, mais exposé à l'hameçonnage |
| Clé d'accès (passkey, FIDO2), clé de sécurité, Windows Hello Entreprise, authentification par certificat | Preuve cryptographique liée à l'appareil ou à la clé | **Résistantes à l'hameçonnage** : les méthodes que Microsoft recommande |
| Passe d'accès temporaire (Temporary Access Pass) | Un code à durée limitée émis par un administrateur | Pour se connecter et inscrire des méthodes quand l'utilisateur n'en a aucune, par exemple avec un nouveau téléphone |

Situations au support :

- **Téléphone neuf ou perdu** : l'utilisateur doit inscrire à nouveau ses méthodes MFA. Vérifiez d'abord son identité, puis laissez-le s'inscrire (un passe d'accès temporaire peut être émis pour cela) ; n'inscrivez jamais une méthode pour lui sur votre propre téléphone.
- **Demandes MFA inattendues** que l'utilisateur n'a pas déclenchées : quelqu'un d'autre connaît probablement le mot de passe. L'utilisateur doit refuser la demande et la signaler ; le mot de passe est réinitialisé.
- Ne demandez jamais à un utilisateur de vous lire un code MFA.

> **Piège d'examen.** Un utilisateur qui reçoit sans cesse des demandes d'approbation qu'il n'a pas déclenchées ne doit pas approuver « pour que ça s'arrête ». C'est la fatigue MFA : refuser, signaler et faire changer le mot de passe.

<!-- section: mapped-drives | objectives: 3.1.3 -->
## Mapper des lecteurs partagés et des lecteurs cloud

Un **partage SMB** est un dossier qu'un serveur partage sur le réseau, atteint par un chemin UNC `\\server\share`. Le **mapper** lui attribue une lettre de lecteur.

Dans l'**Explorateur de fichiers** de Windows 11 : sélectionnez **Ce PC**, puis **Afficher plus** (…) > **Connecter un lecteur réseau** (Map network drive) ; choisissez une lettre dans **Lecteur**, saisissez le chemin dans **Dossier** (ou **Parcourir**), cochez **Se reconnecter lors de la connexion** (Reconnect at sign-in) pour le conserver après la prochaine connexion, puis **Terminer**.

En ligne de commande, `net use` mappe, liste et supprime les connexions :

```powershell
net use Z: \\fileserver01\finance /persistent:yes
net use
net use Z: /delete
```

`/persistent:yes` rétablit la connexion à la prochaine ouverture de session ; `net use` sans paramètre liste les connexions en cours. Sous macOS, le menu **Aller** > **Se connecter au serveur** (Connect to Server) du Finder accepte une adresse comme `smb://fileserver01/finance`.

Si le mappage échoue, vérifiez dans l'ordre : la connexion réseau ou VPN, la résolution du nom du serveur (essayez l'adresse IP), les identifiants, puis les autorisations de l'utilisateur sur le partage. Au passage, comparez le chemin avec celui de la documentation : un nom de serveur ou de partage mal saisi échoue quels que soient les identifiants.

Les **lecteurs cloud** s'utilisent avec l'application de chaque fournisseur, pas avec `net use` :

| Service | Comment l'utilisateur obtient une vue de type lecteur |
| --- | --- |
| OneDrive | L'application de synchronisation OneDrive affiche les fichiers dans l'Explorateur de fichiers et le Finder ; les fichiers peuvent rester uniquement en ligne jusqu'à leur ouverture |
| Google Drive | Google Drive pour ordinateur affiche un emplacement Google Drive avec Mon Drive et les Drives partagés ; les fichiers sont **diffusés en streaming** (presque pas d'espace local) ou **mis en miroir** (copie locale complète) |
| Dropbox, Box | L'application de bureau (application Dropbox, Box Drive) ajoute le stockage cloud à l'Explorateur de fichiers et au Finder |
| Compartiment Amazon S3 | Stockage d'objets, utilisé par la console AWS, des outils ou des applications. **Mountpoint for Amazon S3** monte un compartiment comme système de fichiers local **sous Linux uniquement** ; il peut lire et créer des fichiers mais pas modifier des fichiers existants |

```bash
mkdir ~/mnt
mount-s3 amzn-s3-demo-bucket ~/mnt
umount ~/mnt
```

> **Piège d'examen.** Un lecteur mappé marqué d'une croix rouge ou « déconnecté » quand l'utilisateur travaille de chez lui est en général un problème de réseau ou de VPN, pas d'autorisations : le serveur est injoignable tant que le VPN n'est pas connecté.

<!-- section: group-policy-update | objectives: 3.1.4 -->
## Forcer une mise à jour des stratégies de groupe : gpupdate et adgpupdate

Les ordinateurs Windows joints au domaine appliquent les **stratégies de groupe** au démarrage, à l'ouverture de session et périodiquement en arrière-plan. Après la modification d'une stratégie par un administrateur, un technicien peut l'appliquer immédiatement avec `gpupdate` :

| Option | Effet |
| --- | --- |
| (aucune) | Applique les paramètres de stratégie qui ont changé, pour l'utilisateur et l'ordinateur |
| `/force` | Réapplique **tous** les paramètres de stratégie, modifiés ou non |
| `/target:computer` ou `/target:user` | Met à jour uniquement les paramètres de l'ordinateur ou uniquement ceux de l'utilisateur (par défaut : les deux) |
| `/wait:<seconds>` | Délai d'attente de la fin du traitement (600 secondes par défaut ; 0 = ne pas attendre, -1 = attendre indéfiniment) |
| `/logoff` | Ferme la session de l'utilisateur après la mise à jour, pour les paramètres appliqués seulement à l'ouverture de session (installation de logiciels pour l'utilisateur, redirection de dossiers) |
| `/boot` | Redémarre l'ordinateur après la mise à jour, pour les paramètres appliqués seulement au démarrage (installation de logiciels pour l'ordinateur) |
| `/sync` | Rend synchrone le prochain traitement des stratégies au démarrage ou à l'ouverture de session |

```powershell
gpupdate
gpupdate /force
gpupdate /target:user /logoff
gpresult /r
```

`gpresult /r` affiche un résumé des paramètres de stratégie appliqués et des groupes vus pour l'utilisateur et l'ordinateur.

Sur les **ordinateurs Linux et UNIX joints à Active Directory avec l'agent Delinea Server Suite** (anciennement Centrify), `adgpupdate` est l'équivalent : il récupère les stratégies de groupe auprès du contrôleur de domaine et les applique immédiatement à l'ordinateur et à l'utilisateur courant.

```bash
adgpupdate
adgpupdate --target Computer
```

> **Conseil d'examen.** `gpupdate` seul suffit après une modification de stratégie. Ajoutez `/force` pour tout réappliquer ; un paramètre toujours pas appliqué après `gpupdate` peut demander une fermeture de session ou un redémarrage (`/logoff`, `/boot`).

<!-- section: password-reset | objectives: 3.1.5 -->
## Réinitialiser des mots de passe

**Vérifiez d'abord l'identité de l'appelant**, avec la méthode définie par l'organisation (rappel au numéro inscrit dans l'annuaire, confirmation par le responsable, questions d'identification, vérification en personne). Une réinitialisation remise à la mauvaise personne lui livre le compte : les appels au support sont une cible privilégiée de l'ingénierie sociale. Ne demandez jamais le mot de passe actuel de l'utilisateur.

| Annuaire | Comment réinitialiser | Détails |
| --- | --- | --- |
| Active Directory | Utilisateurs et ordinateurs Active Directory : sélectionnez l'utilisateur, **Action** > **Réinitialiser le mot de passe** (Reset Password) | Saisissez et confirmez le nouveau mot de passe ; cochez **L'utilisateur doit changer le mot de passe à la prochaine ouverture de session** (User must change password at next logon) ; cochez **Déverrouiller le compte de l'utilisateur** (Unlock the user account) si le compte est verrouillé après trop de mots de passe erronés |
| Microsoft Entra ID | Centre d'administration Microsoft Entra : **Entra ID** > **Utilisateurs**, sélectionnez l'utilisateur, **Réinitialiser le mot de passe** | Demande au moins le rôle **Administrateur de mots de passe** (Password Administrator) ; Entra ID génère un mot de passe temporaire que l'utilisateur doit changer à la prochaine connexion. Pour un compte synchronisé depuis AD, réinitialisez-le dans AD sauf si la réécriture du mot de passe (password writeback) est activée |
| Réinitialisation de mot de passe en libre-service (SSPR) | L'utilisateur réinitialise lui-même son mot de passe après avoir prouvé son identité avec ses méthodes inscrites | Évite l'appel au support quand elle est activée et que l'utilisateur a inscrit ses méthodes |

Remettez le mot de passe temporaire à l'utilisateur vérifié par un canal approuvé, et consignez la réinitialisation dans le ticket sans écrire le mot de passe.

> **Piège d'examen.** Un compte verrouillé et un mot de passe oublié sont deux problèmes différents. Si l'utilisateur connaît son mot de passe mais l'a mal saisi trop de fois, **déverrouiller** le compte suffit ; une réinitialisation n'est nécessaire que si le mot de passe est oublié ou compromis.

<!-- section: group-membership | objectives: 3.1.6 -->
## Vérifier l'appartenance aux groupes de sécurité et de distribution

L'accès aux ressources partagées est accordé à des **groupes**, pas à des utilisateurs individuels. Active Directory a deux types de groupes :

| Type | Usage | Peut accorder des autorisations ? |
| --- | --- | --- |
| **Groupe de sécurité** | Attribuer des autorisations sur des ressources partagées et des droits d'utilisateur ; peut aussi recevoir des e-mails | Oui |
| **Groupe de distribution** | Listes de distribution d'e-mails uniquement (avec une messagerie comme Exchange) | **Non** : il ne peut pas figurer dans une liste d'autorisations |

L'**étendue** du groupe indique où il peut être utilisé : **domaine local** (autorisations dans son domaine), **globale** (membres de son propre domaine) et **universelle** (membres et usage dans toute la forêt). Dans Entra ID, les types sont les **groupes de sécurité** et les **groupes Microsoft 365** ; les listes de distribution et les groupes de sécurité à extension messagerie se gèrent dans le centre d'administration Exchange ou Microsoft 365.

Comment vérifier l'appartenance :

- **Utilisateurs et ordinateurs Active Directory** : **Propriétés** de l'utilisateur > onglet **Membre de** (Member Of), où l'on ajoute ou retire des groupes.
- **Centre d'administration Microsoft Entra** : la page **Groupes** de l'utilisateur.
- Sur l'ordinateur de l'utilisateur, ce que la session en cours utilise réellement :

```powershell
whoami /groups
gpresult /r
```

`whoami /groups` liste les groupes du **jeton d'accès actuel** de l'utilisateur. Un groupe ajouté après l'ouverture de session ne figure pas dans ce jeton : l'utilisateur doit **fermer sa session et la rouvrir** (avec un VPN connecté après l'ouverture de session : verrouiller puis déverrouiller pendant la connexion, puis fermer et rouvrir la session).

> **Piège d'examen.** Un utilisateur ajouté au bon groupe reçoit toujours « accès refusé » sur une ressource locale : il n'a pas fermé et rouvert sa session depuis la modification. Et un utilisateur placé dans un groupe de **distribution** n'obtient aucun accès : les autorisations demandent un groupe de **sécurité**.

<!-- section: permissions | objectives: 3.1.7 -->
## Vérifier les autorisations

Sur un serveur de fichiers Windows, deux niveaux d'autorisations s'appliquent à un dossier partagé :

| Niveau | S'applique à | Où le voir |
| --- | --- | --- |
| Autorisations de partage | L'accès par le partage réseau uniquement | **Propriétés** du dossier > **Partage** > **Partage avancé** > **Autorisations** |
| Autorisations NTFS (système de fichiers) | Tout accès, local ou par le réseau | **Propriétés** du dossier > onglet **Sécurité** |

- Quand les deux s'appliquent, la plus **restrictive** l'emporte : Lecture sur le partage et Modification en NTFS donnent Lecture par le réseau.
- Un **Refuser** explicite l'emporte sur un **Autoriser**.
- Les autorisations sont en général héritées du dossier parent.
- **Avancé** (dans l'onglet Sécurité) > **Accès effectif** (Effective Access) montre l'accès résultant pour un utilisateur choisi.

Ordre de diagnostic pour « accès refusé » : le bon compte est connecté, l'utilisateur est dans le groupe de sécurité attendu (et a rouvert sa session depuis), le groupe a l'autorisation nécessaire aux deux niveaux, et aucun Refuser ne s'applique. Le stockage cloud suit la même idée : vérifiez les paramètres de partage de l'élément OneDrive ou Google Drive, ou la stratégie IAM d'un compartiment S3.

Les autorisations sont modifiées par le propriétaire de la ressource ou un administrateur, selon le **moindre privilège** : n'accorder que ce que le travail demande, à un groupe.

> **Piège d'examen.** Accorder le Contrôle total ou ajouter l'utilisateur à un groupe d'administrateurs « pour que ça marche » n'est jamais la bonne correction. Trouvez l'autorisation ou l'appartenance au groupe qui manque, et escaladez vers le propriétaire des données si vous n'avez pas le droit de la modifier.

<!-- section: key-points -->
## Points clés

- AD DS : domaine local, contrôleurs de domaine, stratégies de groupe. Entra ID : identités cloud pour Microsoft 365. AWS IAM : utilisateurs, groupes d'utilisateurs (non imbriqués), rôles, stratégies ; ne pas utiliser l'utilisateur racine au quotidien.
- MFA = deux facteurs différents. Correspondance des nombres dans Authenticator ; résistantes à l'hameçonnage : clés d'accès, clés FIDO2, Windows Hello Entreprise, certificats. Refuser les demandes inattendues.
- Mappez les partages SMB avec l'Explorateur de fichiers (Se reconnecter lors de la connexion) ou `net use Z: \\server\share /persistent:yes`. Les lecteurs cloud passent par l'application du fournisseur ; Mountpoint for Amazon S3 est réservé à Linux.
- `gpupdate` applique les stratégies modifiées, `/force` réapplique tout, `/logoff` et `/boot` pour les paramètres d'ouverture de session et de démarrage. `adgpupdate` sous Linux ou UNIX avec l'agent Delinea.
- Vérifiez l'identité avant toute réinitialisation. Déverrouiller n'est pas réinitialiser. Entra ID : au moins Administrateur de mots de passe.
- Les groupes de sécurité donnent l'accès ; les groupes de distribution ne servent qu'aux e-mails. `whoami /groups` montre le jeton actuel : fermer et rouvrir la session après une modification de groupe.
- Autorisations de partage et NTFS : la plus restrictive l'emporte, Refuser l'emporte sur Autoriser, Accès effectif montre le résultat.
