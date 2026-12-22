# Specs — Cisco, sixième vague : CCNP Enterprise ENSDWI et CCNP Automation AUTOCOR

## 1. Objectif

Ajouter au catalogue Cisco, après SISE et DCCOR (`docs/SPECS-CISCO-5.md`), deux examens de niveau professionnel :

- **Implementing Cisco Catalyst SD-WAN Solutions (300-415 ENSDWI v1.2)**. C'est un examen de concentration du CCNP Enterprise, comme ENARSI. Avec ENCOR, il donne le CCNP Enterprise ; seul, il donne le titre Cisco Certified Specialist – Enterprise SD-WAN Implementation.
- **Designing, Deploying and Managing Network Automation Systems (350-901 AUTOCOR v2.0)**. C'est l'examen de tronc commun du CCNP Automation (ex-DevNet Professional) et du CCIE Automation. Il fait suite au CCNA Automation (`ccna-auto`), déjà au catalogue.

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md`, comme pour les vagues précédentes :
1. veille de version ;
2. architecte ;
3. cours et banque ;
4. correction de la banque contre la documentation ;
5. quiz de fin de chapitre ;
6. correction du cours et des quiz.

Le suivi de la vague est dans `factory/cisco6-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Enterprise Catalyst SD-WAN | `content/ensdwi/` | 300-415 v1.2 ; 90 min ; 55 à 65 questions | en | `architecture` 20 %, `controllers` 15 %, `routers` 20 %, `policies` 20 %, `security` 15 %, `operations` 10 % | 60 | 24 chapitres, 164 sections, ≈ 51 300 mots | 683 | 23 (230 questions) |
| CCNP Automation Core | `content/autocor/` | 350-901 v2.0 (premier passage le 03/02/2026) ; 120 min ; 95 à 105 questions | en | `automation` 30 %, `iac` 30 %, `operations` 20 %, `ai` 20 % | 28 | 24 chapitres, 155 sections, ≈ 53 400 mots | 1 104 | 23 (230 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| ENSDWI | 494 | 116 | 47 | 26 |
| AUTOCOR | 802 | 182 | 78 | 42 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| ENSDWI | 168 | 345 | 170 |
| AUTOCOR | 276 | 553 | 275 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement : Cisco propose les deux examens en anglais et en japonais, pas en français.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (configuration, sortie de commande, script, journal).

Propre à ENSDWI :

- **Version** : v1.2, dont le texte a été révisé en 2025 (`factory/reports/R-cisco-12.md`). Aucune version suivante n'est annoncée au 15/12/2026.
- **Version du produit** : Cisco Catalyst SD-WAN 26.x, avec retour aux guides 17.x / 20.x quand aucun guide 26.x n'existe. Une version n'est citée que si une fonction en dépend.
- **Noms actuels** : SD-WAN Manager, Controller et Validator. vManage, vSmart et vBond n'apparaissent que comme anciens noms ou dans des commandes.
- **Cloud OnRamp for Colocation** (sujet 1.3.c) : toujours au programme, mais documenté seulement par le guide 20.10.1. Les 11 questions portent sur des principes stables et citent ce guide.

Propre à AUTOCOR :

- **Version** : v2.0 (`factory/reports/R-cisco-11.md`), qui remplace DEVCOR v1.1. Aucune version suivante n'est annoncée au 15/12/2026.
- **IA** : le domaine 4.0 pèse 20 %. Le contenu est neutre vis-à-vis des fournisseurs : le code lit le nom du modèle dans la configuration (`LLM_MODEL`), et aucune réponse ne dépend d'un fournisseur d'IA.
- **MCP et FastMCP** : la spécification (2026-07-28) et FastMCP 4 sont plus récents que le programme. Les questions s'en tiennent aux concepts stables, ou nomment la version.
- **Exemples exécutés** : Python, YAML, Terraform, Compose, pyATS et FastMCP ont été analysés ou exécutés localement quand l'outil était disponible. Aucun équipement IOS XE, contrôleur CML, serveur GitLab ni NetBox n'a été utilisé.
- **Contenu défensif uniquement** pour les sujets de sécurité, sans charge d'attaque fonctionnelle.

Le détail des faits tranchés et leurs sources sont dans `factory/cisco6-pipeline.md` (« Review / FIX notes ») et dans les rapports `FIX-ensdwi-*` et `FIX-autocor-*`.

## 3. Adaptations du code

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `ensdwi` après `enarsi`, `autocor` en fin de liste.
- **`docsHosts`**, pour AUTOCOR, dont le programme couvre des outils que Cisco ne documente pas :
  - `modelcontextprotocol.io`, `gofastmcp.com` et `github.com/modelcontextprotocol/python-sdk` (serveur MCP) ;
  - `registry.terraform.io`, limité à `/providers/ciscodevnet/` ;
  - `netboxlabs.com` (limité à `/docs/`) et `docs.nautobot.com` (sources de vérité) ;
  - `docs.influxdata.com` (limité à `/telegraf/`), `www.openconfig.net` et `github.com/openconfig` (télémétrie) ;
  - `urllib3.readthedocs.io` et `github.com/yangmodels/yang`.

### 3.2 Tests

`tests/unit/vendors-cisco.test.ts` : l'ordre du catalogue Cisco est vérifié avec les deux nouvelles certifications.

### 3.3 Fabrique

- **`factory/cisco_tasks.py`** : les deux codes lisent le suivi de la vague 6, ENSDWI suit la règle de vérification des commandes IOS XE, et les lots de questions sont équilibrés (62 questions au plus par lot).
- **Correction de la banque AUTOCOR** : huit lots parallèles, deux par domaine (`FIX-autocor-bank-<domaine>-{1,2}.md`).
- **Correction des cours** : deux parties par certification (`FIX-ensdwi-course-{1,2}.md`, `FIX-autocor-course-{1,2}.md`).
- **Fichiers de la vague** : file d'attente `factory/cisco6queue.txt`, profils `factory/profiles/ensdwi.md` et `factory/profiles/autocor.md`.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions (55–65 pour ENSDWI, 95–105 pour AUTOCOR), seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête de `content/ensdwi/blueprint.yaml` et de `content/autocor/blueprint.yaml`.
- **Sources Cisco contradictoires**. Aucune bonne réponse n'en dépend, ou bien l'énoncé fixe le cadre. Les principales, pour ENSDWI :
  - ordre de préférence dans une liste de TLOC : la plus haute ou la plus basse valeur gagne, selon la page ;
  - listes de sites qui se recouvrent dans une politique de contrôle ;
  - option `mirror` et priorité de perte (PLP) sur IOS XE ;
  - nombre de sessions API simultanées de SD-WAN Manager : 100 ou 250 (concerne aussi AUTOCOR) ;
  - valeur maximale de la fenêtre anti-rejeu : 4096 ou 8192.
- **Points AUTOCOR à connaître** :
  - `cisco-ia:save-config` par RESTCONF repose sur le module YANG et la RFC 8040, sans exemple Cisco ;
  - `pyats learn` et `pyats diff` sont écrits sous cette forme, alors que la documentation montre encore `genie learn` et `genie diff`.
- **Questions proches** à juger par le relecteur : les rapports `QZ-autocor-*` et `QZ-ensdwi-*` listent les questions de quiz voisines d'une question de la banque. La décision testée diffère.
- **Identifiants** : plusieurs questions AUTOCOR réécrites pendant la correction ont gardé leur identifiant, qui ne décrit plus toujours leur contenu.
- **Longueur** : 11 chapitres ENSDWI et 15 chapitres AUTOCOR dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris). Le validateur ne signale rien.

## 5. Procédure de vérification

Pour `ensdwi` puis `autocor` :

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
  - ENSDWI : 683 fichiers ;
  - AUTOCOR : 1 104 fichiers.
- `check-cert` : 0 problème ; ENSDWI 60 objectifs sur 60 couverts, AUTOCOR 28 sur 28.
- `check-quiz` : 0 problème, 0 avertissement ; 23 quiz et 230 questions pour chaque certification.
- 10 examens simulés par certification :
  - aucune question répétée, aucune manquante ;
  - questions distinctes vues : 591 sur 683 (ENSDWI), 991 sur 1 104 (AUTOCOR).
- `content:check` : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `ensdwi` se charge inactif, avec 6 domaines, 60 objectifs, 683 questions, 24 chapitres, 164 sections et 23 quiz ;
  - `autocor` se charge inactif, avec 4 domaines, 28 objectifs, 1 104 questions, 24 chapitres, 155 sections et 23 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans le contenu, les rapports ou les tâches de la vague.

Résultats obtenus le 22/12/2026 : tous les critères ci-dessus sont remplis, sauf l'examen de bout en bout dans l'application, qui n'a pas été lancé.
