# Specs — Cisco, dixième vague : CCNP Data Center, DCNAUTO et DCAI

## 1. Objectif

Compléter le CCNP Data Center déjà au catalogue (DCCOR et DCACI) avec ses deux concentrations les plus récentes :

- **Automating Cisco Data Center Networking Solutions (300-635 DCNAUTO v2.0)**, concentration du CCNP Data Center et du CCNP Automation. Seul, il donne le titre Cisco Certified Automation Specialist – Data Center Automation and Programmability.
- **Implementing Cisco Data Center AI Infrastructure (300-640 DCAI v1.0)**, concentration du CCNP Data Center. Seul, il donne le titre Cisco Certified Specialist – Data Center AI Infrastructure.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco10-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Data Center Automation | `content/dcnauto/` | 300-635 v2.0 (en vigueur depuis le 03/02/2026) ; 90 min ; 55 à 65 questions | en | `foundation` 15 %, `iac` 25 %, `programmability` 25 %, `operations` 25 %, `ai` 10 % | 29 | 28 chapitres, 203 sections, ≈ 56 900 mots | 683 | 27 (270 questions) |
| CCNP Data Center AI Infrastructure | `content/dcai/` | 300-640 v1.0 (première version, février 2026) ; 90 min ; 55 à 65 questions | en | `fundamentals` 20 %, `architecture` 30 %, `deployment` 30 %, `operations` 20 % | 48 | 29 chapitres, 217 sections, ≈ 70 700 mots | 684 | 28 (280 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| DCNAUTO | 491 | 116 | 50 | 26 |
| DCAI | 501 | 113 | 46 | 24 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| DCNAUTO | 169 | 348 | 166 |
| DCAI | 168 | 345 | 171 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (configuration, sortie de commande, script, tableau de mesures).

Propre à cette vague :

- **Versions visées** : NX-OS 10.6(x), APIC 6.2(x), Nexus Dashboard 4.x. Un fait propre à une version la nomme dans l'énoncé.
- **DCAI, objectifs 2.1, 2.2 et 2.3** : chacun est partagé en deux, avec les mots de Cisco, parce qu'ils pèsent lourd. L'en-tête d'`objectives.yaml` le dit.
- **DCNAUTO, poids du domaine 5** : la page du Learning Network affiche 15 %, ce qui porte le total à 105 %. Le contenu suit le PDF officiel (10 %).
- **Aucune bonne réponse ne repose sur un comportement que les sources ne donnent pas** : l'énoncé fournit alors la règle.
- **DCNAUTO** : les scripts Python, modèles Jinja2 et commandes shell qui peuvent tourner sans équipement ont été exécutés. **Aucun équipement ni logiciel Cisco réel n'a été essayé** : les autres sorties viennent de la documentation ou d'interfaces simulées.
- **DCAI** : les calculs de débit, de capacité, de puissance et de PUE qui décident d'une réponse ont été refaits.

## 3. Autres changements

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `dcai` après `dcaci`, `dcnauto` après `enauto`.
- **`docsHosts`**, DCNAUTO : gRPC, Protocol Buffers, OpenGitOps, noyau Linux (réseau).
- **`docsHosts`**, DCAI : NVIDIA (documentation générale et réseau), MLCommons, fio, Slurm, OpenShift, IEEE DCB, NVM Express, ENERGY STAR.
- **Chemins ajoutés à des hôtes déjà acceptés** : dépôts GitHub d'OpenConfig (gNMI, gNOI), de pyang et d'OpenGitOps ; `kubernetes.io/docs/concepts/` et la gestion des GPU.

La branche contient aussi le début de la vague 11 : `encc` et `ssca` dans `catalogOrder`, et les pages réseau d'AWS, d'Azure et de Google Cloud.

### 3.2 Tests et fabrique

- `tests/unit/vendors-cisco.test.ts` : ordre du catalogue et nouvelles pages acceptées.
- `factory/cisco_tasks.py` : poids par sujet et consignes propres aux deux certifications.
- Fichiers de la vague : file d'attente `factory/cisco10queue.txt`, profils `factory/profiles/dcnauto.md` et `factory/profiles/dcai.md`.

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.
- **À relire en priorité** :
  - DCNAUTO, quiz 24-01 et chapitre 24 : la suppression d'un objet APIC supprime ses enfants ; aucune page consultée ne le dit explicitement ;
  - DCNAUTO, quiz 24-07 et 27-08 : le mode `check` de `aci_rest` et de `nxos_vlans` est donné dans l'énoncé, mais les pages de ces modules n'en parlent pas ;
  - DCNAUTO, chapitre 37 (NX-API REST) : plusieurs détails viennent d'extraits de recherche, car `developer.cisco.com` renvoyait sa page d'accueil ;
  - DCAI, chapitre 42 : aucune page trouvée sur les compteurs par file d'attente dans Nexus Dashboard 4.3.1 ; l'affirmation a été retirée ;
  - DCAI, quiz 45-09 : la localisation d'une panne à partir de trois mesures `gdsio` est un raisonnement, NVIDIA ne publie pas ce tableau ;
  - les sections « Not confirmed / left as is » des rapports `FIX-dcnauto-*` et `FIX-dcai-*`.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides. Les fins du guide de conception AI POD (entraînement) et du guide edge n'ont pas été lues.
- **Faits datés à revoir avant publication** :
  - DCNAUTO : fournisseur Terraform `ndfc` 0.3.1, serveur MCP de Nexus Dashboard 4.3.1, `pyats learn vpc` (pyATS 26.11) ;
  - DCAI : modèles de GPU et de serveurs, offres Hyperfabric, disponibilité d'AI Canvas, surveillance des tâches d'IA dans Nexus Dashboard 4.3.1.
- **À corriger à part**, dans des certifications déjà au catalogue :
  - `dccor-2c-endpoint-drift` (DCCOR) : la réponse c paraît fausse. Selon l'[aide d'Intersight](https://intersight.com/help/saas/configure/servers), un changement de la politique Syslog n'est pas détecté comme un écart en mode Intersight Managed Mode ;
  - **58 questions de 25 certifications** ont `shuffle: false` à l'intérieur de `body`, où il n'a aucun effet : leurs options sont donc mélangées alors qu'elles devaient garder leur ordre. Répartition : `dccor` 7 ; `ccna-auto`, `ccst-cyber`, `ensdwi`, `sap-c03` 4 ; `autocor`, `dcaci`, `dop-c02`, `gcp-pcd`, `gcp-pcne`, `sise` 3 ; `ccna-cyber`, `ccst-net`, `gcp-cdl`, `gcp-pmle` 2 ; `aif-c01`, `aip-c01`, `az-700`, `clf-c02`, `dp-300`, `dva-c03`, `gcp-ace`, `gcp-adp`, `gcp-gwa`, `soa-c03` 1. Un contrôle dans le validateur éviterait que cela se reproduise ;
  - les points de `docs/SPECS-CISCO-7.md` et `docs/SPECS-CISCO-9.md`, section 4.

## 5. Procédure de vérification

Pour `dcnauto` puis `dcai` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 683 fichiers pour DCNAUTO, 684 pour DCAI.
- `check-cert` : 0 problème ; DCNAUTO 29 objectifs sur 29 couverts, DCAI 48 sur 48.
- `check-quiz` : 0 problème, 0 avertissement ; 27 quiz et 270 questions pour DCNAUTO, 28 quiz et 280 questions pour DCAI.
- Relecture : les 1 367 questions des banques et les chapitres numérotés ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 591 sur 683 pour DCNAUTO, 591 sur 684 pour DCAI.
- `content:check` : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `dcnauto` se charge avec 5 domaines, 29 objectifs, 683 questions, 28 chapitres, 203 sections et 27 quiz ;
  - `dcai` se charge avec 4 domaines, 48 objectifs, 684 questions, 29 chapitres, 217 sections et 28 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 7 chapitres DCNAUTO et 27 chapitres DCAI dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris ; 3 107 au plus). Le validateur ne signale rien.

Résultats obtenus le 22/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
