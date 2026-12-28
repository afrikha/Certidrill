Les questions sur les mises à jour donnent un parc, une mise à jour à distribuer ou à retenir et une échéance, puis demandent quelle stratégie convient. Sous Windows, quatre types de stratégies se partagent le travail et se confondent facilement. Ce chapitre les présente, puis Windows Autopatch et hotpatch, les mises à jour Apple et Android, l'optimisation de la distribution et les rapports.

<!-- section: planning | objectives: 3.2.1 -->
## Planifier les mises à jour

Intune stocke les stratégies et leurs affectations, pas les mises à jour : les appareils les téléchargent depuis Windows Update, Apple ou le fabricant Android.

| Besoin | Outil |
| --- | --- |
| Différer les mises à jour, fixer échéances, redémarrages et heures d'activité sous Windows | Anneau de mise à jour (update ring) |
| Garder les appareils Windows en version 25H2, ou les y amener | Stratégie de mise à jour des fonctionnalités (feature update policy) |
| Installer le correctif de sécurité du mois en un jour | Stratégie de mise à jour accélérée (expedite policy) |
| Installer les correctifs de sécurité sans redémarrage | Stratégie de mise à jour qualité avec hotpatch |
| Approuver les pilotes avant leur installation | Stratégie de mise à jour des pilotes (driver update policy) |
| Laisser Microsoft orchestrer les anneaux | Groupes Windows Autopatch |
| Mettre à jour les iPhone, iPad et Mac | Catalogue de paramètres, gestion déclarative des appareils |
| Mettre à jour les appareils Android | Profil Device restrictions, ou FOTA |
| Refuser les systèmes obsolètes | Stratégie de conformité (version minimale du système) avec accès conditionnel |

Les stratégies de mise à jour des fonctionnalités, qualité et des pilotes ont plus de prérequis que les anneaux :

- L'appareil est joint à Microsoft Entra ou joint de façon hybride **et** inscrit dans Intune. Un appareil **inscrit** dans Microsoft Entra (registered) ne prend en charge que les anneaux de mise à jour.
- Windows Pro, Enterprise ou Education, avec une licence qui inclut Windows Autopatch.
- Données de diagnostic au moins au niveau *Required*, et service Assistant Connexion avec un compte Microsoft (`wlidsvc`) en mesure de s'exécuter.
- Les éditions LTSC n'ont pas de stratégie de mise à jour des fonctionnalités : utilisez les anneaux.

Avant de passer à une nouvelle version de Windows, ouvrez le rapport **Windows feature update device readiness report** : il classe les appareils par risque (faible, moyen, élevé, appareil à remplacer) ; le rapport sur les risques de compatibilité nomme les applications et les pilotes concernés.

Déployez par vagues : un groupe de test, un pilote qui représente chaque service et chaque modèle de matériel, puis tout le monde. Le rôle **Policy and Profile Manager** suffit pour créer les stratégies.

<!-- section: update-rings | objectives: 3.2.2 -->
## Les anneaux de mise à jour

Un anneau de mise à jour règle **quand** et **comment** un appareil installe ce que Windows Update propose.

| Paramètre | Plage |
| --- | --- |
| Report des mises à jour qualité | 0 à 30 jours |
| Report des mises à jour des fonctionnalités | 0 à 365 jours |
| Échéance avant l'installation forcée | 0 à 30 jours |
| Période de grâce avant le redémarrage forcé | 0 à 7 jours |
| Période de désinstallation d'une mise à jour des fonctionnalités | 2 à 60 jours |

Un anneau règle aussi les heures d'activité, les notifications, les mises à jour des produits Microsoft, les pilotes Windows (Allow ou Block), les préversions et le passage des appareils Windows 10 à Windows 11. Affectez les anneaux à des groupes d'appareils, et donnez un seul anneau à chaque appareil.

| Action sur un anneau | Effet |
| --- | --- |
| Pause | Arrête les mises à jour des fonctionnalités ou qualité pendant 35 jours |
| Extend | Remet la pause à 35 jours |
| Resume | Met fin à la pause |
| Uninstall | Retire la dernière mise à jour des fonctionnalités ou qualité ; les appareils redémarrent, et ce type de mise à jour est mis en pause |
| Delete | Supprime l'anneau ; les appareils gardent les paramètres déjà appliqués |

> **Piège d'examen.** Une pause n'est pas permanente : après 35 jours, les mises à jour reprennent. Pour garder des appareils sur une version de Windows pendant des mois, utilisez une stratégie de mise à jour des fonctionnalités.

<!-- section: feature-quality-policies | objectives: 3.2.2 -->
## Stratégies de fonctionnalités, qualité, accélérées et de pilotes

Une **stratégie de mise à jour des fonctionnalités** désigne une version de Windows. Les appareils y passent, puis y **restent** jusqu'à ce que vous modifiiez ou retiriez la stratégie, quoi que Microsoft publie. Elle ne rétrograde jamais un appareil qui exécute déjà une version ultérieure.

- Mettez le report des mises à jour des fonctionnalités de l'anneau à **0** et ne le mettez pas en pause : l'anneau et la stratégie s'appliquent ensemble. L'anneau contrôle toujours les échéances et les redémarrages.
- Disponibilité : dès que possible, à une date, ou **progressivement** entre deux dates, par groupes d'au moins 100 appareils.
- La mise à jour peut être *required* (obligatoire) ou *optional* (facultative).
- Si deux stratégies ciblent un appareil, la version la plus récente l'emporte.

Une **stratégie de mise à jour accélérée** installe le plus vite possible une mise à jour qualité choisie. Elle ignore le report de l'anneau et peut forcer le redémarrage après 0, 1 ou 2 jours. Elle ne change pas l'installation des mises à jour suivantes : celles-ci suivent de nouveau l'anneau.

Une **stratégie de mise à jour qualité** n'est pas nécessaire pour recevoir les mises à jour mensuelles. Elle sert surtout à autoriser hotpatch.

Une **stratégie de mise à jour des pilotes** approuve les pilotes manuellement, ou approuve automatiquement les pilotes recommandés après un délai de 0 à 30 jours. La méthode d'approbation ne peut plus changer après la création. Donnez une seule stratégie de pilotes à un appareil, et vérifiez que son anneau autorise les pilotes Windows.

> **Piège d'examen.** « Installer la mise à jour de sécurité aujourd'hui sur tous les appareils, sans modifier les anneaux » désigne une stratégie accélérée, pas un report de 0. « Rester en 24H2 » désigne une stratégie de mise à jour des fonctionnalités, pas un report plus long.

<!-- section: autopatch | objectives: 3.2.3 -->
## Windows Autopatch

Windows Autopatch crée et orchestre les anneaux à votre place. Il couvre les mises à jour qualité et des fonctionnalités de Windows, les pilotes, Microsoft 365 Apps, Microsoft Edge et Teams.

| Prérequis | Valeur |
| --- | --- |
| Licence | Microsoft 365 Business Premium, ou un plan A3, E3, F3 ou supérieur éligible |
| Identité et gestion | Microsoft Entra ID P1 et Intune, ou cogestion avec les charges de travail de mise à jour et de configuration basculées vers Intune |
| Appareils | Appartenant à l'entreprise, connectés à Intune au cours des 28 derniers jours ; les appareils personnels sont exclus |

Pour commencer, créez un **groupe Autopatch** :

1. Ouvrez **Tenant administration** > **Windows Autopatch** > **Autopatch groups** et créez un groupe.
2. Définissez les anneaux de déploiement, 15 au maximum. **Test** et **Last** existent toujours.
3. Ajoutez des groupes d'**appareils** Microsoft Entra. Autopatch répartit leurs appareils entre les anneaux par pourcentage, ou vous affectez un groupe directement à un anneau.
4. Choisissez les types de mises à jour et les paramètres de publication, puis créez le groupe.

Autopatch crée lui-même les stratégies Intune et les groupes Entra correspondants ; ne les modifiez pas à la main. Les appareils sont enregistrés d'après l'appartenance aux groupes ; le rapport **Autopatch groups membership report** montre ceux qui ne sont pas prêts ou pas enregistrés.

> **Piège d'examen.** Les groupes Autopatch acceptent des groupes d'appareils, pas des groupes d'utilisateurs. Un appareil qui appartient à deux groupes Autopatch est en conflit, et c'est à vous de résoudre le chevauchement.

<!-- section: hotpatch | objectives: 3.2.3 -->
## Hotpatch

Les mises à jour hotpatch corrigent en mémoire le code en cours d'exécution : le correctif de sécurité est effectif sans redémarrage.

| Mois | Mise à jour | Redémarrage |
| --- | --- | --- |
| Janvier, avril, juillet, octobre | Référence (baseline), mise à jour cumulative | Oui |
| Les huit autres mois | Hotpatch | Non |

Prérequis : Windows 11 24H2 ou ultérieur, une licence éligible (par exemple Windows Enterprise E3 ou E5, Microsoft 365 F3, Business Premium), la **sécurité basée sur la virtualisation (VBS)** activée, et la dernière mise à jour de référence installée. Les appareils Arm64 doivent aussi désactiver les binaires CHPE.

Hotpatch est activé par défaut pour les appareils éligibles. Deux réglages existent :

- Le paramètre du locataire, pour les appareils sans stratégie de mise à jour qualité.
- **When available, apply without restarting the device ("hotpatch")**, dans une stratégie de mise à jour qualité. Il l'emporte sur le paramètre du locataire.

Un appareil non éligible n'est pas laissé sans protection : il reçoit la mise à jour cumulative normale et redémarre. Hotpatch ne change ni les reports ni les échéances des anneaux. Pour annuler un hotpatch, désinstallez-le, puis installez la mise à jour cumulative standard : le retour arrière automatique n'existe pas.

> **Conseil d'examen.** Hotpatch ramène les redémarrages à quatre par an ; il ne les supprime pas. Si des appareils redémarrent chaque mois, vérifiez VBS, la version de Windows, la licence et la dernière mise à jour de référence.

<!-- section: apple-updates | objectives: 3.2.4 -->
## Mises à jour iOS/iPadOS et macOS

Utilisez le **catalogue de paramètres**, catégorie **Declarative Device Management (DDM)**, la gestion déclarative des appareils. Elle demande iOS/iPadOS 17 ou macOS 14 et ultérieur. Les anciennes stratégies de mise à jour MDM sont dépréciées, et Apple a retiré leurs commandes dans la version 27.

| Besoin | Paramètres |
| --- | --- |
| Installer une version précise avant une date | **Software Update** : version cible du système, date et heure cibles |
| Toujours installer la dernière version quelques jours après sa sortie | **Software Update Enforce Latest** : délai en jours, heure d'installation |
| Masquer les nouvelles versions un certain temps, régler les téléchargements automatiques, limiter qui peut installer | **Software Update Settings** |

L'heure cible est l'heure **locale** de l'appareil. Les utilisateurs sont avertis et peuvent installer plus tôt ; à l'échéance, l'appareil installe la mise à jour. S'il était éteint, il l'installe peu après son redémarrage.

> **Piège d'examen.** *Succeeded* sur cette stratégie signifie que l'appareil a reçu la déclaration, pas qu'il a installé la mise à jour. Vérifiez la version du système dans les rapports de mise à jour Apple.

Quand des appareils dépassent la version cible, l'ancienne stratégie signale une erreur, car elle demande désormais une rétrogradation. Retirez-la ou augmentez la version.

<!-- section: android-updates | objectives: 3.2.5 -->
## Mises à jour Android

Pour les appareils entièrement gérés, dédiés et appartenant à l'entreprise avec profil professionnel, créez un profil **Device restrictions** et réglez **System update** (catégorie General) :

| Valeur | Comportement |
| --- | --- |
| Device default | Celui du fabricant |
| Automatic | Installe sans interaction de l'utilisateur |
| Postponed | Attend 30 jours, puis invite l'utilisateur |
| Maintenance window | Installe pendant un créneau quotidien ; adapté aux kiosques |

Les **périodes de gel** (freeze periods) bloquent les mises à jour système à des dates choisies, par exemple pendant les ventes de fin d'année.

Ces paramètres ne permettent pas de choisir une version de microprogramme. Pour cela, utilisez le **FOTA** (firmware over-the-air), par un service du fabricant :

| Appareils | Solution |
| --- | --- |
| Zebra | Zebra LifeGuard Over-the-Air, connecteur dans **Tenant administration** > **Connectors and tokens** > **Firmware over-the-air update** |
| Samsung | Samsung Knox E-FOTA, avec sa propre licence |

Zebra LifeGuard prend en charge les appareils entièrement gérés et dédiés et demande Intune Plan 2 ou un abonnement équivalent. Les deux solutions exigent que les applications du fabricant soient déployées comme **Required** et que le connecteur soit configuré avant le premier déploiement.

> **Piège d'examen.** Sur un profil professionnel personnel, Intune ne peut pas contrôler les mises à jour système. Exigez plutôt une version minimale du système ou un niveau de correctif de sécurité dans une stratégie de conformité.

<!-- section: delivery-optimization | objectives: 3.2.6 -->
## Optimisation de la distribution (Delivery Optimization)

L'optimisation de la distribution permet aux appareils Windows de partager entre eux le contenu téléchargé : mises à jour Windows, applications du Store, applications Win32 d'Intune et Microsoft 365 Apps. Dans Intune, configurez-la avec le modèle **Delivery Optimization** ou le catalogue de paramètres, pas avec l'anneau de mise à jour.

| Mode de téléchargement | Pairs |
| --- | --- |
| HTTP Only (0) | Aucun |
| LAN (1), par défaut | Appareils derrière la même adresse IP publique ; sur Windows 11, seulement ceux du même sous-réseau par défaut |
| Group (2) | Appareils du même groupe : site AD, domaine, locataire Entra ou GUID choisi |
| Internet (3) | Tout appareil sur internet |
| Simple (99) | Aucun, sans le service cloud, pour les réseaux fermés |
| Bypass (100) | Déprécié dans Windows 11 : ne l'utilisez pas |

| Situation | Paramètre |
| --- | --- |
| Plusieurs agences partagent une même sortie internet | Mode Group, avec le site AD comme source de l'ID de groupe, ou pairs limités au sous-réseau |
| Aucun échange de pair à pair | HTTP Only |
| Les téléchargements saturent la liaison pendant les heures de bureau | Limites de bande passante selon les heures d'ouverture |
| Mettre le contenu en cache sur un serveur local | Microsoft Connected Cache, nom d'hôte du serveur de cache |

Par défaut, le contenu reste trois jours dans le cache, les fichiers de moins de 50 Mo ne sont pas partagés, et les appareils connectés à un VPN ne partagent pas. La [référence des paramètres](https://learn.microsoft.com/en-us/windows/deployment/do/waas-delivery-optimization-reference) donne toutes les valeurs par défaut.

```powershell
# Bytes from peers, from HTTP and from the cache server for current jobs
Get-DeliveryOptimizationStatus
# Overall performance summary of the device
Get-DeliveryOptimizationPerfSnap
```

<!-- section: monitoring | objectives: 3.2.7 -->
## Surveiller les mises à jour

| Question | Où regarder |
| --- | --- |
| Les paramètres de l'anneau sont-ils appliqués ? | L'anneau > état par appareil et par paramètre |
| Où en est chaque appareil dans le passage à 25H2 ? | **Reports** > **Windows updates** > Windows Feature Update Report |
| Pourquoi une mise à jour des fonctionnalités a-t-elle échoué ? | **Devices** > **Monitor** > Feature update failures |
| Quelle mise à jour qualité exécute chaque appareil ? | Windows Update Distribution Report |
| Quels appareils ont reçu un hotpatch ? | **Reports** > **Windows quality updates** > Hotpatch quality updates report |
| Quels iPhone et Mac ont échoué ? | **Devices** > **Monitor** > Apple software update failures |

Le rapport sur les mises à jour des fonctionnalités combine les données du service de mise à jour et celles des appareils. Pour la partie appareil, activez l'utilisation des données de diagnostic Windows, désactivée par défaut (**Tenant administration** > **Connectors and tokens** > **Windows data**). Sans elle, le rapport est incomplet.

> **Piège d'examen.** *Succeeded* sur un anneau signifie que les paramètres sont appliqués, pas que les mises à jour sont installées. Pour les mises à jour installées, utilisez les rapports de mise à jour.

Une conservation de protection (safeguard hold) explique aussi une offre absente : Microsoft retient une mise à jour des fonctionnalités pour les appareils qui ont un problème de compatibilité connu. Corrigez le pilote ou l'application plutôt que de forcer la mise à jour.

<!-- section: key-points -->
## Points clés

- Anneau = reports, échéances, redémarrages. Stratégie de fonctionnalités = une version de Windows. Stratégie accélérée = un correctif urgent. Stratégie de pilotes = approbation des pilotes.
- Une pause dure 35 jours ; une stratégie de mise à jour des fonctionnalités retient une version jusqu'à ce que vous la changiez.
- Avec une stratégie de mise à jour des fonctionnalités, mettez le report de l'anneau à 0.
- Groupes Autopatch : groupes d'appareils, anneaux Test et Last toujours présents, 15 anneaux au maximum.
- Hotpatch : Windows 11 24H2, VBS, licence éligible, et toujours quatre redémarrages par an.
- Apple : catalogue de paramètres et DDM ; Android : paramètre System update, ou FOTA pour un microprogramme précis.
- Optimisation de la distribution : LAN par défaut, Group pour suivre les sites, HTTP Only pour ne rien partager.
