# Specs — Cisco, quatorzième vague : WLCOR et WLSI (CCNP Wireless)

## 1. Objectif

Ouvrir le parcours CCNP Wireless avec deux examens :

- **Implementing and Operating Cisco Wireless Core Technologies (350-101 WLCOR v1.0)**, l'examen principal. Seul, il donne le titre Cisco Certified Specialist – Wireless Core. Il compte aussi pour le CCIE Wireless.
- **Implementing Cisco Wireless Advanced Solutions (300-120 WLSI v1.2)**. Seul, il donne le titre Cisco Certified Specialist – Wireless Advanced Solutions.

Les deux ensemble donnent le CCNP Wireless.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco14-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Wireless, examen principal | `content/wlcor/` | 350-101 v1.0 ; 120 min ; 95 à 105 questions | en | `rf` 15 %, `standards` 10 %, `implementation` 10 %, `operation` 20 %, `clients` 20 %, `monitoring` 15 %, `automation` 10 % | 51 | 36 chapitres, 281 sections, ≈ 81 600 mots | 1 102 | 35 (350 questions) |
| CCNP Wireless, solutions avancées | `content/wlsi/` | 300-120 v1.2 ; 90 min ; 55 à 65 questions | en | `flexconnect` 15 %, `qos` 10 %, `multicast` 10 %, `location` 10 %, `advlocation` 10 %, `clientsec` 20 %, `monitoring` 15 %, `hardening` 10 % | 48 | 34 chapitres, 274 sections, ≈ 76 500 mots | 681 | 33 (330 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| WLCOR | 806 | 182 | 76 | 38 |
| WLSI | 497 | 113 | 48 | 23 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| WLCOR | 272 | 563 | 267 |
| WLSI | 167 | 346 | 168 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement (Cisco propose aussi WLSI en japonais).
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (configuration, sortie de commande, journal, capture, tableau).

Propre à cette vague :

- **Le contrôleur est un Catalyst 9800 avec IOS XE 17.18.** Beaucoup de pages de la matrice d'apprentissage de Cisco décrivent encore AireOS : le cours en garde le principe et prend les commandes dans le guide du 9800.
- **WLCOR, poids du domaine 1** : 15 % dans le PDF de Cisco, 10 % sur sa page web. Le PDF est retenu, car ses poids font 100 %.
- **WLSI, durée** : une page de Cisco imprime 120 minutes et 400 $, les valeurs de l'examen principal. Les 90 minutes et 300 $ du PDF sont retenus.
- **Découpage** : WLCOR 3.3 et 4.5, WLSI 4.1 sont partagés avec les mots de Cisco. L'en-tête des deux fichiers `objectives.yaml` le dit.
- **CMX et Cisco Spaces** : les fonctions Connect et Presence de CMX sont retirées. Les sujets WLSI 5.1.c, 5.1.d et 5.2 sont enseignés sur Cisco Spaces.
- **WLSI 8.3 (ACL du plan de contrôle)** : aucun chapitre du guide 9800 ne porte ce nom. Le cours enseigne les principes qui protègent la gestion et le contrôle.
- **Aucune configuration n'a été essayée sur un équipement** : tout vient de la documentation.

## 3. Autres changements

- **`lib/vendors.ts`, `catalogOrder`** : `wlcor` et `wlsi` après `dcnauto`.
- **`lib/vendors.ts`, sites acceptés** : textes de loi américains (Cornell LII), ETSI, guide d'installation de Cisco Spaces, NetworkManager.
- **`tests/unit/vendors-cisco.test.ts`** : ordre du catalogue et nouveaux sites.
- **`factory/cisco_tasks.py`** : poids par sujet et consignes propres aux deux certifications.

La branche contient aussi le début de la vague 15 (350-801 CLCOR et 300-820 CLHCT, CCNP Collaboration).

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.

### 4.1 À relire en priorité : WLCOR

- **Banque** (préfixe `wlcor-`) :
  - `rf` : `1a-shadow-deeper-at-6ghz`, `1d-us-six-ghz-detachable-antenna` ;
  - `standards` : `2a-band-clients-6ghz-ssid`, `2a-reg-row-join-profile`, `2b-frames-where-sae-proves`, `2b-frames-order-sae-connection`, `2b-mlo-address-on-air-6ghz` ;
  - `implementation` : `3a-mesh-spare-root` ;
  - `operation` : `4b-auth-list-command`, `4c-bridge-mac-format`, `4d-ssid-missing-on-one-ap`, `4d-forward-upstream-with-flexconnect`, `4e-short-session-timeout-dot1x`, `4f-ise-posture-redirect-requirements`, `4f-mdm-server-unreachable-result` ;
  - `clients` : `5a-flex-local-authentication`, `5b-sae-authentication-fails-at-confirm` ;
  - `automation` : `7a-nc-replace-loses-security`, `7b-cat-simulate-which-change`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 14, 15 | RRM déclenché par événement ; antennes externes et montage |
| 21 | Changement de pays : l'ancien pays doit être retiré |
| 23, 24 | Marge de TPC, largeur de canal par défaut ; mauvais mot de passe SAE |
| 31, 32, 33 | Ordre des événements dans la fabric ; port de redondance, Campus Gateway ; ligne NETCONF et liste SAML |
| 41, 43, 44 | Trois conséquences ; point d'accès qui ne rejoint pas ; valeur `Clear` |
| 45, 46, 47 | WPA2 et WPA3 en 6 GHz ; tableau du policy profile ; NAC |
| 51, 52 | Mauvais secret RADIUS ; OWE en transition : deux pages de Cisco se contredisent sur le nom des deux SSID |
| 54, 55, 56 | Modes de sécurité du Mac ; ancre d'itinérance, `vlan-persistent` ; états du client |
| 64, 65 | Autorisation ; sens de la connexion TCP 25103 : deux pages de Cisco se contredisent |
| 72, 74 | `discard_changes` avant le verrou ; Machine Reasoning Engine |

- **Quiz** : questions 64-06, 65-05 et 65-10.

### 4.2 À relire en priorité : WLSI

- **Banque** (préfixe `wlsi-`) :
  - `flexconnect` : `1a-third-radius-server-in-group`, `1a-session-timer-during-outage`, `1a-order-failover-and-return`, `1a-change-during-the-outage`, `1b-join-refused-both-policies`, `1b-reused-ap-ignores-pnp`, `1b-unused-vlan-carries-acl` (réécrite) ;
  - `qos` : `2a-addts-refused`, `2b-class-with-two-applications`, `2b-limit-one-application-per-client`, `2b-policer-with-two-drop-actions` ;
  - `multicast` : `3a-stops-after-some-minutes`, `3a-hardware-without-unicast-mode`, `3a-fewer-group-frames-hall` (contenu nouveau dans les deux dernières) ;
  - `location` : `4a-cmx-login-banner`, `4a-cmx-read-nmsp-status`, `4b-addresses-unknown-to-the-app` ;
  - `advlocation` : `5a-token-then-no-web-login` (deux pages de Cisco écrivent la commande différemment), `5a-hotels-added-every-month`, `5b-fastlocate-ap-clock` ;
  - `clientsec` : `6a-phones-keep-the-old-address` (réécrite), `6a-second-ise-node-breaks-guests`, `6a-analytics-arrive-but-not-stored`, `6b-byod-back-to-portal-peap` ;
  - `monitoring` : `7a-oldest-copy-after-run-now`, `7b-neighbors-must-know-the-oven` et `7b-report-only-two-types` (réécrites), `7b-capture-that-never-arrives` ;
  - `hardening` : `8b-service-port-refuses-ssh`, `8b-dd-refusal-to-filter`, `8b-fast-refused-after-restart`, `8b-portal-login-without-effect`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 12, 14 | Itinérance rapide sur les anciens points d'accès, fenêtre CAPWAP ; connexion depuis la maison |
| 23 | Tableau du réancrage sélectif, paragraphe NBAR |
| 32, 33 | `MC2UC_ALLOWED` et `MC_ONLY` ; mode passerelle sans la passerelle globale (guide 17.3 seulement) |
| 41 | Tableau des connexions |
| 51, 53 | Régions dans CMX (deux pages du guide se contredisent) ; filtres avant et après la connexion, interception HTTPS |
| 54, 55 | Tableau des trois modes de haute disponibilité du connecteur ; capture forensique avec un join profile personnalisé (pages de Cisco en désaccord) |
| 62, 63 | VLAN rendu après le portail, ancre invités ; ordre des commandes de certificat, redémarrage du service web |
| 65, 66 | CoA et changement de VLAN en commutation locale ; tableau du repli de VLAN en FlexConnect, groupes sans fabric |
| 71, 73 | Envoi des rapports et pièce jointe ; valeurs par défaut du RRM déclenché par événement et de l’évitement des sources persistantes |
| 74, 75 | Pièce jointe DHCP ; échec sans ligne dans les journaux d’ISE |
| 81, 82, 83 | Listes AAA nommées pour NETCONF ; point d’accès joint mais sans SSID ; ACL des lignes VTY, sens de la connexion TCP 25103 |

- **Quiz** : questions 12-03, 23-08, 23-10, 32-08, 33-10, 43-07, 52-09, 55-06 (réponse modifiée), 62-07, 62-08, 64-08, 65-07, 72-04, 74-08 (pièce jointe réécrite).

### 4.3 Autres points

- Les sections « Not confirmed / left as is » des rapports `FIX-wlcor-*` et `FIX-wlsi-*` listent les points que la documentation ne tranche pas.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides.
- **Faits datés à revoir avant publication** : versions d'IOS XE, de Catalyst Center, d'ISE et de CMX, règles radio du 6 GHz.
- **À corriger à part**, dans des certifications déjà au catalogue (signalé, non modifié) :
  - CCNA, chapitre 15 (`15-client-connectivity.en.md`) : pour un SSID en WPA3 seul, NetworkManager attend `sae` et non `wpa-psk` ;
  - SISE, chapitre 51 : port 8905 pour l'approvisionnement du supplicant ; ISE 3.5 ne le cite plus que pour la posture ;
  - les points de `docs/SPECS-CISCO-7.md`, `docs/SPECS-CISCO-9.md`, `docs/SPECS-CISCO-10.md`, `docs/SPECS-CISCO-12.md` et `docs/SPECS-CISCO-13.md`, section 4.

## 5. Procédure de vérification

Pour `wlcor` puis `wlsi` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 1 102 fichiers pour la banque WLCOR, 681 pour la banque WLSI.
- `check-cert` : 0 problème ; 51 objectifs sur 51 couverts pour WLCOR, 48 sur 48 pour WLSI.
- `check-quiz` : 0 problème, 0 avertissement ; 35 quiz et 350 questions pour WLCOR, 33 quiz et 330 questions pour WLSI.
- Relecture : les 1 783 questions des banques et les chapitres numérotés ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 991 sur 1 102 pour WLCOR, 591 sur 681 pour WLSI.
- `content:check` : 0 erreur. Le passage a été fait sur la branche entière sans le dossier `content/clcor`, une certification de la vague 15 qui n'avait pas encore de chapitres. Un premier passage avec ce dossier avait échoué pour cette seule raison.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test, supprimée ensuite, dans les mêmes conditions (sans `content/clcor`) :
  - `wlcor` se charge avec 7 domaines, 51 objectifs, 1 102 questions, 36 chapitres, 281 sections et 35 quiz ;
  - `wlsi` se charge avec 8 domaines, 48 objectifs, 681 questions, 34 chapitres, 274 sections et 33 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 25 chapitres WLCOR et 22 chapitres WLSI dépassent la cible de 2 200 mots (balisage et code compris ; 2 504 au plus). Le validateur ne signale rien.

Résultats obtenus le 23/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
