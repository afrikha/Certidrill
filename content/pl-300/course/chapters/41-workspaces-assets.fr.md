Quand un rapport est prêt, il passe dans le service Power BI : vous le publiez dans un espace de travail, vous gardez ses données à jour et vous choisissez comment les lecteurs le reçoivent. Les questions d'examen donnent un public, une licence et une contrainte, puis demandent la méthode de distribution, le réglage d'actualisation ou le type de passerelle. La plupart des réponses tiennent à quelques limites et à la connaissance de qui a le droit de faire quoi.

<!-- section: workspaces | objectives: 4.1.1 -->
## Créer et configurer un espace de travail

Un espace de travail est l'endroit où une équipe stocke et modifie ses modèles sémantiques, ses rapports et ses tableaux de bord. Il se crée **dans le service, pas dans Power BI Desktop**, avec une licence Pro ou Premium par utilisateur (PPU). Le créateur en devient le premier Admin, et l'administrateur de l'organisation peut limiter qui crée des espaces de travail.

| Paramètre | Ce qu'il fait |
| --- | --- |
| Liste de contacts | Qui est averti des problèmes de l'espace de travail ; par défaut, ses Admins |
| Mode de licence | Pro, PPU, ou une capacité Premium ou Fabric |
| OneDrive de l'espace de travail | Relie la bibliothèque de documents d'un groupe Microsoft 365 ; ses autorisations **ne sont pas synchronisées** avec l'espace de travail |
| Mise à jour sécurisée (Secure update) | Permet aux Contributors de mettre à jour l'application d'espace de travail |

Le mode de licence décide de qui peut lire le contenu :

| Espace de travail sur | Il faut aux lecteurs |
| --- | --- |
| Capacité partagée (Pro) | Pro ou PPU |
| PPU | PPU |
| F64 ou supérieure, ou une capacité P | Une licence gratuite suffit, avec le rôle Viewer ou un accès par une application |
| Une capacité Fabric plus petite que F64 | Pro |

> **Piège d'examen.** Placer un espace de travail sur une capacité F2 donne accès aux fonctionnalités Fabric, mais ne permet pas aux utilisateurs gratuits de lire les rapports. Pour cela, il faut **F64 ou supérieure**, ou une capacité P.

<!-- section: publish-update | objectives: 4.1.3 -->
## Publier, importer et mettre à jour du contenu

**Publier**, dans Power BI Desktop, crée deux éléments dans l'espace de travail : un modèle sémantique et un rapport. Il faut le rôle Contributor ou supérieur.

- Publier de nouveau un fichier du même nom **remplace** le modèle sémantique et le rapport. Power BI vous avertit lorsque d'autres contenus dépendent du modèle.
- Si l'espace de travail contient déjà plusieurs modèles sémantiques de ce nom, la publication peut échouer.
- Les modifications faites dans le service **ne reviennent pas** dans votre fichier .pbix. La publication suivante les écrase.
- Une colonne renommée ou supprimée dans Desktop peut casser les visuels d'autres rapports créés sur le même modèle.
- Si vous publiez avec une nouvelle source de données, saisissez ses informations d'identification dans le service avant la prochaine actualisation.

Vous pouvez aussi **importer** des fichiers directement dans un espace de travail : fichiers .pbix, classeurs Excel et fichiers .csv. L'emplacement du fichier décide de sa mise à jour :

| Fichier stocké dans | Mise à jour dans le service |
| --- | --- |
| OneDrive professionnel ou scolaire, ou SharePoint : classeur Excel | Synchronisé environ **toutes les heures** |
| OneDrive professionnel ou scolaire, ou SharePoint : fichier .pbix | Les nouveaux modèles sémantiques utilisent **Restreindre les mises à jour** (Restrict updates) : les modifications n'arrivent que si le propriétaire actualise manuellement le modèle |
| Un dossier local | Aucune : chargez de nouveau le fichier |

Pour synchroniser un fichier .pbix environ toutes les heures, ouvrez les paramètres du modèle sémantique, développez **Synchroniser avec OneDrive et SharePoint** et sélectionnez **Mises à jour automatiques** (Automatic updates). Un administrateur peut bloquer ce choix. Les modèles antérieurs gardent la synchronisation horaire (**Mises à jour par défaut**).

> **Piège d'examen.** Une nouvelle page enregistrée dans un fichier .pbix sur SharePoint n'apparaît pas d'elle-même dans le service : sélectionnez **Mises à jour automatiques**. La synchronisation ne copie que le **fichier**. Les données que le fichier importe d'une base de données ont toujours besoin d'une actualisation planifiée.

<!-- section: dashboards | objectives: 4.1.4 -->
## Créer des tableaux de bord

Un tableau de bord est une **page unique de vignettes** (tiles), créée uniquement dans le service. Il réunit les chiffres clés de plusieurs rapports.

| | Rapport | Tableau de bord |
| --- | --- | --- |
| Pages | Une ou plusieurs | Une |
| Sources | Un seul modèle sémantique | Plusieurs rapports et modèles sémantiques |
| Se crée dans | Desktop ou le service | Le service uniquement |
| Segments (slicers) et filtres | Oui | Non |
| Alertes de données sur les vignettes | Non | Oui |

Vous remplissez un tableau de bord en **épinglant** (pin) :

- **Épingler un visuel** : la vignette montre le visuel tel qu'il était mis en forme à ce moment. Si vous changez ensuite le type de graphique dans le rapport, la vignette ne suit pas. Un clic sur la vignette ouvre le rapport.
- **Épingler une page dynamique** (live page ; Plus d'options > Épingler à un tableau de bord) : toute la page est épinglée, reste interactive avec ses segments et reflète les changements ultérieurs du rapport.

Vous pouvez aussi ajouter des images, du texte, des vidéos et du contenu web sous forme de vignettes.

> **Piège d'examen.** « Les lecteurs doivent filtrer les données sur le tableau de bord lui-même » appelle une **page dynamique** épinglée. Un tableau de bord n'a pas de segment à lui.

<!-- section: apps | objectives: 4.1.2 -->
## Configurer et mettre à jour une application

Une **application d'espace de travail** (workspace app) présente le contenu d'un espace de travail à un large public. Il y en a **une par espace de travail**, et sa version publiée est distincte de l'espace de travail :

1. Préparez le contenu dans l'espace de travail, qui sert de zone de préparation.
2. Sélectionnez **Créer une application** et remplissez les trois onglets : **Configuration** (nom, logo, contact), **Contenu** (éléments et navigation) et **Audience** (qui voit quoi).
3. Publiez, puis partagez le lien de l'application.
4. Après chaque changement, sélectionnez **Mettre à jour l'application**. D'ici là, les lecteurs gardent la mise en page précédente.

Les **audiences** montrent un contenu différent à des groupes différents dans la même application, avec **25 audiences** au plus par application. Le contenu est visible ou masqué pour chacune, et celui que vous ajoutez plus tard à l'application est **masqué par défaut**. Deux options avancées décident si les utilisateurs de l'application peuvent partager les modèles sémantiques et s'ils peuvent créer leur propre contenu dessus.

| Action sur l'application d'espace de travail | Rôle |
| --- | --- |
| Publier, annuler la publication, changer qui a accès | Admin ou Member |
| Mettre à jour le contenu | Admin ou Member ; Contributor si le paramètre de l'espace de travail le permet |

Annuler la publication retire l'application à tout le monde et laisse en place le contenu de l'espace de travail.

Les **applications d'organisation** (org apps) sont la version plus récente, créées comme éléments Fabric. Un espace de travail peut en contenir plusieurs, chacune avec ses propres accès, et les changements apparaissent dès que vous les **enregistrez**, sans étape de publication.

> **Piège d'examen.** Une mise en page corrigée dans l'espace de travail n'est pas visible par les utilisateurs de l'application tant que personne n'a sélectionné **Mettre à jour l'application**. Les données actualisées, elles, apparaissent sans mise à jour, car l'application lit le même modèle sémantique.

<!-- section: distribution | objectives: 4.1.5 -->
## Choisir une méthode de distribution

| Besoin | Méthode |
| --- | --- |
| Des collègues doivent modifier le contenu avec vous | Rôle d'espace de travail |
| Des centaines de lecteurs ont besoin de plusieurs rapports avec une navigation simple | Application |
| Deux responsables ont besoin d'un seul rapport | Partager le rapport |
| Une équipe discute du rapport dans son canal | Onglet Microsoft Teams |
| Le rapport doit figurer sur une page interne, avec connexion | Incorporer dans SharePoint Online ou dans un portail sécurisé |
| Toute personne sur Internet peut voir les chiffres, sans connexion | Publier sur le web (Publish to web) |
| Un partenaire d'une autre entreprise a besoin d'un rapport | Partager avec un invité Microsoft Entra B2B, si l'administrateur l'autorise |

Un lien de partage a trois publics possibles : les **personnes de votre organisation** (invités exclus), des **personnes spécifiques** (invités inclus) et les **personnes disposant d'un accès existant**, ce qui n'accorde rien de nouveau. Les deux autres liens donnent au moins l'accès en lecture.

> **Piège d'examen.** **Publier sur le web** n'a aucune authentification. Ce n'est jamais la bonne réponse pour des données confidentielles, et cela ne fonctionne pas avec la sécurité au niveau des lignes.

<!-- section: subscriptions-alerts | objectives: 4.1.6 -->
## Abonnements et alertes de données

Un **abonnement** envoie un e-mail selon une planification. Une **alerte de données** vous avertit lorsqu'une valeur franchit un seuil.

| | Abonnement | Alerte de données |
| --- | --- | --- |
| Fonctionne sur | Rapports, tableaux de bord, rapports paginés | Vignettes **carte, indicateur de performance clé (KPI) et jauge** d'un tableau de bord |
| Déclencheur | Toutes les heures, chaque jour, semaine ou mois, ou après une actualisation des données | Une valeur numérique au-dessus ou au-dessous d'une limite, vérifiée quand les données s'actualisent |
| Envoyé à | Vous et d'autres personnes | **Vous seul** |
| Limite | 24 par rapport ou tableau de bord, illimité pour un rapport paginé | Une notification au plus par heure ou par 24 heures |

- Un Viewer peut créer un abonnement pour lui-même. Abonner **d'autres personnes** demande une licence Pro ou PPU et le rôle Contributor ou supérieur.
- Un abonnement prend fin après **un an** par défaut. La fréquence « après l'actualisation des données » envoie un e-mail par jour, après la première actualisation.
- L'image est générée avec les accès du **propriétaire de l'abonnement** : tout le monde reçoit donc les lignes du propriétaire, même avec la sécurité au niveau des lignes.
- Joindre le rapport complet demande un espace de travail sur une capacité Premium ou PPU.
- Les alertes sur les visuels d'un rapport, envoyées par e-mail ou dans Teams, se créent avec **Définir une alerte** (Set alert) dans le service et s'appuient sur Fabric **Activator**. Elles demandent une capacité Fabric.

> **Piège d'examen.** Si **Gérer les alertes** n'apparaît pas sur une vignette, regardez le type de visuel. Un graphique à barres ou une table n'a pas d'alerte de données : épinglez une carte, un indicateur KPI ou une jauge.

<!-- section: endorsement | objectives: 4.1.7 -->
## Promouvoir ou certifier du contenu

L'approbation (endorsement) indique aux lecteurs à quel contenu se fier. Elle s'applique aux modèles sémantiques, aux flux de données, aux rapports et aux applications, mais **pas aux tableaux de bord**.

| | Promu (Promoted) | Certifié (Certified) |
| --- | --- | --- |
| Signification | L'auteur le juge prêt à être partagé | Il respecte les normes de qualité de l'organisation |
| Qui peut l'appliquer | Toute personne ayant l'autorisation d'écriture sur le contenu | Uniquement les réviseurs **autorisés par l'administrateur** |
| Prérequis | Aucun | L'administrateur active la certification |

Les deux se définissent dans les paramètres de l'élément, sous **Approbation**. Un propriétaire qui n'est pas réviseur autorisé peut seulement demander la certification.

Si les paramètres du locataire le permettent, un Admin ou un Member de l'espace de travail peut aussi rendre **détectable** (discoverable) un modèle sémantique approuvé. Les utilisateurs sans accès le trouvent alors dans le catalogue OneLake et peuvent demander à y accéder.

> **Piège d'examen.** L'approbation est un badge. Elle n'accorde aucun accès, et un Admin de l'espace de travail ne peut pas certifier du contenu si l'administrateur Power BI ne l'a pas ajouté aux réviseurs.

<!-- section: gateways | objectives: 4.1.8 -->
## Savoir quand une passerelle est nécessaire

Une passerelle (gateway) permet au service d'atteindre des données qui ne sont pas accessibles depuis Internet. Elle n'utilise que des connexions sortantes : vous n'ouvrez donc aucun port entrant.

| Source de données | Passerelle dans le service |
| --- | --- |
| SQL Server ou un dossier partagé sur le réseau de l'entreprise | Oui |
| Une base de données sur une machine virtuelle ou dans un réseau virtuel privé | Oui |
| Des données locales et cloud combinées dans une même requête | Oui |
| Azure SQL Database avec accès public, SharePoint Online, OneDrive professionnel | Non |
| N'importe quelle source, tant que vous travaillez dans Power BI Desktop | Non |

| | Mode standard | Mode personnel | Réseau virtuel (VNet) |
| --- | --- | --- | --- |
| Utilisateurs | Plusieurs | Un seul | Plusieurs |
| Connexions | Import, DirectQuery, connexion active (live connection) | **Import uniquement** | Sources dans un réseau virtuel Azure |
| Installation | Sur une machine Windows, comme service ; plusieurs peuvent former un cluster pour la haute disponibilité | Sur votre ordinateur, comme application | Aucune, gérée par Microsoft |

Un modèle sémantique utilise **une seule connexion de passerelle** : toutes ses sources locales doivent donc être définies sur la même passerelle. Le propriétaire du modèle doit aussi figurer parmi les utilisateurs de la source de données sur cette passerelle.

> **Piège d'examen.** Un rapport DirectQuery sur un SQL Server local a lui aussi besoin d'une passerelle, même sans actualisation planifiée : chaque requête passe par elle. Le mode personnel est exclu.

<!-- section: scheduled-refresh | objectives: 4.1.9 -->
## Configurer une actualisation planifiée

L'actualisation planifiée concerne les modèles en mode **Import**. Dans les paramètres du modèle sémantique, procédez dans cet ordre : connexion de passerelle si nécessaire, informations d'identification de la source de données, paramètres, puis la planification avec son fuseau horaire et ses heures. Les notifications d'échec vont au propriétaire et aux contacts que vous ajoutez.

| Limite | Capacité partagée (Pro) | Premium, Fabric ou PPU |
| --- | --- | --- |
| Actualisations planifiées par jour | **8** | **48** |
| Durée maximale | 2 heures | 5 heures sur une capacité Premium |

- Seul le **propriétaire** du modèle sémantique définit les informations d'identification et la planification. Un collègue qui doit les changer utilise d'abord **Prendre en charge** (Take over).
- Une actualisation démarre dans les 15 minutes environ qui suivent son créneau, et jusqu'à une heure plus tard quand le service est chargé.
- La planification est désactivée après **quatre échecs consécutifs**, et tout de suite lorsqu'une nouvelle tentative ne peut pas corriger l'erreur, comme des informations d'identification expirées.
- Elle est suspendue après **deux mois** sans aucune visite d'un rapport ou d'un tableau de bord créé sur le modèle.
- L'interface n'a pas de fréquence mensuelle. Utilisez Power Automate ou un pipeline.

| Symptôme | À vérifier en premier |
| --- | --- |
| La passerelle n'est pas proposée dans les paramètres | Vous ne figurez pas parmi les utilisateurs de sa source de données, ou la passerelle est hors connexion |
| L'actualisation échoue après un changement de mot de passe | Les informations d'identification de la source de données dans les paramètres |
| L'actualisation échoue après le renommage d'une colonne dans la source | La requête : corrigez-la dans Desktop et publiez de nouveau |

> **Conseil d'examen.** « Les données doivent être actualisées toutes les 30 minutes » fait 48 fois par jour. La réponse est un espace de travail Premium, Fabric ou PPU, car Pro s'arrête à 8.

<!-- section: key-points -->
## Points clés

- Créez les espaces de travail dans le service avec une licence Pro ou PPU. Les lecteurs gratuits ont besoin de F64 ou supérieure, ou d'une capacité P.
- Publier le même nom de fichier remplace le modèle et le rapport. Les modifications faites dans le service ne reviennent pas dans le fichier .pbix.
- Un nouveau modèle issu d'un fichier .pbix sur OneDrive ou SharePoint n'est pas synchronisé toutes les heures par défaut.
- Un tableau de bord tient en une page, uniquement dans le service, sans segment sauf si vous épinglez une page dynamique.
- Application d'espace de travail : une par espace de travail, 25 audiences au plus, et les changements de mise en page n'apparaissent qu'après Mettre à jour l'application.
- Rôle d'espace de travail pour modifier ensemble, application pour un large public, partage pour un seul élément, Publier sur le web uniquement pour des données publiques.
- Les alertes fonctionnent sur les vignettes carte, KPI et jauge et sont personnelles. Les abonnements montrent les données du propriétaire.
- Promu demande l'autorisation d'écriture ; certifié demande un réviseur autorisé.
- Une passerelle est nécessaire pour les sources locales et de réseau privé. Le mode personnel est réservé à un utilisateur et à Import.
- 8 actualisations planifiées par jour en Pro, 48 en PPU, Premium et Fabric. Quatre échecs désactivent la planification.
- Références : [Applications d'espace de travail](https://learn.microsoft.com/power-bi/collaborate-share/service-create-distribute-apps), [Façons de partager](https://learn.microsoft.com/power-bi/collaborate-share/service-share-dashboards), [Passerelle de données locale](https://learn.microsoft.com/power-bi/connect-data/service-gateway-onprem), [Actualisation des données](https://learn.microsoft.com/power-bi/connect-data/refresh-data).
