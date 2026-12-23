# Specs — Cisco, dix-septième vague : AITECH et WLSD

## 1. Objectif

Ajouter deux examens :

- **Cisco AI Technical Practitioner (810-110 AITECH v1.0)**, une certification complète avec un seul examen, disponible depuis le 18 décembre 2025. Elle porte sur l'usage de l'IA générative au travail.
- **Designing Cisco Wireless Networks (300-110 WLSD v1.2)**, disponible depuis le 19 mars 2026. C'est la deuxième concentration du CCNP Wireless : l'examen principal (WLCOR) et la première concentration (WLSI) sont déjà au catalogue.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco17-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Cisco AI Technical Practitioner | `content/aitech/` | 810-110 v1.0 ; 60 min ; 45 à 55 questions | en | `models` 20 %, `prompting` 15 %, `ethics` 15 %, `data` 10 %, `workflow` 20 %, `agents` 20 % | 52 | 31 chapitres, 228 sections, ≈ 66 000 mots | 580 | 30 (300 questions) |
| CCNP Wireless, conception | `content/wlsd/` | 300-110 v1.2 ; 90 min ; 55 à 65 questions | en | `survey` 25 %, `infrastructure` 30 %, `mobility` 25 %, `availability` 20 % | 38 | 31 chapitres, 229 sections, ≈ 66 500 mots | 684 | 30 (300 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| AITECH | 421 | 100 | 39 | 20 |
| WLSD | 499 | 115 | 47 | 23 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| AITECH | 178 | 289 | 113 |
| WLSD | 172 | 343 | 169 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Anglais seulement. L'examen AITECH n'existe qu'en anglais.
- Pas de simulation : les questions pratiques deviennent des énoncés avec une pièce jointe.

Propre à AITECH :

- **Aucun nom de modèle d'IA du commerce** dans le contenu, ni ses limites, ni ses prix. Une question dit « a large language model » ou « a hosted model ».
- **MCP** est limité aux outils, aux ressources, aux prompts et à l'elicitation.
- **Pas de numéro du Top 10 de l'OWASP ni de date de l'AI Act** : ils changent.

Propre à WLSD :

- **Examen de conception** : les questions donnent des contraintes et demandent une décision, pas une commande.
- Le contenu est écrit pour **IOS XE 17.18** sur le Catalyst 9800.
- **Contrôleur embarqué (EWC)** : enseigné comme un produit existant. Il n'est plus vendu depuis le 29 novembre 2024.
- Les cas et leurs mesures sont composés. Rien n'a été essayé sur un équipement.

## 3. Autres changements

- **`lib/vendors.ts`, `catalogOrder`** : `aitech` après `ccna-cyber`, `wlsd` après `wlsi`.
- **`lib/vendors.ts`, sites acceptés**, limités à certains chemins :
  - pour AITECH : `arxiv.org`, `www.itl.nist.gov`, `pandas.pydata.org`, `scikit-learn.org`, `blogs.cisco.com`, `huggingface.co`, `ai-act-service-desk.ec.europa.eu` ;
  - pour WLSD : `docs.hamina.com`, `www.ekahau.com` (pages produits seulement), `www.oscium.com`.
- **`tests/unit/vendors-cisco.test.ts`** : ordre du catalogue et nouveaux sites.

Cette vague ne modifie aucun contenu déjà au catalogue.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Cisco ne publie ni le nombre de questions ni leurs formats. Le raisonnement est en tête des deux fichiers `blueprint.yaml`.
- **Version des examens** : aucune nouvelle version n'était annoncée le 23/12/2026. Revoir la page des feuilles de route de Cisco avant publication.

### 4.1 À relire en priorité : AITECH

- **Banque** (préfixe `aitech-`) :
  - `models` : `1a-corrections-change-ranking`, `1b-hub-altered-behavior` (réécrites) ;
  - `prompting` : `2a-valid-dates-wrong`, `2b-def-address-change`, `2b-err-missing-exception`, `2b-err-temperature-leave` (réécrites) ;
  - `ethics` : `3a-sec-key-pasted`, `3b-mis-five-pages-one-origin`, `3b-thr-order-clean-return` (réécrites), `3b-cmp-strict-obligations` et `3b-cmp-oversight-person` (dates de l'AI Act changées en 2026) ;
  - `data` : `4a-eth-part-time-column`, `4a-eth-comments-in-german`, `4a-ctl-comments-still-personal`, `4a-ctl-codes-from-numbers` (réécrites) ;
  - `workflow` : `5a-proto-long-names`, `5b-err-order-sent-twice`, `5b-ctx-comments-per-request`, `5b-ctx-what-can-be-removed` (réécrites) ;
  - `agents` : `6b-orch-same-four-agents-every-time`, `6c-hitl-ready-for-samples` (réécrites), `6b-mcp-bank-key-in-a-form` (révision MCP du 28/07/2026).
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 12 | Coût d'un modèle local au-delà de sa capacité (raisonnement) |
| 25 | Texte approuvé choisi par un numéro (raisonnement) |
| 34 | `compliance` : relire la page de la Commission européenne, l'AI Act a été modifié en 2026 |
| 41, 43 | Pondération par la part réelle ; suppression de cellules dans un tableau |
| 64, 65 | Elicitation par page web dans MCP ; validité d'une approbation |

- **Quiz** : questions 14-03 et 34-02.

### 4.2 À relire en priorité : WLSD

- **Banque** (préfixe `wlsd-`) :
  - `survey` : `1a-spain-external-antennas`, `1b-wifi7-wlan-missing-settings`, `1b-access-point-against-duct` et `1c-dd-evidence-to-next-step` (réécrites), `1d-tool-design-sent-to-catalyst-center` ;
  - `infrastructure` : `2a-mnt-pattern-not-as-designed`, `2b-lic-two-lines-for-advantage`, `2b-lic-advantage-for-availability`, `2b-lic-three-buildings-two-controllers`, `2b-rrm-width-for-one-hall` et `2c-unused-six-ghz-radios` (réécrites), `2d-vv-thirteenth-call`, `2e-depot-shift-change-outage` (réécrite, deux guides se contredisent) ;
  - `mobility` : `3a-role-read-two-client-roles` et `3a-role-port-of-the-anchor` (réécrites), `3a-grp-place-the-border`, `3b-hospital-areas-two-controllers`, `3b-plant-of-240-access-points`, `3c-slow-pages-at-one-site` (nouvelle bonne réponse, une seule note de Cisco), `3d-equal-tags-unequal-work` ;
  - `availability` : `4a-sso-calls-lose-their-priority`, `4b-an-healthy-anchor-no-internet`, `4c-pr-offices-lost-later`, `4c-fb-hotel-unexpected-controllers`, `4c-fb-floors-mixed-after-a-failure`, `4c-fb-which-site-detects-faster` (les quatre dernières réécrites).
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 11 | Sécurité du Wi-Fi 7 : les pages diffèrent pour WPA3-Enterprise |
| 12 | 6 GHz à l'extérieur hors des États-Unis et du Canada : règle provisoire |
| 13 | Antenne au-dessus de 6 m : le guide de Meraki et celui de Cisco diffèrent |
| 15 | Interférences : un faible taux d'occupation n'est pas toujours sans danger |
| 16 | Contenu de l'export de Hamina (décembre 2026) |
| 23 | Niveaux de licence : ouvrir la matrice dans un navigateur et lire toute la ligne « Advanced high-availability » |
| 27, 28 | Placement automatique des bornes ; largeurs de canal en 6 GHz (un seul guide) |
| 34 | Seuils d'Apple ; mode adaptatif par défaut ; 802.11r « over the DS » (deux pages diffèrent) |
| 36 | PMTU faible d'un tunnel (une seule note de Cisco) |
| 43, 45 | Licences avec réservation hors ligne ; minuteries, priming et contrôleurs embarqués |

- **Quiz** : questions 12-06, 13-04, 15-05, 23-06, 23-07, 29-09, 32-08, 36-03, 36-07, 42-09, 45-05, 45-08 et 45-09.

### 4.3 Autres points

- **Points d'AITECH sans définition officielle** : l'expression « response management » (sujet 1.3), les prompts pour l'image et le son (sujet 2.2) et la transformation de données dans un agent (sujet 6.5). L'interprétation retenue est décrite dans `factory/reports/A-aitech.md`.
- **IOS XE 26.2** : des notes de version existent déjà pour le Catalyst 9800. Le cours reste sur la 17.18.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides. Plusieurs lectures ont été envoyées avec un autre appel, contre la règle de la vague ; les rapports le disent.
- Les sections « Not confirmed / left as is » des rapports `FIX-aitech-*` et `FIX-wlsd-*` listent les points que la documentation ne tranche pas.
- **À corriger à part** : les points de `docs/SPECS-CISCO-16.md`, section 4.3, restent valables.

## 5. Procédure de vérification

Pour `aitech` puis `wlsd` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 580 fichiers pour la banque AITECH, 684 pour la banque WLSD.
- `check-cert` : 0 problème ; 52 objectifs sur 52 couverts pour AITECH, 38 sur 38 pour WLSD.
- `check-quiz` : 0 problème, 0 avertissement ; 30 quiz et 300 questions pour chaque certification.
- Relecture : les 1 264 questions des banques, les 62 chapitres et leurs quiz ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 491 sur 580 pour AITECH, 591 sur 684 pour WLSD.
- `content:check` sur la branche entière : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test, supprimée ensuite :
  - `aitech` se charge avec 6 domaines, 52 objectifs, 580 questions, 31 chapitres, 228 sections et 30 quiz ;
  - `wlsd` se charge avec 4 domaines, 38 objectifs, 684 questions, 31 chapitres, 229 sections et 30 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : aucun chapitre ne dépasse la cible de 2 200 mots.

Résultats obtenus le 23/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
