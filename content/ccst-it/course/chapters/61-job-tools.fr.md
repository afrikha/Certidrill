Une grande partie du support de premier niveau se fait à distance : le technicien se connecte à l'écran de l'utilisateur, voit le problème et le corrige pendant que l'utilisateur regarde. Le reste du métier, c'est la recherche : trouver la cause d'une erreur que l'équipe n'a jamais vue, puis noter la réponse pour que le technicien suivant la trouve en quelques secondes. Ce chapitre couvre les outils d'accès à distance que cite l'examen, la conduite d'une session à distance en sécurité, et les outils de recherche : assistants d'IA, moteurs de recherche, forums techniques et bases de connaissances.

<!-- section: remote-tools | objectives: 6.1.1 -->
## Outils d'accès à distance

| Outil | Plateforme | Fonctionnement | Utilisateur présent ? | À retenir pour l'examen |
| --- | --- | --- | --- | --- |
| **Bureau à distance (Remote Desktop, RDP)** | Hôte Windows ; clients pour Windows (Connexion Bureau à distance), macOS et iOS (Windows App), Android | Ouvre une session de bureau sur l'ordinateur distant avec le protocole Remote Desktop Protocol, port TCP **3389** par défaut | Non : le technicien saisit le nom du PC et se connecte avec un compte ; la procédure de Microsoft ne prévoit aucune étape pour une personne devant le PC distant, ce qui convient au travail sur un ordinateur ou un serveur sans surveillance | L'hôte doit exécuter une édition **Pro** ; Windows Famille doit être mis à niveau pour être hôte. S'active dans Paramètres > Système > Bureau à distance |
| **Assistance à distance (Remote Assistance)** | Windows | L'utilisateur demande de l'aide et l'assistant voit la propre session de l'utilisateur, puis peut en prendre le contrôle avec son autorisation | Oui | Ancien outil intégré pour l'aide en présence de l'utilisateur |
| **Assistance rapide (Quick Assist)** | Windows (macOS seulement avec le Support Microsoft) | L'assistant se connecte et obtient un **code de sécurité limité dans le temps** ; l'utilisateur le saisit, **autorise** le partage d'écran, puis autorise ou refuse la **prise de contrôle** ; fonctionne en HTTPS, port 443 | Oui | L'assistant a besoin d'un compte Microsoft ou de Microsoft Entra ID ; l'utilisateur qui partage ne se connecte pas |
| **Webex** (le « Cisco Webex » des thèmes d'examen) | Windows, macOS, mobiles | Pendant une réunion, le présentateur partage son écran ; un participant demande le contrôle et le présentateur l'accorde | Oui | Le contrôle ne vient que du présentateur qui le donne ou accepte une demande ; l'organisateur ou le coorganisateur peut désactiver le contrôle à distance pour les participants |
| **Gestion à distance (Remote Management)** | macOS ; aussi des plateformes de gestion | Sur un Mac, le réglage **Gestion à distance** (Réglages Système > Général > Partage) permet à Apple Remote Desktop de le gérer ; les plateformes de supervision et de gestion à distance (RMM) et **Remote Help** de Microsoft Intune font de même pour des parcs gérés | Pas toujours | Partage d'écran et Gestion à distance ne peuvent pas être activés en même temps |
| **TeamViewer** | Windows, macOS, Linux, mobiles | Contrôle à distance multiplateforme via les serveurs de TeamViewer ; TCP/UDP **5938** d'abord, puis TCP 443, puis TCP 80 | Selon la façon dont l'organisation le déploie | Connexions sortantes uniquement, aucun port entrant à ouvrir |
| **VNC** (Virtual Network Computing) | Toutes (nombreux clients et serveurs) | Partage l'écran avec le protocole **RFB** (RFC 6143), port TCP **5900** | Avec ou sans surveillance | RFB seul n'offre qu'une vérification de mot de passe faible et ne protège pas le flux de données : le faire passer dans un tunnel SSH ou un VPN. Le partage d'écran de macOS est compatible VNC |
| **pcAnywhere** | — | Ancien produit de contrôle à distance de Symantec | — | **Abandonné** : jamais la réponse pour un déploiement actuel |

> **Piège d'examen.** Bureau à distance et Assistance à distance ne sont pas la même chose. Le Bureau à distance permet au technicien d'utiliser l'ordinateur comme s'il était devant, sans étape d'acceptation à l'autre bout ; l'Assistance à distance et l'Assistance rapide **partagent la session d'un utilisateur présent**, qui doit accepter. Quand l'utilisateur veut regarder et apprendre, choisissez un outil avec utilisateur présent.

<!-- section: remote-session | objectives: 6.1.1 -->
## Conduire une session de support à distance en sécurité

Une session d'Assistance rapide, telle que Microsoft la documente, suit cet ordre :

1. L'assistant et l'utilisateur ouvrent l'Assistance rapide (rechercher « Assistance rapide », ou Ctrl+touche logo Windows+Q).
2. L'assistant sélectionne **Aider quelqu'un**, se connecte et reçoit un code de sécurité limité dans le temps.
3. L'assistant transmet le code à l'utilisateur par téléphone ou par messagerie.
4. L'utilisateur le saisit sous **Obtenir de l'aide** et sélectionne **Envoyer**.
5. L'utilisateur sélectionne **Autoriser** pour partager son écran.
6. L'assistant sélectionne **Demander le contrôle** ; l'utilisateur l'autorise ou le refuse.

Avec le contrôle, l'assistant a **les mêmes autorisations que l'utilisateur** qui partage son écran sur cet appareil ; dans certains cas, l'utilisateur doit répondre à des invites d'autorisation d'application (**Contrôle de compte d'utilisateur**, User Account Control) pour l'assistant.

Bonnes pratiques valables pour tous les outils :

- **Partir d'un ticket** et vérifier à qui vous parlez. Ne vous connectez que si l'utilisateur a contacté l'équipe informatique de l'entreprise, jamais après un appel non sollicité : les escrocs au support technique utilisent les mêmes outils.
- **Demander le consentement** et expliquer ce que vous allez faire ; demander à l'utilisateur de fermer documents et e-mails confidentiels avant de voir l'écran.
- N'utiliser que les **outils approuvés par l'entreprise**, avec la MFA sur le compte du technicien.
- **Ne pas exposer RDP** directement sur Internet : y accéder par le VPN de l'entreprise ou une passerelle d'accès à distance. Chiffrer VNC avec SSH ou un VPN.
- **Mettre fin à la session**, confirmer avec l'utilisateur qu'elle est fermée, et **documenter** dans le ticket ce que vous avez modifié.

> **Conseil d'examen.** Si un utilisateur dit « quelqu'un du support m'a appelé et veut que j'ouvre l'Assistance rapide », la réponse est de refuser la session, de raccrocher et de signaler l'appel à la sécurité. Microsoft indique qu'il ne contacte jamais les utilisateurs de façon non sollicitée pour demander l'accès à leur appareil.

<!-- section: ai-research | objectives: 6.2.1 -->
## Faire des recherches avec l'IA

Les outils d'IA se répartissent en deux familles :

| | IA prédictive | IA générative |
| --- | --- | --- |
| Objectif | Repère des motifs dans des données historiques pour classer, détecter ou prévoir | Crée du contenu nouveau (texte, images, audio, code) en réponse à une demande |
| Résultat | Une prédiction, un score, une catégorie, une recommandation | Une réponse, un résumé, un script, un projet d'article |
| Exemples au support | Prévenir qu'un disque risque de tomber en panne ; orienter un ticket vers la bonne file ; signaler une connexion inhabituelle | Expliquer un message d'erreur ; rédiger la réponse à un utilisateur ; résumer un long historique de ticket |

**Bien interroger l'IA.** Donnez le contexte et les faits, jamais les secrets :

```text
Weak prompt:  my laptop wifi doesn't work fix it
Better prompt: A Windows 11 laptop connects to the office Wi-Fi but shows
"No internet, secured". Other laptops on the same network work. I already
restarted the laptop and forgot and re-added the network. What are the
likely causes, in order, and how do I check each one?
```

**Limites.** L'IA générative peut affirmer avec assurance des faits faux (hallucinations, que le NIST appelle confabulation), peut ignorer des produits ou des mises à jour récents, ne connaît pas votre environnement et peut répondre différemment à la même question. Vérifiez chaque étape dans la documentation de l'éditeur et testez sur un seul appareil avant de généraliser une correction.

**Considérations éthiques.** Les principes d'IA responsable de Cisco sont la transparence, l'équité, la responsabilité, la confidentialité, la sécurité et la fiabilité. Pour un technicien, cela signifie : il reste **responsable** de toute correction appliquée, qu'elle vienne ou non d'une IA ; il indique qu'un texte a été généré par une IA si la politique l'exige ; et il reste attentif aux **biais**, car un modèle entraîné sur des données peu représentatives peut produire du contenu discriminatoire.

**Risques pour la confidentialité et la sécurité.** Ne collez jamais dans un outil d'IA public des mots de passe, des clés, des PII, des données de clients, du code propriétaire ou des détails du réseau interne : les données sortent du contrôle de l'entreprise. Utilisez les **outils d'IA approuvés par l'entreprise**, lisez les commandes et scripts générés par l'IA avant de les exécuter, et n'en exécutez jamais un avec des droits d'administrateur sans le comprendre.

> **Piège d'examen.** « La réponse de l'IA semblait juste, le technicien l'a donc appliquée à tous les ordinateurs » est une mauvaise réponse. Le résultat d'une IA est une piste à vérifier, pas une source qui fait autorité ; la correction vérifiée est ensuite documentée dans la base de connaissances.

<!-- section: search-engines | objectives: 6.2.2 -->
## Utiliser les résultats des moteurs de recherche

Recherchez le **texte exact de l'erreur** et son code, avec le produit et la version. Google documente ces opérateurs (sans espace entre l'opérateur et le terme) :

| Opérateur | Effet | Exemple |
| --- | --- | --- |
| `"…"` | Expression exacte | `"The trust relationship between this workstation and the primary domain failed"` |
| `site:` | Résultats d'un seul site ou domaine | `site:support.microsoft.com bitlocker recovery key` |
| `-` | Exclut un mot | `printer offline -hp` |
| `after:` et `before:` | Résultats après ou avant une date | `outlook crash after:2026-01-01` |
| `filetype:` | Un seul type de fichier | `docking station user guide filetype:pdf` |

Comment juger les résultats :

- Préférer les **sources officielles** (documentation et articles de support des éditeurs) aux blogs et aux vidéos.
- Vérifier la **date et la version** : une correction pour Windows 10 ou un ancien macOS peut ne pas s'appliquer.
- Se méfier des résultats sponsorisés et des « outils de réparation » à télécharger : c'est une voie courante de diffusion des logiciels malveillants.
- Ne jamais exécuter un script ou une modification du Registre trouvés sur une page web sans les comprendre et sans suivre la procédure de changement.

<!-- section: forums | objectives: 6.2.3 -->
## Forums techniques

Les communautés des éditeurs (Microsoft Q&A et Microsoft Community, Apple Support Communities, Cisco Community) et les forums indépendants rassemblent des cas réels, des contournements et des bogues connus, souvent avant qu'un article officiel existe.

- Privilégier les fils avec une **réponse acceptée** ou une réponse de l'éditeur ou d'un expert reconnu, et vérifier que la version correspond à la vôtre.
- Plusieurs utilisateurs qui confirment la même correction, c'est bon signe ; une seule réponse non vérifiée ne l'est pas.
- Quand vous publiez : décrivez le symptôme, l'environnement et ce que vous avez déjà essayé, et **retirez** les noms d'entreprise, noms d'utilisateur, adresses IP, noms d'hôte, numéros de série et lignes de journal qui révèlent des détails internes.
- Revenez marquer la solution : la personne suivante en profite, comme avec une base de connaissances interne.

> **Conseil d'examen.** Une réponse de forum est une piste. Si la documentation officielle la contredit, c'est la documentation qui l'emporte.

<!-- section: knowledge-base | objectives: 6.2.4 -->
## Articles de base de connaissances

Une **base de connaissances** (KB) est une bibliothèque d'articles qui décrivent un problème et sa solution.

| Type | Rédigé par | Contenu | Exemple |
| --- | --- | --- | --- |
| **Du secteur** | Les éditeurs | Problèmes connus, corrections et contournements pour leurs produits, notes de mise à jour | Un article du support Microsoft sur une mise à jour Windows, un article du support Apple, une note technique Cisco |
| **Interne** | Votre équipe de support | Procédures et corrections pour **votre** environnement : logiciels approuvés, imprimantes, VPN, contacts d'escalade | « Reconnecter le lecteur mappé de la comptabilité après un changement de mot de passe » |

Cherchez d'abord dans la **base interne** : elle connaît votre configuration et vos procédures. Utilisez ensuite les articles des éditeurs. Après avoir résolu un nouveau problème, **mettez à jour la documentation interne avec les résultats** (la seconde moitié de l'objectif 6.2) : liez l'article au ticket, et rédigez-le pour qu'un autre technicien puisse le suivre sans vous. Le modèle général de dépannage de Cisco demande la même chose : documenter chaque problème résolu avec sa solution, pour constituer une base de problèmes et de réponses.

```text
Title: Outlook asks for password repeatedly after password change
Applies to: Windows 11 laptops, Microsoft 365 Apps
Symptom: Credential prompt loops after the user changes the domain password.
Cause: Old credentials cached in Credential Manager.
Resolution:
  1. Close Outlook.
  2. Remove the old Microsoft 365 entries in Credential Manager.
  3. Open Outlook and sign in with the new password.
Escalate if: the prompt continues after step 3 (Messaging team).
Related tickets: 50112, 50187 - Last reviewed: 2026-12-01 - Owner: Service Desk
```

Gardez les articles **à jour** : relisez-les après les changements de l'environnement, et retirez ceux qui ne s'appliquent plus. Un article périmé envoie les techniciens dans la mauvaise direction.

<!-- section: key-points -->
## Points clés

- Bureau à distance : RDP, TCP 3389, hôte en édition Pro, aucune étape d'acceptation sur le PC distant. Assistance à distance et Assistance rapide : utilisateur présent, qui accepte ; l'Assistance rapide utilise un code limité dans le temps et HTTPS 443, et l'assistant obtient les autorisations de l'utilisateur qui partage (celui-ci peut devoir répondre aux invites du Contrôle de compte d'utilisateur).
- Webex : le participant demande le contrôle et le présentateur l'accorde. TeamViewer : 5938, puis 443, puis 80, en sortie uniquement. VNC : RFB, TCP 5900, sécurité faible, à faire passer dans un tunnel. pcAnywhere est abandonné.
- Sessions à distance : ticket, identité vérifiée, consentement, outils approuvés, session fermée et documentée ; les appels de « support » non sollicités sont des arnaques.
- L'IA prédictive classe et prévoit ; l'IA générative crée du contenu. Vérifier les réponses de l'IA, rester responsable, et ne jamais mettre de données confidentielles ni de PII dans des outils d'IA non approuvés.
- Moteurs de recherche : texte exact de l'erreur entre guillemets, `site:`, `-`, sources officielles d'abord, vérifier la date et la version.
- Forums : réponses acceptées, versions correspondantes, publications nettoyées. Base de connaissances : interne d'abord, puis éditeur ; la mettre à jour à chaque nouvelle correction.
