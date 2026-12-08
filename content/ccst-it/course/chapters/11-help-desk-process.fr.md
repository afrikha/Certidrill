Un support technique (help desk) transforme les demandes des utilisateurs en tickets, les traite dans un ordre raisonné et tient des engagements mesurés par un SLA et des KPI. Chaque ticket se résout avec la même méthode, les huit étapes de résolution de problèmes des objectifs de l'examen, et laisse une documentation utilisable par le technicien suivant. L'examen teste le vocabulaire, l'ordre des étapes et surtout la première action ou l'action suivante dans un court scénario.

<!-- section: help-desk-concepts | objectives: 1.1.1 -->
## Tickets, files d'attente et gestion du temps

Un **système de tickets** enregistre chaque demande ou incident sous la forme d'un **ticket** doté d'un numéro unique. Le ticket est le dossier unique de l'affaire : qui a demandé, ce qui ne va pas, ce qui a été fait et quand.

| Champ du ticket | Contenu |
| --- | --- |
| Numéro de ticket | Identifiant unique, communiqué à l'utilisateur pour le suivi |
| Demandeur et contact | Nom, service, téléphone ou e-mail, meilleur moment pour appeler |
| Appareil ou actif | Nom de l'ordinateur, étiquette d'inventaire, numéro de série, emplacement |
| Catégorie | Matériel, logiciel, réseau, compte, impression… sert à l'orientation et aux statistiques |
| Priorité | Fixée à partir de l'impact et de l'urgence (voir plus bas) |
| Statut | Nouveau, assigné, en cours, en attente (de l'utilisateur ou d'un fournisseur), résolu, clos |
| Description et notes de travail | Le problème, les étapes suivies, les résultats, horodatés |
| Résolution | Ce qui a corrigé le problème, et la cause racine si elle est connue |

La **gestion de la file d'attente** décide quel ticket traiter ensuite :

- Traitez par **priorité**, puis par ancienneté (le plus ancien d'abord) à priorité égale. Ne choisissez pas seulement les tickets faciles.
- Chaque ticket a un **propriétaire** ; prenez-en la propriété quand vous le commencez, et réassignez-le ou escaladez-le plutôt que de le laisser dormir.
- Tenez le **statut** à jour : un ticket en attente de l'utilisateur doit l'indiquer, pour que la file et le décompte du SLA reflètent la réalité.
- **Escaladez** (vers le niveau 2, une équipe spécialisée ou un responsable) quand la correction demande des droits, des compétences ou des outils que vous n'avez pas, ou quand le SLA est menacé. L'escalade est fonctionnelle (vers plus d'expertise) ou hiérarchique (vers la direction).

La **gestion du temps** fait avancer la file : fixez une durée limite pour une première tentative avant d'escalader, évitez de commencer une autre tâche au milieu d'un appel, relancez les tickets en attente à l'heure promise, et dites à l'utilisateur combien de temps prendra la correction.

> **Piège d'examen.** Un technicien qui reste des heures sur un ticket difficile pendant que des tickets plus prioritaires attendent gère mal son temps. Quand la correction dépasse votre rôle ou votre durée limite, escaladez avec des notes complètes au lieu d'essayer « encore une chose ».

<!-- section: sla-kpis | objectives: 1.1.1 -->
## SLA, priorité et KPI

Un **contrat de niveau de service (SLA)** est l'engagement entre le service informatique et ses clients : horaires de service et délais cibles par priorité. Deux chronomètres comptent :

| Mesure du SLA | Démarre | S'arrête |
| --- | --- | --- |
| **Délai de réponse** | À la création du ticket | Quand un technicien accuse réception ou contacte l'utilisateur pour la première fois |
| **Délai de résolution** | À la création du ticket | Quand le service est rétabli et le ticket résolu |

Respecter le délai de réponse ne respecte pas le délai de résolution : un rapide « nous nous en occupons » n'arrête que le premier chronomètre.

La **priorité** combine l'**impact** (combien d'utilisateurs, quelle part de l'activité sont touchés) et l'**urgence** (en combien de temps l'activité a besoin de la correction) :

| | Urgence élevée | Urgence faible |
| --- | --- | --- |
| **Impact élevé** (un site entier, un service critique) | Priorité 1, critique | Priorité 2, haute |
| **Impact faible** (un utilisateur, une solution de contournement existe) | Priorité 3, moyenne | Priorité 4, basse |

Les libellés et les délais varient selon les organisations ; la logique, non. L'imprimante d'un dirigeant est un incident à faible impact sauf si le SLA dit autre chose ; la messagerie en panne pour tout le monde est à fort impact et forte urgence.

Les **indicateurs clés de performance (KPI)** mesurent le bon fonctionnement du support :

| KPI | Mesure |
| --- | --- |
| Résolution au premier contact (FCR) | Part des tickets résolus pendant le premier contact, sans escalade ni rappel |
| Délai moyen de réponse, délai moyen de résolution | Rapidité, comparée aux cibles du SLA |
| Respect du SLA | Part des tickets qui ont respecté leurs délais |
| Backlog (arriéré) | Nombre de tickets ouverts, et leur ancienneté |
| Tickets rouverts | Tickets clos trop tôt ou mal corrigés |
| Satisfaction client (CSAT) | Note de l'utilisateur après la clôture du ticket |
| Durée moyenne de traitement, taux d'abandon | Temps par appel, et appels raccrochés avant une réponse |

> **Conseil d'examen.** Les KPI tirent dans des sens opposés : clore vite les tickets améliore le délai de résolution mais augmente les tickets rouverts et baisse la satisfaction. La bonne réponse améliore le service, pas seulement un chiffre.

<!-- section: ticket-documentation | objectives: 1.2.1, 1.2.2 -->
## Documenter une interaction avec un client

Le ticket doit donner une description **claire, concise, factuelle et complète** du problème, des étapes de dépannage et des résultats. Écrivez pour un lecteur qui n'était pas là : l'utilisateur, un technicien de niveau 2, ou vous-même dans six mois.

| Qualité | Signifie | Faible | Meilleur |
| --- | --- | --- | --- |
| Claire | Des mots simples, une idée par ligne | « Réglé le truc du réseau » | « Rebranché le câble réseau de la station d'accueil ; voyant de liaison allumé » |
| Concise | Seulement ce qui aide | La transcription de tout l'appel | Le symptôme, chaque test et son résultat |
| Factuelle | Ce qui a été vu et fait, pas des opinions | « L'utilisateur a encore cassé le portable » | « Écran fissuré ; l'utilisateur indique que le portable est tombé d'un bureau » |
| Complète | Rien qu'un lecteur devrait redemander | « Erreur imprimante » | « Code d'erreur affiché sur le panneau, nom de l'imprimante, heure, tests effectués, résultat » |

Une documentation utile pour les interactions futures :

- note le **message d'erreur exact** et son code, le nom de l'appareil et l'heure, pour que le ticket soit retrouvé par une recherche et rapproché des journaux ;
- liste **chaque étape et son résultat**, y compris celles qui n'ont pas marché, pour que personne ne les refasse ;
- indique la **résolution et la cause racine**, pas seulement « corrigé » ;
- utilise correctement les **catégories** du système de tickets, pour que les tendances (dix tickets sur la même imprimante) apparaissent dans les rapports ;
- transforme une correction répétée en **article de base de connaissances** que le technicien suivant ou l'utilisateur peut suivre.

> **Piège d'examen.** « Problème résolu » sans étapes n'est pas une documentation. Pas plus qu'une note qui accuse l'utilisateur, emploie des abréviations personnelles ou contient le mot de passe de l'utilisateur : un ticket est lu par de nombreuses personnes et ne stocke jamais d'identifiants.

<!-- section: problem-solving-steps | objectives: 1.3.1, 1.3.2, 1.3.3, 1.3.4, 1.3.5, 1.3.6, 1.3.7, 1.3.8 -->
## Le processus de résolution de problèmes

Les objectifs de l'examen donnent huit étapes, dans cet ordre. Les questions de mise en ordre utilisent exactement cette liste.

| Étape | Actions clés |
| --- | --- |
| 1. Définir le problème | Énoncer le symptôme en une phrase validée par l'utilisateur |
| 2. Recueillir des informations détaillées | Questions, messages d'erreur, périmètre, changements récents, journaux, reproduire le problème |
| 3. Identifier une cause probable de la panne | Formuler une hypothèse, en commençant par les causes simples et probables |
| 4. Élaborer un plan pour résoudre le problème | Choisir la correction, vérifier son impact, l'approbation et un retour arrière |
| 5. Apporter les modifications nécessaires pour mettre en œuvre le plan | Appliquer la correction, dans la limite de vos droits, une modification à la fois |
| 6. Observer les résultats des modifications | Tester la fonction complète avec l'utilisateur |
| 7. Si le problème n'est pas résolu, recommencer le processus | Annuler la modification si besoin, nouvelle hypothèse, ou escalade |
| 8. Documenter les modifications apportées pour résoudre le problème | Modifications, résultat, cause racine ; mise à jour du ticket et de la base de connaissances |

> **Conseil d'examen.** « Que doit faire le technicien en premier ? » renvoie presque toujours à l'étape 1 ou 2 : comprendre et recueillir des informations. Remplacer du matériel, réinstaller ou redémarrer avant de poser des questions saute la méthode.

<!-- section: define-and-gather | objectives: 1.3.1, 1.3.2 -->
## Définir le problème et recueillir des informations

**Définissez le problème** avec précision : « Outlook n'envoie plus d'e-mails depuis ce matin ; la réception fonctionne » est un problème ; « la messagerie est cassée » n'en est pas un. Reformulez-le à l'utilisateur et obtenez son accord.

**Recueillez des informations détaillées** avant de toucher à quoi que ce soit :

- Les **questions ouvertes** laissent l'utilisateur décrire le problème (« Que faisiez-vous quand c'est arrivé ? ») ; les **questions fermées** confirment un détail (« Le câble est-il branché ? »).
- Les **messages d'erreur** : texte exact ou capture d'écran.
- Le **périmètre** : un utilisateur, un appareil, une application, ou tout un étage ? Plusieurs utilisateurs avec le même symptôme orientent vers une cause commune (serveur, réseau, service).
- Les **changements récents** : mises à jour, nouveau logiciel, changement de bureau, nouveau mot de passe. « Qu'est-ce qui a changé ? » est la question la plus productive.
- **Reproduisez** le problème, et lisez les journaux (Observateur d'événements sous Windows, Console sous macOS).
- **Consultez l'historique des tickets** et la base de connaissances : le problème est peut-être connu.

> **Piège d'examen.** Prendre le diagnostic de l'utilisateur pour un fait (« le réseau est en panne ») est une erreur de débutant. Vérifiez : si d'autres sites se chargent, le réseau n'est pas en panne.

<!-- section: cause-and-plan | objectives: 1.3.3, 1.3.4 -->
## Trouver une cause probable et planifier la correction

**Identifiez une cause probable.** Servez-vous des informations pour formuler une hypothèse, et testez d'abord les causes simples et probables : alimentation et câbles, un réglage, un disque plein, un compte verrouillé, avant une carte mère défaillante. Deux approches courantes :

- **Suivre le chemin** : de l'appareil de l'utilisateur vers l'extérieur (câble ou Wi-Fi, adresse, passerelle, DNS, serveur) ou de l'application vers le bas.
- **Diviser pour régner** : tester au milieu (par exemple un `ping` vers la passerelle) pour écarter d'un coup la moitié du chemin.

Si le test ne confirme pas l'hypothèse, formulez-en une nouvelle ; si vous manquez d'idées ou de droits, escaladez.

**Élaborez un plan.** Avant de modifier quoi que ce soit, décidez :

| Question | Pourquoi |
| --- | --- |
| Qu'est-ce qui va changer exactement ? | Une action claire par tentative |
| Que peut-elle casser, et pour qui ? | Une correction sur une imprimante ou un serveur partagés touche tout le monde |
| Faut-il une sauvegarde ? | Avant de réinstaller, de réimager ou de modifier des réglages quand des données utilisateur sont en jeu |
| Faut-il une approbation ou une fenêtre de modification ? | Beaucoup de modifications suivent la politique de gestion des changements de l'organisation |
| Comment revenir en arrière ? | Un plan de retour arrière si la modification aggrave la situation |
| Est-ce dans mon rôle ? | Sinon, escalader avec le plan |

<!-- section: implement-verify-repeat | objectives: 1.3.5, 1.3.6, 1.3.7 -->
## Mettre en œuvre, observer et recommencer

**Apportez les modifications nécessaires** comme prévu, une à la fois, pour savoir laquelle a fonctionné. Dites à l'utilisateur ce que vous faites, surtout dans une session à distance.

**Observez les résultats.** Testez la fonction complète, pas seulement le symptôme : l'utilisateur envoie un e-mail et reçoit une réponse, imprime le vrai document, ouvre le dossier partagé. Demandez à l'utilisateur de confirmer. Quand c'est possible, prenez une mesure préventive (par exemple, planifier sur les autres ordinateurs la mise à jour qui corrige le bogue, ou expliquer la cause à l'utilisateur).

**Si le problème n'est pas résolu, recommencez le processus** : annulez une modification qui n'a pas aidé (sauf si c'est une amélioration sans risque), revenez au recueil d'informations avec ce que vous avez appris, et formulez une nouvelle hypothèse. Escaladez quand le plan dépasse vos droits ou que le SLA est menacé.

> **Piège d'examen.** Modifier trois réglages à la fois et voir le problème disparaître ne vous apprend rien sur la cause, et peut laisser deux modifications inutiles. Une modification, puis observer.

<!-- section: document-changes | objectives: 1.3.8, 1.2.2 -->
## Documenter les modifications

La dernière étape n'est pas facultative. Notez dans le ticket :

- chaque **modification** apportée (réglage, version de pilote, pièce remplacée, compte déverrouillé) et quand ;
- le **résultat** observé et la confirmation de l'utilisateur ;
- la **cause racine**, si elle est connue, et le suivi éventuel (une pièce commandée, un ticket de problème pour une panne récurrente) ;
- un **article de base de connaissances** nouveau ou mis à jour quand la correction resservira.

Puis résolvez le ticket. La confirmation de l'utilisateur, ou la règle du SLA pour les tickets en attente, décide du moment de la clôture.

> **Conseil d'examen.** Dans une question de mise en ordre, « documenter » vient en dernier, après « observer les résultats », et « définir le problème » vient avant « recueillir des informations ». Au milieu, l'ordre est cause, plan, modification.

<!-- section: key-points -->
## Points clés

- Un ticket enregistre demandeur, appareil, catégorie, priorité, statut, notes de travail et résolution ; les files se traitent par priorité, puis par ancienneté.
- Le délai de réponse du SLA s'arrête au premier contact ; le délai de résolution, quand le service est rétabli.
- Priorité = impact × urgence. KPI : résolution au premier contact, délais de réponse et de résolution, respect du SLA, backlog, tickets rouverts, satisfaction.
- Les notes sont claires, concises, factuelles et complètes : erreurs exactes, chaque étape et son résultat, résolution et cause racine, jamais de mot de passe.
- Les huit étapes : définir, recueillir, cause probable, plan, mise en œuvre, observation, recommencer si besoin, documenter.
- Demander d'abord, modifier une chose à la fois, vérifier avec l'utilisateur, escalader ce qui dépasse votre rôle.
