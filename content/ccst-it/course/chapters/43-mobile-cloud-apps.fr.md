Ce chapitre regroupe trois sujets courts de l'examen : les téléphones et tablettes (redémarrage, recharge, connectivité, messagerie, applications, gestion des appareils mobiles), le vocabulaire de la virtualisation et du cloud (fournisseurs, machines virtuelles et hyperviseurs, modèles de service) et les problèmes d'applications (d'où les installer, et comment dépanner les applications de messagerie, de collaboration et de productivité). Dans chaque cas, l'examen attend la première action sensée, et la bonne équipe vers qui escalader.

<!-- section: restart-charging | objectives: 4.3.1 -->
## Redémarrer un téléphone et problèmes de recharge

Un **redémarrage** élimine la plupart des problèmes temporaires (application figée, pas de réseau, Bluetooth qui ne s'appaire pas) :

- **Android** : appuyez quelques secondes sur le bouton marche/arrêt, puis touchez **Redémarrer** (certains modèles combinent les boutons marche/arrêt et volume).
- **iPhone**, redémarrage normal : éteignez-le puis rallumez-le. S'il ne répond pas, **forcez le redémarrage** : appuyez brièvement sur **volume haut**, puis brièvement sur **volume bas**, puis maintenez le **bouton latéral** jusqu'à l'apparition du logo Apple.

Un redémarrage forcé n'efface aucune donnée. Une **réinitialisation aux paramètres d'usine** les efface : ce n'est jamais la première étape, et sur un téléphone de l'entreprise elle est faite (ou approuvée) par le service informatique.

**Téléphone qui ne se charge pas**, dans l'ordre :

1. Vérifiez le **câble** et l'**adaptateur secteur** (essayez un autre ensemble en bon état et une autre prise).
2. Retirez les **saletés** (peluches) du port de recharge, puis branchez le câble fermement.
3. Lisez les alertes : « accessoire non pris en charge » désigne un port sale ou endommagé, un câble défectueux ou un chargeur non conçu pour recharger l'appareil.
4. Vérifiez la **température** : quand la batterie est trop chaude, la recharge au-delà de 80 % peut s'interrompre jusqu'à ce qu'elle refroidisse.
5. La **Recharge optimisée de la batterie** (iPhone) peut aussi maintenir la charge à 80 % jusqu'au moment où l'utilisateur a habituellement besoin du téléphone : c'est un comportement normal, pas une panne.

> **Piège d'examen.** Un téléphone qui s'arrête à 80 % pendant la nuit suit en général la **Recharge optimisée de la batterie** ou protège une batterie chaude. Remplacer la batterie ou le téléphone n'est pas la première réponse.

<!-- section: mobile-connectivity | objectives: 4.3.1 -->
## Connectivité mobile

| Symptôme | Premières vérifications |
| --- | --- |
| Aucun réseau | **Mode avion** désactivé ; redémarrage ; en cellulaire, vérifiez la carte SIM ou l'eSIM et l'état de la ligne auprès de l'opérateur |
| Un réseau Wi-Fi échoue, les autres fonctionnent | **Oubliez** le réseau et reconnectez-vous (nouveau mot de passe, type de sécurité modifié) ; bon SSID |
| Connecté au Wi-Fi, pas d'Internet | Portail captif d'un réseau invité (ouvrez le navigateur pour accepter les conditions) ; mêmes vérifications que sur un PC (adresse, passerelle, DNS) |
| Le casque Bluetooth ne se connecte pas | Bluetooth activé, appareil en mode appairage, supprimez l'ancien appairage et appairez à nouveau |
| Les applications de l'entreprise échouent hors du site | VPN connecté et autorisé par le profil MDM |

Si rien d'autre ne fonctionne, **réinitialisez les réglages réseau** : cela supprime les réseaux Wi-Fi enregistrés et leurs mots de passe, les réglages cellulaires, VPN et APN, mais pas les données de l'utilisateur.

- iPhone : **Réglages > Général > Transférer ou réinitialiser l'iPhone > Réinitialiser > Réinitialiser les réglages réseau** (Settings > General > Transfer or Reset iPhone > Reset > Reset Network Settings).
- Android (Pixel ; les libellés varient selon le fabricant) : **Paramètres > Système > Options de réinitialisation**, puis la réinitialisation du Wi-Fi, des données mobiles et du Bluetooth (Settings > System > Reset options > Reset Wi-Fi, mobile & Bluetooth).

Sur un téléphone géré, les profils Wi-Fi, VPN et de messagerie installés par le MDM reviennent par le MDM, pas par l'utilisateur.

> **Piège d'examen.** « Réinitialiser les réglages réseau » et « effacer contenu et réglages » sont très différents : le premier conserve les photos, les applications et les données ; le second est une réinitialisation aux paramètres d'usine.

<!-- section: mobile-email-apps | objectives: 4.3.1 -->
## Configuration de la messagerie, applications mobiles et logiciels de collaboration

**Messagerie.** Une boîte aux lettres Microsoft 365 ou Exchange de l'entreprise s'ajoute en général par l'application Outlook ou l'application de messagerie intégrée du téléphone avec le compte professionnel de l'utilisateur (souvent avec **MFA**), ou elle est déployée par le MDM. Une boîte aux lettres générique demande les noms des serveurs, le nom d'utilisateur et les ports :

| Protocole | Rôle | Ports (TLS) |
| --- | --- | --- |
| **IMAP** | Lit le courrier et le conserve **sur le serveur** : les mêmes dossiers sur chaque appareil | 993 (TLS implicite), 143 (STARTTLS) |
| **POP3** | **Télécharge** le courrier sur un appareil, en le supprimant souvent du serveur | 995 (TLS implicite), 110 (STARTTLS) |
| Soumission **SMTP** | **Envoie** le courrier | 587 (STARTTLS), 465 (TLS implicite) |

Un utilisateur qui lit ses messages sur son téléphone et ne les retrouve plus ensuite sur son PC utilise probablement **POP3** : IMAP ou Exchange synchronisent les appareils.

**Applications mobiles.** Installez-les depuis **Google Play** ou l'**App Store**, ou depuis le **portail MDM** de l'entreprise pour les applications professionnelles. Quand une application dysfonctionne : mettez-la à jour, forcez son arrêt et rouvrez-la, vérifiez ses autorisations (caméra, micro, notifications, localisation), videz son cache (Android, dans les réglages de stockage de l'application) et réinstallez-la si nécessaire. Un téléphone dont le système est très ancien peut ne plus recevoir les mises à jour des applications.

**Logiciels de collaboration** (Webex, Microsoft Teams, Slack, Zoom) sur téléphone : la plupart des tickets concernent les **autorisations** (micro, caméra, notifications refusés à la première demande de l'application), des **notifications** coupées par un mode concentration ou ne pas déranger, le **mauvais périphérique audio** (l'appel part vers un casque Bluetooth), ou une connexion bloquée par la MFA ou le MDM.

> **Conseil d'examen.** Les collègues n'entendent pas l'utilisateur dans une application de réunion mobile : vérifiez l'**autorisation du micro** de l'application et la sortie audio choisie (casque Bluetooth) avant de soupçonner le réseau.

<!-- section: mdm | objectives: 4.3.1 -->
## Notions de base sur le MDM

La **gestion des appareils mobiles (MDM)** permet à l'organisation de gérer de façon centralisée téléphones, tablettes et ordinateurs : Microsoft Intune, Cisco Meraki Systems Manager, Jamf et d'autres. L'appareil est **inscrit** une fois ; le MDM ensuite :

- déploie des **profils de configuration** : Wi-Fi, VPN, compte de messagerie, certificats, restrictions (caméra, installation d'applications, copier-coller entre applications professionnelles et personnelles) ;
- installe et met à jour les **applications de l'entreprise** ;
- vérifie la **conformité** (code d'accès défini, version du système, chiffrement, appareil ni jailbreaké ni rooté) ; un appareil non conforme peut perdre l'accès à la messagerie et aux fichiers de l'entreprise ;
- exécute des actions à distance : **verrouiller**, **localiser**, réinitialiser le code d'accès, **effacer**.

| Action à distance | Effet | Usage |
| --- | --- | --- |
| **Wipe** (effacement complet) | Réinitialisation aux paramètres d'usine : toutes les données personnelles et professionnelles, applications et réglages supprimés | Appareil de l'entreprise perdu ou volé, ou réattribué |
| **Retire** (effacement sélectif) | Applications, données, profils de messagerie, Wi-Fi, VPN et certificats de l'entreprise supprimés ; l'appareil sort de la gestion ; **les données personnelles restent** | Un employé quitte l'entreprise avec un téléphone personnel (BYOD) |

Sur les appareils personnels, l'entreprise ne gère qu'un espace professionnel séparé : le **profil professionnel** Android, ou l'inscription des utilisateurs d'Apple (user enrollment). Le service informatique ne peut y voir ni effacer les photos et messages personnels de l'utilisateur.

> **Piège d'examen.** Pour le téléphone **personnel** d'un employé qui part, la réponse est **Retire** (effacement sélectif), pas un effacement complet qui supprimerait ses données personnelles. Pour un téléphone **de l'entreprise** perdu, un **Wipe** complet est approprié.

<!-- section: ios-android | objectives: 4.3.2 -->
## Système d'exploitation de l'appareil : iOS et Android

| | iOS (iPhone) et iPadOS | Android |
| --- | --- | --- |
| Éditeur | Apple uniquement, sur du matériel Apple | Google (base open source), utilisé par de nombreux fabricants (Samsung, Google Pixel…) |
| Mises à jour | Par Apple : **Réglages > Général > Mise à jour logicielle** | Les calendriers varient selon l'appareil, le **fabricant** et l'**opérateur** mobile (Google publie celui des Pixel) : renseignez-vous auprès du fabricant ou de l'opérateur |
| Magasin d'applications | **App Store** | **Google Play** (et magasins des fabricants) |
| Applications d'autres sources | Pas d'interrupteur « sources inconnues » : les applications viennent de l'App Store, du MDM de l'organisation ou de la distribution alternative d'applications, qu'Apple ne propose qu'au Brésil, au Japon et dans l'Union européenne (téléchargement depuis un site web dans l'UE uniquement) | Possible : Google recommande Google Play mais autorise les applications d'autres sources (inconnues), qui exposent l'appareil et les données personnelles à des risques |
| Protection intégrée | Vérification des applications, isolation (sandbox) | **Google Play Protect** analyse les applications, y compris celles installées hors de Google Play |
| Variation des réglages | Mêmes menus sur tous les iPhone d'une même version d'iOS | Menus et libellés variables selon le fabricant et la version d'Android |

> **Piège d'examen.** Sous Android, les chemins de menus diffèrent selon les fabricants : donnez à l'utilisateur le nom du réglage et confirmez-le sur son écran, plutôt qu'un chemin de Pixel pour un téléphone Samsung. Sur iPhone, c'est la version du système, et non le fabricant, qui décide si les mises à jour sont encore disponibles.

<!-- section: cloud-providers | objectives: 4.4.1 -->
## Fournisseurs de cloud : AWS, Azure et Google Cloud

Les trois grands fournisseurs de cloud public proposent les mêmes briques sous des noms différents :

| Besoin | Amazon Web Services (AWS) | Microsoft Azure | Google Cloud Platform (GCP) |
| --- | --- | --- | --- |
| Machines virtuelles | Amazon EC2 | Azure Virtual Machines | Compute Engine |
| Stockage d'objets (fichiers, sauvegardes) | Amazon S3 (compartiments) | Stockage Blob Azure | Cloud Storage (buckets) |
| Identités et accès | AWS IAM | Microsoft Entra ID et contrôle d'accès en fonction du rôle Azure | Cloud IAM |
| Gestion web | AWS Management Console | Portail Azure | Console Google Cloud |
| État du fournisseur | AWS Health Dashboard | État Azure et Azure Service Health | Google Cloud Service Health |

Les trois exploitent des centres de données regroupés en **régions** (une zone géographique) et en **zones de disponibilité** (des centres de données distincts dans une région). Microsoft 365 est un service logiciel qui s'exécute dans le cloud de Microsoft et utilise Microsoft Entra ID pour la connexion ; Google Workspace joue le même rôle sur Google Cloud.

> **Conseil d'examen.** Quand beaucoup d'utilisateurs signalent en même temps la panne d'un même service cloud, consultez la **page d'état** du fournisseur avant de dépanner chaque appareil : une panne du fournisseur s'escalade et se communique, elle ne se corrige pas au support.

<!-- section: virtualization | objectives: 4.4.2 -->
## Machines virtuelles et hyperviseurs

Une **machine virtuelle (VM)** est un ordinateur émulé par logiciel : elle a son propre processeur virtuel, sa mémoire, son disque (un fichier sur l'hôte) et sa carte réseau, et exécute son propre système d'exploitation (l'**invité**) sur un ordinateur physique (l'**hôte**). L'**hyperviseur** partage le matériel de l'hôte entre les VM et les isole les unes des autres.

| | Type 1 (bare metal) | Type 2 (hébergé) |
| --- | --- | --- |
| S'exécute | Directement sur le matériel | Comme une application sur un système hôte (Windows, macOS, Linux) |
| Exemples | VMware ESXi, Microsoft Hyper-V, KVM | Oracle VirtualBox, VMware Workstation, Parallels Desktop |
| Usage type | Centres de données et fournisseurs de cloud | Ordinateur d'un technicien ou d'un développeur : tests, anciennes applications, autre système |

Points utiles au support :

- La virtualisation doit être activée dans l'**UEFI/BIOS** de l'hôte (Intel VT-x ou AMD-V) ; sinon l'hyperviseur ne peut pas démarrer de VM.
- L'hôte a besoin d'assez de **mémoire**, de **processeur** et de **disque** pour lui-même et pour chaque VM en cours d'exécution : une VM lente signale souvent un hôte surchargé.
- Les **instantanés** (snapshots ; Hyper-V parle de **points de contrôle**, checkpoints) enregistrent l'état d'une VM pour y revenir après un test raté ; NIST SP 800-125 note que les instantanés peuvent servir de sauvegardes, mais avec des limites : suivez la politique de sauvegarde de l'organisation plutôt que de compter sur les seuls instantanés.
- Modes réseau d'une VM : **NAT** (la VM partage l'adresse de l'hôte), **pont** (bridged : la VM obtient sa propre adresse sur le réseau physique), **hôte uniquement** ou interne (host-only : la VM ne communique qu'avec l'hôte ou d'autres VM).
- Les **conteneurs** partagent le noyau de l'hôte et n'embarquent qu'une application et ses dépendances : plus légers que les VM, mais sans système d'exploitation séparé complet.

> **Piège d'examen.** Hyper-V est un hyperviseur de **type 1**, même quand il est activé sur un PC Windows 11 Pro : Windows s'exécute alors lui-même au-dessus de lui. VirtualBox sur le même PC est de **type 2**.

<!-- section: cloud-models | objectives: 4.4.3 -->
## Reconnaître les modèles de cloud pour orienter l'incident

Le modèle de service indique **qui gère quoi**, et donc qui doit corriger :

| Modèle | Le fournisseur gère | Le client gère | Exemples | L'incident va à |
| --- | --- | --- | --- | --- |
| **SaaS** (logiciel en tant que service) | Tout jusqu'à l'application | Les utilisateurs, leurs données, les réglages de l'application | Microsoft 365, Webex, Google Workspace, Salesforce | L'équipe qui administre le service, qui ouvre un dossier chez l'éditeur si le service lui-même est en panne |
| **PaaS** (plateforme en tant que service) | Matériel, système, environnement d'exécution | Le code de l'application et ses données | Azure App Service, Google App Engine, AWS Elastic Beanstalk | L'équipe applicative ou de développement |
| **IaaS** (infrastructure en tant que service) | Matériel, réseau, virtualisation | Système, correctifs, applications, données | Amazon EC2, Azure Virtual Machines, Compute Engine | L'équipe serveurs ou infrastructure cloud |
| Sur site | Rien | Tout | Les serveurs de l'entreprise | Les équipes d'infrastructure internes |

Modèles de déploiement : cloud **public** (infrastructure partagée d'un fournisseur, comme AWS, Azure, GCP), cloud **privé** (utilisé par une seule organisation), **hybride** (public et privé ou sur site ensemble), **communautaire** (partagé par des organisations aux besoins communs).

Quel que soit le modèle, le client gère toujours ses **utilisateurs, ses accès et ses données** : un utilisateur qui ne peut pas se connecter à une application SaaS à cause d'un mot de passe oublié ou d'une licence manquante relève toujours du support et de l'équipe identités de l'entreprise.

> **Piège d'examen.** Une application web que les développeurs de l'entreprise ont créée et exécutent sur un PaaS renvoie des erreurs : l'incident va à l'**équipe applicative**, pas au fournisseur de cloud. Le fournisseur n'intervient que si sa page d'état signale une panne de la plateforme.

<!-- section: app-sources | objectives: 4.5.1 -->
## Installation depuis un magasin ou d'applications approuvées : sources non fiables et inconnues

N'installez des applications que depuis des **sources fiables** :

- les magasins officiels : **Microsoft Store**, **App Store** du Mac, **App Store** de l'iPhone, **Google Play** ;
- le catalogue **approuvé** de l'organisation : le portail d'entreprise du MDM, un centre logiciel ou un package déployé par le service informatique.

Une application d'une **source non fiable ou inconnue** (un lien de téléchargement dans un e-mail, une fenêtre surgissante qui affirme que le PC est infecté, une version « gratuite » d'un logiciel payant, un fichier partagé sur un forum) peut contenir un **logiciel malveillant**, voler des identifiants ou enfreindre les licences. Les systèmes d'exploitation mettent en garde contre elles :

| Plateforme | Protection |
| --- | --- |
| Windows | **Microsoft Defender SmartScreen** avertit avant d'exécuter une application non reconnue ; le **Contrôle de compte d'utilisateur** (UAC) demande l'approbation d'un administrateur pour installer |
| macOS | **Gatekeeper** bloque les applications qui ne viennent ni de l'App Store ni d'un développeur identifié ; **Ouvrir quand même** est un contournement volontaire |
| Android | Les applications de sources inconnues sont possibles mais risquées ; **Google Play Protect** vérifie les applications de Google Play et d'autres sources, et peut supprimer celles qui sont dangereuses |
| iOS | Pas d'interrupteur d'installation hors magasin ; les applications viennent de l'App Store, du MDM ou de la distribution alternative au Brésil, au Japon et dans l'UE uniquement |

Ce que fait le technicien du support : orienter l'utilisateur vers la version approuvée ou le catalogue de l'entreprise, ouvrir une **demande** pour un logiciel pas encore approuvé (revue de sécurité et de licence), et ne jamais désactiver SmartScreen, Gatekeeper ou Play Protect pour faire aboutir une installation. Les utilisateurs standard sans droits d'administrateur ne peuvent pas installer la plupart des logiciels de bureau : c'est le **moindre privilège**, pas une panne à contourner.

> **Piège d'examen.** Un utilisateur veut un éditeur PDF gratuit trouvé sur un site web. La bonne réponse est le catalogue approuvé ou une demande de logiciel, pas l'octroi temporaire de droits d'administrateur ni le passage outre l'avertissement SmartScreen.

<!-- section: productivity-apps | objectives: 4.5.2 -->
## Applications de messagerie, de collaboration et de productivité

| Symptôme | Cause probable et première action |
| --- | --- |
| Outlook (classique, Windows) plante ou se fige au démarrage | Un complément : lancez-le en **mode sans échec** (`outlook.exe /safe`) ; s'il fonctionne, désactivez les compléments et réactivez-les un par un |
| Les messages restent dans la Boîte d'envoi | Mode hors connexion, réseau, pièce jointe trop volumineuse ou problème d'authentification à l'envoi |
| Aucun nouveau message n'arrive, les autres reçoivent les leurs | Boîte aux lettres pleine, règle de boîte de réception qui déplace les messages, dossier Courrier indésirable, ou mode hors connexion |
| Une application Microsoft 365 échoue sans cesse | **Réparation rapide** d'abord, puis **Réparation en ligne** (Quick Repair, Online Repair ; sous Windows : l'entrée Microsoft 365 dans les programmes installés, **Modifier**) |
| « Produit sans licence » ou demandes de connexion répétées | La licence ou le compte de l'utilisateur : vérifiez l'attribution de licence, déconnectez puis reconnectez l'utilisateur |
| « Fichier verrouillé pour modification par un autre utilisateur » | Quelqu'un a le fichier ouvert ; avec OneDrive ou SharePoint, la coédition permet de modifier à plusieurs. Excel 2016, 2019 et 2021 (LTSC) ne prennent pas en charge la coédition : un utilisateur qui y ouvre le fichier le verrouille pour les autres ; utilisez Excel pour le web ou une version Microsoft 365 |
| Teams, Webex ou Zoom : les autres n'entendent pas ou ne voient pas l'utilisateur | Micro, haut-parleur et caméra choisis dans l'application ; autorisations de confidentialité du système ; une autre application qui monopolise la caméra |
| L'application de réunion fonctionne à la maison, pas au bureau | Pare-feu ou proxy qui bloque les ports multimédias : escaladez vers l'équipe réseau |

Ordre général : confirmez l'étendue (un utilisateur ou plusieurs), consultez la page d'état du service, mettez l'application à jour, redémarrez-la, puis réparez-la ou réinstallez-la. Beaucoup de problèmes sont des problèmes de compte (licence, mot de passe expiré, MFA), qui relèvent de l'équipe identités, pas de l'application.

> **Conseil d'examen.** Si plusieurs utilisateurs d'une même application SaaS échouent au même moment, consultez d'abord l'état du service chez le fournisseur ; si un seul utilisateur échoue, examinez son appareil, sa version de l'application, son compte et sa licence.

<!-- section: key-points -->
## Points clés

- Téléphone figé : redémarrage ou redémarrage forcé (iPhone : volume haut, volume bas, maintien du bouton latéral) ; la réinitialisation d'usine est un dernier recours approuvé par le service informatique.
- Pas de recharge : câble, adaptateur, saletés, température ; la recharge optimisée qui s'arrête à 80 % est normale.
- Réinitialiser les réglages réseau supprime les réglages Wi-Fi, cellulaires, VPN et APN, pas les données.
- IMAP garde le courrier sur le serveur (993) ; POP3 le télécharge sur un appareil (995) ; la soumission SMTP envoie (587 ou 465).
- MDM : inscription, profils, conformité, verrouillage, effacement ; Retire ne supprime que les données de l'entreprise (BYOD).
- iOS se met à jour par Apple ; Android par Google ou le fabricant ; Android autorise les applications de sources inconnues, avec des risques ; distribution alternative pour l'iPhone uniquement au Brésil, au Japon et dans l'UE.
- AWS EC2/S3/IAM, Azure Virtual Machines/Stockage Blob/Entra ID, GCP Compute Engine/Cloud Storage/Cloud IAM ; consultez les pages d'état des fournisseurs.
- Hyperviseur de type 1 sur le matériel (ESXi, Hyper-V, KVM) ; type 2 sur un système hôte (VirtualBox, Workstation, Parallels).
- SaaS : administrateurs du service et éditeur ; PaaS : équipe applicative ; IaaS : équipe serveurs ou cloud ; les utilisateurs et les données restent toujours au client.
- N'installez que depuis les magasins officiels ou le catalogue approuvé ; ne contournez jamais SmartScreen, Gatekeeper ou Play Protect.
