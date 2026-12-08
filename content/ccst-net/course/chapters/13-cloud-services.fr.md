Une application peut tourner sur des serveurs installés dans les locaux de l'entreprise (en local, on premises) ou dans les centres de données d'un fournisseur (le cloud), et les utilisateurs peuvent y accéder depuis le bureau ou depuis chez eux. Pour un technicien réseau, ce choix décide du trajet du trafic, de la liaison qui devient critique et de qui répare quoi. L'examen vous demande de comparer les services cloud et locaux, de reconnaître les modèles de déploiement public, privé et hybride et les modèles de service SaaS, PaaS et IaaS, et de savoir ce dont le travail à distance et le travail hybride ont besoin côté réseau.

<!-- section: on-premises-vs-cloud | objectives: 1.4.1 -->
## Local ou cloud

| | En local (on premises) | Cloud |
| --- | --- | --- |
| Emplacement des serveurs | Dans les locaux de l'organisation ou son propre centre de données | Dans les centres de données d'un fournisseur |
| Qui achète et entretient le matériel | L'organisation | Le fournisseur |
| Coûts | Achat initial (dépense d'investissement), puis entretien | Paiement à l'usage (dépense d'exploitation) |
| Capacité | Fixée par le matériel acheté ; en ajouter prend des semaines | Ajoutée ou retirée en quelques minutes |
| Accès des utilisateurs à l'application | Par le LAN, ou par un VPN depuis l'extérieur | Par internet (ou une liaison WAN privée vers le fournisseur) |
| Ce qui tombe si la liaison internet est coupée | Les utilisateurs à distance seulement | Tous les utilisateurs de l'application, y compris ceux du bureau |
| Contrôle de l'emplacement des données et des réglages | Complet | Partagé avec le fournisseur, par contrat |

Le NIST définit le cloud computing (SP 800-145) comme un accès réseau à la demande à un ensemble partagé de ressources informatiques configurables, qui peuvent être provisionnées et libérées rapidement. Il en énumère **cinq caractéristiques essentielles** :

| Caractéristique | Signification |
| --- | --- |
| Libre-service à la demande (on-demand self-service) | Le client provisionne des serveurs ou du stockage sans passer par une personne chez le fournisseur |
| Large accès réseau (broad network access) | Les services sont accessibles par le réseau depuis des téléphones, des tablettes, des portables et des postes de travail |
| Mutualisation des ressources (resource pooling) | Les ressources du fournisseur servent de nombreux clients (multilocataire) |
| Élasticité rapide (rapid elasticity) | La capacité augmente et diminue rapidement selon la demande |
| Service mesuré (measured service) | L'usage est mesuré, ce qui permet une facturation à l'usage |

> **Piège d'examen.** « En local » désigne **l'emplacement** des serveurs et **leur propriétaire**, pas la technologie. Une salle de serveurs au sous-sol de l'entreprise qui fait tourner des machines virtuelles reste en local.

<!-- section: deployment-models | objectives: 1.4.1 -->
## Clouds public, privé et hybride

| Modèle | Définition (NIST) | Raison type |
| --- | --- | --- |
| **Cloud public** | Infrastructure ouverte à l'usage du grand public, dans les locaux du fournisseur | Aucun matériel à acheter, démarrage rapide, charges variables |
| **Cloud privé** | Infrastructure réservée à l'usage exclusif d'une organisation ; en local ou hors site, exploitée par l'organisation ou par un tiers | Réglementation, données qui doivent rester sous le contrôle de l'organisation |
| **Cloud hybride** | Deux clouds distincts ou plus (par exemple privé et public) reliés pour que données et applications puissent passer de l'un à l'autre | Garder les données sensibles dans le cloud privé et utiliser le cloud public pour le reste ou pour les pics |

Le NIST définit aussi un **cloud communautaire** (community cloud), partagé par des organisations qui ont des préoccupations communes (par exemple plusieurs hôpitaux soumis aux mêmes règles de conformité). Utiliser plusieurs fournisseurs de cloud public côte à côte, sans les relier entre eux, s'appelle généralement le **multicloud** (le NIST ne définit pas ce terme).

| Exigence | Modèle |
| --- | --- |
| « Une jeune entreprise veut des serveurs web dès demain sans acheter de matériel » | Public |
| « Les dossiers des patients doivent rester sur une infrastructure utilisée uniquement par l'hôpital » | Privé |
| « Garder la base clients dans notre propre centre de données et exécuter le site web dans le cloud d'un fournisseur » | Hybride |

> **Piège d'examen.** Un cloud privé se définit par son **usage exclusif**, pas par son emplacement : il peut être hébergé par un tiers. Un cloud hybride associe deux clouds distincts ou plus (privé, communautaire ou public) **reliés entre eux** pour que données et applications puissent passer de l'un à l'autre ; deux fournisseurs publics utilisés séparément, sans lien, c'est du multicloud.

<!-- section: service-models | objectives: 1.4.1 -->
## SaaS, PaaS et IaaS

Le modèle de service indique ce que gère le fournisseur et ce qui reste à la charge du client.

| Couche | En local | IaaS | PaaS | SaaS |
| --- | --- | --- | --- | --- |
| Données, utilisateurs et accès | Client | Client | Client | Client |
| Application | Client | Client | Client | Fournisseur |
| Runtime et intergiciels | Client | Client | Fournisseur | Fournisseur |
| Système d'exploitation | Client | Client | Fournisseur | Fournisseur |
| Virtualisation, serveurs, stockage, matériel réseau | Client | Fournisseur | Fournisseur | Fournisseur |
| Bâtiment, alimentation, refroidissement | Client | Fournisseur | Fournisseur | Fournisseur |

- **IaaS** (infrastructure as a service, infrastructure en tant que service) : vous louez des machines virtuelles, du stockage et des réseaux, et vous installez ce que vous voulez, système d'exploitation compris. C'est vous qui appliquez les correctifs du système d'exploitation. Exemples : Amazon EC2, Azure Virtual Machines, Google Compute Engine.
- **PaaS** (platform as a service, plateforme en tant que service) : vous déployez le code de votre application sur une plateforme exploitée par le fournisseur ; aucun système d'exploitation à gérer. Exemples : Azure App Service, Google App Engine.
- **SaaS** (software as a service, logiciel en tant que service) : vous utilisez une application finie, en général dans un navigateur ou une application ; vous modifiez tout au plus des réglages utilisateur. Exemples : Webex, Microsoft 365, une messagerie web. Le **tableau de bord Cisco Meraki** (Meraki dashboard), qui administre depuis le cloud les points d'accès, commutateurs et appliances de sécurité Meraki, est un service de gestion de réseau fourni de cette façon.

| Exigence | Modèle |
| --- | --- |
| « Fournir messagerie et réunions vidéo à 50 employés la semaine prochaine, sans serveur à gérer » | SaaS |
| « Les développeurs veulent déployer leur application web sans appliquer de correctifs aux serveurs » | PaaS |
| « Déplacer chez un fournisseur un serveur existant, avec ses réglages de système d'exploitation particuliers » | IaaS |

> **Piège d'examen.** Le client reste toujours responsable de ses **données et de ses comptes d'utilisateurs**, même en SaaS. Et une machine virtuelle dans le cloud relève de l'IaaS même si elle n'exécute qu'une application : qui gère le système d'exploitation fait de l'IaaS.

<!-- section: network-impact | objectives: 1.4.1 -->
## Ce que le cloud change pour le réseau

- **La connexion internet devient critique.** Quand les applications sont dans le cloud, une panne internet arrête le bureau. Les sites ont souvent deux liaisons internet chez des fournisseurs différents.
- **La bande passante et la latence vers le fournisseur comptent.** De nombreux utilisateurs d'applications SaaS et de réunions vidéo partagent la même liaison internet ; une liaison lente ou saturée se traduit par « l'application est lente ».
- **DNS et HTTPS partout.** On accède aux services cloud par leur nom, en HTTPS (TCP 443) ; un problème de DNS fait paraître toutes les applications cloud hors service.
- **Les règles de pare-feu** doivent autoriser les adresses et les ports du fournisseur, et un ping qui échoue ne prouve pas qu'un service cloud est en panne (les fournisseurs bloquent souvent ICMP).
- **Le réseau géré dans le cloud.** Avec Cisco Meraki, les équipements n'envoient au cloud Meraki que des **données de gestion** ; **le trafic des utilisateurs ne passe pas par le cloud** et va directement à sa destination sur le LAN ou le WAN. Si un équipement perd sa connexion au cloud, il continue de fonctionner avec sa **dernière configuration connue** jusqu'au rétablissement de la connexion ; la cause la plus fréquente est une panne de l'accès internet local.

> **Conseil d'examen.** Devant un symptôme qui touche toutes les applications cloud à la fois alors que les partages de fichiers et les imprimantes locales fonctionnent encore, vérifiez la liaison internet et le DNS avant les applications elles-mêmes.

<!-- section: remote-hybrid-work | objectives: 1.4.1 -->
## Travail à distance et travail hybride

Le **travail à distance** signifie que les employés travaillent hors du bureau, en général depuis chez eux ; le **travail hybride**, qu'ils partagent leur temps entre le bureau et d'autres lieux. Les deux reposent sur les mêmes éléments :

| Besoin | Comment il est couvert | Ce que vérifie le technicien |
| --- | --- | --- |
| Accès à internet | L'accès haut débit du domicile, un point d'accès mobile ou un Wi-Fi public | Le signal et le débit à domicile (test de vitesse), le routeur domestique |
| Accès aux applications internes | Un client **VPN d'accès à distance**, comme Cisco Secure Client, construit un tunnel chiffré entre le portable et l'entreprise | Le VPN est-il connecté ? Les identifiants et la MFA sont-ils acceptés ? |
| Accès aux applications SaaS | Directement par internet, sans VPN | Le DNS, le navigateur, l'état du service chez le fournisseur |
| Réunions et appels | Des services SaaS de collaboration (Webex, par exemple) | La latence, la gigue et la perte de paquets plus que la bande passante |
| Sécurité | Authentification multifacteur, chiffrement de l'appareil, Wi-Fi domestique protégé | Que l'appareil est à jour et conforme |

- Un **VPN site à site** relie deux réseaux (une agence et le siège) par leurs routeurs ou leurs pare-feu ; un **VPN d'accès à distance** relie l'appareil d'un utilisateur au réseau de l'entreprise.
- Avec un **tunnel complet** (full tunnel), tout le trafic du portable passe par le VPN vers l'entreprise ; avec un **tunnel partagé** (split tunnel), seul le trafic destiné aux réseaux de l'entreprise emprunte le tunnel, et le trafic internet et SaaS sort directement depuis le domicile.
- Les applications cloud et SaaS facilitent le travail hybride : on y accède de la même façon depuis le bureau et depuis chez soi.

> **Piège d'examen.** Le **travail hybride** (bureau plus domicile) n'a rien à voir avec le **cloud hybride** (cloud privé plus cloud public). Regardez quel mot accompagne « hybride ».

<!-- section: key-points -->
## Points clés

- En local : vos locaux, votre matériel, un coût initial, un contrôle complet. Cloud : les centres de données d'un fournisseur, paiement à l'usage, élasticité, accès par internet.
- Les cinq caractéristiques du NIST : libre-service à la demande, large accès réseau, mutualisation des ressources, élasticité rapide, service mesuré.
- Public (ouvert à tous), privé (une seule organisation, où qu'il soit hébergé), hybride (clouds distincts reliés, typiquement privé et public) ; le cloud communautaire et le multicloud existent aussi.
- IaaS : vous gérez le système d'exploitation et tout ce qui est au-dessus. PaaS : vous apportez le code et les données. SaaS : vous utilisez seulement l'application ; données et comptes restent toujours à vous.
- Les services cloud rendent critiques la liaison internet, le DNS et HTTPS ; Meraki n'envoie au cloud que des données de gestion et continue de fonctionner avec sa dernière configuration si le cloud est injoignable.
- Le travail à distance et le travail hybride reposent sur l'internet du domicile, un VPN d'accès à distance pour les applications internes, le SaaS pour le reste, et la MFA.
