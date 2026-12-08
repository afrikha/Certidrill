L'examen CCST IT Support vérifie que vous pouvez travailler comme technicien de support de premier niveau : prendre un ticket, poser les bonnes questions, suivre une méthode de résolution de problèmes, trouver des informations sur un appareil Windows ou macOS, reconnaître les ports, les câbles et les composants, aider les utilisateurs à accéder aux ressources réseau, repérer les menaces et escalader ce qu'il ne vous revient pas de corriger. Il ne demande ni administration de serveurs, ni scripts, ni conception de réseau. Ce chapitre présente le format, les compétences relationnelles attendues dans les scénarios, la lecture des questions, les réponses que l'examen oppose, les noms à utiliser et un plan de travail.

<!-- section: exam-format -->
## Le déroulement de l'examen

| Élément | Valeur |
| --- | --- |
| Examen | Cisco Certified Support Technician (CCST) IT Support, examen 100-140 |
| Durée | 50 minutes |
| Questions | Nombre non publié par Cisco (« le nombre de questions de votre examen peut varier ») ; les examens blancs Certidrill en comptent 40 à 50 |
| Formats | Non détaillés par Cisco, qui mentionne des questions basées sur la performance ; Certidrill les présente sous forme de pièces jointes (exhibits) |
| Résultat | Cisco ne publie pas de score de réussite ; les examens blancs Certidrill sont réussis à 80 % |
| Passation | Certiport |
| Langues | Anglais, arabe, chinois, espagnol, français, japonais, portugais |
| Prix | 125 dollars US |
| Prérequis | Aucun prérequis formel |
| Validité | 5 ans pour une certification obtenue à partir du 15 juillet 2025 |

Les objectifs de l'examen (datés du 5 avril 2024) comptent six sections. Cisco ne publie pas de pondération : Certidrill pondère ses examens blancs selon le nombre d'objectifs de chaque section.

| Section | Poids Certidrill | Chapitres du cours |
| --- | --- | --- |
| 1. Tâches et responsabilités du support informatique | 15 % | 11 |
| 2. Problèmes matériels | 20 % | 21 à 24 |
| 3. Problèmes de connectivité et d'accès aux ressources | 20 % | 31 à 33 |
| 4. Problèmes de système d'exploitation et d'applications | 30 % | 41 à 43 |
| 5. Menaces courantes et prévention | 10 % | 51 |
| 6. Outils de travail | 5 % | 61 |

Les questions Certidrill sont de quatre types : une réponse parmi quatre ; deux réponses parmi cinq (« Choose two. ») ; association par glisser-déposer (des ports, câbles, outils ou menaces vers des catégories) ; et mise en ordre (des étapes de résolution de problèmes ou de procédure à classer). Chaque question est notée en tout ou rien.

> **Conseil d'examen.** La section 4 (Windows, macOS, appareils mobiles, cloud et applications) est la plus grosse. Sachez où se trouve chaque réglage sous Windows 11 et sous macOS, pas seulement sur le système que vous utilisez tous les jours.

<!-- section: interpersonal-skills -->
## Les compétences relationnelles dans les scénarios

Les objectifs de l'examen citent quatre bonnes pratiques relationnelles qui ne sont « pas testées comme des objectifs distincts », mais « certains scénarios de l'examen demandent de comprendre ces bonnes pratiques » :

- communiquer de façon professionnelle avec les utilisateurs ;
- pratiquer l'écoute active ;
- expliquer des notions techniques à un public non technique ;
- employer un vocabulaire adapté à la situation.

En pratique, quand deux options règlent toutes deux le problème, celle qui respecte l'utilisateur l'emporte :

| Situation | Meilleur comportement |
| --- | --- |
| L'utilisateur est contrarié et parle vite | Le laisser finir, puis reformuler le problème avec vos mots pour le confirmer |
| L'utilisateur décrit le symptôme de façon vague | Poser d'abord des questions ouvertes (« Que se passe-t-il quand vous… ? »), puis des questions fermées pour confirmer (« Est-ce que cela arrive aussi en Wi-Fi ? ») |
| L'utilisateur ne connaît pas les termes techniques | Des mots simples et des étapes courtes (« le câble qui va dans la prise murale »), jamais de jargon ni de sigle sans explication |
| Vous devez prendre la main à distance sur l'ordinateur de l'utilisateur | Demander d'abord son autorisation et lui dire ce que vous allez faire |
| La correction prendra plus de temps que prévu | Le dire, donner un délai réaliste et la façon dont vous le recontacterez |
| L'utilisateur a causé le problème | Expliquer comment l'éviter la prochaine fois, sans reproche |
| La demande dépasse votre rôle ou vos droits | Expliquer que vous l'escaladez, à qui, et ce qui va se passer ensuite |

> **Piège d'examen.** La réponse technique la plus rapide n'est pas toujours la bonne. Prendre la main sur une session sans demander, clore un ticket avant que l'utilisateur ait confirmé la correction ou répondre avec du jargon sont des erreurs, même quand la correction fonctionne.

<!-- section: reading-questions -->
## Lire une question

La plupart des énoncés décrivent une situation de support courte (un utilisateur, un appareil, un symptôme, un ticket) et demandent l'étape suivante, un outil ou une cause. Transformez la situation en mot-clé :

| Mots de la question | Pensez à |
| --- | --- |
| « Que doit faire le technicien en premier ? » | Définir le problème et recueillir des informations avant de modifier quoi que ce soit |
| « L'utilisateur a oublié son mot de passe et appelle le support » | Vérifier l'identité de l'appelant avant toute réinitialisation |
| « La tâche dépasse les autorisations du technicien » | Escalader, ne pas contourner |
| « La correction a fonctionné » | Vérifier avec l'utilisateur, puis documenter et clore |
| « Adresse 169.254.x.x » | APIPA : pas de réponse du DHCP |
| « Le ping par adresse IP fonctionne, le ping par nom échoue » | DNS |
| « Quelle application utilise tout le processeur en ce moment ? » | Gestionnaire des tâches (Windows), Moniteur d'activité (macOS) |
| « Que s'est-il passé avant le plantage d'hier soir ? » | Observateur d'événements (Windows), Console (macOS) |
| « Processeur, mémoire et version du système exacts » | Informations système, À propos de ce Mac |
| « Toucher une barrette de mémoire » | Bracelet antistatique (ESD) relié au châssis |
| « Connecteur vidéo analogique » | VGA |
| « Un seul câble pour la vidéo et l'audio » | HDMI ou DisplayPort |

> **Piège d'examen.** Les mots absolus (« toujours », « jamais », « uniquement », « tous ») méritent une seconde lecture. Un port USB-C ne transporte pas toujours la vidéo, et un redémarrage ne règle pas toujours un problème.

<!-- section: confusing-pairs -->
## Les réponses que l'examen oppose

| Ne confondez pas | Avec | Différence |
| --- | --- | --- |
| Délai de réponse du SLA | Délai de résolution du SLA | Premier contact avec l'utilisateur ou problème réellement corrigé |
| Impact | Urgence | Combien de personnes ou quelle part de l'activité sont touchées ou en combien de temps il faut corriger |
| Gestionnaire des tâches | Observateur d'événements | Processus et performances en direct ou historique des événements journalisés |
| Moniteur d'activité | Console | Processus et ressources en direct ou messages de journal et rapports |
| `ipconfig` | `ifconfig` | Commande Windows ou commande macOS (et des anciens Linux) |
| APIPA (169.254.x.x) | Adresse IPv6 link-local (fe80::) | IPv4 auto-attribuée quand le DHCP échoue ou adresse toujours présente en IPv6, problématique seulement si aucune adresse globale n'apparaît |
| DNS | DHCP | Traduit les noms en adresses ou distribue les adresses |
| Groupe de sécurité | Groupe de distribution | Accorde des autorisations ou sert seulement de liste de diffusion e-mail |
| Bureau à distance (Remote Desktop) | Assistance à distance (Remote Assistance), Assistance rapide (Quick Assist) | Ouvre une session sur l'ordinateur comme un utilisateur ou partage la session dans laquelle l'utilisateur se trouve déjà |
| UTP | STP | Paire torsadée non blindée ou blindée, pour les lieux électriquement bruyants |
| DVI-D | DVI-I | Numérique uniquement ou numérique et analogique |
| USB-C (connecteur) | Thunderbolt (interface) | Une forme de connecteur ou une capacité qui utilise cette forme |
| IA prédictive | IA générative | Prévoit ou classe à partir de données ou crée du texte, des images ou du code nouveaux |

<!-- section: names-versions -->
## Les noms en décembre 2026

Les objectifs de l'examen ont été rédigés en 2024. Certidrill enseigne ce qu'ils énoncent et utilise les noms actuels :

| Dans les objectifs de l'examen | Ce qu'utilise Certidrill | Remarque |
| --- | --- | --- |
| Entra ID | Microsoft Entra ID | Anciennement Azure Active Directory (Azure AD) |
| Windows | Windows 11 | Le support de Windows 10 a pris fin le 14 octobre 2025 |
| System Settings (macOS) | Réglages Système (System Settings) | Anciennement Préférences Système (System Preferences) |
| Cisco Webex | Webex | Même produit |
| Écrans Webex Desk Pro | Cisco Desk Pro | Équipement de collaboration à écran tactile |
| adgpupdate | `adgpupdate` | Commande de l'agent Delinea (anciennement Centrify) pour Linux et UNIX ; `gpupdate` est la commande Windows |
| PC Anywhere | Assistance rapide (Quick Assist), Bureau à distance, Webex, TeamViewer, VNC | pcAnywhere est abandonné : jamais une bonne réponse |

Une question Certidrill qui dépend d'une version la nomme dans l'énoncé. Les noms retirés ne sont jamais une bonne réponse.

<!-- section: study-plan -->
## Un plan de travail efficace

1. Lisez les chapitres dans l'ordre : le chapitre 11 (tickets et étapes de résolution de problèmes) donne la méthode que tous les scénarios utilisent.
2. Pratiquez sur vos propres appareils : ouvrez le Gestionnaire des tâches, les Informations système et l'Observateur d'événements sous Windows ; le Moniteur d'activité, À propos de ce Mac et Console sur un Mac ; exécutez `ipconfig /all`, `ifconfig`, `ping`, `tracert` ou `traceroute` et `nslookup`.
3. Regardez l'arrière d'un ordinateur de bureau, d'un portable et d'un écran et nommez chaque port ; apprenez les étapes de résolution de problèmes dans l'ordre.
4. Après chaque module, passez un examen blanc. Pour chaque question, y compris celles que vous avez réussies, dites pourquoi chaque option fausse échoue.
5. Réservez l'examen quand trois examens blancs complets de suite atteignent 80 % ou plus en 50 minutes, sur des questions que vous n'aviez jamais vues.
