Quand un incident touche des données réglementées, la loi ou un contrat décide qui doit être prévenu et dans quel délai. L'examen vous demande d'associer un type de données à son cadre de conformité, de connaître les délais de notification classiques, de distinguer une politique d'un plan et d'une procédure, et de remettre dans l'ordre les phases du cycle de vie de la réponse aux incidents de la NIST SP 800-61.

<!-- section: compliance-frameworks | objectives: 5.3.1 -->
## Cadres de conformité

| Cadre | Protège | S'applique à | Défini par |
| --- | --- | --- | --- |
| **RGPD** (règlement général sur la protection des données, GDPR) | Les **données à caractère personnel** des personnes situées dans l'Union européenne | Les organisations qui traitent ces données, y compris certaines établies hors de l'UE | Droit de l'UE |
| **HIPAA** (Health Insurance Portability and Accountability Act) | Les **informations de santé protégées (PHI)** | Les entités couvertes américaines (assureurs santé, prestataires de soins, chambres de compensation) et leurs partenaires commerciaux (business associates) | Loi fédérale américaine |
| **PCI DSS** (Payment Card Industry Data Security Standard) | Les **données des titulaires de carte** et les données d'authentification sensibles | Toute entité qui stocke, traite ou transmet des données de carte : commerçants, processeurs, acquéreurs, émetteurs, prestataires de services | PCI Security Standards Council (secteur privé), imposé par les réseaux de cartes (payment brands) et les acquéreurs |
| **FERPA** (Family Educational Rights and Privacy Act) | Les **dossiers scolaires** (education records) des élèves et étudiants | Les écoles et universités qui reçoivent des fonds du ministère américain de l'Éducation | Loi fédérale américaine |
| **FISMA** (Federal Information Security Modernization Act of 2014) | Les systèmes d'information du **gouvernement fédéral américain** | Les agences fédérales et les systèmes exploités pour leur compte | Loi fédérale américaine ; le NIST rédige les normes |

- Avec FERPA, les droits des parents passent à l'élève à 18 ans ou à son entrée dans l'enseignement supérieur (l'« eligible student »).
- PCI DSS est un ensemble d'exigences techniques et opérationnelles, pas une loi : c'est le réseau de cartes ou l'acquéreur qui gère le programme de conformité qui décide si une entité doit s'y conformer et faire valider sa conformité.
- Un même incident peut relever de plusieurs cadres : l'ordinateur portable volé dans un hôpital universitaire peut contenir des PHI, des dossiers d'étudiants et des numéros de carte.

> **Piège d'examen.** Associez les **données**, pas le secteur d'activité. La boutique en ligne d'un hôpital qui laisse fuir des numéros de carte relève de PCI DSS ; le même hôpital qui laisse fuir des dossiers de patients relève de HIPAA. PCI DSS est le seul des cinq qui n'est pas une loi.

<!-- section: reporting-notification | objectives: 5.3.2 -->
## Exigences de signalement et de notification

Les cadres de conformité modifient la gestion des incidents surtout par **qui doit être notifié, et dans quel délai**. Le délai court en général à partir du moment où l'organisation a connaissance de la violation, pas à partir de la fin de l'enquête.

| Cadre | Qui est notifié | Délai |
| --- | --- | --- |
| RGPD, article 33 | L'**autorité de contrôle** (autorité de protection des données, la CNIL en France) | Dans les meilleurs délais et, si possible, **72 heures au plus tard** après en avoir pris connaissance ; une notification plus tardive doit être motivée. Inutile si la violation n'est pas susceptible d'engendrer un risque pour les personnes |
| RGPD, article 34 | Les **personnes concernées** | Dans les meilleurs délais, quand la violation est susceptible d'engendrer un **risque élevé** pour elles (inutile si, par exemple, les données étaient chiffrées) |
| RGPD, sous-traitant | Le **responsable du traitement** | Dans les meilleurs délais après en avoir pris connaissance |
| HIPAA | Chaque **personne** concernée | Sans retard déraisonnable, **au plus tard 60 jours civils** après la découverte |
| HIPAA | Les principaux **médias** | Même délai, quand **plus de 500 résidents** d'un État ou d'une juridiction sont touchés |
| HIPAA | Le **secrétaire du HHS** (ministère américain de la Santé) | 500 personnes ou plus : en même temps que les personnes. Moins de 500 : inscrit dans un registre et déclaré dans les 60 jours suivant la fin de l'année civile |
| FISMA | La **CISA** (le guide de 2012 nomme l'US-CERT) | **Dans l'heure** qui suit l'identification par le CSIRT, le SOC ou le service informatique de plus haut niveau de l'agence |
| PCI DSS | Les réseaux de cartes et l'acquéreur | Selon les exigences de leurs programmes de conformité |
| FERPA | Aucune disposition sur la notification des violations dans le règlement | L'établissement suit son plan d'incident et toute autre loi applicable |

Ce que cela signifie pour un technicien de support :

- **Signaler en interne, immédiatement**, par le canal que nomme la politique de réponse aux incidents. Les notifications externes (autorités, clients, médias) sont faites par des personnes désignées avec le service juridique, jamais par le technicien de sa propre initiative.
- **Noter les heures et les faits** : quand l'incident a été découvert, ce qui a été observé, ce qui a été fait. Les délais de notification et les suites judiciaires en dépendent.
- En interne, la NIST SP 800-61 cite les parties habituellement prévenues : le DSI (CIO), le responsable de la sécurité de l'information, le propriétaire du système, les ressources humaines (cas impliquant des employés), les relations publiques (risque de publicité), le service juridique et, si nécessaire, les forces de l'ordre.

> **Conseil d'examen.** Retenez trois nombres : RGPD **72 heures** (vers l'autorité), HIPAA **60 jours** (vers les personnes), FISMA **une heure** (vers la CISA). Si l'énoncé donne un autre délai, utilisez celui de l'énoncé.

<!-- section: policy-plan-procedures | objectives: 5.4.1 -->
## Éléments de la politique, du plan et des procédures

La NIST SP 800-61 Rev. 2 (section 2.3) distingue trois documents, du plus général au plus détaillé :

| Document | Répond à | Éléments typiques |
| --- | --- | --- |
| **Politique** (policy) | Pourquoi, et qui a autorité | Engagement de la direction ; objet et objectifs ; périmètre ; définition des incidents de sécurité informatique et des termes associés ; structure de l'organisation, rôles, responsabilités et niveaux d'autorité (dont le droit de l'équipe de saisir ou de déconnecter un équipement, et les obligations de signalement) ; niveaux de priorité ou de gravité ; mesures de performance ; formulaires de signalement et de contact |
| **Plan** | Comment la capacité est organisée et améliorée | Mission ; stratégies et objectifs ; approbation de la direction générale ; approche de la réponse aux incidents ; communication de l'équipe avec le reste de l'organisation et avec d'autres organisations ; métriques ; feuille de route pour faire mûrir la capacité ; place du programme dans l'organisation. Revu au moins une fois par an |
| **Procédures** | Exactement quoi faire | Procédures opérationnelles standard (SOP) : processus techniques, techniques, listes de contrôle et formulaires précis, testés et enseignés à l'équipe |

La politique et les procédures règlent aussi, avant tout incident, le **partage d'informations avec l'extérieur**, avec les relations publiques, le service juridique et la direction :

- **Médias** : un interlocuteur désigné et un suppléant, préparés avant toute interview.
- **Forces de l'ordre** : un interlocuteur désigné ; en général, contacter une seule agence pour éviter les conflits de compétence.
- **Organismes de signalement d'incidents** : les agences fédérales doivent signaler à l'équipe nationale de réponse aux incidents ; les autres organisations peuvent signaler à leur CSIRT ou à un ISAC (Information Sharing and Analysis Center).
- **Autres** : le FAI, les éditeurs de logiciels, d'autres équipes de réponse aux incidents, les tiers touchés. Chaque contact est consigné.

> **Piège d'examen.** Une liste d'étapes pour isoler un ordinateur portable infecté est une **procédure**. Le document qui dit qui peut déconnecter un serveur et comment les incidents sont classés est la **politique**. L'approbation de la direction générale et la feuille de route relèvent du **plan**.

<!-- section: nist-lifecycle | objectives: 5.4.2 -->
## Le cycle de vie de la réponse aux incidents du NIST

Un **événement** est toute occurrence observable dans un système ou un réseau (un utilisateur qui ouvre une session, un pare-feu qui bloque une connexion). Un **incident de sécurité informatique** est une violation, ou une menace imminente de violation, des politiques de sécurité, des politiques d'utilisation acceptable ou des pratiques de sécurité standard. Tout événement n'est pas un incident.

Le cycle de vie de la SP 800-61 Rev. 2 compte **quatre phases** :

| Ordre | Phase (section) | Objectif |
| --- | --- | --- |
| 1 | **Préparation** (Preparation, 3.1) | Constituer l'équipe, les outils et les contacts ; réduire les incidents par des contrôles fondés sur l'évaluation des risques |
| 2 | **Détection et analyse** (Detection and Analysis, 3.2) | Décider si un incident a lieu, son étendue et sa priorité ; le documenter et notifier |
| 3 | **Confinement, éradication et récupération** (Containment, Eradication, and Recovery, 3.3) | Arrêter les dégâts, supprimer la cause, rétablir le fonctionnement normal |
| 4 | **Activité post-incident** (Post-Incident Activity, 3.4) | Retour d'expérience, rapport de suivi, conservation des preuves |

Le cycle boucle : le confinement renvoie souvent à la détection et à l'analyse (pour trouver d'autres hôtes infectés), et le retour d'expérience alimente la préparation.

Le NIST a remplacé la Rev. 2 en avril 2025 par la **SP 800-61 Rev. 3**, qui rattache la réponse aux incidents aux six fonctions du NIST Cybersecurity Framework (CSF) 2.0 : Govern, Identify, Protect, Detect, Respond et Recover. Les thèmes de l'examen citent les sections de la Rev. 2 : répondez avec les quatre phases.

> **Piège d'examen.** Confinement, éradication et récupération forment **une seule** phase, qui vient **après** la détection et l'analyse. Le retour d'expérience (lessons learned) n'est pas une cinquième phase : il fait partie de l'activité post-incident.

<!-- section: lifecycle-phases | objectives: 5.4.2 -->
## Ce qui se passe dans chaque phase

**Préparation** : listes de contacts avec suppléants, informations d'astreinte et d'escalade, un moyen pour les utilisateurs de signaler un incident (dont au moins un anonyme), un système de suivi des tickets, une salle de crise (war room), un stockage sécurisé des preuves, un **kit d'intervention** (jump kit : une mallette prête à partir avec un ordinateur portable, des logiciels d'analyse, des supports vierges et des câbles), des images système saines, des références de fonctionnement normal (baselines) et les hachages des fichiers critiques, des exercices.

**Détection et analyse** :

- **Précurseur** (precursor) : un signe qu'un incident **pourrait se produire** (un journal web qui montre un scanner de vulnérabilités, l'annonce d'un exploit visant votre serveur de messagerie, la menace d'un groupe). **Indicateur** (indicator) : un signe qu'un incident **s'est peut-être produit ou est en cours** (alerte antivirus sur un hôte infecté, nombreux échecs de connexion depuis un système inconnu, flux réseau inhabituel).
- Sources : IDPS, SIEM, antivirus, contrôle d'intégrité des fichiers, journaux, flux réseau, informations publiques sur les vulnérabilités, personnes.
- Valider les alertes (les faux positifs sont fréquents), corréler les événements, synchroniser les horloges avec NTP, documenter chaque étape avec son horodatage.
- **Prioriser** selon l'impact fonctionnel, l'impact sur l'information et la capacité de récupération, pas selon l'ordre d'arrivée.

**Confinement, éradication et récupération** :

- **Confinement** d'abord, selon une stratégie choisie à l'avance : arrêter un système, le déconnecter, désactiver des fonctions. Les critères comprennent les dégâts possibles, le besoin de préserver les preuves, la disponibilité des services, le temps et les ressources, l'efficacité et la durée de la solution.
- **Preuves** : les préserver, tenir un registre de qui les a manipulées et quand, et remplir un formulaire de **chaîne de possession** (chain of custody) à chaque changement de main.
- **Éradication** : supprimer le logiciel malveillant, désactiver les comptes compromis, corriger les vulnérabilités exploitées sur chaque hôte touché.
- **Récupération** : restaurer depuis des sauvegardes saines ou reconstruire, appliquer les correctifs, changer les mots de passe, durcir les règles de pare-feu, renforcer la surveillance.

**Activité post-incident** : une réunion de retour d'expérience dans les quelques jours qui suivent la fin d'un incident majeur, un rapport de suivi avec une chronologie horodatée et une estimation des dommages, des procédures mises à jour, des métriques d'incidents et une politique de conservation des preuves.

| Action | Phase |
| --- | --- |
| Préparer un kit d'intervention et une liste d'astreinte | Préparation |
| Vérifier qu'une alerte de l'IPS n'est pas un faux positif | Détection et analyse |
| Classer un incident selon son impact fonctionnel et son impact sur l'information | Détection et analyse |
| Déplacer un PC infecté dans un VLAN isolé | Confinement, éradication et récupération |
| Réinstaller le PC à partir d'une image et restaurer les données depuis une sauvegarde saine | Confinement, éradication et récupération |
| Se réunir pour décider ce qui changera la prochaine fois | Activité post-incident |

> **Conseil d'examen.** « Que doit faire le technicien en premier ? » après avoir confirmé une infection : **confiner** (isoler l'hôte), avant de supprimer le logiciel malveillant ou de restaurer. Remonter jusqu'à l'attaquant n'est pas la priorité : le NIST recommande de rester concentré sur le confinement, l'éradication et la récupération.

<!-- section: key-points -->
## Points clés

- RGPD : données personnelles dans l'UE. HIPAA : PHI. PCI DSS : données de carte, norme du secteur privé. FERPA : dossiers scolaires. FISMA : systèmes fédéraux.
- RGPD 72 heures vers l'autorité ; HIPAA 60 jours vers les personnes, médias au-delà de 500 résidents ; FISMA une heure vers la CISA.
- Le technicien signale en interne et documente ; des personnes désignées notifient l'extérieur.
- Politique (autorité, définitions, gravité), plan (mission, feuille de route, approbation), procédures (SOP, listes de contrôle).
- Quatre phases du NIST : préparation ; détection et analyse ; confinement, éradication et récupération ; activité post-incident.
- Précurseur : cela pourrait arriver. Indicateur : c'est arrivé ou c'est en cours. Confiner avant d'éradiquer.
- La SP 800-61 Rev. 3 (2025) utilise les fonctions du CSF 2.0 ; l'examen utilise les phases de la Rev. 2.
