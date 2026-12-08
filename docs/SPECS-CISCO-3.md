# Specs — Cisco, troisième vague : CCNP Enterprise Core (ENCOR)

## 1. Objectif

Ajouter au catalogue Cisco, après les CCST et les CCNA (`docs/SPECS-CISCO.md`, `docs/SPECS-CISCO-2.md`), l'examen de tronc commun du CCNP Enterprise : **Implementing Cisco Enterprise Network Core Technologies (350-401 ENCOR v1.2)**. C'est le premier examen de niveau professionnel de Cisco dans Certidrill. Il donne aussi le titre Cisco Certified Specialist – Enterprise Core et sert d'examen de qualification au CCIE Enterprise Infrastructure.

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md`, comme pour les deux premières vagues :
1. veille de version ;
2. architecte ;
3. cours et banque ;
4. quiz de fin de chapitre ;
5. correction de la banque contre la documentation ;
6. correction du cours et des quiz.

Le suivi de la vague est dans `factory/cisco3-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Enterprise Core | `content/encor/` | 350-401 v1.2 (en vigueur depuis le 19/03/2026) ; 120 min ; 95 à 105 questions | en | `architecture` 15 %, `virtualization` 10 %, `infrastructure` 30 %, `assurance` 10 %, `security` 20 %, `automation` 15 % | 47 | 30 chapitres, 176 sections, ≈ 64 300 mots | 1 102 | 29 (290 questions) |

Répartition de la banque :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| Questions | 803 | 182 | 79 | 38 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| Questions | 274 | 554 | 274 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien, comme le CCNA. Cisco ne publie que « réussi / échoué ».
- Les deux premiers chapitres du cours sont gratuits (`free: true`).
- Anglais seulement : Cisco propose l'examen en anglais et en japonais.

Propre à ENCOR :

- **Version** : v1.2 confirmée par la veille (`factory/reports/R-cisco-6.md`). Aucune v1.3 ni v2.0 n'est annoncée au 08/12/2026, et la dernière date de passage de la v1.2 n'est pas publiée.
- **Hors programme en v1.2**, d'après les notes de version de Cisco :
  - le sans-fil, passé dans l'examen WLCOR ;
  - les mécanismes de commutation CEF, CAM et TCAM ;
  - le contrôle d'accès 802.1X, MAB et WebAuth ;
  - une partie de la QoS.
  
  Le cours ne les enseigne pas. Les noms de produits suivent les renommages de la v1.2 : Catalyst SD-WAN, Catalyst Center, SD-WAN Manager, Controller et Validator.
- **Répartition des difficultés 25 / 50 / 25** : niveau professionnel, plus difficile que le CCNA (30 / 50 / 20). Les connaissances du CCNA sont supposées acquises.
- **Pas de simulation** : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (sortie de commande, configuration, réponse d'API, code Python). Une sortie de commande suit toujours une mise en page vue sur une page Cisco consultée. Les réponses RESTCONF qu'aucune page Cisco ne montre suivent la mise en page des exemples du RFC 8040 et ne sont pas présentées comme des sorties IOS XE.
- **Commandes IOS XE** : chaque commande et chaque mot-clé ont été vérifiés dans les guides et les références de commandes IOS XE 17.x (règle de `factory/BRIEF-CISCO.md`, déjà appliquée au CCNA).

Faits tranchés pendant la vague. Le détail et les sources sont dans `factory/cisco3-pipeline.md` (« Review / FIX notes ») et dans les rapports `FIX-encor-*` :

- **Commutation et routage** :
  - un membre LACP sans partenaire est suspendu (`s`) par défaut, et ne passe en `I` qu'après `no port-channel standalone-disable` ;
  - un VLAN natif différent aux deux bouts du trunk met le port en PVID-inconsistent ;
  - OSPFv3 utilise la forme du guide des familles d'adresses, `ospfv3 1 area 1 ipv6` ;
  - l'ordre des opérations NAT suit la note technique 6209-5.
- **Supervision** : les horodatages syslog sont désactivés par défaut sur Catalyst 9300 17.15.
- **Sécurité** :
  - `access-class` sur les lignes VTY prend une ACL numérotée (« You cannot apply named ACLs to lines ») ;
  - Cisco Umbrella DNS est remplacé par **Cisco Secure Access DNS Defense** (fin de vente le 31/01/2027) ;
  - MACsec se configure sur les ports membres d'un EtherChannel, pas sur le port-channel.
- **Automatisation** :
  - Chef Infra Server est en fin de vie (novembre 2026) ;
  - Chef a aussi un mode sans agent, et ses recettes peuvent être en YAML ou en JSON pour les cas simples ;
  - c'est la comparaison « avec ou sans agent » de l'objectif 6.7.1 qui en dépend.
- **SD-WAN** : les valeurs par défaut de la conception d'origine (SD-WAN Manager 20.6) ont été revérifiées sur les guides IOS XE 17.x. Ainsi, la clé IPsec est valide 86 400 s (minuterie de renouvellement), et l'ancien modèle « nouvelle clé toutes les 12 heures » est abandonné.

## 3. Adaptations du code

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `ccst-it`, `ccst-net`, `ccst-cyber`, `ccna`, `ccna-auto`, `ccna-cyber`, `encor`.
- **`docsHosts`** : ajout de `help.puppet.com`, `docs.chef.io` et `docs.saltproject.io`. L'objectif 6.7.1 compare Ansible aux outils à agent (Puppet, Chef, Salt), et seule leur documentation décrit leur fonctionnement. Chaque site a été vérifié en ligne.
- Commentaire précisé sur les chemins `support.apple.com` (point reporté de la PR #49), sans changement de règle.

### 3.2 Tests

`tests/unit/vendors-cisco.test.ts` :
- les trois nouveaux hôtes sont acceptés ;
- l'ordre du catalogue Cisco est vérifié : CCST, puis CCNA, puis CCNP.

### 3.3 Fabrique

- **`factory/cisco_tasks.py`** :
  - `encor` suit les règles de vérification des commandes IOS XE, comme le CCNA ;
  - les tâches d'ENCOR lisent le suivi de la vague 3.
- **Correction du cours** : elle a été faite en trois parties parallèles sur des fichiers distincts (chapitres 00–33, 34–45, 51–64 et profil), comme `FIX-ccna-course-1` et `-2` en vague 2. Les rapports sont `factory/reports/FIX-encor-course-{1,2,3}.md`.
- **Fichiers de la vague** : file d'attente `factory/cisco3queue.txt`, mise en attente `factory/cisco3hold.txt`, profil `factory/profiles/encor.md`, plan `factory/plans/encor.json`.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider :
  - nombre de questions (95–105) ;
  - seuil de 80 % ;
  - répartition des types et des difficultés.
  
  Cisco ne publie ni le nombre de questions ni le seuil. Les sources et le raisonnement sont en tête de `content/encor/blueprint.yaml`.
- **Point à trancher** : l'article Cisco sur l'assistant IA de Catalyst Center indique que les contenus des clients sont traités et stockés surtout aux États-Unis. Ce point n'est pas dans le chapitre 44, car aucune question ne l'utilise. À ajouter si le propriétaire le souhaite (rapport `FIX-encor-course-2`).
- **Sources contradictoires ou absentes**. Aucune bonne réponse n'en dépend, ou bien l'énoncé fixe le cadre :
  - **Valeurs par défaut de redistribution dans OMP** : elles diffèrent selon la page Cisco. Le modèle de fonctions (feature template) annonce par défaut les routes connectées et statiques, alors que le groupe de configuration (configuration group) ne les annonce pas. La question `encor-1a-sdwan-omp-redistribution` précise donc le modèle de fonctions dans son énoncé.
  - **Syntaxe du répondeur IP SLA** : la ligne de syntaxe du guide Catalyst 9300 ne correspond pas à son exemple, et le chapitre 43 ne montre pas de commande.
  - **Délai du querier IGMP** : le guide 17.15 donne deux valeurs ; le chapitre ne donne aucun chiffre.
  - **Élection du grand maître PTP** : seules les règles confirmées sont enseignées (priority1 et priority2 plus basses, horloge GPS de classe 6).
  - **Divers** :
    - le type E2 et la métrique 20 par défaut à la redistribution dans OSPF ;
    - le routeur ID OSPFv3 sans adresse IPv4, appuyé seulement sur un guide IOS XE 3SG ;
    - la mise en page actuelle de `show crypto isakmp sa`.
  - **Pages Cisco erronées, contournées** :
    - le masque générique de l'aperçu des ACL IP ;
    - `privilege exec level` sous `line vty` sur la page des privilèges 9300 ;
    - l'exemple EEM `set 2.0 _exit_status` de la référence de commandes.
  - **Questions de la banque** : `encor-5c-mtls-client-cert` et `encor-5c-basic-captured` disent qu'un client Basic envoie ses identifiants « à chaque requête ». C'est la pratique des clients, pas une règle du RFC 7617.
- **Longueur** : cinq chapitres dépassent 2 200 mots, code compris :
  - chapitre 64 (EEM et orchestration) : 2 849 mots ;
  - chapitre 54 (conception de la sécurité) : 2 561 mots ;
  - chapitre 63 (API Catalyst Center et SD-WAN) : 2 488 mots ;
  - chapitre 39 (multicast) : 2 335 mots ;
  - chapitre 52 (ACL et CoPP) : 2 319 mots.
  
  Le validateur ne signale rien.

## 5. Procédure de vérification

- `npm run -s content:validate -- --cert encor`
- `npx tsx factory/check-cert.ts encor`
- `npx tsx factory/check-quiz.ts encor`
- `CERT=encor npx tsx factory/simulate.ts 10`
- `npm run content:check`
- `npx vitest run`
- `npm run seed` sur une base PostgreSQL de test, puis suppression de la base.
- Examen blanc de bout en bout dans l'application, interface en français.

## 6. Critères d'acceptation et résultats

- `content:validate` : 1 102 fichiers, 0 problème et 0 avertissement (banque, cours, quiz).
- `check-cert` : 0 problème ; 47 objectifs sur 47 couverts.
- `check-quiz` : 29 quiz, 290 questions, 0 problème, 0 avertissement.
- 10 examens simulés :
  - aucune question répétée, aucune manquante ;
  - poids des domaines respectés à chaque tirage ;
  - 991 questions distinctes vues sur 1 102.
- `content:check` : 0 erreur.
- Tests unitaires : 423 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `encor` se charge inactif, avec 6 domaines, 47 objectifs, 1 102 questions, 30 chapitres, 176 sections et 29 quiz ;
  - un second passage ne modifie rien.
- Aucun identifiant de modèle dans le contenu, les rapports ou les tâches de la vague.

Résultats obtenus le 08/12/2026 : tous les critères ci-dessus sont remplis, sauf l'examen de bout en bout dans l'application, qui n'a pas été lancé.
