Les fonctionnalités de ce chapitre sont les options payantes d'Intune, vendues dans l'**Intune Suite** ou séparément. Le guide de l'examen dit *Intune Suite* ; la documentation dit maintenant aussi *fonctionnalités avancées* (advanced capabilities). Attendez-vous à deux sortes de questions : quelle fonctionnalité répond au besoin, et quel composant doit exister avant qu'elle marche.

<!-- section: licensing | objectives: 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.3.5, 2.3.6 -->
## Ce que fait et demande chaque fonctionnalité

| Besoin | Fonctionnalité | Licence en plus d'Intune Plan 1 |
| --- | --- | --- |
| Des utilisateurs standard exécutent des programmes approuvés en administrateur | Endpoint Privilege Management (EPM) | Intune Suite ou licence autonome |
| Déployer des applications Win32 toutes prêtes et les tenir à jour | Enterprise App Management (Catalogue d'applications d'entreprise) | Intune Suite ou licence autonome |
| Émettre des certificats sans serveurs | Microsoft Cloud PKI | Intune Suite ou licence autonome |
| Aider un utilisateur à distance | Remote Help | Plan 2, Intune Suite ou licence autonome |
| VPN pour des applications sur des téléphones non inscrits | Microsoft Tunnel pour la gestion des applications mobiles (MAM) | Plan 2 ou Intune Suite |
| Trouver les appareils défaillants, les interroger | Advanced Analytics | Plan 2, Intune Suite ou licence autonome |

Le Plan 2 et l'Intune Suite **s'ajoutent** au Plan 1 ; ils ne le remplacent pas. Certaines offres Microsoft 365 incluent une partie de ces fonctionnalités : vérifiez votre abonnement avant d'acheter. Vous pouvez lancer un essai dans **Administration du locataire > Modules complémentaires Intune**.

> **Piège d'examen.** Microsoft Tunnel pour les appareils iOS et Android **inscrits** fait partie du Plan 1. Seule l'extension MAM, pour les appareils non inscrits, demande la licence supplémentaire.

<!-- section: epm | objectives: 2.3.1 -->
## Endpoint Privilege Management

EPM permet de travailler en utilisateur standard. Un fichier qui correspond à une règle s'exécute avec élévation de privilèges, le plus souvent sous un compte virtuel isolé ; l'utilisateur ne rejoint jamais le groupe Administrateurs local. Tout se trouve dans **Sécurité du point de terminaison > Endpoint Privilege Management**.

| Stratégie | Rôle |
| --- | --- |
| Stratégie de **paramètres** d'élévation | Active EPM, installe son client, fixe la réponse par défaut et les rapports |
| Stratégie de **règles** d'élévation | Dit quels fichiers sont élevés, et comment |
| Stratégie de **paramètres système** d'élévation | Laisse les utilisateurs standard modifier certains paramètres Windows, comme ceux du réseau |

Les règles n'ont aucun effet tant qu'une stratégie de paramètres n'a pas activé EPM sur l'appareil. Les paramètres s'appliquent à tout l'appareil, même quand la stratégie est affectée à des utilisateurs.

La **réponse d'élévation par défaut** couvre les fichiers sans règle. *Refuser toutes les demandes* est la valeur sûre, et celle utilisée si vous ne configurez rien. *Exiger l'approbation du support* envoie chaque demande à un administrateur. *Exiger la confirmation de l'utilisateur* laisse l'utilisateur élever **n'importe quel** fichier : à éviter.

| Type d'élévation dans une règle | Comportement |
| --- | --- |
| Automatique | Élévation silencieuse ; exige un hachage de fichier ; à utiliser avec parcimonie |
| Confirmé par l'utilisateur | L'utilisateur fait un clic droit, *Exécuter avec un accès élevé*, avec au besoin une justification ou une authentification Windows |
| Approuvé par le support | Un administrateur approuve dans l'onglet *Demandes d'élévation* ; l'approbation dure 24 heures |
| Élever en tant qu'utilisateur actuel | Utilise le profil de l'utilisateur, pour les applications qui échouent sous le compte virtuel |
| Refuser | N'élève jamais |

Les règles acceptent les fichiers `.exe`, `.msi` et `.ps1`. Identifiez un fichier par son **hachage** (le plus sûr) ou par son certificat de signature et des détails du produit, jamais par son seul nom. Une mise à jour change le hachage : une règle fondée uniquement sur lui doit donc être mise à jour aussi. Sur un appareil avec EPM, lisez les attributs :

```powershell
Import-Module 'C:\Program Files\Microsoft EPM Agent\EpmTools\EpmCmdlets.dll'
Get-FileAttributes -FilePath C:\Windows\System32\msinfo32.exe -CertOutputPath C:\CertsForMsInfo\
```

**Ordre de déploiement** : déployer une stratégie de paramètres qui refuse par défaut et remonte toutes les élévations, étudier les rapports, créer les règles, puis retirer les utilisateurs du groupe Administrateurs local. Les rapports distinguent les élévations **gérées** (faites par EPM) des élévations **non gérées**. Leurs données sont traitées une fois par jour et conservées 30 jours.

> **Piège d'examen.** Le rapport des élévations non gérées est vide ? Vérifiez la stratégie de paramètres : l'envoi des données d'élévation doit être activé et l'étendue des rapports doit inclure *toutes les élévations du point de terminaison*, pas seulement les élévations gérées.

Les administrateurs ne reçoivent pas de notification pour une demande au support, et l'utilisateur n'est pas informé d'un refus. Prévoyez qui surveille la file.

<!-- section: enterprise-app-catalog | objectives: 2.3.2 -->
## Le Catalogue d'applications d'entreprise

Le catalogue (Enterprise App Catalog) est une collection d'applications Win32 préparées et hébergées par Microsoft. Choisissez **Applications > Windows > Ajouter > Application du Catalogue d'applications d'entreprise**, puis l'application et sa version. Les commandes d'installation, les règles de détection et la configuration requise sont déjà remplies, et l'Intune Management Extension installe l'application.

| Comment l'application est mise à jour | Quand l'utiliser |
| --- | --- |
| Mise à jour automatique | Affectations *Obligatoire* (Required), quand la dernière version peut aller partout |
| Mise à jour guidée avec remplacement (supersedence) | Vous voulez tester, utiliser des anneaux, ou l'affectation est *Disponible* (Available) |
| L'application se met à jour seule | Navigateurs et applications semblables ; la détection accepte une version minimale |

Pour la voie guidée, ouvrez le rapport *Enterprise App Catalog apps with updates*, créez la nouvelle version à partir de là, puis affectez-la.

> **Piège d'examen.** Le catalogue fournit le package, pas la licence. Une application tierce payante demande toujours la licence de son éditeur. De plus, le catalogue ne couvre que Windows.

Les applications du catalogue peuvent être bloquantes dans la page d'état de l'inscription et être sélectionnées dans une stratégie de préparation des appareils.

<!-- section: remote-help | objectives: 2.3.3 -->
## Remote Help

Remote Help relie un **assistant** (helper) et un **partageur** (sharer) du même locataire, tous deux connectés avec Microsoft Entra ID et tous deux titulaires d'une licence (l'assistant seul sur les appareils Android Enterprise dédiés). Ordre de configuration :

1. Activez-le dans **Administration du locataire > Remote Help**. Il est désactivé par défaut.
2. Décidez si les appareils non inscrits sont autorisés. Ils sont bloqués par défaut.
3. Donnez un rôle aux assistants : le rôle intégré *Help Desk Operator*, ou un rôle personnalisé avec les seules autorisations nécessaires.
4. Déployez l'application Remote Help sur les appareils Windows et macOS.
5. Ajoutez au besoin une stratégie d'accès conditionnel pour Remote Help.

| Autorisation ou plateforme | Ce que cela donne |
| --- | --- |
| Afficher l'écran (View screen) | Regarder seulement |
| Prendre le contrôle total (Take full control) | Clavier et souris |
| Élévation (Elevation) | Répondre aux invites du Contrôle de compte d'utilisateur sur Windows |
| Contrôle sans assistance (unattended) | Se connecter sans utilisateur : une autorisation pour Windows, une autre pour Android |
| Windows, macOS 13 ou ultérieur | Affichage ou contrôle total |
| Android Enterprise dédié, Samsung et Zebra | Affichage, contrôle total, sans assistance |
| Application web | Affichage uniquement |

L'assistant voit un avertissement quand l'appareil du partageur est non conforme. Les rapports de session et les journaux d'audit montrent qui a aidé qui, mais les sessions ne sont pas enregistrées. Remote Help ne prend en charge ni Linux ni Windows Server.

> **Conseil d'examen.** Pour « l'équipe de premier niveau peut regarder mais pas toucher », gardez la fonctionnalité activée et donnez un rôle personnalisé avec *View screen* seulement. La limite se trouve dans le **rôle**, pas dans un paramètre du locataire.

<!-- section: cloud-pki | objectives: 2.3.4 -->
## Microsoft Cloud PKI

Cloud PKI remplace l'autorité de certification locale, le serveur NDES et le connecteur de certificats. Il émet des certificats par **SCEP** pour des appareils Windows, Android, iOS/iPadOS et macOS **inscrits dans Intune**.

| Architecture | À choisir quand |
| --- | --- |
| Autorité racine cloud et autorité émettrice cloud | Aucune PKI n'existe, ou vous en voulez une nouvelle |
| Apporter votre propre autorité (BYOCA) | Les parties de confiance reconnaissent déjà votre racine privée ; elle signe l'autorité émettrice |

Ordre d'implémentation :

1. Créez l'**autorité de certification racine**, puis l'**autorité de certification émettrice**. L'émettrice ne peut pas durer plus longtemps que la racine et ne peut utiliser que des utilisations étendues de la clé présentes dans la racine.
2. Téléchargez les certificats des autorités.
3. Pour chaque plateforme, créez un profil de **certificat approuvé** pour la racine, et un autre pour l'émettrice.
4. Créez le profil de **certificat SCEP** avec l'URI SCEP de l'autorité émettrice et affectez-le aux mêmes groupes.
5. Installez les certificats des autorités sur les parties de confiance, comme le serveur RADIUS ou la passerelle VPN.
6. Créez le profil Wi-Fi ou VPN qui utilise le certificat.

> **Piège d'examen.** Les propriétés d'une autorité, utilisations de la clé comprises, ne sont plus modifiables après la création. Un locataire est limité à **trois autorités**, et racine, émettrice et BYOCA comptent toutes. Les autorités créées pendant un essai gardent des clés protégées par logiciel : elles ne passent jamais à une protection matérielle.

Cloud PKI n'émet pas le certificat TLS du serveur RADIUS lui-même, et ne sert pas les appareils non inscrits.

**Surveiller l'intégrité des certificats.** Ouvrez l'autorité émettrice pour voir le nombre de certificats **actifs, expirés et révoqués**, et pour en révoquer un ; les chiffres peuvent mettre 24 heures à s'actualiser. La liste de révocation est publiée tous les 3,5 jours et à chaque révocation, et reste valable 7 jours. Si un utilisateur part, révoquez le certificat **et** retirez l'affectation SCEP, sinon l'appareil reçoit un nouveau certificat à la synchronisation suivante.

<!-- section: tunnel-mam | objectives: 2.3.5 -->
## Microsoft Tunnel pour MAM

Microsoft Tunnel est une passerelle VPN que vous exécutez dans un **conteneur sur un serveur Linux** (Podman sur Red Hat Enterprise Linux, Docker sur Ubuntu). Tunnel pour MAM l'étend aux téléphones qui ne sont pas inscrits.

D'abord la passerelle, toujours dans cet ordre :

1. Créez une **configuration de serveur** : plage d'adresses des clients, serveurs DNS, règles de tunneling fractionné, port.
2. Créez un **site** : le nom public ou l'adresse d'un groupe de serveurs, lié à cette configuration.
3. Sur le serveur Linux, exécutez le script de vérification, puis le script d'installation, avec un certificat TLS dont le nom correspond à l'adresse publique.

```bash
wget --output-document=mstunnel-setup https://aka.ms/microsofttunneldownload
sudo ./mstunnel-setup
```

Ouvrez TCP **et** UDP 443 en entrée, sans inspecter ni interrompre le trafic TLS. UDP porte le canal principal (DTLS) ; s'il est bloqué, les connexions se replient sur TCP (TLS).

Ensuite les appareils non inscrits :

| Point | Android | iOS/iPadOS |
| --- | --- | --- |
| Client du tunnel | Application Microsoft Defender | Intégré à l'application par un SDK |
| Portail d'entreprise (Company Portal) | Installé, sans connexion | Pas nécessaire |
| Stratégies | Configuration d'application pour Defender, configuration d'application pour Edge, stratégie de protection des applications | Stratégies de configuration et de protection des applications |
| Applications internes | Prises en charge | SDK Tunnel for MAM, MSAL et une inscription d'application |
| Portée | Par application ou tout l'appareil | Par application uniquement |

> **Piège d'examen.** Pas de profil d'appareil VPN ici : un appareil non inscrit ne peut pas en recevoir. Les paramètres passent par des **stratégies de configuration d'application**, et un appareil utilise soit le tunnel MDM, soit le tunnel MAM, jamais les deux.

**Surveillance.** Dans **Administration du locataire > Microsoft Tunnel Gateway > État d'intégrité**, chaque serveur affiche sa dernière synchronisation (en mauvais état après 5 minutes), le nombre de connexions, le processeur, la mémoire, le disque, la latence, le certificat TLS (avertissement à 30 jours ou moins) et la version. Sur le serveur, `mst-cli diagnose` collecte un diagnostic.

<!-- section: advanced-analytics | objectives: 2.3.6 -->
## Intune Advanced Analytics

Advanced Analytics étend les rapports d'Endpoint analytics (**Rapports > Endpoint analytics**) pour les appareils Windows.

| Question | Fonctionnalité |
| --- | --- |
| Se passe-t-il quelque chose d'anormal dans le parc ? | **Anomalies** : plantages et blocages d'applications, redémarrages sur erreur d'arrêt, avec une gravité |
| Qu'ont en commun les appareils touchés ? | **Groupes de corrélation d'appareils**, pour les anomalies de gravité moyenne et élevée |
| Quelles batteries remplacer ? | **Intégrité de la batterie** : capacité et autonomie |
| Quels PC manquent de processeur ou de mémoire ? | **Performances des ressources** : pics de processeur et de mémoire, pour les PC et les PC cloud |
| Que s'est-il passé sur ce PC ? | **Chronologie de l'appareil** (device timeline) |
| Quel est le score d'une région ? | **Étendues d'appareil** (device scopes), fondées sur les balises d'étendue |
| Quel est l'état en ce moment ? | Requête sur l'appareil (chapitre sur les actions à distance) |

Après l'activation de la licence, les données peuvent mettre 48 heures à apparaître.

La partie *basée sur les risques* de l'objectif vient des anomalies. Les groupes de corrélation listent les appareils déjà touchés **et les appareils à risque**, qui partagent le même modèle, le même pilote ou la même version d'application. Vous agissez sur la seconde liste avant que les utilisateurs se plaignent : mettez à jour le pilote ou l'application pour ce groupe, après un test sur quelques appareils. Endpoint analytics joint aussi des insights et des actions recommandées à ses scores. Aucune fonctionnalité ne porte exactement le nom « recommandations de stratégie basées sur les risques » : cherchez donc cette idée dans le scénario.

Les seuils des anomalies sont fixés par des modèles statistiques et ne se modifient pas.

> **Piège d'examen.** Advanced Analytics trouve et explique ; il ne répare pas. La réparation est une stratégie, une mise à jour d'application ou un script de correction que vous déployez.

Exemple chez Fabrikam : une anomalie de gravité élevée signale des plantages d'une application de comptabilité. Le groupe de corrélation désigne une version de pilote graphique, avec 40 PC touchés et 210 à risque. L'équipe teste le nouveau pilote sur dix PC, puis le déploie sur les 250.

<!-- section: key-points -->
## Points clés

- Le Plan 1 est toujours nécessaire ; EPM, le Catalogue d'applications d'entreprise et Cloud PKI demandent l'Intune Suite ou une licence autonome.
- EPM : d'abord la stratégie de paramètres, ensuite les règles ; réponse par défaut Refuser ; l'approbation du support dure 24 heures.
- Les mises à jour automatiques du catalogue ne marchent qu'avec les affectations Obligatoire ; utilisez le remplacement pour des anneaux.
- Remote Help est désactivé par défaut, reste dans un seul locataire et se limite par les autorisations du rôle.
- Cloud PKI : SCEP vers les appareils inscrits uniquement, trois autorités par locataire, aucune modification après la création ; déployez aussi la confiance sur les parties de confiance.
- Tunnel : configuration de serveur, site, installation Linux, puis stratégies d'application pour les appareils non inscrits.
- Les anomalies montrent les appareils touchés et à risque ; les données apparaissent sous 48 heures.

Pour aller plus loin : [fonctionnalités avancées](https://learn.microsoft.com/en-us/intune/fundamentals/advanced-capabilities), [EPM](https://learn.microsoft.com/en-us/intune/epm/overview), [Cloud PKI](https://learn.microsoft.com/en-us/intune/cloud-pki/), [Tunnel pour MAM](https://learn.microsoft.com/en-us/intune/device-security/microsoft-tunnel/mam), [Advanced Analytics](https://learn.microsoft.com/en-us/intune/advanced-analytics/).
