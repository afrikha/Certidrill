Exploiter dans le cloud change la façon de travailler des équipes : au lieu de vérifier les serveurs un par un, elles observent des systèmes entiers, fixent des objectifs de fiabilité mesurables et conçoivent en prévoyant les pannes. Ce chapitre traite de Google Cloud Observability, du vocabulaire de base des opérations, de la conception résiliente, des quatre signaux clés, et des concepts DevOps et SRE derrière les SLI, SLO et SLA.

<!-- section: observability | objectives: 6.2.1 -->
## Moderniser les opérations avec Google Cloud Observability

**Google Cloud Observability** (anciennement la suite Operations, et avant cela Stackdriver) est l'ensemble de services managés qui collectent métriques, journaux et traces pour que les équipes comprennent le comportement, l'état et les performances de leurs applications.

| Produit | Ce qu'il fait | Question type |
| --- | --- | --- |
| **Cloud Monitoring** | Collecte les métriques ; tableaux de bord, règles d'alerte, tests de disponibilité, surveillance des SLO | « Alerter l'équipe quand le temps de réponse augmente » |
| **Cloud Logging** | Collecte, stocke, recherche et achemine les journaux, y compris les journaux d'audit | « Trouver qui a supprimé une VM hier » |
| **Error Reporting** | Trouve les erreurs dans les journaux et les regroupe, pour faire ressortir les nouvelles | « Compter et regrouper les plantages d'une application » |
| **Cloud Trace** | Suit une requête à travers les composants d'une application distribuée et montre d'où vient la latence | « Quel microservice ralentit le paiement ? » |
| **Cloud Profiler** | Analyse en continu l'usage du processeur et de la mémoire par le code en production, avec une faible surcharge | « Quelle fonction consomme le plus de processeur ? » |
| **Managed Service for Prometheus** | Collecte les métriques Prometheus sans exploiter le stockage Prometheus | « Garder nos outils Prometheus, en managé » |

Cloud Monitoring et Cloud Logging sont activés par défaut dans chaque projet. L'observabilité modernise les opérations en remplaçant des vérifications manuelles et réactives par une vue centrale, fondée sur les données, de chaque service : les équipes détectent les problèmes avant que les utilisateurs ne les signalent, trouvent plus vite les causes et automatisent les réponses.

> **Conseil d'examen.** Trace répond à « où la requête est-elle lente ? », Profiler à « quel code consomme les ressources ? », Error Reporting à « quelles erreurs sont nouvelles ? ». Monitoring alerte ; Logging conserve les preuves.

<!-- section: operations-terms | objectives: 6.2.2 -->
## Termes des opérations cloud

| Terme | Signification |
| --- | --- |
| **Excellence opérationnelle** | Concevoir, exécuter et gérer des solutions cloud pour qu'elles apportent valeur, performances, sécurité et fiabilité ; c'est aussi une culture d'amélioration continue. Un pilier du Google Cloud Well-Architected Framework |
| **Fiabilité** | La capacité d'un système à remplir de façon constante les fonctions prévues dans les conditions définies |
| **Disponibilité** | La part du temps pendant laquelle un service est utilisable, exprimée en général en pourcentage (« trois neuf » = 99,9 %) |
| **Haute disponibilité** | Une conception qui garde un service disponible malgré la panne d'un composant, grâce à la redondance |
| **Résilience** | La capacité à résister aux pannes et à s'en remettre |
| **Reprise après sinistre** | Le rétablissement du service et des données après un événement majeur, comme la perte d'une région |

Le pilier excellence opérationnelle a cinq principes : assurer la préparation opérationnelle et les performances avec CloudOps (SLO, surveillance, planification de la capacité), gérer les incidents et les problèmes, gérer et optimiser les ressources cloud, automatiser et gérer les changements, et améliorer et innover en continu.

> **Piège d'examen.** La haute disponibilité garde le service en marche quand un composant tombe en panne ; la reprise après sinistre le rétablit après un événement majeur ; les sauvegardes protègent les données, pas la disponibilité. Lisez lequel la question demande.

<!-- section: resilient-design | objectives: 6.2.3 -->
## Concevoir une infrastructure et des processus résilients

Google Cloud est organisé en **régions**, des zones géographiques indépendantes composées de **zones**. Une zone est un domaine de défaillance : déployez sur plusieurs zones pour la haute disponibilité, et sur plusieurs régions pour survivre à une panne régionale.

| Technique | Protège contre | Exemples Google Cloud |
| --- | --- | --- |
| **Redondance** : dupliquer les composants critiques | La panne d'une instance ou d'une zone | Plusieurs VM dans des zones différentes derrière un équilibreur de charge ; services régionaux |
| **Réplication** : garder des copies des données dans d'autres emplacements | La perte d'une zone ou d'une région | Cloud Storage multirégional, configurations multirégionales de Spanner, haute disponibilité de Cloud SQL |
| **Infrastructure évolutive** : ajouter des instances quand la charge augmente | La surcharge pendant les pics de trafic | Groupes d'instances gérés avec autoscaling, GKE, Cloud Run |
| **Sauvegardes** : copies à un instant donné conservées à part | La corruption, la suppression accidentelle, les rançongiciels | Backup and DR Service, avec des coffres de sauvegarde immuables |

Les **processus** résilients comptent autant que l'infrastructure. Le pilier fiabilité de Google demande de fixer des objectifs réalistes fondés sur l'expérience utilisateur, de concevoir pour une dégradation progressive (garder les fonctions essentielles quand une partie tombe en panne), de tester régulièrement la reprise après une panne et après une perte de données, et de mener des post-mortem approfondis.

Deux objectifs orientent les choix de sauvegarde et de reprise : l'**objectif de délai de reprise (RTO)**, la durée maximale acceptable pour rétablir le service, et l'**objectif de point de reprise (RPO)**, la perte de données maximale acceptable, mesurée en temps.

> **Piège d'examen.** La réplication n'est pas une sauvegarde : une suppression ou une corruption est répliquée elle aussi. Pour récupérer les données de la veille, il faut une sauvegarde.

<!-- section: golden-signals | objectives: 6.2.4 -->
## Mesurer les performances et la fiabilité : les quatre signaux clés

La pratique SRE de Google indique que si vous ne pouvez mesurer que quatre métriques d'un système exposé aux utilisateurs, ce sont ces quatre signaux clés (golden signals) :

| Signal | Mesure | Exemple |
| --- | --- | --- |
| **Latence** | Le temps nécessaire pour traiter une requête ; suivez à part les requêtes en échec, car une erreur lente est pire qu'une erreur rapide | Temps de réponse au 95e centile |
| **Trafic** | La demande exercée sur le système | Requêtes HTTP par seconde, transactions par minute |
| **Erreurs** | Le taux de requêtes qui échouent, explicitement (HTTP 500) ou implicitement (code de succès avec un contenu erroné) | Pourcentage de paiements en échec |
| **Saturation** | Le taux de remplissage de la ressource la plus contrainte ; les performances se dégradent souvent avant 100 % | Usage du processeur, de la mémoire ou du disque, longueur de file d'attente |

La latence et le trafic décrivent les **performances** (à quelle vitesse, en quelle quantité) ; les erreurs et la disponibilité décrivent la **fiabilité** (avec quelle constance). Les centiles révèlent ce que les moyennes cachent : quelques requêtes très lentes sont invisibles dans une moyenne.

<!-- section: devops-sre | objectives: 6.2.5 -->
## DevOps, SRE et niveaux de service

Le **DevOps** est une culture et un ensemble de pratiques qui rapprochent développement et exploitation pour livrer des changements plus vite et plus sûrement. L'**ingénierie de la fiabilité des sites (SRE)** est la façon concrète dont Google le met en œuvre (« class SRE implements interface DevOps ») : des ingénieurs appliquent le génie logiciel à l'exploitation.

| Idée DevOps | Pratique SRE |
| --- | --- |
| Réduire les silos organisationnels | Responsabilité partagée de la production entre développeurs et SRE |
| Accepter l'échec comme normal | Post-mortem sans reproche ; marges d'erreur |
| Mettre en œuvre des changements progressifs | Mises en production petites et fréquentes, avec tests automatisés et retour arrière rapide |
| Tirer parti des outils et de l'automatisation | Réduire le **toil** : le travail manuel et répétitif qu'une machine pourrait faire |
| Tout mesurer | SLI et SLO |

| Terme | Définition | Exemple |
| --- | --- | --- |
| **SLI**, indicateur de niveau de service | Une mesure des performances | Part des requêtes traitées avec succès en moins de 300 ms |
| **SLO**, objectif de niveau de service | Une valeur cible pour un SLI sur une période | 99,9 % des requêtes sur 30 jours glissants |
| **SLA**, contrat de niveau de service | Un engagement contractuel envers les clients, avec des conséquences (comme des crédits de service) s'il n'est pas tenu | 99,5 % de disponibilité mensuelle |
| **Marge d'erreur** (error budget) | 1 moins le SLO : le manque de fiabilité que l'équipe peut consacrer aux mises en production et aux expériences | 0,1 % des requêtes |

Quand la marge d'erreur est épuisée, l'équipe ralentit les nouvelles fonctionnalités et travaille sur la fiabilité ; tant qu'il en reste, elle peut livrer plus vite.

> **Piège d'examen.** Le SLO doit être **plus strict** que le SLA pour que l'équipe réagisse avant que les clients n'aient droit à quoi que ce soit. Un SLO de 100 % est une mauvaise pratique : il ne laisse aucune marge d'erreur et bloque tout changement.

<!-- section: key-points -->
## Points clés

- Google Cloud Observability : Monitoring (métriques, alertes), Logging (journaux, audit), Error Reporting (erreurs regroupées), Trace (latence des requêtes), Profiler (usage des ressources par le code).
- Fiabilité = fonctionner de façon constante ; haute disponibilité = survivre aux pannes de composants grâce à la redondance ; reprise après sinistre = se rétablir après un événement majeur.
- Résilience : redondance sur plusieurs zones, réplication, autoscaling, sauvegardes et processus de reprise testés. La réplication n'est pas une sauvegarde.
- Signaux clés : latence, trafic, erreurs, saturation.
- Le SLI mesure, le SLO fixe la cible, le SLA engage contractuellement ; SLO plus strict que le SLA ; marge d'erreur = 1 − SLO.
