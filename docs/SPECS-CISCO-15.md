# Specs — Cisco, quinzième vague : CLCOR et CLHCT (CCNP Collaboration)

## 1. Objectif

Ouvrir le parcours CCNP Collaboration avec deux examens :

- **Implementing and Operating Cisco Collaboration Core Technologies (350-801 CLCOR v2.0)**, l'examen principal. Seul, il donne le titre Cisco Certified Specialist – Collaboration Core. Il compte aussi pour le CCIE Collaboration.
- **Implementing Cisco Collaboration Hybrid and Cloud Technologies (300-820 CLHCT v2.0)**, une concentration.

Les deux ensemble donnent le CCNP Collaboration.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco15-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Collaboration, examen principal | `content/clcor/` | 350-801 v2.0 ; 120 min ; 95 à 105 questions | en | `design` 15 %, `endpoints` 10 %, `callcontrol` 30 %, `gateways` 10 %, `cloud` 25 %, `media` 10 % | 85 | 41 chapitres, 321 sections, ≈ 92 500 mots | 1 102 | 40 (400 questions) |
| CCNP Collaboration, hybride et cloud | `content/clhct/` | 300-820 v2.0 ; 90 min ; 55 à 65 questions | en | `config` 25 %, `cloudmgmt` 10 %, `management` 25 %, `admin` 10 %, `migration` 10 %, `security` 10 %, `apis` 10 % | 51 | 32 chapitres, 273 sections, ≈ 72 800 mots | 682 | 31 (310 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| CLCOR | 803 | 181 | 77 | 41 |
| CLHCT | 498 | 115 | 46 | 23 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| CLCOR | 271 | 562 | 269 |
| CLHCT | 171 | 340 | 171 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement, comme les deux examens.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (message SIP, configuration, journal, tableau de motifs, réponse d'API).

Propre à cette vague :

- **Deux mondes** : sur site (Unified CM 15, Unity Connection 15, Expressway X15, CUBE sous IOS XE) et cloud (Webex Calling, Meetings, Messaging, Control Hub). Chaque question dit lequel l'entreprise utilise.
- **Le cours CLCOR part de zéro en téléphonie.** CLHCT s'appuie sur lui et renvoie à ses chapitres.
- **Exclus par Cisco** pour CLCOR : SRST, H.323, Skinny et Jabber.
- **Webex change souvent** : aucune question ne se décide sur une limite, une licence, un prix ou un chemin de menu.
- **Découpage** : CLCOR 4.2, 5.8 et 6.1 sont partagés avec les mots de Cisco. L'en-tête des deux fichiers `objectives.yaml` décrit les choix.
- **Rien n'a été essayé** sur un équipement ni dans une organisation Webex : tout vient de la documentation.

## 3. Autres changements

- **`lib/vendors.ts`, `catalogOrder`** : `clcor` et `clhct` après `wlsi`.
- **`lib/vendors.ts`, sites acceptés** : ceux de Webex utiles aux deux examens, dont `roomos.cisco.com` et `apphub.webex.com`.
- **`tests/unit/vendors-cisco.test.ts`** : ordre du catalogue et nouveaux sites.
- **`factory/cisco_tasks.py`** : poids par sujet et consignes propres aux deux certifications.

La branche contient aussi le début de la vague 16 (350-501 SPCOR et 300-510 SPRI, CCNP Service Provider).

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.

### 4.1 À relire en priorité : CLCOR

- **Banque** (préfixe `clcor-`) :
  - `design` : `1a-active-active-pair`, `1a-replication-state-after-restore` (contenu nouveau), `1c-cdp-forbidden-use-lldp` ;
  - `endpoints` : `2b-reg-third-party-tls`, `2b-reg-cube-503-sources`, `2b-reg-both-certificates-renewed` ;
  - `callcontrol` : `3a-significant-digits`, `3c-lrg-match-call-exit`, `3c-lrg-which-sites-fail`, `3f-rbac-sign-in-role` (deux pages de Cisco se contredisent), `3f-uc-prepend-digits`, `3f-uc-keys-safe-to-lock` ;
  - `gateways` : `4a-codec-class-restrictions`, `4b-mr-mtp-none-free`, `4b-tr-reject-both-forms` (réécrite) ;
  - `cloud` : `5a-route-pbx-phones-to-mobile`, `5a-route-screening-rejects`, `5a-route-diversion-header`, `5a-route-604-caller-format`, `5a-suite-webcast-view-limits`, `5d-perm-city-calls-only` (nouvelle), `5d-meet-consultant-on-company-pc`, `5e-dc-nested-group-filter`, `5f-rbac-dd-role-for-task` ;
  - `media` : `6a-ch-one-call-too-many` (nouveaux chiffres), `6a-ow-order-method` ; `6b-sig-gateway-other-value` et `6c-llq-cube-signaling-af31` portent sur la même panne.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 15, 18 | Choix de la suite SRTP par CUBE ; LLDP désactivé par défaut sur une interface |
| 26 | Deux sorties après une perte de confiance ; signataire du fichier ITL : deux pages de Cisco se contredisent |
| 33, 39, 310 | Groupe de routage local sans valeur ; champs documentés pour la version 10.x seulement ; rôle qui permet de se connecter |
| 51, 52, 56 | Listes de routes et PSTN pour les utilisateurs sur site ; fuseau d'un service et mode sans horaire : pages de Cisco contradictoires ; politique de communication interne |
| 62 | Marquages, et ce que le téléphone réécrit pour l'ordinateur branché derrière lui |
| 61, 63 | Contrôle de la source RTP ; un shaper par site distant |

- **Quiz** : questions 18-09, 22-07, 26-09, 310-10 et 51-07.

### 4.2 À relire en priorité : CLHCT

- **Banque** (préfixe `clhct-`) :
  - `config` : `1c-identities-sent-to-provider`, `1c-alias-of-the-proxy` (réécrite), `1d-cq-policy-priority` (réécrite), `1d-sgw-hunt-group-circular` ;
  - `cloudmgmt` : `2a-scim-migrate-existing-app-fails`, `2b-windows-one-shared-port` ;
  - `management` : `3a-om-red-dot-remains` et `3b-pm-location-code-refused` (réécrites), `3a-om-both-ends-early`, `3a-om-dots-need-action`, `3a-num-two-different-values`, les `3b-rg-*`, `3b-dp-order-nine-plus-national`, `3b-dp-pattern-without-plus`, `3b-tk-location-without-users`, `3b-tp-plus-pattern-national-call`, `3c-ms-upload-by-space-owner`, `3c-mt-who-waits-in-lobby` ;
  - `admin` : `4a-user-claim-eligible`, `4a-user-csv-new-address-column`, `4b-site-update-sso-conflict`, `4b-site-update-unlinked-user`, `4b-site-one-identity`, `4b-site-administrator-access`, `4b-ai-admin-assistant-requests` ;
  - `migration` : `5a-mig-cloud-pstn-before-users`, `5a-ccuc-directory-remove-a-group`, `5b-withheld-number-to-extension`, `5b-route-list-user-can-call-inside-only` ;
  - `security` : `6a-mtg-room-device-refused`, `6b-cmp-integration-decrypts-locally` (réécrite), `6b-hds-incomplete-trial-test`, `6b-hds-user-removed-from-trial`, et les 16 questions qui citent le document de sécurité de Cisco de décembre 2022 ;
  - `apis` : `7a-msg-spaces-of-one-employee`, `7a-hub-submission-to-correct`, `7a-mac-self-signed-server` (deux pages de Cisco donnent des valeurs différentes), `7a-ros-personal-device-privacy`, `7b-mtg-hour-without-zone`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 14, 17 | Identités envoyées à l'opérateur ; ordre des politiques d'une file d'appels |
| 22, 23 | Droits de l'administrateur de site ; ports source des appareils de salle dans le tableau QoS |
| 32, 34, 36 | Couleurs des exceptions ; délai de 12 secondes (une seule source) ; source de l'heure des appareils vidéo |
| 43 | AI Notes et Notetaker : noms et périmètre changent vite |
| 51, 53 | Retrait d'un groupe dans Directory Service ; classe d'un appel (une seule source) |
| 63, 64 | Où s'exécute chaque fonction ; rotation de la clé principale, agents du cloud, changement d'hyperviseur |
| 71 | Le plus long du cours ; valeur de `AllowInsecureHTTPS` à essayer sur un appareil |
| 73, 74 | Liste des réunions pour un administrateur ; phrase datée du 31/12/2026 à retirer après cette date |

### 4.3 Autres points

- **Une source unique** : une grande partie des règles de routage de Webex Calling (bascule entre trunks, classe de l'appelant, migration) ne se trouve que dans la Preferred Architecture d'août 2025. Une nouvelle édition demandera une nouvelle vérification.
- Les sections « Not confirmed / left as is » des rapports `FIX-clcor-*` et `FIX-clhct-*` listent les points que la documentation ne tranche pas.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides. Quelques lectures ont été envoyées avec un autre appel, contre la règle de la vague ; les rapports le disent.
- **Faits datés à revoir avant publication** : fonctions d'IA de Webex, listes de routes, rôle fonctionnel de l'API d'historique des appels (obsolète, prévu jusqu'au 31/12/2026), versions d'Unified CM, d'Expressway et de RoomOS.
- **À corriger à part**, dans des certifications déjà au catalogue : les points de `docs/SPECS-CISCO-14.md`, section 4.3, et des documents qu'elle cite.

## 5. Procédure de vérification

Pour `clcor` puis `clhct` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 1 102 fichiers pour la banque CLCOR, 682 pour la banque CLHCT.
- `check-cert` : 0 problème ; 85 objectifs sur 85 couverts pour CLCOR, 51 sur 51 pour CLHCT.
- `check-quiz` : 0 problème, 0 avertissement ; 40 quiz et 400 questions pour CLCOR, 31 quiz et 310 questions pour CLHCT.
- Relecture : les 1 784 questions des banques et les chapitres ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 991 sur 1 102 pour CLCOR, 591 sur 682 pour CLHCT.
- `content:check` sur la branche entière : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test, supprimée ensuite :
  - `clcor` se charge avec 6 domaines, 85 objectifs, 1 102 questions, 41 chapitres, 321 sections et 40 quiz ;
  - `clhct` se charge avec 7 domaines, 51 objectifs, 682 questions, 32 chapitres, 273 sections et 31 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 23 chapitres CLCOR et 18 chapitres CLHCT dépassent la cible de 2 200 mots (balisage et code compris ; 2 648 au plus, chapitre 71 de CLHCT). Le validateur ne signale rien.

Résultats obtenus le 23/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
