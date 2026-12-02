Passer au cloud change la façon dont une entreprise paie son informatique et la personne qui doit surveiller la facture. Ce chapitre traite du passage du CapEx à l'OpEx, de la gouvernance financière du cloud (FinOps), de la hiérarchie des ressources et des outils qui gardent la consommation sous contrôle.

<!-- section: capex-opex-tco | objectives: 6.1.1 -->
## Du CapEx à l'OpEx et coût total de possession

| | Sur site | Cloud |
| --- | --- | --- |
| Modèle de dépense | **CapEx** (dépenses d'investissement) : acheter d'avance serveurs, stockage, équipements réseau et espace de centre de données, puis les amortir sur plusieurs années | **OpEx** (dépenses opérationnelles) : payer ce que vous consommez, comme une dépense d'exploitation récurrente |
| Capacité | Dimensionnée pour le pic attendu, souvent inutilisée le reste du temps | Augmentée et réduite selon la demande |
| Risque principal | Surdimensionnement ou sous-dimensionnement | Des factures variables qui grossissent si personne ne les surveille |

Le **coût total de possession (TCO)** regroupe tous les coûts d'une solution sur sa durée de vie, pas seulement le prix d'achat : matériel et licences logicielles, locaux (espace, électricité, refroidissement), personnel qui l'entretient, mises à niveau et indisponibilités. Google recommande d'évaluer le TCO, y compris les coûts indirects et l'impact sur l'activité, plutôt que les seuls coûts initiaux.

Le cloud réduit en général le TCO, car Google exploite l'infrastructure et la capacité suit la demande. Pour les charges de travail stables, les remises sur engagement d'utilisation (committed use discounts) baissent encore les prix en échange d'un engagement d'un ou trois ans.

> **Piège d'examen.** OpEx ne signifie ni « moins cher » ni « fixe ». Cela signifie pas de gros investissement initial et des coûts qui varient avec l'usage ; sans gouvernance, la facture peut dépasser le budget sur site.

<!-- section: financial-governance | objectives: 6.1.2 -->
## Gouvernance financière du cloud et outils de gestion des coûts

Sur site, la finance approuve les achats une fois par cycle budgétaire. Dans le cloud, n'importe quel ingénieur peut dépenser en quelques minutes. Google recommande le **FinOps cloud** : un cadre opérationnel et un changement culturel qui réunit technologie, finance et métiers pour instaurer la responsabilité financière.

| Qui | Rôle dans la gestion des coûts du cloud |
| --- | --- |
| Équipe FinOps centrale (réduite, transverse) | Fixe les normes de gouvernance, fournit outils et rapports ; elle rend les équipes autonomes au lieu de faire elle-même toute l'optimisation |
| Responsables des charges de travail (équipes d'ingénierie) | Assument le coût de ce qu'elles exploitent et appliquent les optimisations, car elles connaissent le mieux la charge de travail |
| Finance et achats | Prévisions, budgets, achats centralisés comme les engagements |
| Responsables métier | Objectifs métier et indicateurs de valeur, comme le coût par client |

Les outils de gestion des coûts de Google Cloud sont fournis sans frais supplémentaires :

| Besoin | Outil |
| --- | --- |
| Voir les tendances des coûts et la prévision de la période | Rapports Cloud Billing |
| Être averti quand les dépenses atteignent un pourcentage d'un plan | Budgets et alertes budgétaires |
| Analyser les données de facturation détaillées en SQL et créer des tableaux de bord | Export Cloud Billing vers BigQuery, avec Data Studio (anciennement Looker Studio) ou Looker |
| Répartir les coûts par service, équipe ou environnement | Hiérarchie des ressources (projets, dossiers) et libellés |
| Trouver des économies : ressources inactives ou surdimensionnées, engagements | Recommandations (Recommender) et FinOps hub |
| Limiter l'usage | Quotas et budgets avec plafond de dépenses (spend cap budgets) |
| Contrôler qui peut dépenser et qui peut voir les coûts | Rôles IAM de facturation et règles d'administration |

<!-- section: people-process-technology | objectives: 6.1.3 -->
## Personnes, processus et technologie

Le guide de l'examen, comme le guide de Google pour débuter avec le FinOps, présente le contrôle des coûts selon trois dimensions. Contrôler les coûts exige les trois. La page FinOps actuelle de Google regroupe les mêmes idées en quatre piliers : responsabilisation et accompagnement (accountability and enablement), mesure et réalisation de la valeur (measurement and realization), optimisation des coûts (cost optimization), outils et accélérateurs (tools and accelerators).

| Dimension | Ce qu'elle couvre | Exemples |
| --- | --- | --- |
| **Personnes** | Une culture de sensibilisation aux coûts et de responsabilité ; la collaboration entre ingénierie, finance et métiers | Les équipes voient et assument leurs coûts ; une équipe FinOps centrale |
| **Processus** | Un cycle itératif : **informer** (visibilité, répartition), **optimiser** (redimensionnement, engagements), **exploiter** (gouvernance continue) | Répartition des coûts, budgets et prévisions, revue des recommandations |
| **Technologie** | Des outils de visibilité, de contrôle et d'automatisation | Rapports de facturation, budgets, recommandations, quotas |

> **Piège d'examen.** Quand les ingénieurs ignorent ce que coûtent leurs ressources ou que personne ne se sent responsable, la réponse est un changement de **personnes** ou de **processus** (visibilité, responsabilité, équipe FinOps), pas un outil de plus. Les outils seuls ne contrôlent pas les coûts.

<!-- section: resource-hierarchy | objectives: 6.1.4 -->
## La hiérarchie des ressources

| Niveau | Ce que c'est |
| --- | --- |
| **Nœud d'organisation** | La racine, qui représente l'entreprise ; nécessite un compte Google Workspace ou Cloud Identity |
| **Dossiers** (facultatifs) | Regroupent des projets et d'autres dossiers, en général par service, équipe ou environnement ; forment des frontières d'isolation |
| **Projets** (obligatoires) | L'entité d'organisation fondamentale : services, ressources et facturation se gèrent par projet. L'ID du projet est choisi à la création et ne peut pas changer ; le nom du projet, si |
| **Ressources** | VM Compute Engine, buckets Cloud Storage, ensembles de données BigQuery... chacune appartient à un seul projet |

Chaque ressource, sauf l'organisation, a exactement un parent.

| Avantage | Comment la hiérarchie l'apporte |
| --- | --- |
| **Contrôle des accès** | Un rôle IAM accordé sur un dossier est hérité par tous les dossiers et projets qu'il contient : accordez-le une fois, au bon niveau |
| **Héritage et propagation** | Les stratégies d'autorisation, les stratégies de refus et les règles d'administration descendent la hiérarchie. La stratégie d'autorisation effective est l'**union** de la stratégie de la ressource et des stratégies héritées |
| **Sécurité et conformité** | Les règles d'administration posent des garde-fous sur **ce qui** peut être configuré (par exemple, les emplacements où créer des ressources) ; IAM contrôle **qui** peut agir |
| **Visibilité et audit** | Les administrateurs voient tous les projets, ce qui évite les projets fantômes ; journaux d'audit et coûts s'examinent par projet, dossier ou organisation |

Les **libellés** (paires clé-valeur comme `team:marketing` ou `env:prod`) complètent la hiérarchie pour la répartition des coûts : les rapports de facturation peuvent regrouper et filtrer les coûts par libellé.

> **Piège d'examen.** Un rôle accordé sur un dossier ne peut pas être retiré par une stratégie plus restrictive sur un projet en dessous : les stratégies d'autorisation s'additionnent. Accordez l'accès au niveau le plus bas nécessaire (moindre privilège).

<!-- section: consumption-control | objectives: 6.1.5 -->
## Contrôler la consommation cloud

| Mécanisme | Ce qu'il fait | Effet sur les dépenses |
| --- | --- | --- |
| **Quotas de ressources** | Limitent la quantité d'une ressource qu'un projet peut utiliser, ou son rythme. Un administrateur peut abaisser un quota, par exemple les requêtes d'API par jour, pour plafonner l'usage | Bloque l'usage au-delà du quota |
| **Budgets et règles de seuil** | Un budget suit les dépenses (compte de facturation, projets, services ou un libellé) par rapport à un montant. Les règles de seuil alertent à des pourcentages des dépenses **réelles** ou **prévues** (par défaut 50 %, 90 %, 100 % du réel) par e-mail ou Pub/Sub | Alertes uniquement, sauf si les notifications Pub/Sub déclenchent une action automatisée |
| **Budgets avec plafond de dépenses** | Pour un projet et un service éligible (Gemini API, Gemini Enterprise Agent Platform, Cloud Run, Cloud Run functions), mettent en pause tout nouvel usage quand la dépense estimée dépasse le montant | Met ce service en pause ; les ressources persistantes continuent de tourner |
| **Rapports Cloud Billing** | Graphiques des coûts par projet, service, SKU ou libellé, avec une prévision | Visibilité uniquement |
| **Dynamic Workload Scheduler** | Planification de capacité pour GPU et TPU (AI Hypercomputer). **Flex-start** : obtenir des accélérateurs dès qu'ils sont disponibles, jusqu'à sept jours, à prix réduit. **Calendar mode** : réserver de la capacité pour une date de début et une durée choisies | Évite de garder des accélérateurs coûteux inactifs « au cas où » |
| **VM Spot** | Capacité Compute Engine excédentaire à forte remise (jusqu'à 91 %) ; Compute Engine peut les préempter à tout moment et aucun SLA ne les couvre | Réduit le coût des traitements tolérants aux pannes |

| Exigence | Réponse |
| --- | --- |
| Être averti avant que le dépassement ne se produise | Règle de seuil sur les dépenses prévues |
| Empêcher un script incontrôlé d'appeler une API des millions de fois | Abaisser le quota de l'API |
| Exécuter des traitements par lots interruptibles au prix le plus bas | VM Spot |
| Obtenir des GPU pour un entraînement de deux semaines qui démarre le mois prochain | Dynamic Workload Scheduler, Calendar mode |

> **Piège d'examen.** Un budget ordinaire n'arrête jamais les dépenses : il ne fait qu'alerter. Les VM Spot conviennent aux traitements par lots et sans état, jamais à une base de données ni à une charge de travail qui ne doit pas être interrompue.

<!-- section: key-points -->
## Points clés

- Le cloud fait passer du CapEx à l'OpEx ; comparez le coût total de possession, pas les prix d'achat.
- Le FinOps réunit technologie, finance et métiers ; les responsables des charges de travail assument leurs coûts. Il exige personnes, processus et technologie.
- Organisation, dossiers, projets, ressources : les stratégies sont héritées vers le bas ; les stratégies d'autorisation s'additionnent.
- Les quotas limitent l'usage, les budgets alertent, les plafonds de dépenses mettent en pause les services éligibles, les rapports donnent de la visibilité, les VM Spot et Dynamic Workload Scheduler réduisent le coût du calcul et des accélérateurs.
