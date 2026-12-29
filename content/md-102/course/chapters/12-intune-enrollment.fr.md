L'inscription (enrollment) place un appareil sous la gestion d'Intune : à partir de là, il reçoit des stratégies, des applications et des actions à distance, et rapporte sa conformité. La méthode dépend de la plateforme et du propriétaire de l'appareil. Ce chapitre commence par les paramètres du locataire (restrictions, limites, gestionnaires d'inscription), puis présente l'inscription automatique de Windows, les appareils Apple personnels et d'entreprise, les quatre modèles Android Enterprise et les deux intégrations « sans contact » pour Android.

<!-- section: enrollment-settings | objectives: 1.2.1 -->
## Paramètres d'inscription du locataire

Les utilisateurs ont besoin d'une licence Intune pour inscrire un appareil. Toutes les plateformes sont autorisées par défaut, sauf Windows Server. Les paramètres ci-dessous se trouvent dans le centre d'administration Microsoft Intune, pour la plupart sous **Devices > Enrollment**.

| Paramètre | Ce qu'il fait | Limites |
| --- | --- | --- |
| Restriction de plateforme d'appareil (device platform restriction) | Bloque une plateforme, une plage de versions du système, un fabricant (Android uniquement) ou les appareils personnels | 25 stratégies au plus. Pour iOS/iPadOS et Android, les limites de version ne fonctionnent qu'avec l'inscription par le Portail d'entreprise |
| Restriction de limite d'appareils (device limit restriction) | Fixe combien d'appareils un utilisateur peut inscrire, de 1 à 15 | 25 stratégies au plus |
| Identificateurs d'entreprise (corporate device identifiers) | Un fichier CSV de numéros de série, d'IMEI ou, pour Windows, de fabricant, modèle et numéro de série ; marque les appareils comme appartenant à l'entreprise lors de l'inscription | 5 000 lignes ou 5 Mo, un seul type d'identificateur par fichier |
| Gestionnaire d'inscription d'appareils (device enrollment manager, DEM) | Un compte non administrateur qui peut inscrire jusqu'à 1 000 appareils | 150 comptes par locataire ; pas d'ADE, pas d'Android entièrement géré |
| Conditions générales (terms and conditions) | Texte que l'utilisateur accepte dans le Portail d'entreprise avant l'inscription | Pour des rappels ou une acceptation par appareil, utilisez les conditions d'utilisation Microsoft Entra |
| Catégories d'appareils (device categories) | L'utilisateur ou l'administrateur choisit une catégorie, utilisable dans la règle dynamique `device.deviceCategory` | |
| Notifications d'inscription (enrollment notifications) | E-mail ou notification push à l'utilisateur après une inscription | Pas pour les inscriptions sans utilisateur |

**Comment les restrictions s'appliquent.** Chaque utilisateur ne reçoit qu'une restriction de chaque type : celle qui lui est affectée avec la priorité la plus élevée (1 est la plus élevée). La restriction par défaut s'applique à tous les autres. Les inscriptions sans utilisateur, comme le mode de déploiement automatique d'Autopilot, l'inscription en bloc, l'ADE sans affinité utilisateur et l'Android dédié, suivent toujours la restriction **par défaut**, comme la cogestion. Une modification ne concerne que les inscriptions suivantes, jamais les appareils déjà inscrits.

> **Piège d'examen.** Entra ID et Intune limitent tous deux le nombre d'appareils par utilisateur, et la limite la plus basse l'emporte. Limite Entra 20 et limite Intune 2 : l'utilisateur inscrit 2 appareils. Mais la limite Intune ne s'applique pas aux comptes DEM, à Autopilot, à la cogestion, à l'inscription par stratégie de groupe ni à la jointure Microsoft Entra avec inscription automatique.

Pour exiger l'authentification multifacteur pendant l'inscription, créez une stratégie d'accès conditionnel qui cible l'application cloud **Microsoft Intune Enrollment** et réglez la fréquence de connexion sur « à chaque fois ». Il faut Entra ID P1.

<!-- section: windows-automatic | objectives: 1.2.2 -->
## Inscription automatique pour Windows

L'inscription automatique lie l'inscription à une connexion : dès qu'un utilisateur joint un appareil d'entreprise à Entra ID, ou ajoute un compte professionnel sur un appareil personnel, l'appareil est inscrit. Elle demande Entra ID P1 ou P2 et une licence Intune.

Configurez-la sous **Devices > Enrollment > Windows > Automatic Enrollment** :

| Paramètre | Valeur |
| --- | --- |
| MDM user scope (étendue utilisateur MDM) | None, Some (groupes sélectionnés) ou All |
| URL MDM | Gardez les valeurs par défaut |
| Windows Information Protection (WIP) user scope | None |

La seconde étendue est le reste d'un produit retiré, avec un effet de bord : si un utilisateur est dans les deux étendues et ajoute un compte professionnel sur un appareil **personnel**, l'étendue WIP l'emporte et l'appareil n'est pas inscrit. Sur un appareil d'entreprise, c'est l'étendue MDM qui l'emporte.

| Situation | Méthode d'inscription |
| --- | --- |
| Appareil d'entreprise neuf ou réinitialisé, joint à Entra | Inscription automatique pendant l'OOBE, ou Windows Autopilot |
| Ordinateurs joints de façon hybride, sans action de l'utilisateur | Stratégie de groupe |
| Ordinateurs gérés par Configuration Manager | Cogestion |
| Beaucoup d'appareils d'entreprise neufs, sans utilisateur | Package d'approvisionnement créé dans Windows Configuration Designer (inscription en bloc) |
| Appareil personnel | Ajout du compte professionnel dans Paramètres ou dans le Portail d'entreprise |

Pour les ordinateurs **joints de façon hybride**, activez ce paramètre de stratégie de groupe : **Computer Configuration > Administrative Templates > Windows Components > MDM > Enable automatic MDM enrollment using default Microsoft Entra credentials**. Il crée une tâche planifiée sous `Microsoft\Windows\EnterpriseMgmt`. L'utilisateur doit être dans l'étendue utilisateur MDM, avoir une licence et un nom d'utilisateur principal (UPN) dans un domaine vérifié.

Un **package d'approvisionnement** contient un jeton en bloc, valable 90 jours au plus. Le jeton crée un compte nommé `package_{GUID}`, qui doit pouvoir joindre des appareils et être exclu des stratégies d'accès conditionnel qui exigent l'authentification multifacteur.

**Bloquer les appareils Windows personnels** dans une restriction de plateforme laisse passer les méthodes qu'Intune considère comme professionnelles : Autopilot, stratégie de groupe, cogestion, compte DEM et package d'approvisionnement. Cela bloque une simple jointure Entra depuis l'OOBE ou les Paramètres, la préparation des appareils Autopilot (device preparation), le Portail d'entreprise et un compte professionnel ajouté dans une application. Pour laisser entrer ces appareils, chargez leurs identificateurs d'entreprise Windows.

| Erreur | Signification |
| --- | --- |
| `0x80180014` | L'inscription MDM de Windows est bloquée pour cet utilisateur : vérifiez la restriction de plateforme |
| `0x8018002b` | Inscription par stratégie de groupe : l'étendue utilisateur MDM est sur None, ou l'UPN utilise un domaine non vérifié |
| `8018000a` | L'appareil est déjà inscrit ou joint par un autre utilisateur |
| « This account is not allowed on this phone » | L'utilisateur n'a pas de licence Intune |

<!-- section: apple-personal | objectives: 1.2.3 -->
## Appareils Apple personnels

Rien de ce qui est Apple ne fonctionne dans Intune sans le **certificat push Apple MDM**. Téléchargez la demande de signature depuis Intune, créez le certificat dans l'Apple Push Certificates Portal, chargez le fichier `.pem`. Il est valable 365 jours, avec une période de grâce de 30 jours.

> **Piège d'examen.** **Renouvelez** le certificat push avec le même identifiant Apple. Si vous en créez un nouveau à la place, tous les appareils Apple doivent s'inscrire de nouveau. C'est pourquoi l'identifiant Apple doit appartenir à l'entreprise, pas à un employé.

| Méthode | Plateforme | Caractéristiques |
| --- | --- | --- |
| Inscription des utilisateurs pilotée par le compte (account-driven user enrollment) | iOS/iPadOS 15 ou ultérieur | L'utilisateur se connecte dans l'application Réglages avec un identifiant Apple géré (Managed Apple ID) ; les données professionnelles vont sur un volume séparé. La plus respectueuse de la vie privée |
| Inscription d'appareil basée sur le web (web-based device enrollment) | iOS/iPadOS 15 ou ultérieur | Commence dans Safari, sans Portail d'entreprise ; recommandée pour l'inscription d'appareil |
| Inscription d'appareil avec le Portail d'entreprise | iOS/iPadOS | Même contrôle sur l'appareil, lancée depuis l'application |
| Inscription d'appareil | macOS | L'utilisateur installe le Portail d'entreprise et approuve le profil de gestion |

L'inscription des utilisateurs avec le Portail d'entreprise est dépréciée pour les nouvelles inscriptions. Pour iOS/iPadOS, choisissez la méthode dans un **profil de type d'inscription** (**Devices > Enrollment > Apple > Enrollment types**), affecté à des groupes d'utilisateurs et appliqué par priorité.

L'**inscription juste-à-temps** (just-in-time registration) inscrit un iPhone ou un iPad dans Entra ID à la première connexion à une application professionnelle, sans Portail d'entreprise. Il faut Microsoft Authenticator, affectée en Required, et un profil **Device features** avec l'extension d'authentification unique Microsoft Entra ID.

**Ce que l'inscription des utilisateurs abandonne.** L'appareil n'est pas supervisé ; Intune ne peut lire ni le numéro de série, ni l'IMEI, ni la liste complète des applications. Les actions à distance se limitent à mettre hors service, supprimer, verrouiller à distance et synchroniser : pas d'effacement ni de réinitialisation du code secret. Le VPN fonctionne par application uniquement, et les applications Apple achetées en volume demandent des licences utilisateur.

L'inscription pilotée par le compte a besoin de la **découverte de service** (service discovery) : un fichier JSON sur le serveur web du domaine utilisé dans les noms de connexion, à l'adresse `https://contoso.com/.well-known/com.apple.remotemanagement`, servi en `application/json`.

```json
{
  "Servers": [
    {
      "Version": "mdm-byod",
      "BaseURL": "https://manage.microsoft.com/EnrollmentServer/PostReportDeviceInfoForUEV2?aadTenantId=YourAADTenantID"
    }
  ]
}
```

<!-- section: apple-corporate | objectives: 1.2.5 -->
## Appareils Apple d'entreprise avec Apple Business Manager

L'**inscription automatisée des appareils** (Automated Device Enrollment, ADE) inscrit les iPhone, iPad et Mac de l'entreprise au premier démarrage, sans intervention de l'équipe informatique. Les appareils doivent être connus d'Apple Business Manager, que la documentation d'Intune appelle désormais **Apple Business**, ou d'Apple School Manager. L'ordre compte :

1. Vérifiez que le certificat push Apple MDM est actif.
2. Dans Intune, ajoutez un jeton de programme d'inscription (enrollment program token) et téléchargez la clé publique (`.pem`).
3. Dans Apple Business, ajoutez un serveur MDM, chargez la clé publique, téléchargez le **jeton de serveur** (`.p7m`).
4. Dans Apple Business, affectez les appareils à ce serveur MDM.
5. Dans Intune, saisissez l'identifiant Apple et chargez le jeton.
6. Créez une stratégie d'inscription (profil) et affectez-la aux appareils, ou définissez-la comme stratégie par défaut du jeton.
7. Synchronisez, puis distribuez les appareils.

Une stratégie doit être affectée **avant** qu'un appareil soit allumé ; sinon l'inscription échoue. Le jeton se renouvelle chaque année. Un appareil déjà utilisé doit d'abord être effacé, et changer la stratégie plus tard demande un nouveau rétablissement des paramètres d'usine.

| Paramètre de la stratégie d'inscription | Usage |
| --- | --- |
| Affinité utilisateur (user affinity) | Avec : un appareil pour une personne. Sans : appareil partagé ou kiosque ; le Portail d'entreprise n'est pas utilisable. Mode partagé Microsoft Entra : personnel de terrain qui ouvre et ferme des sessions |
| Méthode d'authentification | Assistant Installation avec authentification moderne (Setup Assistant with modern authentication, recommandé) ou Portail d'entreprise. La méthode héritée a pris fin en octobre 2026 |
| Supervisé (Supervised) | Débloque les restrictions les plus strictes ; automatique avec l'ADE à partir d'iOS/iPadOS 13 |
| Inscription verrouillée (Locked enrollment) | L'utilisateur ne peut pas retirer le profil de gestion |
| iPad partagé (Shared iPad) | Plusieurs utilisateurs avec des espaces séparés ; demande l'absence d'affinité utilisateur et la supervision |
| Await final configuration | Garde l'utilisateur dans l'Assistant Installation jusqu'à l'installation des stratégies de configuration essentielles ; n'attend pas les applications |

**Apple Configurator** est l'alternative pour les appareils absents d'Apple Business : il demande un accès physique à chaque appareil.

> **Piège d'examen.** Deux renouvellements annuels, deux objets. Le **certificat push** est nécessaire pour gérer tous les appareils Apple, y compris les appareils personnels. Le **jeton ADE** ne sert qu'à faire entrer dans Intune les appareils d'entreprise venant d'Apple Business : « les iPhone personnels ne peuvent pas s'inscrire » ne se résout jamais en renouvelant le jeton ADE.

<!-- section: android-profiles | objectives: 1.2.4 -->
## Profils d'inscription Android Enterprise

Connectez d'abord le locataire à **Google Play géré** (Intune Administrator). La déconnexion désinscrit les appareils Android Enterprise : mettez-les d'abord hors service.

| Modèle | Propriétaire et usage | Affinité utilisateur | Paramètres d'usine pour inscrire |
| --- | --- | --- | --- |
| Appareil personnel avec un profil professionnel (work profile) | L'employé ; applications professionnelles dans un conteneur séparé | Oui | Non |
| Appartenant à l'entreprise avec un profil professionnel (COPE) | L'entreprise ; une personne, usage professionnel et personnel | Oui | Oui |
| Entièrement géré (fully managed, COBO) | L'entreprise ; une personne, usage professionnel seulement | Oui | Oui |
| Dédié (dedicated, COSU) | L'entreprise ; kiosque, scanner, appareil partagé | Non | Oui |

Les appareils sans services Google s'inscrivent par les options distinctes d'Android Open Source Project (AOSP). L'administrateur d'appareil Android (device administrator) a pris fin sur les appareils dotés des services Google : bloquez-le dans la restriction de plateforme.

Les profils se créent sous **Devices > Enrollment > Android**. Chacun produit un **jeton**, affiché sous forme de chaîne et de code QR :

- **Entièrement géré** : un profil et un jeton par défaut existent déjà.
- **COPE et dédié** : créez un profil. Un jeton d'appareil dédié a une date d'expiration, jusqu'à 65 ans plus tard.
- Un jeton **intermédiaire** (staging), pour les appareils COPE et entièrement gérés, permet à un tiers de préparer l'appareil avant que l'utilisateur se connecte. Jusque-là, seules les stratégies et applications affectées à tous les appareils avec un **filtre d'affectation** atteignent l'appareil ; les groupes fonctionnent ensuite.
- Révoquer ou remplacer un jeton bloque seulement les nouvelles inscriptions ; les appareils déjà inscrits ne sont pas touchés.

| Façon de saisir le jeton | Remarque |
| --- | --- |
| Code QR | Touchez plusieurs fois le premier écran pour ouvrir le lecteur |
| Saisie du jeton | Saisissez `afw#setup` à l'invite de connexion Google ; pas pour COPE sur Android 11 ou ultérieur |
| NFC | Pas pour COPE sur Android 11 ou ultérieur |
| Zero-touch, Knox Mobile Enrollment | Aucune action de l'utilisateur, voir la section suivante |

Pour cibler des appareils par profil, utilisez `device.enrollmentProfileName` dans un groupe dynamique. Pour les applications et les stratégies nécessaires dès les premières minutes, utilisez le **regroupement au moment de l'inscription (enrollment time grouping)** : le profil ajoute l'appareil à un groupe de sécurité **statique** lors de l'inscription. Le groupe doit avoir **Intune Provisioning Client** pour propriétaire. Cette fonctionnalité existe aussi pour l'ADE et pour la préparation des appareils Autopilot, mais pas avec un jeton intermédiaire (staging).

L'**inscription web** (web enrollment) est la méthode actuelle des profils professionnels personnels : l'utilisateur commence dans un navigateur, sans Portail d'entreprise. C'est la valeur par défaut des nouveaux locataires. Dans un locataire plus ancien, vous l'activez pour tous les utilisateurs à la fois, sans retour possible.

**Restrictions et échecs.** Comme la vérification de la propriété n'est pas fiable pour les profils professionnels personnels sur les versions récentes d'Android, limitez-les par une restriction de plateforme affectée à des groupes plutôt que par la valeur « Personally owned: Block ».

| Symptôme | Première vérification |
| --- | --- |
| Limite d'appareils atteinte | Limite d'appareils Intune, nombre maximal d'appareils Entra |
| Le profil professionnel ne peut pas être créé | Un profil professionnel existe déjà sur l'appareil, ou le modèle ne le prend pas en charge |
| L'inscription s'arrête avant la fin | L'appareil doit être chiffré ; la date et l'heure doivent être justes ; ne le redémarrez pas pendant la configuration |
| Connexion bloquée pendant une inscription d'entreprise | Une stratégie d'accès conditionnel qui exige un appareil conforme dans les navigateurs : excluez l'application **Microsoft Intune** |
| Plusieurs utilisateurs touchés | **Troubleshooting + support** et le rapport sur les inscriptions utilisateur incomplètes |

<!-- section: android-zero-touch | objectives: 1.2.6 -->
## Knox Mobile Enrollment et Google zero-touch

Les deux services inscrivent des appareils Android d'entreprise dès leur mise en route. Ils changent la façon dont le jeton arrive sur l'appareil, pas le modèle de gestion : il vous faut toujours un profil d'inscription Intune.

| | Samsung Knox Mobile Enrollment | Google zero-touch enrollment |
| --- | --- | --- |
| Appareils | Appareils Samsung Knox | Appareils de toute marque achetés chez un revendeur zero-touch agréé |
| Où configurer | Knox Admin Portal | Portail zero-touch, ou liaison depuis Intune |
| Ajout des appareils | Par le revendeur, ou avec la Knox Deployment App | Par le revendeur |
| Modèles Intune | Entièrement géré, dédié, COPE | Entièrement géré, dédié, COPE |

Pour Knox, créez un profil avec Microsoft Intune comme EMM et collez le jeton dans les données JSON personnalisées :

```json
{ "com.google.android.apps.work.clouddpc.EXTRA_ENROLLMENT_TOKEN": "YourEnrollmentToken" }
```

Pour zero-touch, il y a deux voies :

- **Lier le compte zero-touch depuis Intune.** C'est simple, mais Intune crée une configuration par défaut qui utilise le jeton **entièrement géré** et remplace la configuration par défaut du portail.
- **Créer la configuration dans le portail zero-touch.** Choisissez Microsoft Intune comme contrôleur de stratégie d'appareil (DPC) et collez les « DPC extras » JSON qui contiennent votre jeton. C'est la voie pour les appareils dédiés et COPE.

> **Piège d'examen.** Northwind lie son compte zero-touch dans Intune, et ses scanners d'entrepôt arrivent comme des appareils entièrement gérés qui réclament un utilisateur. La liaison n'est pas cassée : pour des appareils dédiés, ne liez pas le compte et créez la configuration dans le portail zero-touch avec le jeton dédié.

<!-- section: key-points -->
## Points clés

- Restrictions : une par type et par utilisateur, la priorité la plus élevée l'emporte ; les inscriptions sans utilisateur suivent toujours celle par défaut.
- Windows : étendue utilisateur MDM pour les appareils joints, stratégie de groupe pour les appareils hybrides, package d'approvisionnement pour l'inscription en bloc ; laissez l'étendue WIP sur None.
- Bloquer les appareils Windows personnels laisse fonctionner Autopilot, la stratégie de groupe, la cogestion, DEM et les packages.
- Apple : le certificat push d'abord, renouvelé chaque année avec le même identifiant Apple ; le jeton ADE aussi se renouvelle chaque année.
- iPhone personnel : inscription pilotée par le compte pour la vie privée, inscription d'appareil basée sur le web pour plus de contrôle. iPhone d'entreprise : ADE.
- Android : profil professionnel pour le BYOD, COPE pour l'usage mixte, entièrement géré pour l'usage professionnel seul, dédié pour les kiosques ; tout modèle d'entreprise demande un appareil réinitialisé.
- Knox est réservé à Samsung, zero-touch aux appareils d'un revendeur agréé ; lier zero-touch dans Intune signifie entièrement géré par défaut.
