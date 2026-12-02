Moderniser l'infrastructure commence par le vocabulaire. L'examen vous donne un court scénario (une application ancienne, une échéance, un budget, une volonté d'innover) et vous demande quelle approche de migration, quel terme de calcul ou quel avantage des API il décrit.

<!-- section: migration-terms | objectives: 4.1.1 -->
## Termes de la migration cloud

Une **charge de travail** est une application ou un ensemble de services liés, avec ses données et son infrastructure, que l'entreprise déplace ou modernise comme un tout. Une migration se planifie charge de travail par charge de travail, par vagues.

La **découverte et l'évaluation** viennent en premier : inventorier les serveurs, les bases de données et les applications, cartographier leurs dépendances, mesurer leurs performances et estimer le coût total de possession (TCO) dans Google Cloud. Le hub d'évaluation de Google est **Migration Center** (découverte automatique ou inventaires importés, rapports de TCO, cartographie des dépendances, recommandations de produits). Le framework de migration de Google se poursuit ensuite par la **planification** (zone d'accueil : identités, structure des projets, réseau), le **déploiement** (déplacer les charges de travail) et l'**optimisation** (améliorer le coût, les performances et la résilience une fois dans le cloud).

Pour chaque charge de travail, l'évaluation choisit une voie :

| Voie | Autre nom | Ce qui se passe | Choisissez-la quand |
| --- | --- | --- | --- |
| **Supprimer** (retire) | | Arrêter la charge de travail | Elle n'est plus utilisée ou fait doublon avec un autre système |
| **Conserver** (retain) | | La garder où elle est, pour l'instant | Une réglementation, la latence, un investissement matériel récent ou une dépendance bloque le déplacement |
| **Réhéberger** (rehost) | Lift and Shift | La déplacer telle quelle, en général sous forme de machines virtuelles sur Compute Engine | Un contrat de centre de données se termine bientôt ; la rapidité et le faible risque comptent plus que les avantages du cloud |
| **Changer de plate-forme** (replatform) | Move and Improve | La déplacer avec quelques changements qui apportent des services gérés, par exemple une base de données autogérée passée sur Cloud SQL ou une application packagée en conteneurs | L'équipe veut certains avantages du cloud (moins d'administration, autoscaling) sans réécrire le code |
| **Refactoriser** (refactor) | | Modifier le code et l'architecture pour utiliser des services cloud natifs, par exemple découper un monolithe en microservices | L'application est stratégique et doit évoluer, livrer plus vite ou coûter moins cher à exploiter |
| **Réinventer** (reimagine) | Rebuild, Rip and Replace | Remplacer l'application par une nouvelle application cloud native ou par un produit SaaS | L'application existante ne peut plus du tout répondre aux besoins métier |

L'effort, le coût et le risque augmentent du réhébergement à la réinvention, tout comme les avantages du cloud. Les charges de travail réhébergées ne sont pas optimisées pour le cloud : les applications existantes migrent donc souvent en plusieurs étapes, d'abord réhébergées pour quitter vite un centre de données, puis modernisées.

> **Piège d'examen.** Les libellés varient selon les sources. Le guide de l'examen associe **changer de plate-forme** (replatform) à « Move and Improve » ; l'Architecture Center de Google appelle le replatform « lift and optimize » et réserve « move and improve » au refactor ; il nomme aussi re-architect le découpage d'un monolithe en microservices, une approche absente du guide de l'examen (comptez-la comme une refactorisation). Répondez selon **ce qui change** : rien (réhéberger), la plate-forme sous le code (changer de plate-forme), le code lui-même (refactoriser), tout (réinventer).

<!-- section: compute-terms | objectives: 4.1.2 -->
## Termes du cloud computing

| Terme | Signification |
| --- | --- |
| **Machine virtuelle (VM)** | Un ordinateur logiciel avec son propre système d'exploitation, qui s'exécute sur un hôte physique partagé avec d'autres VM. Vous gérez l'OS et tout ce qui est au-dessus |
| **Conteneur** | Un package contenant une application, ses bibliothèques et ses dépendances, qui partage le noyau de l'OS de l'hôte. Plus léger et plus rapide à démarrer qu'une VM, il s'exécute de la même façon sur un portable, sur site ou dans n'importe quel cloud |
| **Conteneurisation** | Le fait de packager des applications en conteneurs, souvent la première étape de modernisation |
| **Applications, microservices** | Une application monolithique est une seule unité déployable ; une architecture de microservices la découpe en petits services indépendants qui font chacun une tâche et communiquent par API, si bien que chacun peut être mis à jour et mis à l'échelle séparément |
| **Informatique sans serveur** | Le fournisseur exécute et met à l'échelle les serveurs ; vous déployez du code ou un conteneur, il descend à zéro instance au repos et vous ne payez que pendant son exécution |
| **VM Spot** | Des VM qui utilisent la capacité inutilisée de Compute Engine avec une forte remise, mais Google peut les arrêter à tout moment et elles n'ont pas de SLA. Adaptées aux traitements par lots tolérants aux pannes, au rendu, aux tests d'intégration continue |
| **Kubernetes** | Système Open Source qui déploie, met à l'échelle et répare des conteneurs sur un cluster de machines (orchestration) |
| **Autoscaling** | Ajouter ou retirer automatiquement des ressources (VM, conteneurs) quand la demande varie |
| **Équilibrage de charge** | Répartir le trafic entrant entre plusieurs instances, pour qu'aucune ne soit surchargée et qu'une instance en panne soit contournée |
| **Services gérés** | Des services dont l'infrastructure, les correctifs, les sauvegardes et la mise à l'échelle sont exploités par Google, comme Cloud SQL ou BigQuery, pour que les équipes se concentrent sur l'application |

> **Piège d'examen.** Les VM Spot sont le calcul le moins cher, mais jamais la réponse pour une charge de travail qui ne peut pas être interrompue, comme une base de données de production ou un service de paiement. L'autoscaling ajoute de la capacité ; l'équilibrage de charge répartit le trafic sur cette capacité. Ils fonctionnent ensemble mais sont des termes différents.

<!-- section: api-definition | objectives: 4.3.1 -->
## Qu'est-ce qu'une API

Une **interface de programmation d'application (API)** est un ensemble de règles et un contrat publié qui permettent à un logiciel de demander des données ou un service à un autre, sans savoir comment l'autre est construit. L'appelant envoie une requête (par exemple « prix du produit 42 »), l'API renvoie une réponse structurée, généralement du JSON sur HTTPS.

Les API **découplent** les systèmes : le backend peut être réécrit, déplacé vers le cloud ou remplacé tant que le contrat de l'API reste le même, et les applications qui l'appellent continuent de fonctionner. Les microservices communiquent entre eux par des API, et la modernisation d'un système existant commence souvent par placer des API devant lui.

<!-- section: api-opportunities | objectives: 4.3.2 -->
## Opportunités commerciales des API publiques

Exposer des API aux partenaires et aux développeurs externes transforme les données et les services internes en **produits numériques** :

| Opportunité | Exemple |
| --- | --- |
| **Nouveaux canaux** | L'API de catalogue et de commande d'un distributeur permet aux places de marché et aux applications partenaires de vendre ses produits |
| **Écosystèmes** | Une compagnie aérienne publie des API d'état des vols et de réservation sur lesquelles s'appuient des applications de voyage |
| **Monétisation directe** | Une société météo facture les développeurs à l'appel d'API, par niveau d'abonnement, ou avec un niveau gratuit puis un usage payant |
| **Partage des revenus** | Un prestataire de paiement partage ses revenus avec les développeurs dont les applications apportent des transactions |
| **Innovation plus rapide** | Les partenaires créent des services que l'entreprise n'aurait pas construits elle-même |

Une API publique est un produit : elle a besoin de documentation, d'intégration des développeurs, de sécurité, de limites d'utilisation, de tarifs et d'analyses. C'est ce qu'apporte la gestion des API.

<!-- section: apigee | objectives: 4.3.3 -->
## Apigee API Management

**Apigee** est la plate-forme de gestion des API de Google Cloud. Elle place un **proxy d'API** entre les clients et les services de backend : les clients appellent le proxy, jamais directement le backend. Les règles appliquées dans le proxy ajoutent des fonctionnalités sans modifier le code du backend.

| Fonctionnalité | Valeur commerciale |
| --- | --- |
| **Règles de sécurité** : clés API, OAuth, protection contre les menaces | Seules les applications enregistrées et autorisées atteignent les backends |
| **Gestion du trafic** : quotas, limitation du débit, mise en cache | Les backends sont protégés des pics ; les gros consommateurs sont limités selon leur forfait |
| **Portail des développeurs** | Les développeurs découvrent les API, lisent la documentation et enregistrent leurs applications en libre-service |
| **Analyses et surveillance** | Voir qui utilise quelle API, le trafic, les erreurs et la latence ; alerter en cas d'anomalie |
| **Produits d'API et monétisation** | Regrouper des API en produits, y associer des **forfaits** (rate plans : frais d'activation, frais récurrents et frais à la consommation, prépayés ou postpayés ; en postpayé, le fournisseur d'API facture ses clients, Apigee n'émet pas de factures), partager les revenus avec les développeurs |
| **Découplage du backend** | Systèmes existants, microservices et backends SaaS sont exposés par une interface unique et cohérente, et peuvent changer derrière elle |

Apigee s'exécute comme un service géré de Google Cloud ; **Apigee hybrid** exécute le runtime dans les propres clusters Kubernetes de l'entreprise, sur site ou dans un autre cloud, tandis que Google gère le plan de contrôle.

> **Conseil d'examen.** « Exposer des systèmes existants aux partenaires sous forme d'API sécurisées, documentées et monétisées, avec des analyses d'utilisation » : c'est Apigee. Apigee gère les API ; il n'héberge pas le code du backend (c'est le rôle de Cloud Run, GKE ou Compute Engine).

<!-- section: key-points -->
## Points clés

- Charge de travail : l'unité de migration. La découverte et l'évaluation (Migration Center) viennent en premier, puis planifier, déployer, optimiser.
- Supprimer (arrêter), conserver (garder), réhéberger (Lift and Shift, aucun changement), changer de plate-forme (Move and Improve, services gérés), refactoriser (modifier le code), réinventer (reconstruire ou remplacer).
- Les VM virtualisent le matériel ; les conteneurs packagent une application et partagent le noyau ; Kubernetes orchestre les conteneurs ; le sans serveur masque les serveurs et descend à zéro.
- VM Spot : les moins chères, arrêtables à tout moment, sans SLA, pour les travaux tolérants aux pannes.
- Une API est un contrat entre programmes ; elle découple les consommateurs du backend.
- Les API publiques créent des canaux, des écosystèmes et des revenus ; Apigee ajoute sécurité, quotas, portail des développeurs, analyses et monétisation.
