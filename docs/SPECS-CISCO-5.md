# Specs — Cisco, cinquième vague : CCNP Security SISE et CCNP Data Center DCCOR

## 1. Objectif

Ajouter au catalogue Cisco, après ENARSI et SCOR (`docs/SPECS-CISCO-4.md`), deux examens de niveau professionnel :

- **Implementing and Configuring Cisco Identity Services Engine (300-715 SISE v1.2)**. C'est un examen de concentration du CCNP Security, le complément naturel de SCOR. Avec SCOR, il donne le CCNP Security ; seul, il donne le titre Cisco Certified Specialist – Security Identity Management Implementation.
- **Implementing and Operating Cisco Data Center Core Technologies (350-601 DCCOR v1.2)**. C'est l'examen de tronc commun du CCNP Data Center et l'examen de qualification du CCIE Data Center. Seul, il donne le titre Cisco Certified Specialist – Data Center Core.

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md`, comme pour les vagues précédentes :
1. veille de version ;
2. architecte ;
3. cours et banque ;
4. quiz de fin de chapitre ;
5. correction de la banque contre la documentation ;
6. correction du cours et des quiz.

Les deux certifications ont été produites en parallèle. Le suivi de la vague est dans `factory/cisco5-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Security Identity Services Engine | `content/sise/` | 300-715 v1.2 (en vigueur depuis le 27/08/2026) ; 90 min ; 55 à 65 questions | en | `architecture` 10 %, `policy` 25 %, `guest` 15 %, `profiler` 15 %, `byod` 15 %, `compliance` 10 %, `devadmin` 10 % | 36 | 23 chapitres, 156 sections, ≈ 53 900 mots | 681 | 22 (220 questions) |
| CCNP Data Center Core | `content/dccor/` | 350-601 v1.2 (en vigueur depuis le 21/05/2025) ; 120 min ; 95 à 105 questions | en | `network` 25 %, `compute` 25 %, `storage` 20 %, `automation` 15 %, `security` 15 % | 62 | 30 chapitres, 181 sections, ≈ 66 400 mots | 1 103 | 29 (290 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| SISE | 495 | 116 | 45 | 25 |
| DCCOR | 802 | 183 | 78 | 40 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| SISE | 170 | 343 | 168 |
| DCCOR | 274 | 552 | 277 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Les deux premiers chapitres du cours sont gratuits (`free: true`).
- Anglais seulement : Cisco ne propose aucun des deux examens en français.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (sortie de commande, configuration, script). Une sortie de commande suit toujours une mise en page vue sur une page Cisco consultée ; sinon, elle est décrite en prose.

Propre à SISE :

- **Version** : v1.2, mise à jour mineure (`factory/reports/R-cisco-9.md`). Première date de passage le 27/08/2026 ; la v1.1 a été retirée le 26/08/2026. Entrent au programme : le mode d'hôte (2.4.d), les opérations du cycle de vie des équipements BYOD (5.4) et le Posture Work Center (6.3). Aucune version suivante n'est annoncée au 15/12/2026.
- **Version d'ISE** : le programme n'en nomme aucune. Le contenu est écrit pour Cisco ISE 3.5, sans les fonctions apparues seulement dans le dernier correctif cumulatif (3.5 patch 5, 14/12/2026).
- **Côté commutateur** : les commandes IOS XE (802.1X, MAB, CoA, TrustSec) ont été vérifiées dans les guides et références de commandes 17.x, comme pour le CCNA et ENCOR.
- **Contenu défensif uniquement** (règle CCNA Cybersecurity de `factory/BRIEF-CISCO.md`, appliquée à SISE comme à SCOR).
- **Nombre de questions** : 55 à 65, la même hypothèse que pour ENARSI (examen de concentration de 90 minutes).

Propre à DCCOR :

- **Version** : v1.2, mise à jour mineure (`factory/reports/R-cisco-10.md`), en vigueur depuis le 21/05/2025. Le domaine 4.0 devient « Automation and Artificial Intelligence » ; HyperFlex et FCoE sont retirés ; UCS X-Series en mode Intersight Managed Mode, Intersight, les réseaux pour l'IA (4.3) et MACsec entrent au programme. Aucune version suivante n'est annoncée au 15/12/2026.
- **Noms actuels** : NX-OS sur Nexus 9000 (train 10.6(x)) et MDS 9000 ; Cisco ACI avec APIC ; Nexus Dashboard 4.x, produit unifié dont Fabric Controller (ex-DCNM), Insights et Orchestrator font partie. Aucun contenu DCNM, HyperFlex ou FCoE.
- **Commandes NX-OS** : vérifiées dans les guides de configuration et références de commandes Nexus 9000 NX-OS 10.6(x), invite `N9K-1(config-if)#`. Nouvelle règle de la fabrique (drapeau `NXOS`).
- **Lames UCS B-Series et châssis 5108** : en fin de vente depuis le 31/12/2025, mais le sujet 2.2 nomme encore le châssis ; le cours le signale.
- **Contenu défensif uniquement** pour le domaine sécurité.
- **Nombre de questions** : 95 à 105, la même hypothèse que pour ENCOR et SCOR (examen de tronc commun de 120 minutes).

Faits tranchés pendant la vague. Le détail et les sources sont dans `factory/cisco5-pipeline.md` (« Review / FIX notes ») et dans les rapports `FIX-sise-*` et `FIX-dccor-*` :

- **SISE** :
  - le Filter-ID suit la forme numérotée (ACL 160) du guide IOS XE 17.15, pas une ACL nommée ;
  - la question sur le port CoA a été reprise d'après la référence des ports d'ISE 3.5 et le guide du 9800 ;
  - la question de débogage du profileur (`sise-4a-cf-sibling-debug`) est confirmée par la note technique 200292 ;
  - la question sur les ports TACACS+ sur TLS ne repose que sur l'écart documenté (6049 côté ISE, 2083 côté client IOS XE).
- **DCCOR, réseau** :
  - la limite de 8 Go de mémoire pour la télémétrie est confirmée par le guide de programmabilité NX-OS 10.6 ;
  - quatre questions du lot 1e qui recoupaient le lot 1d (Nexus Dashboard) ont été réécrites ;
  - l'orthographe `vpc orphan-port suspend` est corrigée dans deux questions.
- **DCCOR, calcul** : la réponse « retirer le disque local de l'ordre de démarrage » (problème LVM) est réécrite sur un fait documenté ; plus aucune réponse ne dépend des contradictions des guides UCS Manager 6.0.
- **DCCOR, stockage** : trois pièces jointes assemblées à partir de mises en page différentes sont passées en prose ; deux questions NFS reposent désormais sur les RFC 7862 et 7530 ; les formes de commande EPLD contradictoires sont retirées des options.
- **DCCOR, automatisation et sécurité** :
  - le port UDP 4791 de RoCEv2 est confirmé par un livre blanc Cisco et l'IANA ;
  - la valeur « All Users » inventée dans une sortie `show` est retirée ;
  - les questions sur le fabric binding ne dépendent plus de l'obligation d'un domain ID.

## 3. Adaptations du code

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `ccst-it`, `ccst-net`, `ccst-cyber`, `ccna`, `ccna-auto`, `ccna-cyber`, `encor`, `enarsi`, `scor`, `sise`, `dccor`.
- **`docsHosts`** : aucun hôte ajouté. ISE et les produits Data Center sont documentés sur www.cisco.com. Les fournisseurs Terraform de Cisco sont lisibles sous `github.com/ciscodevnet/`, déjà accepté. `registry.terraform.io` affiche ses pages en JavaScript, illisibles par l'outil de vérification, et n'a pas été ajouté.

### 3.2 Tests

`tests/unit/vendors-cisco.test.ts` : l'ordre du catalogue Cisco est vérifié, avec SISE et DCCOR après SCOR.

### 3.3 Fabrique

- **`factory/cisco_tasks.py`** :
  - `sise` et `dccor` lisent le suivi de la vague 5 ;
  - `dccor` porte la nouvelle règle de vérification des commandes NX-OS (drapeau `NXOS`) ;
  - les tâches SISE portent la règle « contenu défensif uniquement ».
- **Correction du cours** : chaque certification a été corrigée en trois parties parallèles sur des fichiers distincts. Rapports : `factory/reports/FIX-sise-course-{1,2,3}.md` et `factory/reports/FIX-dccor-course-{1,2,3}.md`.
- **Fichiers de la vague** : file d'attente `factory/cisco5queue.txt`, profils `factory/profiles/sise.md` et `factory/profiles/dccor.md`, plans `factory/plans/sise.json` et `factory/plans/dccor.json`.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider :
  - nombre de questions : 55–65 pour SISE, 95–105 pour DCCOR ;
  - seuil de 80 % ;
  - répartition des types et des difficultés.

  Cisco ne publie ni le nombre de questions ni le seuil. Les sources et le raisonnement sont en tête de `content/sise/blueprint.yaml` et de `content/dccor/blueprint.yaml`.
- **Points de cours à trancher** :
  - **SISE, chapitre 27** : il enseigne que la première règle d'autorisation qui correspond s'applique. C'est le piège classique de l'examen, mais aucune page ISE 3.5 ne le dit en ces termes.
  - **SISE, chapitre 26** : la référence de commandes et le guide de configuration donnent deux syntaxes pour `cts authorization list`. Le chapitre montre les deux, et aucune réponse n'en dépend.
  - **SISE, quiz 23, question 5** (« Allow PEAPv0 Only for Legacy Clients ») : réécrite pendant la correction du cours, à relire.
  - **SISE, banque** : `sise-1a-node-group-statements` a perdu deux affirmations vraies du guide de déploiement 3.5 lors de la correction de la banque. Elle reste une question à choix multiples valide (deux bonnes réponses documentées), gardée telle quelle.
  - **DCCOR, chapitre 26** : les chemins de menu d'Intersight viennent du guide de démarrage rapide de 2023, car le Help Center d'Intersight n'est pas lisible. Le chapitre prévient que les libellés changent.
  - **DCCOR, chapitre 42** : la connexion REST NX-API (`/api/aaaLogin.json`) vient d'un guide developer.cisco.com qui n'affiche plus qu'un avis de fin de vie.
- **Sources contradictoires ou absentes**. Aucune bonne réponse n'en dépend, ou bien l'énoncé fixe le cadre. La liste complète est dans `factory/cisco5-pipeline.md` ; les principales :
  - **SISE** :
    - durée maximale du cache de posture (30 jours dans le guide 3.5, 200 jours dans une note technique) ;
    - délai de grâce du PRA (5 à 60 minutes, à comparer à un intervalle de 60 à 1 440 minutes) ;
    - interception HTTPS pour la redirection CWA ;
    - valeur par défaut de la sonde RADIUS du profileur ;
    - plusieurs contradictions internes du guide ISE 3.5 sur le BYOD : nom du modèle de certificat, chemin de menu des certificats émis, boutons de régénération de l'autorité racine.
  - **DCCOR** :
    - `feature vn-segment` ou `feature vn-segment-vlan-based` ;
    - exemple Anycast-RP du guide PIM 10.6 ;
    - NX-API actif ou non par défaut ;
    - HTTPS pour le POAP ;
    - nombre de classes sans perte et valeur DSCP de RoCEv2 (24 ou 26) ;
    - ports unifiés du 6536 ;
    - modes par défaut des port-channels et de NPIV sur MDS ;
    - obligation d'un domain ID pour le fabric binding.
- **Questions proches** à juger par le relecteur : plusieurs quiz DCCOR (14, 17, 27, 33) combinent des faits que des questions de la banque testent séparément. La décision testée diffère ; c'est signalé dans les rapports `QZ-dccor-*`.
- **Longueur** : après les ajouts demandés par les corrections, beaucoup de chapitres dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris) :
  - SISE : 18 chapitres sur 23, les plus longs étant les chapitres 12 (déploiement et dimensionnement, 2 753 mots) et 11 (personas, 2 697 mots) ;
  - DCCOR : 18 chapitres sur 30, les plus longs étant les chapitres 13 (vPC, RSTP et LACP, 2 829 mots) et 23 (gestion réseau UCS, 2 659 mots).

  Le validateur ne signale rien. À raccourcir si le relecteur le juge utile.

## 5. Procédure de vérification

Pour `sise` puis `dccor` :

- `npm run -s content:validate -- --cert <code>`
- `npx tsx factory/check-cert.ts <code>`
- `npx tsx factory/check-quiz.ts <code>`
- `CERT=<code> npx tsx factory/simulate.ts 10`

Puis, pour l'ensemble :

- `npm run content:check`
- `npx vitest run`
- `npm run seed` sur une base PostgreSQL de test, deux fois, puis suppression de la base.
- Examen blanc de bout en bout dans l'application, interface en français.

## 6. Critères d'acceptation et résultats

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) :
  - SISE : 681 fichiers ;
  - DCCOR : 1 103 fichiers.
- `check-cert` : 0 problème ; SISE 36 objectifs sur 36 couverts, DCCOR 62 sur 62.
- `check-quiz` : 0 problème, 0 avertissement :
  - SISE : 22 quiz, 220 questions ;
  - DCCOR : 29 quiz, 290 questions.
- 10 examens simulés par certification :
  - aucune question répétée, aucune manquante ;
  - poids des domaines respectés à chaque tirage ;
  - questions distinctes vues : 591 sur 681 (SISE), 991 sur 1 103 (DCCOR).
- `content:check` : 0 erreur.
- Tests unitaires : 538 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `sise` se charge inactif, avec 7 domaines, 36 objectifs, 681 questions, 23 chapitres, 156 sections et 22 quiz ;
  - `dccor` se charge inactif, avec 5 domaines, 62 objectifs, 1 103 questions, 30 chapitres, 181 sections et 29 quiz ;
  - un second passage ne modifie rien.
- Aucun identifiant de modèle dans le contenu, les rapports ou les tâches de la vague.

Résultats obtenus le 15/12/2026 : tous les critères ci-dessus sont remplis, sauf l'examen de bout en bout dans l'application, qui n'a pas été lancé.
