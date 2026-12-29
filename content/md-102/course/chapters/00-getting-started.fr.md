MD-102 est l'examen de l'administrateur de points de terminaison : la personne qui fait entrer les appareils Windows, Apple et Android dans Microsoft Entra ID et Intune, les garde configurés, à jour et conformes, distribue les applications et automatise le travail courant. Les questions portent sur l'action : quel type de jointure, quelle méthode d'inscription, quel type de stratégie, quelle affectation, quel rôle, quelle action à distance. Ce chapitre présente le format, une méthode pour lire les questions, les paires de fonctionnalités que l'examen vous demande de distinguer et un plan de travail.

<!-- section: exam-format -->
## Le déroulement de l'examen

| Élément | Valeur |
| --- | --- |
| Examen | MD-102, Managing and Securing Microsoft 365 Endpoints by using Intune |
| Certification | Microsoft 365 Certified: Endpoint Administrator Associate |
| Durée | 100 minutes d'examen |
| Questions | Nombre non publié ; environ 40 à 60 dans la plupart des examens Microsoft |
| Score de réussite | 700 sur une échelle de 1 à 1000 |
| Documentation | Microsoft Learn peut être ouvert pendant l'examen, sans temps supplémentaire |
| Validité | Un an, renouvelable gratuitement par une évaluation en ligne sur Microsoft Learn |
| Guide d'étude | Compétences mesurées au 27 octobre 2026 |

Les cinq domaines n'ont pas le même poids :

| Domaine | Poids |
| --- | --- |
| Préparer l'infrastructure pour les appareils | 20 à 25 % |
| Gérer et maintenir des appareils | 25 à 30 % |
| Protéger des appareils | 15 à 20 % |
| Gérer et sécuriser des applications | 15 à 20 % |
| Optimiser les opérations de point de terminaison à l'aide de l'automatisation, de la surveillance et des rapports | 10 à 15 % |

Les deux premiers domaines représentent environ la moitié de l'examen : jointure et inscription des appareils, rôles, conformité et accès conditionnel, puis déploiement, configuration, actions à distance et Windows 365. Le dernier domaine est le plus petit, mais c'est là qu'apparaissent PowerShell, Microsoft Graph et Security Copilot. La plupart des questions portent sur des fonctionnalités en disponibilité générale ; une fonctionnalité en préversion peut apparaître si elle est très utilisée.

Microsoft ne publie pas la liste des formats de questions. Préparez-vous à ceux-ci : une réponse parmi quatre, « sélectionnez deux réponses », affirmations Oui/Non, listes déroulantes, glisser-déposer (association), mise en ordre d'étapes et zones réactives. Deux sections ont leurs propres règles :

- **Étude de cas.** Une entreprise décrite dans des onglets (présentation, environnement existant, exigences), suivie de quelques questions. Une fois que vous la quittez, vous ne pouvez plus y revenir.
- **Série problème-solution.** Le même objectif est répété avec une solution différente à chaque fois ; vous dites si la solution atteint l'objectif. Chaque réponse est définitive, et plusieurs solutions peuvent être bonnes, ou aucune.

Vous pouvez faire une pause, mais le chronomètre continue et les questions vues avant la pause sont verrouillées. L'examen est proposé en anglais, en français et dans d'autres langues ; les versions localisées sont mises à jour environ huit semaines après la version anglaise. Si l'examen n'existe pas dans votre langue, vous pouvez demander 30 minutes supplémentaires.

> **Conseil d'examen.** Microsoft Learn est disponible, mais chercher prend du temps. Servez-vous-en pour confirmer une limite, une valeur par défaut ou une plateforme prise en charge, jamais pour apprendre un sujet pendant l'examen.

<!-- section: reading-questions -->
## Lire une question sur les points de terminaison

Un énoncé type décrit un locataire (« Vous avez un abonnement Microsoft 365 E5 qui contient les appareils présentés dans le tableau suivant »), donne un tableau d'appareils, d'utilisateurs ou de groupes, énonce une exigence et une contrainte, puis demande « Que devez-vous configurer ? », « Quels appareils reçoivent la stratégie ? » ou « Que devez-vous faire en premier ? ». Travaillez dans cet ordre :

1. Lisez la dernière phrase : vous demande-t-on un paramètre, un type de stratégie, un rôle, un groupe, un appareil ou un ordre d'étapes ?
2. Dans le tableau, regardez d'abord quatre colonnes : plateforme, propriété, type de jointure et méthode d'inscription. Elles éliminent la plupart des réponses.
3. Vérifiez qui est ciblé : l'utilisateur ou l'appareil, inclus ou exclu, retenu par le filtre ou non.
4. Soulignez la contrainte. Elle départage les deux dernières options.

| Mots de l'énoncé | Ce qu'ils désignent en général |
| --- | --- |
| « appareils personnels », « BYOD » | L'inscription dans Entra ID, un profil professionnel, l'inscription utilisateur (user enrollment) ou une stratégie de protection des applications ; jamais une méthode qui réinitialise l'appareil |
| « sans inscrire les appareils » | Les stratégies de protection des applications, combinées à l'accès conditionnel |
| « partagé », « kiosque », « sans affinité utilisateur » | Android dédié, ADE sans affinité utilisateur, mode de déploiement automatique (self-deploying) d'Autopilot ; des groupes d'appareils plutôt que des groupes d'utilisateurs |
| « stratégie de groupe » ou « authentification de l'ordinateur auprès d'applications locales » | La jointure hybride Microsoft Entra |
| « principe du moindre privilège » | Un rôle intégré Intune ou un rôle Entra étroit plutôt qu'Intune Administrator ; Global Administrator n'est presque jamais la bonne réponse |
| « réduire l'effort d'administration » | La fonctionnalité intégrée : une stratégie du catalogue de paramètres plutôt qu'un script, l'inscription automatique plutôt que manuelle, un groupe dynamique ou un filtre plutôt que des membres ajoutés à la main |
| « l'utilisateur ne doit pas pouvoir accéder » | L'accès conditionnel : une stratégie de conformité seule ne bloque rien |
| « les données personnelles doivent être conservées » | La mise hors service (Retire) ou un effacement sélectif des applications, pas l'effacement de l'appareil |
| « Que devez-vous faire en premier ? » | Le prérequis : certificat push Apple MDM, connexion à Google Play géré, étendue utilisateur MDM, licences |

Les questions avec un tableau récompensent la méthode. Traitez un appareil à la fois : plateforme, groupes, stratégie reçue, résultat. Pour les affirmations Oui/Non, jugez chacune séparément ; elles n'ont pas à alterner.

> **Piège d'examen.** Les mauvaises réponses sont de vraies fonctionnalités utilisées au mauvais endroit. Une stratégie de configuration qui « exige BitLocker » existe, mais elle ne signale pas l'appareil comme non conforme à l'accès conditionnel ; une stratégie de conformité le signale, mais elle n'active pas BitLocker.

<!-- section: confusing-pairs -->
## Les paires à ne pas confondre

| Paire | Comment les distinguer |
| --- | --- |
| Inscrit, joint ou joint de façon hybride | Inscrit (registered) : appareil personnel, l'utilisateur y ouvre sa session avec un compte local ou personnel. Joint (joined) : appareil de l'organisation, session ouverte avec le compte Entra. Joint de façon hybride : joint au domaine local et inscrit dans Entra ID |
| Inscription ou jointure Entra, et inscription Intune | L'inscription (registration) et la jointure créent une identité dans Entra ID ; l'inscription Intune (enrollment) place l'appareil sous la gestion d'Intune |
| Stratégie de conformité ou de configuration | La conformité évalue l'appareil et rapporte un état ; la configuration fixe les valeurs |
| Stratégie de conformité ou accès conditionnel | Intune calcule l'état ; l'accès conditionnel s'en sert pour autoriser ou bloquer l'accès |
| Exiger un appareil conforme ou une stratégie de protection des applications | La première option demande un appareil inscrit dans Intune ; la seconde protège les applications sur iOS et Android, appareil inscrit ou non |
| Groupe d'utilisateurs ou groupe d'appareils | Une affectation à l'utilisateur suit la personne sur tous ses appareils ; une affectation à l'appareil reste sur l'appareil, quelle que soit la personne qui ouvre la session |
| Balise d'étendue ou groupe d'étendue | La balise (scope tag) dit quels objets Intune un administrateur peut voir ; le groupe d'étendue (scope group) dit quels utilisateurs et appareils il peut gérer |
| Mettre hors service, effacer ou supprimer | Mettre hors service (Retire) retire les données de l'entreprise et garde les données personnelles ; effacer (Wipe) rétablit les paramètres d'usine ; supprimer (Delete) retire l'enregistrement et déclenche une mise hors service, ou un effacement sur un Android appartenant à l'entreprise |
| Profil Autopilot + ESP ou stratégie de préparation des appareils | Autopilot demande des appareils enregistrés et prend en charge la jointure hybride, le préprovisionnement et le déploiement automatique ; la préparation des appareils (device preparation) ne demande pas d'enregistrement, mais se limite à Windows 11 et à la jointure Entra |
| Anneau de mise à jour, stratégie de mise à jour des fonctionnalités ou qualité | Anneau (update ring) : reports, échéances, redémarrages. Fonctionnalités : verrouille les appareils sur une version de Windows. Qualité : hotpatch et mises à jour mensuelles accélérées |
| Nombre maximal d'appareils Entra ou limite d'appareils Intune | Le premier compte les appareils joints et inscrits dans Entra ID (50 par défaut) ; la seconde compte les appareils inscrits dans Intune (15 au plus) |

Certains noms ont changé. Le guide d'étude dit Intune Suite et Apple Business Manager ; la documentation d'Intune dit désormais Advanced capabilities et Apple Business. Connaissez les deux. En revanche, considérez comme retirés : Windows 10 (fin du support le 14 octobre 2025), Microsoft Deployment Toolkit et l'administrateur d'appareil Android (device administrator) sur les appareils dotés des services Google.

> **Conseil d'examen.** Quand deux options semblent équivalentes, demandez-vous ce que chacune exige : une inscription, une licence, une plateforme, un type de jointure. Le scénario en exclut presque toujours une par un détail du tableau.

<!-- section: study-plan -->
## Un plan de travail efficace

1. Lisez les chapitres dans l'ordre. Les types de jointure, l'inscription et la conformité viennent d'abord, car chaque question suivante suppose que vous savez comment l'appareil est arrivé dans le locataire et qui est ciblé.
2. Procurez-vous un locataire d'essai Microsoft 365 avec Intune, une machine virtuelle Windows 11 Pro ou Enterprise et, si possible, un téléphone Android de réserve. Joignez la machine à Microsoft Entra ID, laissez-la s'inscrire, puis mettez-la hors service : vous aurez vu la moitié du premier domaine.
3. Créez au moins un objet de chaque famille dans le centre d'administration Microsoft Intune : une stratégie du catalogue de paramètres, une stratégie de conformité, un anneau de mise à jour, une application Win32, une stratégie de protection des applications, un filtre d'affectation et une attribution de rôle avec une balise d'étendue.
4. Apprenez les chiffres au fil des chapitres : limites, valeurs par défaut, dates de renouvellement. Ils sont courts et ils reviennent.
5. Après chaque domaine, passez un examen blanc, lisez chaque explication et relisez les sections liées à vos erreurs.
6. Réservez l'examen réel quand trois examens blancs de suite atteignent 800 ou plus, sur des questions que vous n'aviez jamais vues.

Configuration Manager n'apparaît qu'à travers la cogestion, et la chasse aux menaces relève de SC-200 : ne passez pas de temps sur leurs détails.
