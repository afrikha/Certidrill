Un profil de configuration (Microsoft dit aussi *stratégie*) transforme une décision, comme « le stockage USB est bloqué » ou « ce réseau Wi-Fi est préconfiguré », en paramètres sur un appareil. Les questions d'examen demandent le bon **type de profil** pour chaque plateforme, puis le bon **ciblage**. Ce chapitre parcourt Windows, Android, Apple et les appareils spécialisés, et se termine par les filtres d'affectation et le regroupement au moment de l'inscription.

<!-- section: profile-types | objectives: 2.2.1, 2.2.2, 2.2.3, 2.2.4 -->
## Choisir un type de profil

Créez tous les profils dans **Appareils > Gérer les appareils > Configuration > Créer > Nouvelle stratégie**, avec au moins le rôle intégré **Policy and Profile Manager**. Vous choisissez ensuite une plateforme et l'un de ces types :

| Type de profil | À utiliser pour | Plateformes |
| --- | --- | --- |
| Catalogue de paramètres (settings catalog) | La plupart des nouvelles stratégies ; chaque paramètre est choisi un par un | Windows, macOS, iOS/iPadOS, tvOS, visionOS, Android Enterprise appartenant à l'entreprise, AOSP |
| Modèles (templates) | Un groupe de paramètres tout prêt : certificats, VPN, Wi-Fi, e-mail, kiosque, Domain Join, microprogramme (DFCI) | Selon le modèle |
| Profil personnalisé (custom) | Un paramètre qu'Intune n'expose pas | OMA-URI sur Windows ; fichier de configuration importé sur Apple |

Cherchez d'abord un paramètre dans le catalogue de paramètres, ensuite dans un modèle, et n'écrivez un profil personnalisé qu'en dernier recours.

Dans le catalogue de paramètres, un paramètre ajouté est imposé. Si vous le retirez de la stratégie, il devient *Non configuré* : Intune cesse de le gérer. Cela ne rétablit pas toujours l'ancienne valeur : sur Windows, chaque fournisseur de services de configuration (CSP) décide de ce qui se passe quand une stratégie est retirée.

**Quand les profils se contredisent.** Deux profils de configuration qui donnent des valeurs différentes au même paramètre produisent un **Conflit** dans les rapports, et c'est à vous de le résoudre. Les bases de référence de sécurité, les stratégies de sécurité des points de terminaison et les paramètres de stratégie de groupe migrés comptent aussi. Si une stratégie de conformité vérifie le même paramètre, c'est la valeur de conformité qui l'emporte.

**Quand les appareils appliquent les profils.** Une nouvelle affectation envoie une notification aux appareils en ligne. Sans notification, un appareil se synchronise environ toutes les huit heures (environ toutes les heures pour un Mac), et bien plus souvent pendant les deux heures qui suivent son inscription.

> **Piège d'examen.** Les profils personnalisés ne sont pas un endroit sûr pour des mots de passe et des clés. Un administrateur qui a accès en lecture aux configurations d'appareil peut récupérer leur contenu. Utilisez les modèles intégrés Wi-Fi, VPN et certificats.

<!-- section: windows-profiles | objectives: 2.2.1 -->
## Windows : fichiers ADMX et analytique des stratégies de groupe

Le catalogue de paramètres contient déjà les modèles d'administration de Windows, d'Office, de Microsoft Edge et de OneDrive. Pour le produit d'un autre éditeur, importez ses fichiers ADMX, une fonctionnalité encore en **préversion**.

1. Dans **Configuration > Importer ADMX**, chargez le fichier ADMX et son fichier de langue ADML.
2. Chargez d'abord ses fichiers parents s'il dépend d'autres fichiers : `mozilla.admx` avant `firefox.admx`.
3. Attendez l'état **Disponible** (Available).
4. Créez un profil avec **Modèles > Imported Administrative templates (Preview)**, configurez-le et affectez-le.

| Limite | Valeur |
| --- | --- |
| Fichiers importés | 20 fichiers ADMX par locataire, 1 Mo chacun |
| Langue | Un ADML par ADMX, `en-us` uniquement |
| Non pris en charge | Paramètres de type zone de liste modifiable (combo box) |
| Mise à jour d'un fichier | Supprimer ses profils et l'ADMX, puis réimporter |

Une erreur `NamespaceMissing` signifie qu'un fichier parent n'a pas été chargé, souvent `Windows.admx`.

L'**analytique des stratégies de groupe** (Group Policy analytics) répond à la question « lesquels de nos paramètres de stratégie de groupe peuvent passer dans Intune ? » :

1. Dans la console de gestion des stratégies de groupe, ouvrez l'objet GPO et choisissez **Enregistrer le rapport** au format **XML** (moins de 4 Mo).
2. Importez-le dans **Appareils > Gérer les appareils > Analytique des stratégies de groupe**.
3. Lisez le pourcentage de **prise en charge MDM**, puis le détail de chaque paramètre et le CSP correspondant.
4. Sélectionnez **Migrer** pour créer une stratégie du catalogue de paramètres à partir des paramètres pris en charge, puis affectez-la.

Le rapport de **Rapports > Gestion des appareils > Analytique des stratégies de groupe** classe les paramètres en prêts pour la migration, non pris en charge et déconseillés. Les règles AppLocker et de pare-feu ne migrent pas ainsi : recréez-les dans la sécurité des points de terminaison.

> **Piège d'examen.** Importer un GPO ne change rien sur les appareils. Seule la stratégie migrée, une fois affectée, applique des paramètres. Retirez ensuite le lien du GPO d'origine pour les appareils en jointure hybride, sinon deux sources gèrent les mêmes paramètres.

Quelques cas Windows reviennent souvent :

| Besoin | Profil |
| --- | --- |
| Bloquer la caméra dans le microprogramme | Device Firmware Configuration Interface (DFCI), affecté à des appareils |
| Verrouiller un PC Windows 11 sur une application | Modèle Kiosque, application unique |
| Kiosque avec plusieurs applications sur Windows 11 | Pas le modèle Kiosque : un profil OMA-URI personnalisé |
| Paramètre CSP absent du catalogue | Profil personnalisé avec OMA-URI, type de données et valeur |
| Limiter un profil à une édition ou à une plage de versions | Règle d'applicabilité dans le profil |

<!-- section: android-profiles | objectives: 2.2.2 -->
## Android

Le type d'inscription décide de ce que vous pouvez contrôler.

| Type d'inscription | Ce que les profils contrôlent |
| --- | --- |
| Appareil personnel avec profil professionnel | Le profil professionnel, et quelques règles de mot de passe de l'appareil |
| Appareil d'entreprise avec profil professionnel (COPE) | Le profil professionnel, plus certains paramètres de tout l'appareil |
| Entièrement géré (COBO) | Tout l'appareil |
| Dédié (COSU) | Tout l'appareil, sans utilisateur ; scénarios de kiosque |

Le catalogue de paramètres couvre les trois types d'entreprise et AOSP. Pour les appareils personnels, utilisez le modèle **Restrictions d'appareil** (Device restrictions) pour le profil professionnel.

Pour construire un **kiosque**, ouvrez les paramètres *Expérience de l'appareil* (Device experience) et choisissez :

- **Application unique** : l'appareil lance une application et y reste. L'application doit être ajoutée à Intune et affectée au groupe d'appareils. Sur les appareils entièrement gérés, seul Managed Home Screen peut jouer ce rôle.
- **Plusieurs applications** : les utilisateurs voient un lanceur, l'application **Managed Home Screen**, avec seulement les applications approuvées. Managed Home Screen et chaque application affichée doivent aussi être ajoutées et affectées.

> **Piège d'examen.** Citer une application dans le profil de kiosque ne l'installe pas. Sans affectation de l'application aux mêmes appareils, elle manque sur l'écran d'accueil.

L'administrateur d'appareil Android (device administrator) n'est plus disponible sur les appareils avec Google Mobile Services. Une réponse qui s'appuie dessus est fausse pour un téléphone acheté aujourd'hui. Pour les fonctions propres au fabricant, utilisez OEMConfig, décrit plus bas.

<!-- section: ios-profiles | objectives: 2.2.3 -->
## iOS et iPadOS

| Besoin | Où |
| --- | --- |
| Restrictions, code secret, mise à jour logicielle | Catalogue de paramètres ; la gestion déclarative des appareils d'Apple (DDM) y a sa propre catégorie |
| Disposition de l'écran d'accueil, message de l'écran de verrouillage, filtre de contenu web, extension d'authentification unique | Modèle **Fonctionnalités de l'appareil** (Device features) ou catalogue de paramètres |
| Wi-Fi, VPN, e-mail, certificats | Leurs modèles, toujours recommandés par Microsoft |
| Tout le reste | Profil personnalisé : un fichier exporté d'Apple Configurator, de moins de 1 Mo |

La **supervision** est la condition cachée de beaucoup de questions iOS. Plusieurs restrictions, dont le fond d'écran, ne s'appliquent qu'aux appareils supervisés, et un appareil d'entreprise est normalement supervisé grâce à l'inscription automatisée des appareils (Automated Device Enrollment). Un iPhone personnel inscrit par son utilisateur n'est pas supervisé : le paramètre ne s'applique donc jamais.

Le Wi-Fi avec certificat demande trois profils affectés au même groupe : le certificat racine approuvé, le certificat SCEP ou PKCS, puis le profil Wi-Fi qui fait référence aux deux.

Dans un profil personnalisé, des jetons comme `{{serialnumber}}` insèrent des valeurs de l'appareil. Ils sont sensibles à la casse et Intune ne les vérifie pas.

> **Conseil d'examen.** Intune livre un profil Apple personnalisé sans le lire. Si deux profils personnalisés se contredisent, aucun conflit n'est évalué, et la valeur appliquée est imprévisible.

<!-- section: macos-profiles | objectives: 2.2.4 -->
## macOS

Les anciens modèles *Endpoint protection* et *Extensions* n'acceptent plus de nouvelles stratégies. Utilisez le catalogue de paramètres :

| Besoin sur un Mac | Catégorie du catalogue de paramètres |
| --- | --- |
| Chiffrer le disque et déposer la clé | Full Disk Encryption (FileVault, FileVault Recovery Key Escrow) |
| N'autoriser que les applications identifiées (Gatekeeper) | System Policy Control |
| Activer le pare-feu | Firewall |
| Approuver l'extension système d'un agent de sécurité | System Extensions |
| Imposer une version du système | Declarative Device Management, Software Update |
| Configurer Microsoft Edge | Microsoft Edge |

Deux modèles restent utiles. **Fichier de préférences** (Preference file) charge le `.plist` ou le `.xml` d'une application avec son domaine de préférences, par exemple `com.microsoft.wdav` pour Microsoft Defender. Il s'applique à tout l'appareil. **Personnalisé** (Custom) charge un fichier `.mobileconfig` ou `.xml`, et demande un **canal de déploiement**, appareil ou utilisateur.

> **Piège d'examen.** Le canal de déploiement ne peut plus changer une fois le profil enregistré. Si la charge utile est partie par le mauvais canal, créez un nouveau profil.

<!-- section: specialty-devices | objectives: 2.2.5 -->
## Les appareils spécialisés

**Microsoft Teams Rooms sur Windows.** Une salle n'a pas d'utilisateur au clavier : Autopilot utilise donc le **mode déploiement automatique**, en jointure Microsoft Entra uniquement, avec une ESP et une stratégie LAPS. Enregistrez les consoles avec une étiquette de groupe (group tag) qui commence par `MTR-`, et construisez un groupe dynamique dessus :

```text
(device.devicePhysicalIds -any _ -startswith "[OrderID]:MTR-")
```

Affectez le compte de ressource dans le portail Teams Rooms Pro Management pour que la salle se connecte seule. Ensuite, **excluez** ce groupe de vos profils de PC ordinaires : une stratégie de mot de passe ou de verrouillage prévue pour des portables peut bloquer une salle de réunion. La licence Teams Rooms Pro inclut Intune.

**HoloLens 2.** Microsoft ne fabrique plus l'appareil, mais l'examen le cite encore. Il exécute Windows Holographic for Business et utilise des profils Windows : Wi-Fi, VPN, restrictions d'appareil, kiosque et OMA-URI personnalisé. Affectez un profil VPN à des appareils, car seule l'étendue appareil est prise en charge. Pour autoriser ou bloquer des applications, utilisez App Control for Business (ex-WDAC) dans un **profil personnalisé**. HoloLens 2 prend en charge Autopilot en déploiement automatique.

**Zebra.** Les terminaux Zebra s'inscrivent en Android Enterprise, en général comme appareils dédiés. Les paramètres du lecteur de codes et du reste du matériel viennent d'**OEMConfig** :

1. Approuvez l'application Zebra OEMConfig dans Google Play géré et affectez-la aux appareils.
2. Créez un profil, plateforme Android Enterprise, type **OEMConfig**, et sélectionnez l'application.
3. Renseignez les paramètres que le fabricant publie dans son application.

| Point sur OEMConfig | Détail |
| --- | --- |
| Taille | 500 Ko par profil |
| Plusieurs profils sur un appareil | Seulement avec l'application *Legacy Zebra OEMConfig* (Android 11 et antérieur) ; ailleurs, prévoyez un profil par appareil |
| Même groupe de paramètres dans deux profils | Conflit : aucun des deux n'est déployé |
| Ordre entre les profils | Non garanti ; utiliser les étapes de transaction de Zebra dans un seul profil |

> **Piège d'examen.** Le type *MX profile* relève de l'administrateur d'appareil, un mode de gestion abandonné. Pour un appareil Zebra inscrit en Android Enterprise, la réponse est OEMConfig.

Les casques AR/VR et les grands écrans peuvent exiger Intune Plan 2 ou un autre abonnement ; HoloLens n'a besoin que du Plan 1.

<!-- section: targeting | objectives: 2.2.6 -->
## Cibler : groupes, filtres et regroupement au moment de l'inscription

Affectez à des **groupes d'utilisateurs** ce qui doit suivre la personne (e-mail, certificats utilisateur) et à des **groupes d'appareils** ce qui doit rester sur le matériel (kiosque, microprogramme). Évitez les groupes d'appareils dynamiques comme groupes *exclus* : un nouvel appareil peut recevoir le profil avant que son appartenance soit calculée.

Un **filtre d'affectation** (assignment filter) restreint une affectation d'après les propriétés de l'appareil. Il est évalué à la synchronisation : aucune attente liée à l'appartenance à un groupe. Créez-le dans **Administration du locataire > Filtres d'affectation**, puis sélectionnez-le dans l'affectation en mode *Inclure* ou *Exclure* :

```text
(device.deviceOwnership -eq "Corporate") and (device.manufacturer -eq "Microsoft")
```

| Mode | L'appareil correspond | L'appareil ne correspond pas |
| --- | --- | --- |
| Inclure | Le profil s'applique | Le profil ne s'applique pas |
| Exclure | Le profil ne s'applique pas | Le profil s'applique |

Si un appareil reçoit le même profil par plusieurs affectations, **Exclure l'emporte sur l'absence de filtre, et l'absence de filtre l'emporte sur Inclure**. Deux filtres dans le même mode se combinent avec OU. Un locataire peut avoir 200 filtres, de 3 072 caractères chacun. Les filtres pour *applications gérées* ne fonctionnent qu'avec les stratégies de protection et de configuration d'application.

Le **regroupement au moment de l'inscription (enrollment time grouping)** résout un autre problème : les premières minutes. Vous désignez un groupe de sécurité statique dans la stratégie d'inscription, et l'appareil en devient membre pendant qu'il s'inscrit : ses applications et ses profils sont prêts aussitôt.

| Condition | Valeur |
| --- | --- |
| Groupe | Groupe de sécurité affecté (statique), un par stratégie d'inscription |
| Propriétaire du groupe | Principal de service Intune Provisioning Client |
| Plateformes | Préparation des appareils Windows, Android Enterprise d'entreprise, inscription automatisée des appareils Apple |
| Appareils | Nouvelles inscriptions uniquement |

| Situation | Réponse |
| --- | --- |
| « Tous les utilisateurs », mais seulement les appareils d'entreprise | Filtre d'affectation |
| L'appareil doit être configuré dès son inscription | Regroupement au moment de l'inscription |
| Groupe utilisé aussi par l'accès conditionnel ou les licences | Groupe d'appartenance dynamique |

<!-- section: key-points -->
## Points clés

- D'abord le catalogue de paramètres, ensuite un modèle, en dernier un profil personnalisé.
- Les conflits entre profils de configuration sont signalés, pas résolus ; les paramètres de conformité l'emportent.
- Import ADMX : 20 fichiers, `en-us`, les parents d'abord. Analytique des stratégies de groupe : export XML, puis Migrer, puis affecter.
- Les applications d'un kiosque Android doivent aussi être affectées ; les kiosques à plusieurs applications ont besoin de Managed Home Screen.
- Les paramètres iOS réservés à la supervision n'ont aucun effet sur un appareil non supervisé.
- FileVault, pare-feu, Gatekeeper et extensions système de macOS sont dans le catalogue de paramètres.
- Teams Rooms : déploiement automatique et exclusion des stratégies de PC. HoloLens 2 : profils Windows. Zebra : OEMConfig.
- Exclure l'emporte sur l'absence de filtre, qui l'emporte sur Inclure ; le regroupement au moment de l'inscription demande un groupe statique dont Intune Provisioning Client est propriétaire.

Pour aller plus loin : [catalogue de paramètres](https://learn.microsoft.com/en-us/intune/device-configuration/settings-catalog/), [filtres d'affectation](https://learn.microsoft.com/en-us/intune/fundamentals/filters/overview), [regroupement au moment de l'inscription](https://learn.microsoft.com/en-us/intune/device-enrollment/setup-time-grouping), [OEMConfig](https://learn.microsoft.com/en-us/intune/device-configuration/templates/configure-oemconfig-android).
