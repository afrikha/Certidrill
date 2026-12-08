L'essentiel de la journée d'un technicien de support consiste à résoudre des problèmes au moyen de tickets : un utilisateur signale un problème, le technicien rassemble les faits, teste une cause à la fois, corrige ou fait remonter, et documente tout. L'examen vérifie la méthode (quelle étape vient ensuite), les informations à recueillir, le contenu d'un bon ticket, l'établissement des priorités et les politiques qui encadrent le travail.

<!-- section: methodology | objectives: 5.1.1 -->
## Une méthode structurée de résolution des problèmes

Le modèle général de résolution des problèmes de Cisco s'applique à tout problème réseau :

| Étape | Ce que vous faites |
| --- | --- |
| 1. Définir le problème | Rédiger un énoncé clair du problème : les symptômes et leurs causes possibles |
| 2. Rassembler les faits | Interroger les utilisateurs et administrateurs concernés ; collecter des données avec les outils (systèmes de gestion, analyseurs de protocoles, commandes `show` et commandes des clients) |
| 3. Envisager les possibilités | Utiliser les faits pour écarter des causes et réduire la liste |
| 4. Établir un plan d'action | Commencer par la cause la plus probable ; changer **une seule variable à la fois** |
| 5. Mettre en œuvre le plan | Exécuter chaque étape avec soin et vérifier si le symptôme disparaît |
| 6. Recueillir les résultats | Après chaque changement, recueillir les résultats avec les mêmes méthodes qu'à l'étape 2 |
| 7. Analyser les résultats | Le problème est-il résolu ? Si oui, documenter et clôturer |
| 8. Recommencer | Sinon, revenir à l'étape 4 avec la cause suivante la plus probable ; documenter chaque changement pour pouvoir l'annuler si le problème n'est pas résolu dans la fenêtre de maintenance |

Ne changer qu'une variable à la fois rend la correction reproductible : si vous modifiez trois paramètres et que le problème disparaît, vous ne savez pas lequel l'a résolu, et vous avez peut-être créé un autre problème. Quand les causes courantes sont épuisées, **faites remonter** (escalade) au niveau de support suivant ou au support technique du fournisseur.

Les cours et les centres de support nomment aussi quelques façons de chercher la cause (pratique courante, qui ne fait pas partie du modèle de Cisco ci-dessus) :

| Approche | Comment | Quand |
| --- | --- | --- |
| **Ascendante** (bottom-up) | Partir de la couche physique (câble, voyant de liaison), puis les paramètres IP, puis l'application | Matériel ou câblage suspecté, ou aucune piste encore |
| **Descendante** (top-down) | Partir de l'application et descendre les couches | Le réseau fonctionne pour les autres et une application échoue |
| **Diviser pour régner** | Partir du milieu (par exemple `ping` vers la passerelle), puis monter ou descendre selon le résultat | Technicien expérimenté, symptôme clair |
| **Suivre le chemin** | Tester chaque équipement entre la source et la destination | Destination distante inaccessible (`tracert`/`traceroute`) |

> **Piège d'examen.** « Remplacer le câble, redémarrer le commutateur et changer l'adresse IP, puis tester » est la mauvaise réponse, même si cela fonctionne : un changement à la fois, un test après chacun, et une trace de ce qui a changé.

<!-- section: information-gathering | objectives: 5.1.1 -->
## Recueillir les informations

Avant de tester quoi que ce soit, obtenez les faits auprès de l'utilisateur et des systèmes :

| Question | Pourquoi elle compte |
| --- | --- |
| Que se passe-t-il exactement ? Un message d'erreur ? | Le texte exact nomme souvent la cause ; demandez une capture d'écran |
| Depuis quand ? Cela a-t-il déjà fonctionné ? | Distingue une nouvelle installation d'une panne |
| Qu'est-ce qui a changé récemment ? | Mises à jour, déménagements, nouveaux appareils, changements de mot de passe causent la plupart des problèmes |
| Qui est touché : un utilisateur, un étage, tout le monde ? | Étendue : un seul utilisateur oriente vers le terminal ; plusieurs utilisateurs vers un équipement ou un service partagé |
| Où : quel appareil, quel lieu, quel réseau (filaire, Wi-Fi, VPN) ? | Réduit le chemin à tester |
| Pouvez-vous le reproduire ? | Un problème que l'on sait déclencher peut être testé et vérifié |

Utilisez des **questions ouvertes** (« Que voyez-vous quand vous vous connectez ? ») pour recueillir des détails, puis des **questions fermées** (« Le câble est-il branché sur la prise murale ? ») pour confirmer un point. Écoutez sans accuser l'utilisateur, reformulez le problème pour confirmer que vous l'avez compris, et ne supposez rien : vérifiez ses affirmations avec les outils (`ipconfig`, `ping`, le voyant du port du commutateur).

> **Conseil d'examen.** « Identifier le problème » vient toujours en premier : quand une question demande la première action sur un nouveau ticket, la réponse est de recueillir des informations (interroger l'utilisateur, reproduire, vérifier ce qui a changé), pas de remplacer du matériel ni de redémarrer.

<!-- section: tickets-documentation | objectives: 5.1.1 -->
## Tickets et documentation

Un **ticket** enregistre une demande ou un incident de sa création à sa clôture. Une documentation exacte et complète permet à n'importe qui de reprendre le ticket, évite de refaire les tests et constitue un historique pour les problèmes similaires.

```text
Ticket:      INC-20481
Opened:      2026-12-08 09:12   Status: In progress   Priority: P2
Requester:   J. Martin, Accounting, ext. 2241
Asset:       Laptop LT-0472, wired, desk 3B-14 (wall jack 3B-14-2)
Summary:     No network access since moving desks this morning
Details:     Link LED off on laptop. Same laptop works at desk 3B-10.
Actions:     09:20 Tested with known-good patch cord: no link.
             09:31 Wall jack 3B-14-2 not in port map: escalated to network team.
Next step:   Network team to patch 3B-14-2 to SW1 (VLAN 10).
```

| Un bon ticket contient | Un mauvais ticket contient |
| --- | --- |
| Les coordonnées et la localisation de l'utilisateur | « L'utilisateur a appelé » |
| L'appareil, son numéro d'inventaire, le type de connexion | « Portable » |
| Le symptôme précis, le texte d'erreur, l'heure de début, l'étendue | « Internet en panne » |
| Chaque test effectué, avec l'heure et le résultat | « Tout vérifié » |
| La cause, la solution et la confirmation de l'utilisateur avant clôture | Clôture sans résolution |

Écrivez des faits, pas des opinions, et mettez le ticket à jour au fil du travail, pas de mémoire à la fin. N'écrivez jamais de mot de passe ni d'autre secret dans un ticket.

Au-delà des tickets, tenez à jour la **documentation du réseau** : schémas physiques et logiques, plan d'adressage, tables de brassage et étiquettes, configurations, une **référence (baseline)** du comportement normal (pour comparer quand quelque chose semble lent), un **journal des changements** et une base de connaissances des problèmes résolus avec leurs corrections.

> **Piège d'examen.** Un ticket n'est pas clos quand le technicien pense avoir corrigé le problème : vérifiez le fonctionnement complet avec l'utilisateur, notez la cause et la solution, puis clôturez.

<!-- section: prioritization | objectives: 5.1.1 -->
## Établissement des priorités

Les centres de support fixent en général la priorité d'un ticket d'après son **impact** sur l'activité (combien d'utilisateurs, quelle criticité du service) et son **urgence** (à quelle vitesse l'activité en souffre), tels que leurs propres règles les définissent. Les tickets sont traités par priorité, pas par ordre d'arrivée ni selon celui qui insiste le plus. Une agence entière hors ligne (impact élevé, urgence élevée) passe avant une demande d'information ou un défaut esthétique (impact faible, urgence faible) ; le classement des cas mixtes relève des règles de priorité du centre de support.

Le support technique de Cisco (TAC) utilise quatre niveaux de gravité pour les dossiers ouverts auprès du fournisseur :

| Gravité | Impact sur l'activité |
| --- | --- |
| **S1** | Critique : le produit ou le service est hors service |
| **S2** | Important : le produit ou le service est dégradé |
| **S3** | Minime : partiellement dégradé, l'essentiel de l'activité continue |
| **S4** | Aucun : demande d'information sur des fonctionnalités, la mise en œuvre ou la configuration |

Quand vous ouvrez un dossier auprès d'un fournisseur, préparez le numéro de contrat de service, le numéro de série de l'appareil, le modèle, sa localisation, la gravité, l'historique du problème, une description de la topologie et les sorties de commandes utiles (par exemple `show tech-support`).

**Faites remonter** quand le problème dépasse vos compétences, demande des autorisations que vous n'avez pas ou dépasse le délai prévu par l'accord de niveau de service (SLA). Faire remonter fait partie du processus, ce n'est pas un échec : transmettez un ticket complet pour que le niveau suivant ne reparte pas de zéro.

<!-- section: policies-procedures | objectives: 5.1.1 -->
## Politiques et procédures

| Politique ou procédure | Ce qu'elle signifie pour le technicien |
| --- | --- |
| **Gestion des changements** | Aucun changement sur les équipements de production sans approbation ; travailler dans la **fenêtre de maintenance** convenue ; prévoir un plan de retour arrière |
| **Chemin d'escalade** | Qui appeler à chaque niveau et au bout de combien de temps |
| **Accord de niveau de service** (SLA) | Délais maximaux de réponse et de résolution selon la priorité |
| **Politique de sécurité** | Vérifier l'identité du demandeur avant une réinitialisation de mot de passe ou un changement d'accès ; utiliser son propre compte ; aucun mot de passe partagé ni écrit |
| **Utilisation acceptable et confidentialité** | N'accéder aux données de l'utilisateur que dans la mesure requise par le ticket ; demander avant de prendre le contrôle à distance de son ordinateur |
| **Normes de documentation** | Champs obligatoires des tickets, conventions de nommage et d'étiquetage |

Tenez l'utilisateur informé : donnez un délai prévu, expliquez simplement ce que vous faites et prévenez-le quand le ticket est clos.

> **Conseil d'examen.** Quand une correction demande un changement sur un commutateur ou un routeur de production et que la demande arrive hors processus (« faites-le tout de suite, le responsable est d'accord »), la bonne action est de suivre la gestion des changements : documenter la demande et obtenir l'approbation, sauf si la procédure prévoit un changement d'urgence.

<!-- section: key-points -->
## Points clés

- Méthode : définir le problème, rassembler les faits, envisager les possibilités, planifier, mettre en œuvre, recueillir et analyser les résultats, recommencer ; une variable à la fois ; faire remonter quand les causes courantes sont épuisées.
- Approches courantes (hors modèle de Cisco) : ascendante, descendante, diviser pour régner, suivre le chemin.
- Première action sur un nouveau ticket : recueillir les informations (symptôme, texte d'erreur, heure de début, ce qui a changé, étendue, reproduction).
- Un ticket est exact et complet : utilisateur, appareil, lieu, symptôme, chaque test avec son résultat, cause, solution, confirmation de l'utilisateur ; aucun mot de passe.
- Tenir à jour schémas, plan d'adressage, tables de brassage, configurations, référence (baseline), journal des changements et base de connaissances.
- La priorité suit l'impact sur l'activité et l'urgence, tels que les règles du centre de support les définissent. Gravités du TAC Cisco : S1 hors service, S2 dégradé, S3 impact minime, S4 information.
- Suivre la gestion des changements, le SLA, le chemin d'escalade et la politique de sécurité (vérifier l'identité, accès minimal aux données de l'utilisateur).
