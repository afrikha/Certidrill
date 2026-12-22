# Specs — Cisco, septième vague : CCNP Automation ENAUTO et CCNP Data Center DCACI

## 1. Objectif

Ajouter au catalogue Cisco, après ENSDWI et AUTOCOR (`docs/SPECS-CISCO-6.md`), deux examens de concentration. Avec un tronc commun déjà au catalogue, chacun complète une certification professionnelle :

- **Automating and Programming Cisco Enterprise Solutions (300-435 ENAUTO v2.0)**. Avec AUTOCOR, il donne le CCNP Automation ; avec ENCOR, le CCNP Enterprise. Seul, il donne le titre Cisco Certified Automation Specialist – Enterprise Automation and Programmability.
- **Implementing Cisco Application Centric Infrastructure (300-620 DCACI v1.2)**. Avec DCCOR, il donne le CCNP Data Center. Seul, il donne le titre Cisco Certified Specialist – Data Center ACI Implementation.

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md`, comme pour les vagues précédentes. Le suivi de la vague est dans `factory/cisco7-pipeline.md`, les rapports des agents dans `factory/reports/`.

La vague traite aussi les deux remarques reportées de la PR #60 (section 3).

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Automation Enterprise | `content/enauto/` | 300-435 v2.0 (premier passage le 03/02/2026) ; 90 min ; 55 à 65 questions | en | `foundation` 10 %, `device` 25 %, `controller` 30 %, `operations` 20 %, `ai` 15 % | 28 | 24 chapitres, 174 sections, ≈ 49 100 mots | 683 | 23 (230 questions) |
| CCNP Data Center ACI | `content/dcaci/` | 300-620 v1.2 (en vigueur depuis le 21/05/2025) ; 90 min ; 55 à 65 questions | en | `infrastructure` 20 %, `forwarding` 15 %, `external` 20 %, `integrations` 15 %, `management` 20 %, `anywhere` 10 % | 35 | 24 chapitres, 198 sections, ≈ 54 800 mots | 683 | 23 (230 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| ENAUTO | 497 | 117 | 44 | 25 |
| DCACI | 498 | 115 | 46 | 24 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| ENAUTO | 167 | 347 | 169 |
| DCACI | 167 | 343 | 173 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement : ENAUTO est proposé en anglais et en japonais, DCACI en anglais.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (configuration, sortie de commande, script, journal).

Propre à ENAUTO :

- **Plateformes du programme** : IOS XE (17.18.x), Meraki (API v1), Catalyst Center, SD-WAN Manager, ISE et ThousandEyes (API v7).
- **Collection Ansible de Catalyst Center** : `cisco.dnac` est dépréciée au profit de `cisco.catalystcenter`. La nouvelle collection n'a pas de page sur docs.ansible.com, donc les exemples gardent `cisco.dnac` et le cours signale la dépréciation.
- **Dépôts GitHub non consultés** : l'accès de la session à `cisco-en-programmability/catalystcenter-ansible` et à `mbj4668/pyang` a été refusé. Aucun contenu ne les cite.
- **Exemples exécutés** : Python, Jinja, Ansible, pyang et FastMCP ont été lancés localement quand c'était possible. Aucun équipement IOS XE ni contrôleur réel n'a été utilisé.
- **Contenu défensif uniquement** pour les sujets de sécurité et d'IA, sans charge d'attaque fonctionnelle.

Propre à DCACI :

- **Version du produit** : APIC 6.2(x). Une version n'est citée que si une fonction en dépend.
- **Noms actuels** : Cisco Nexus Dashboard, produit unique qui contient Insights et Orchestration.
- **Intégrations retirées** (SCVMM, NSX-T, ACI Virtual Edge, Virtual Pod) : jamais une bonne réponse.
- **Rien n'a été testé sur une fabric** : plusieurs réponses combinent des règles documentées sans exemple Cisco identique. Les rapports `FIX-dcaci-*` et `QZ-dcaci-*` les listent.

## 3. Autres changements

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `dcaci` après `dccor`, `enauto` après `autocor`.
- **`docsHosts`** pour ENAUTO : `catalystcentersdk.readthedocs.io`, `jinja.palletsprojects.com`, `docs.thousandeyes.com`, `ktbyers.github.io` (limité à `/netmiko/`) et `github.com/ktbyers/netmiko`.
- **Remarque reportée de la PR #60** : `github.com/openconfig/` est resserré aux deux dépôts cités, `public` et `reference`.

### 3.2 Contenu déjà au catalogue

- **AUTOCOR** : 33 identifiants de questions qui ne décrivaient plus leur contenu sont renommés (remarque reportée de la PR #60 ; tableau dans `factory/reports/RENAME-autocor-ids.md`). Le chapitre 14 précise la vérification de la clé d'hôte par ncclient.
- **DCCOR** : le chapitre 17, une question de quiz et une question de banque ne présentent plus SCVMM ni vPod comme pris en charge (`factory/reports/FIX-dccor-vmm.md`).

### 3.3 Tests et fabrique

- `tests/unit/vendors-cisco.test.ts` : ordre du catalogue avec les deux nouvelles certifications.
- `factory/cisco_tasks.py` : poids par sujet pour les deux codes, règle de vérification propre à ACI.
- Fichiers de la vague : file d'attente `factory/cisco7queue.txt`, profils `factory/profiles/enauto.md` et `factory/profiles/dcaci.md`.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : 55 à 65 questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.
- **Sources Cisco contradictoires**. Aucune bonne réponse n'en dépend, ou bien l'énoncé fixe le cadre. Les principales :
  - DCACI : effet des sous-réseaux du profil externe hors bande sur les accès SSH et HTTPS à l'APIC ;
  - DCACI : ESG avec un EPG externe ou des labels de contrat, délai initial de MCP ;
  - ENAUTO : code renvoyé par Meraki pour une clé incorrecte (401 ou 404), nombre de sessions simultanées de SD-WAN Manager (100 ou 250) ;
  - ENAUTO : ThousandEyes nomme les limites de temps `startDate` et `endDate` dans l'API, `from` et `to` dans le guide.
- **À corriger à part** :
  - CCNA Automation, `ccnaauto-3b-ise-ers-enable` : seul ERS est désactivé par défaut depuis ISE 3.4 ; la réponse reste juste ;
  - `cisco.dnac` et `dnacentersdk` dans AUTOCOR, CCNA Automation et ENCOR : aucune réponse n'est fausse, mais les chapitres 14, 15 et 00 d'AUTOCOR pourraient signaler que la collection est dépréciée et qu'un SDK plus récent existe (`catalystcentersdk`) ;
  - CCNA, chapitre 52 : la raison donnée pour `gather_facts: false` est dépassée ; précision facultative.
- **Questions proches** à juger par le relecteur : les rapports `QZ-*` listent les questions de quiz voisines d'une question de la banque. La décision testée diffère.

## 5. Procédure de vérification

Pour `enauto` puis `dcaci` (et les trois premières commandes pour `dccor` et `autocor`, modifiés par la vague) :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) pour ENAUTO, DCACI, DCCOR et AUTOCOR ; ENAUTO et DCACI ont 683 fichiers chacune.
- `check-cert` : 0 problème ; ENAUTO 28 objectifs sur 28 couverts, DCACI 35 sur 35.
- `check-quiz` : 0 problème, 0 avertissement ; 23 quiz et 230 questions pour chaque nouvelle certification.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - 591 questions distinctes vues sur 683, pour chacune.
- `content:check` : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `enauto` se charge inactif, avec 5 domaines, 28 objectifs, 683 questions, 24 chapitres, 174 sections et 23 quiz ;
  - `dcaci` se charge inactif, avec 6 domaines, 35 objectifs, 683 questions, 24 chapitres, 198 sections et 23 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 7 chapitres ENAUTO et 16 chapitres DCACI dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris ; 2 737 au plus). Le validateur ne signale rien.

Résultats obtenus le 22/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
