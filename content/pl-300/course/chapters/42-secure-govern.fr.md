La sécurité de Power BI répond à quatre questions distinctes : qui peut travailler dans l'espace de travail, qui peut ouvrir un élément, qui peut interroger le modèle sémantique, et quelles lignes chaque personne voit. Les étiquettes de confidentialité en ajoutent une cinquième : à quel point ce contenu est-il confidentiel une fois sorti de Power BI. Les questions d'examen nomment un utilisateur et un besoin, puis demandent le **privilège minimum** qui le couvre. L'erreur habituelle est de donner un rôle là où une autorisation suffit, ou de compter sur la sécurité au niveau des lignes pour des personnes qu'elle ne filtre pas.

<!-- section: workspace-roles | objectives: 4.2.1 -->
## Affecter des rôles d'espace de travail

Un rôle s'applique à **tous les éléments** de l'espace de travail, présents et futurs.

| Capacité | Admin | Member | Contributor | Viewer |
| --- | --- | --- | --- | --- |
| Modifier ou supprimer l'espace de travail, changer ou retirer n'importe quel utilisateur | Oui | Non | Non | Non |
| Ajouter des utilisateurs avec le rôle Member ou un rôle inférieur | Oui | Oui | Non | Non |
| Publier une application et changer qui y a accès | Oui | Oui | Non | Non |
| Partager des éléments et permettre à d'autres de les repartager | Oui | Oui | Non | Non |
| Gérer les autorisations d'un modèle sémantique | Oui | Oui | Non | Non |
| Créer, modifier, publier et supprimer du contenu | Oui | Oui | Oui | Non |
| Planifier une actualisation, abonner d'autres personnes | Oui | Oui | Oui | Non |
| Mettre à jour l'application d'espace de travail | Oui | Oui | Si autorisé | Non |
| Voir le contenu et interagir avec lui, s'abonner soi-même | Oui | Oui | Oui | Oui |

- Les rôles s'affectent à des utilisateurs, à des groupes de sécurité, à des groupes Microsoft 365 et à des listes de distribution. Tous les membres du groupe reçoivent le rôle.
- Un utilisateur qui a plusieurs rôles par plusieurs groupes obtient le **plus élevé**.
- Un rôle dans un espace de travail ne donne rien dans un autre.

| Besoin | Rôle de privilège minimum |
| --- | --- |
| Lire les rapports, avec la sécurité au niveau des lignes appliquée | Viewer |
| Publier des rapports depuis Power BI Desktop | Contributor |
| Publier l'application et donner accès à des collègues | Member |
| Retirer un utilisateur, ou supprimer l'espace de travail | Admin |

> **Piège d'examen.** Un Member peut ajouter des personnes, mais ne peut ni changer ni retirer des utilisateurs existants. Si le scénario dit « retirer » ou « changer le rôle », la réponse est Admin.

<!-- section: item-access | objectives: 4.2.2 -->
## Donner accès à un seul élément

Un rôle d'espace de travail est trop large quand quelqu'un n'a besoin que d'un rapport. **Partagez** plutôt le rapport ou le tableau de bord : le destinataire peut le lire, mais il ne reçoit aucun rôle et ne voit rien d'autre dans l'espace de travail.

| Méthode | S'applique à | Remarques |
| --- | --- | --- |
| Lien de partage | Rapports | Pour les personnes de votre organisation, des personnes spécifiques ou celles qui ont déjà accès |
| Accès direct | Rapports et tableaux de bord | Vous nommez des utilisateurs ou des groupes de sécurité dans la page Gérer les autorisations |
| Audience d'application | Groupes de lecteurs, plusieurs éléments | Plus facile à maintenir que de nombreux partages individuels |

Deux autorisations supplémentaires peuvent accompagner le partage :

| Autorisation | Effet | Lien de rapport : par défaut |
| --- | --- | --- |
| Repartager (Reshare) | Le destinataire peut partager l'élément avec d'autres | Incluse |
| Build (génération) | Le destinataire peut créer du contenu sur le modèle sémantique sous-jacent | Non incluse |

Les tableaux de bord se partagent uniquement par accès direct, et les deux autorisations sont incluses par défaut : décochez-les si le lecteur doit seulement lire.

Pour vérifier ou retirer un accès, ouvrez **Gérer les autorisations** sur l'élément. Quand vous retirez quelqu'un d'un rapport, vérifiez aussi son accès au modèle sémantique associé, car les deux autorisations sont distinctes. Un accès qui vient d'un **rôle d'espace de travail** ne peut pas être retiré sur cette page : changez le rôle.

> **Piège d'examen.** Partager un rapport donne aussi l'accès en lecture à son modèle sémantique. Masquer une page, un visuel ou une colonne ne protège pas les données. Utilisez la sécurité au niveau des lignes, ou retirez les données du modèle.

> **Piège d'examen.** Le destinataire d'un rapport partagé ne peut pas le modifier. Si le besoin est « modifier ce rapport », affectez le rôle Contributor.

<!-- section: semantic-model-access | objectives: 4.2.3 -->
## Configurer l'accès aux modèles sémantiques

Un modèle sémantique a ses propres autorisations, distinctes de celles des rapports créés dessus.

| Autorisation | Ce qu'elle permet |
| --- | --- |
| Read (lecture) | Ouvrir et utiliser les rapports qui lisent le modèle |
| Build (génération) | Créer de nouveaux rapports et tableaux de bord sur le modèle, utiliser Analyser dans Excel, exporter les données sous-jacentes |
| Reshare (repartage) | Donner à d'autres personnes l'accès au modèle |
| Write (écriture) | Republier et modifier le modèle |

Les rôles d'espace de travail en incluent certaines :

| | Admin | Member | Contributor | Viewer |
| --- | --- | --- | --- | --- |
| Read | Oui | Oui | Oui | Oui |
| Build | Oui | Oui | Oui | Non |
| Reshare | Oui | Oui | Non | Non |
| Write | Oui | Oui | Oui | Non |

Vous pouvez accorder **Build** sans aucun rôle, de l'une de ces façons :

- **Partagez** le modèle sémantique et cochez l'option qui permet aux destinataires de générer du contenu avec ses données. Si vous décochez toutes les options, ils n'obtiennent que Read.
- Ajoutez-la dans **Gérer les autorisations**, une page qui demande le rôle Admin ou Member.
- Cochez l'option dans les paramètres d'**audience** d'une application d'espace de travail, pour tous ses utilisateurs.
- Incluez-la dans un lien de partage de rapport.

Un rapport peut se trouver dans un espace de travail et utiliser un modèle sémantique d'un autre. Ses lecteurs ont alors besoin d'un accès aux **deux**. Définir les informations d'identification et la planification de l'actualisation est encore autre chose : seul le **propriétaire** du modèle peut le faire.

| Besoin | Réponse |
| --- | --- |
| Des analystes créent leurs propres rapports sur le modèle de ventes certifié, sans le modifier | Autorisation Build sur le modèle |
| Un Viewer veut utiliser Analyser dans Excel | Ajouter Build à cet utilisateur |
| Un utilisateur doit mettre à jour le modèle lui-même | Rôle Contributor, ou Write sur le modèle |

> **Piège d'examen.** Retirer une personne d'une application ne supprime pas l'autorisation Build ou Reshare qu'elle a déjà sur le modèle sémantique. Retirez-la dans la page Gérer les autorisations du modèle.

<!-- section: row-level-security | objectives: 4.2.4 -->
## Implémenter des rôles de sécurité au niveau des lignes

La sécurité au niveau des lignes (RLS) filtre les **lignes** qu'une personne peut lire. Elle se met en place en quatre étapes :

1. Dans Power BI Desktop, sélectionnez **Modélisation > Gérer les rôles**, créez un rôle, choisissez une table et écrivez le filtre.
2. Testez-le avec **Afficher en tant que** (View as) dans Desktop.
3. Publiez le modèle sémantique.
4. Dans le service, ouvrez **Plus d'options > Sécurité** sur le modèle sémantique et ajoutez les membres. **Tester en tant que rôle** (Test as role) y vérifie le résultat.

| Type | Filtre | À utiliser quand |
| --- | --- | --- |
| Statique | `[Region] = "West"` | Il y a quelques groupes fixes, avec un rôle pour chacun |
| Dynamique | `[UserEmail] = USERPRINCIPALNAME()` | Il y a beaucoup d'utilisateurs : un seul rôle et une table de correspondance entre utilisateurs et régions |

Dans le cas dynamique, le filtre s'applique à la table de correspondance, et les relations le transmettent à la dimension puis à la table de faits :

```text
-- Role: Sales by region. Table: Region Access
[UserEmail] = USERPRINCIPALNAME()
```

Les règles qui décident des réponses :

- RLS s'applique **uniquement aux personnes qui peuvent lire sans modifier** : Viewers, utilisateurs d'une application et destinataires d'un partage. Admin, Member et Contributor peuvent modifier le modèle : ils voient donc **toutes les lignes**, même si vous les ajoutez à un rôle.
- Un utilisateur présent dans deux rôles voit l'**union** de leurs lignes. Un deuxième rôle ne restreint jamais le premier.
- Dès qu'un modèle a des rôles, un lecteur qui n'appartient à **aucun** d'eux ne voit aucune donnée.
- Filtrez les tables de **dimension**. Le filtre de sécurité suit les relations actives dans un seul sens, du côté un vers le côté plusieurs. S'il doit aussi aller dans l'autre sens, cochez **Appliquer le filtre de sécurité dans les deux directions** sur la relation.
- `USERPRINCIPALNAME()` renvoie le nom de connexion, sous la forme d'une adresse e-mail. `USERNAME()` renvoie `DOMAIN\user` dans Desktop mais le nom de connexion dans le service : il est donc moins fiable dans un test.
- RLS ne filtre que des lignes. Elle ne masque ni colonnes ni mesures.
- Pour une connexion active (live connection) à Analysis Services, les rôles se définissent dans le modèle Analysis Services, pas dans Desktop.

> **Piège d'examen.** Un responsable ajouté comme Contributor « pour qu'il puisse voir les rapports » n'est pas filtré par RLS. Donnez-lui le rôle **Viewer** ou un accès par l'application, puis ajoutez-le au rôle RLS.

> **Conseil d'examen.** Avec RLS dynamique, Tester en tant que rôle évalue dans le service **votre propre** nom de connexion. Pour vérifier la vue d'une autre personne, utilisez **Afficher en tant que** dans Desktop, où vous pouvez transmettre un autre nom d'utilisateur, ou demandez à cette personne de tester.

<!-- section: rls-membership | objectives: 4.2.5 -->
## Configurer l'appartenance aux rôles de sécurité au niveau des lignes

Le rôle et son filtre se définissent dans Desktop, ou dans le service quand vous y modifiez le modèle sémantique. **Les membres s'ajoutent uniquement dans le service**, dans la page Sécurité du modèle sémantique.

| Peut être membre d'un rôle RLS | Pris en charge |
| --- | --- |
| Utilisateur individuel | Oui |
| Groupe de sécurité Microsoft Entra | Oui |
| Groupe de sécurité à extension messagerie, groupe de distribution | Oui |
| Groupe Microsoft 365 | **Non** |
| Principal de service | Non |

Préférez les **groupes de sécurité** aux utilisateurs individuels. Le groupe est ajouté une seule fois au rôle, puis son administrateur gère les arrivées et les départs dans Microsoft Entra ID, sans que personne ne touche au modèle sémantique. Pour que chaque groupe voie sa propre région, associez un groupe à un rôle.

Un même groupe ne fonctionne pas partout dans Power BI :

| Type de groupe | Rôle d'espace de travail | Rôle RLS |
| --- | --- | --- |
| Groupe de sécurité | Oui | Oui |
| Groupe de distribution | Oui | Oui |
| Groupe Microsoft 365 | Oui | Non |

- Ajouter un groupe à un rôle RLS **filtre** ses membres mais ne leur donne aucun accès. Il leur faut toujours le rôle Viewer, l'application ou un partage.
- Pour les invités externes, l'appartenance par un groupe peut ne pas être évaluée correctement. Ajoutez l'invité directement, et testez avec son compte réel.

> **Piège d'examen.** Si le scénario propose un groupe Microsoft 365 pour un rôle RLS, créez ou choisissez plutôt un **groupe de sécurité**. Le groupe Microsoft 365 est accepté pour le rôle d'espace de travail, ce qui rend cette erreur facile.

<!-- section: sensitivity-labels | objectives: 4.2.6 -->
## Appliquer des étiquettes de confidentialité

Une étiquette de confidentialité (sensitivity label), définie dans Microsoft Purview, indique à quel point le contenu est confidentiel, par exemple « Confidentiel ». Vous pouvez en appliquer une aux modèles sémantiques, aux rapports, aux tableaux de bord et aux flux de données.

| Où | Comment |
| --- | --- |
| Service | Paramètres de l'élément > Étiquette de confidentialité |
| Power BI Desktop | Accueil > Sensibilité (Sensitivity), sur le fichier ouvert |

**Prérequis.** L'administrateur active les étiquettes dans les paramètres du locataire, et les étiquettes sont publiées pour l'utilisateur. Il faut à l'utilisateur une licence Pro ou PPU et l'autorisation de modifier l'élément.

| Comportement | À retenir |
| --- | --- |
| Nouveau rapport sur un modèle étiqueté | Il hérite de l'étiquette du modèle |
| Étiquette changée sur un modèle | Elle peut se propager au contenu créé dessus (héritage en aval), mais ne remplace jamais une étiquette appliquée à la main ni une étiquette plus restrictive |
| Publier un fichier .pbix étiqueté | L'étiquette va au modèle sémantique et au rapport |
| Exporter vers Excel, PowerPoint, PDF ou .pbix | Le fichier porte l'étiquette, et son chiffrement si l'étiquette en définit un |
| Exporter vers .csv | **Aucune étiquette et aucune protection** |
| Stratégie d'étiquette par défaut | Une étiquette est appliquée automatiquement quand l'utilisateur n'en choisit pas |
| Stratégie d'étiquette obligatoire | L'utilisateur ne peut pas enregistrer sans étiquette |

Dans le service, appliquer une étiquette ne change normalement **pas qui peut ouvrir l'élément** : l'accès dépend toujours des rôles et des autorisations. Si l'étiquette inclut un chiffrement, elle protège le fichier après l'exportation : seules les personnes que l'étiquette autorise peuvent alors l'ouvrir.

> **Piège d'examen.** Une étiquette ne remplace pas la sécurité au niveau des lignes. « Chaque responsable ne voit que sa région » désigne RLS. « Le fichier Excel exporté doit rester chiffré hors de Power BI » désigne une étiquette de confidentialité.

<!-- section: key-points -->
## Points clés

- Viewer lit, Contributor crée et publie du contenu, Member partage aussi et publie l'application, Admin peut en plus retirer des utilisateurs et supprimer l'espace de travail. Le rôle le plus élevé l'emporte.
- Partagez un seul élément plutôt que de donner un rôle. Les tableaux de bord se partagent uniquement par accès direct.
- Build permet de créer du contenu sur un modèle sémantique sans le modifier. Viewer ne l'inclut pas.
- Les autorisations d'un rôle ne se changent qu'en changeant le rôle.
- RLS : définissez et testez le rôle dans Desktop, publiez, ajoutez les membres dans le service. Elle ne filtre ni Admin, ni Member, ni Contributor.
- Plusieurs rôles RLS s'additionnent. Un lecteur sans rôle ne voit rien.
- Les groupes de sécurité peuvent être membres d'un rôle RLS ; les groupes Microsoft 365 non.
- Une étiquette suit les exportations vers Excel, PowerPoint, PDF et .pbix, pas vers .csv.
- Références : [Rôles d'espace de travail](https://learn.microsoft.com/power-bi/collaborate-share/service-roles-new-workspaces), [Autorisations du modèle sémantique](https://learn.microsoft.com/power-bi/connect-data/service-datasets-permissions), [Sécurité au niveau des lignes](https://learn.microsoft.com/fabric/security/service-admin-row-level-security), [Étiquettes de confidentialité](https://learn.microsoft.com/fabric/enterprise/powerbi/service-security-apply-data-sensitivity-labels).
