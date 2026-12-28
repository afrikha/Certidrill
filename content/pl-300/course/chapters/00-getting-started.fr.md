Le PL-300, Microsoft Power BI Data Analyst, est l'examen de la certification Microsoft Certified: Power BI Data Analyst Associate. Il s'adresse à l'analyste qui prépare les données avec Power Query, les modélise, écrit des mesures DAX, conçoit des rapports, puis les partage et les sécurise dans le service Power BI. Les questions testent le jugement : plusieurs fonctionnalités conviendraient, et une contrainte (effort, taille du modèle, privilège minimum) fait de l'une d'elles la bonne réponse.

<!-- section: exam-format -->
## Le déroulement de l'examen

| Élément | Valeur |
| --- | --- |
| Durée | 100 minutes |
| Questions | Nombre non publié pour cet examen ; Microsoft indique 40 à 60 pour la plupart des examens |
| Score de réussite | 700 sur une échelle de 1 à 1 000 |
| Mauvaises réponses | Pas de point négatif : répondez toujours |
| Documentation | Microsoft Learn est accessible pendant les examens de niveau associé, sur le même temps |
| Compétences mesurées | Guide d'étude daté du 20 avril 2026 |
| Validité | Un an, renouvelable gratuitement par une évaluation en ligne sur Microsoft Learn |
| Nouvelle tentative | 24 heures après un premier échec, plus longtemps après les suivants |

Les quatre domaines :

| Domaine | Poids |
| --- | --- |
| Préparer les données | 25 à 30 % |
| Modéliser les données | 25 à 30 % |
| Visualiser et analyser les données | 25 à 30 % |
| Gérer et sécuriser Power BI | 15 à 20 % |

Les trois premiers ont le même poids : un candidat qui crée des rapports tous les jours mais n'ouvre jamais l'éditeur Power Query ni les paramètres d'un espace de travail laisse beaucoup de points.

Microsoft ne publie pas les formats de questions d'un examen. La page de l'examen indique seulement qu'il peut comporter des composants interactifs. Préparez-vous à la réponse unique (le format le plus fréquent de nos examens blancs), au code DAX ou Power Query à compléter avec des listes déroulantes, aux réponses multiples, aux affirmations Oui/Non, au glisser-déposer, à la mise en ordre d'étapes, et peut-être à une étude de cas ou à une série dans laquelle le même scénario revient avec une solution différente à chaque fois. Vous ne pouvez pas faire de pause au milieu d'une telle série. Une question à plusieurs parties rapporte en général un point par partie correcte.

La plupart des questions portent sur des fonctionnalités en disponibilité générale ; une fonctionnalité en préversion couramment utilisée peut apparaître. L'examen est proposé en français, entre autres langues. S'il n'est pas disponible dans votre langue, vous pouvez demander 30 minutes supplémentaires. Le bac à sable d'examen (`aka.ms/examdemo`) permet d'essayer l'interface.

> **Conseil d'examen.** Microsoft Learn est ouvert, mais chaque recherche coûte des minutes. Utilisez-le pour confirmer une valeur ou un nom d'option, jamais pour apprendre un sujet pendant l'examen. Si vous faites une pause, le chronomètre continue et vous ne pouvez plus revenir aux questions déjà vues.

<!-- section: reading-questions -->
## Lire une question

Un énoncé type compte 3 à 6 phrases avec des objets nommés : « Vous avez un modèle sémantique Power BI qui contient une table nommée Sales... Vous devez... La solution doit réduire la taille du modèle. Que devez-vous faire ? » Repérez trois choses : **où** vous êtes (éditeur Power Query, modèle, rapport, service), **qui** agit et avec quel rôle, et la **contrainte** à la fin.

| Mots de la question | Pensez à |
| --- | --- |
| « réduire la taille du modèle » | Supprimer des colonnes et des lignes, ou regrouper des lignes, dans Power Query, avant le chargement |
| « des colonnes de mois », « une colonne par année dans la source » | Dépivoter les autres colonnes |
| « ajouter les lignes de plusieurs fichiers qui ont les mêmes colonnes » | Ajouter des requêtes (append), ou Combiner les fichiers d'un dossier |
| « ajouter des colonnes d'une autre table » | Fusionner des requêtes (merge) |
| « en quasi-temps réel », « les données ne peuvent pas être copiées » | DirectQuery |
| « grandes tables Delta dans un lakehouse Fabric » | Direct Lake |
| « changer le nom du serveur entre le test et la production » | Paramètre Power Query |
| « réutiliser le modèle existant », « une seule source de vérité » | Connexion active au modèle sémantique partagé, avec l'autorisation Build |
| « les utilisateurs ne voient que leur région » | Sécurité au niveau des lignes (RLS), avec des utilisateurs Viewer |
| « le détail de l'élément sélectionné sur une autre page » | Extraction (drillthrough) |
| « imprimer ou exporter toutes les lignes, page par page » | Rapport paginé |
| « un cumul sur ce visuel seulement » | Calcul visuel |
| « actualisation planifiée depuis un serveur local » | Passerelle de données locale |
| « contenu officiel et vérifié » | Certifié, pas Promu |

Lisez le code en entier dans les questions à compléter. En DAX, les mots autour du trou (`CALCULATE`, une colonne de date, un filtre) éliminent la plupart des options ; en M, le nom de la fonction dit ce que fait l'étape (`Table.UnpivotOtherColumns`, `Table.Group`).

<!-- section: confusing-pairs -->
## Les fonctionnalités faciles à confondre

| Ne confondez pas | Avec | Différence |
| --- | --- | --- |
| Colonne Power Query | Colonne calculée DAX | La première est calculée pendant la requête, avant le chargement ; la seconde après le chargement, dans le modèle |
| Colonne calculée | Mesure | Une colonne stocke une valeur par ligne ; une mesure est évaluée dans le contexte de filtre de chaque visuel et ne stocke rien |
| Fusionner (merge) | Ajouter (append) | La fusion ajoute des colonnes en rapprochant des clés ; l'ajout empile des lignes |
| Dupliquer | Référence | Un doublon est une copie indépendante des étapes ; une référence part du résultat de l'autre requête |
| Distinct | Unique | Dans la distribution des colonnes, distinct compte les valeurs différentes ; unique compte les valeurs qui n'apparaissent qu'une fois |
| Import | DirectQuery | Import copie les données et demande une actualisation ; DirectQuery interroge la source à chaque interaction |
| DirectQuery | Direct Lake | DirectQuery envoie des requêtes à une source ; Direct Lake charge en mémoire des colonnes de tables Delta depuis OneLake |
| Direction du filtrage croisé À sens unique (Single) | Les deux (Both) | À sens unique filtre du côté « un » vers le côté « plusieurs » ; Les deux filtre aussi en retour, au prix de performances et d'ambiguïtés |
| Mesure | Calcul visuel | Une mesure appartient au modèle et se réutilise ; un calcul visuel vit dans un seul visuel |
| Rôle d'espace de travail | Audience d'application | Un rôle donne accès à l'espace de travail où l'on construit le contenu ; une audience reçoit l'application publiée |
| Rôle Viewer | Autorisation Build | Viewer lit le contenu ; Build permet de créer de nouveaux rapports sur le modèle sémantique |
| Promu | Certifié | Toute personne qui a l'autorisation d'écriture sur l'espace de travail peut promouvoir ; seuls les réviseurs autorisés par l'administrateur peuvent certifier |
| Passerelle standard | Passerelle personnelle | La standard est partagée et prend en charge DirectQuery et les connexions actives ; la personnelle sert un seul utilisateur et n'actualise que des modèles Import |

> **Piège d'examen.** La RLS ne restreint que les utilisateurs qui ont le rôle Viewer (ou un accès en lecture par une application ou un partage). Un Admin, un Member ou un Contributor de l'espace de travail voit toutes les lignes, même ajouté à un rôle RLS. Si une question dit qu'un Contributor en voit trop, changez le rôle d'espace de travail, pas le filtre DAX.

Certaines fonctionnalités sont en transition à la fin de 2026. Power BI Q&A disparaît en février 2027 : ne le choisissez pas pour un nouveau besoin. Le Copilot autonome et le Copilot des applications sont en cours de retrait, alors que le volet Copilot des rapports reste. Copilot demande une capacité Fabric payante (F2 ou plus) ou Power BI Premium (P1 ou plus) ; les capacités d'essai ne sont pas prises en charge. Les textes anciens disent « dataset » ou « jeu de données » : le terme actuel est **modèle sémantique**.

<!-- section: study-plan -->
## Un plan de travail efficace

1. Installez Power BI Desktop (gratuit) et gardez-le ouvert pendant la lecture : presque chaque section correspond à une boîte de dialogue que vous pouvez ouvrir.
2. Lisez les chapitres dans l'ordre. La préparation des données vient d'abord, car une mauvaise forme ou un mauvais type de données complique le modèle et le DAX.
3. Entraînez-vous sur des données volontairement mauvaises : une feuille Excel avec une colonne par mois, un fichier CSV avec des dates dans un autre format régional, un dossier de fichiers mensuels, un fichier JSON avec des listes imbriquées. Profilez, nettoyez et restructurez chacun d'eux.
4. Construisez un schéma en étoile avec une table de dates, puis écrivez à la main une quinzaine de mesures : `SUM`, `DISTINCTCOUNT`, `DIVIDE`, `CALCULATE` avec un et deux filtres, cumul annuel, même période de l'année précédente, et un solde de clôture.
5. Créez un rapport complet : signets, page d'extraction, page d'info-bulle, segments synchronisés, disposition mobile, ordre de tabulation et texte de remplacement.
6. Publiez dans un espace de travail, définissez un rôle RLS et testez-le, publiez une application, et ouvrez chaque rubrique des paramètres du modèle sémantique (informations d'identification, paramètres, passerelle, actualisation). Ce domaine se néglige facilement quand on ne fait que créer des rapports.
7. Après chaque domaine, passez un examen blanc, lisez chaque explication et relisez les sections liées à vos erreurs.
8. Réservez l'examen quand trois examens blancs de suite atteignent 800 ou plus, sur des questions que vous n'aviez jamais vues.
