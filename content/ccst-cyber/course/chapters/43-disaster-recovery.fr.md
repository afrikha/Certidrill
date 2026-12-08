Une inondation, un incendie ou une attaque par rançongiciel peuvent arrêter une entreprise aussi sûrement qu'une panne matérielle. La planification de la reprise après sinistre et de la continuité d'activité prépare la réponse avant qu'elle soit nécessaire. L'examen vous demande de classer les sinistres, de distinguer un plan de reprise après sinistre (DRP) d'un plan de continuité d'activité (BCP), de choisir une méthode de sauvegarde et de classer les contrôles de reprise en préventifs, de détection ou correctifs.

<!-- section: disaster-types | objectives: 4.4.1 -->
## Catastrophes naturelles et d'origine humaine

| Catégorie | Exemples | Conséquence pour la planification |
| --- | --- | --- |
| Naturelle | Inondation, ouragan, séisme, feu de forêt, tornade, forte tempête hivernale, pandémie | Choisir des sites éloignés du même danger ; prévoir que le personnel ne puisse pas se déplacer |
| D'origine humaine, intentionnelle | Rançongiciel, sabotage, incendie criminel, vol de matériel, terrorisme | Contrôles de sécurité, sauvegardes hors ligne, réponse aux incidents |
| D'origine humaine, accidentelle | Un administrateur supprime une base de données, une modification de configuration erronée, un câble coupé pendant des travaux, une fuite de liquide dans la salle des serveurs | Gestion des changements, formation, sauvegardes, redondance |
| Panne technique ou de service public | Coupure de courant, panne de climatisation, panne de disque ou de serveur, panne du fournisseur d'accès Internet | Onduleur, groupes électrogènes, liens et matériels redondants |

Certains événements combinent les catégories : une tempête (naturelle) coupe le courant (service public) et le groupe électrogène ne démarre pas, car personne ne l'a testé (origine humaine). La publication NIST SP 800-34 recommande de placer le site de secours dans une zone peu susceptible d'être touchée par le même danger que le site principal.

> **Piège d'examen.** Une cyberattaque est un sinistre **d'origine humaine** lorsqu'elle arrête l'activité. Le rançongiciel est le cas classique où un plan de reprise et le plan de réponse aux incidents s'exécutent tous les deux : l'un restaure les systèmes, l'autre contient l'attaquant. Le NIST SP 800-34 limite le DRP aux interruptions qui exigent un déménagement vers un site de secours ; restaurer les systèmes sur place relève de l'ISCP.

<!-- section: drp-bcp | objectives: 4.4.2 -->
## Caractéristiques des DRP et des BCP

La publication NIST SP 800-34 Rev. 1 décrit plusieurs plans liés :

| Plan | Objet | Exemple |
| --- | --- | --- |
| Plan de continuité d'activité (BCP) | Maintenir les **processus métier** de l'organisation pendant et après une perturbation | Continuer à prendre les commandes clients par téléphone et sur papier pendant la panne du système de commande |
| Plan de reprise après sinistre (DRP) | Restaurer les **systèmes d'information** sur un **site de secours** après une perturbation majeure, généralement physique | Redémarrer les serveurs du centre de données sur le site de reprise après un incendie |
| Plan de secours d'un système d'information (ISCP) | Rétablir un système, sur place ou ailleurs | Reconstruire le serveur de messagerie depuis une sauvegarde |
| Plan de réponse aux cyberincidents | Détecter et contenir les cyberattaques, puis s'en remettre | Traiter une infection par rançongiciel |
| Plan d'urgence des occupants (OEP) | La sécurité des personnes dans un bâtiment | Évacuer le bâtiment pendant un incendie |

Le BCP est le plan le plus large, au niveau de l'activité ; le DRP en est la partie informatique, au niveau du site. La sécurité des personnes passe toujours en premier.

**Analyse d'impact sur l'activité (BIA).** Avant de rédiger les plans, la BIA identifie les processus et systèmes critiques et la durée pendant laquelle ils peuvent être indisponibles :

| Terme | Signification | Exemple |
| --- | --- | --- |
| Durée maximale d'interruption admissible (MTD) | Interruption totale que l'entreprise peut accepter pour un processus | Ventes en ligne : 24 heures |
| Objectif de temps de récupération (RTO) | Durée maximale d'arrêt d'un système avant que l'impact devienne inacceptable ; doit être plus courte que la MTD | Serveurs de la boutique en ligne rétablis en 8 heures |
| Objectif de point de récupération (RPO) | Le point dans le temps jusqu'où les données peuvent être récupérées, donc la perte de données tolérée | Au plus 1 heure de commandes perdues, donc des sauvegardes ou une réplication au moins toutes les heures |

Caractéristiques d'un bon DRP ou BCP : un périmètre et des critères de déclenchement définis, des rôles et responsabilités avec une liste de contacts à jour, des priorités de reprise issues de la BIA, des procédures de reprise pas à pas, le site de secours, un plan de communication (personnel, clients, autorités) et un calendrier de tests et de mises à jour.

Sites de secours, du moins cher et plus lent au plus cher et plus rapide :

| Site | Contenu | Délai de mise en service |
| --- | --- | --- |
| Site froid (cold site) | Locaux, alimentation, connexions réseau, climatisation ; aucun équipement | Long |
| Site tiède (warm site) | Une partie ou la totalité du matériel et des connexions | Moyen |
| Site chaud (hot site) | Entièrement équipé et doté du personnel nécessaire aux systèmes | Court |
| Site miroir (mirrored site) | Identique au site principal, avec mise en miroir des données en temps réel | Presque immédiat |

Les plans sont testés : un **exercice sur table** (tabletop exercise) est une discussion d'un scénario autour d'une table, sans toucher aux équipements ; un **exercice fonctionnel** (functional exercise) fait exécuter leurs tâches aux participants dans une situation simulée. Un plan jamais testé ni mis à jour échoue le jour où on en a besoin.

> **Piège d'examen.** Le RTO concerne le **temps** (à quelle vitesse le système doit revenir) ; le RPO concerne les **données** (combien de données, mesurées en temps, peuvent être perdues). Une sauvegarde toutes les heures donne un RPO d'une heure au plus, quel que soit le RTO.

<!-- section: backup | objectives: 4.4.3 -->
## Sauvegarde

La publication NIST SP 800-34 décrit trois méthodes de sauvegarde courantes :

| Méthode | Ce qu'elle copie | Vitesse et taille de la sauvegarde | Pour restaurer, il faut |
| --- | --- | --- | --- |
| Complète | Tous les fichiers sélectionnés | La plus lente, la plus volumineuse | La dernière sauvegarde complète seulement |
| Incrémentielle | Les fichiers créés ou modifiés depuis la **dernière sauvegarde, quel que soit son type** | La plus rapide, la plus petite | La dernière sauvegarde complète **plus chaque incrémentielle** depuis |
| Différentielle | Les fichiers créés ou modifiés depuis la **dernière sauvegarde complète** | Grossit chaque jour jusqu'à la complète suivante | La dernière sauvegarde complète **plus la dernière différentielle** |

Exemple : une sauvegarde complète s'exécute le dimanche soir et le disque tombe en panne le jeudi matin.

| Schéma | Sauvegardes nécessaires à la restauration |
| --- | --- |
| Complète le dimanche, incrémentielle du lundi au mercredi | La complète du dimanche, puis les incrémentielles du lundi, du mardi et du mercredi, dans l'ordre |
| Complète le dimanche, différentielle du lundi au mercredi | La complète du dimanche, puis la différentielle du mercredi |

Bonnes pratiques de sauvegarde :

- Garder au moins une copie **hors site** et une copie **hors ligne** ou immuable, pour qu'un rançongiciel ou un incendie ne puisse pas atteindre toutes les copies. Une règle répandue est la règle 3-2-1 : trois copies, sur deux supports différents, dont une hors site.
- **Chiffrer** les sauvegardes et en protéger l'accès : une sauvegarde volée est une violation de données.
- **Tester les restaurations** régulièrement : une sauvegarde impossible à restaurer ne sert à rien.
- Adapter la fréquence au RPO et la vitesse de restauration au RTO.

> **Conseil d'examen.** La réplication ou le RAID ne sont pas des sauvegardes : si un fichier est supprimé ou chiffré par un rançongiciel, la modification est copiée sur la réplique en quelques secondes. Seule une copie séparée et versionnée permet de revenir en arrière.

<!-- section: dr-controls | objectives: 4.4.4 -->
## Contrôles de reprise après sinistre

Les contrôles se classent selon le **moment** où ils agissent :

| Type | Rôle | Exemples en reprise après sinistre |
| --- | --- | --- |
| Préventif | Empêcher l'événement ou réduire sa probabilité avant qu'il se produise | Onduleurs et groupes électrogènes, alimentations et liens redondants, parafoudres, correctifs, gestion des changements, formation du personnel, serveurs installés hors des zones inondables |
| De détection | Découvrir qu'un événement se produit ou s'est produit | Supervision qui alerte quand un serveur ne répond plus, examen des journaux, alertes d'échec des sauvegardes, IDS |
| Correctif | Rétablir le fonctionnement normal après l'événement | Restauration depuis une sauvegarde, basculement vers le site de secours, réinstallation des machines infectées, remplacement du matériel en panne, exécution du DRP |

> **Piège d'examen.** Classez selon le moment où le contrôle agit, pas selon l'appareil. Un groupe électrogène qui maintient les serveurs pendant une coupure de courant **empêche** l'interruption ; une alerte d'échec d'une sauvegarde **détecte** un problème ; restaurer une base de données depuis la sauvegarde de la nuit **corrige** la situation. Les capteurs environnementaux sont une zone grise : le NIST SP 800-34 range les détecteurs de fumée et les capteurs d'eau parmi ses « contrôles préventifs » (des mesures qui dissuadent, détectent ou réduisent les impacts) ; lisez donc ce que la question dit que fait le contrôle.

<!-- section: key-points -->
## Points clés

- Les sinistres sont naturels (inondation, séisme, pandémie) ou d'origine humaine (intentionnels comme un rançongiciel, accidentels comme une base de données supprimée) ; on planifie aussi les pannes de services publics et de matériel.
- BCP : maintenir les processus métier. DRP : restaurer les systèmes informatiques, en général sur un site de secours. La sécurité des personnes d'abord.
- La BIA fixe la MTD, le RTO (temps de reprise, plus court que la MTD) et le RPO (perte de données acceptable).
- Sites froid, tiède, chaud, miroir : le coût augmente quand le délai de reprise diminue. Tester les plans par des exercices sur table et des exercices fonctionnels.
- La sauvegarde complète se restaure seule ; l'incrémentielle exige la complète plus chaque incrémentielle ; la différentielle exige la complète plus la dernière différentielle.
- Garder des sauvegardes hors site et hors ligne, chiffrées, et tester les restaurations ; la réplication n'est pas une sauvegarde.
- Les contrôles préventifs empêchent ou réduisent l'événement, les contrôles de détection le révèlent, les contrôles correctifs rétablissent le fonctionnement.
