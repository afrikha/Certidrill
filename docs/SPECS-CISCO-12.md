# Specs — Cisco, douzième vague : ENNA (CCNP Enterprise) et SDSI (CCNP Security)

## 1. Objectif

Ajouter une concentration à chacun des deux parcours :

- **Designing and Implementing Enterprise Network Assurance (300-445 ENNA v1.0)**, concentration du CCNP Enterprise. Seul, il donne le titre Cisco Certified Specialist – Enterprise Network Assurance.
- **Designing Cisco Security Infrastructure (300-745 SDSI v1.0)**, concentration du CCNP Security. Seul, il donne le titre Cisco Certified Specialist – Designing Cisco Security Infrastructure.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco12-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Enterprise Network Assurance | `content/enna/` | 300-445 v1.0 ; 90 min ; 55 à 65 questions | en | `platforms` 20 %, `collection` 25 %, `analysis` 30 %, `insights` 25 % | 35 | 31 chapitres, 235 sections, ≈ 67 300 mots | 684 | 30 (300 questions) |
| CCNP Security, conception | `content/sdsi/` | 300-745 v1.0 ; 90 min ; 55 à 65 questions | en | `infrastructure` 30 %, `applications` 25 %, `risk` 30 %, `automation` 15 % | 36 | 30 chapitres, 236 sections, ≈ 67 600 mots | 683 | 29 (290 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| ENNA | 498 | 115 | 47 | 24 |
| SDSI | 501 | 113 | 46 | 23 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| ENNA | 171 | 347 | 166 |
| SDSI | 174 | 344 | 165 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (résultat de test, chemin réseau, règle d'alerte, tableau d'exigences, journal).

Propre à cette vague :

- **ENNA, produits** : ThousandEyes est au centre, avec Meraki Insight, Catalyst Center, Catalyst SD-WAN Manager, Webex Control Hub et Cisco Secure Client autour. ThousandEyes n'a pas de numéro de version : le cours décrit les fonctions et date les limites qui changent.
- **ENNA, sujet 1.1** : « synthetic user agent, scripting agent, and local collection agent » ne sont pas des noms de produits. La correspondance donnée au chapitre 11 est la nôtre ; aucune question n'en dépend.
- **SDSI, examen de conception** : pas de syntaxe à retenir. Les questions donnent des exigences et demandent quelle conception les respecte.
- **SDSI, sources** : surtout NIST, IETF, OWASP, MITRE et la documentation des trois clouds, en plus de Cisco.
- **Découpage** : les sujets lourds sont partagés avec les mots de Cisco. L'en-tête de chaque `objectives.yaml` le dit.
- **Aucune configuration n'a été essayée sur un équipement ou dans un compte** : tout vient de la documentation.

## 3. Autres changements

- **`lib/vendors.ts`, `catalogOrder`** : `enna` après `encc`, `sdsi` après `ssca`.
- **`lib/vendors.ts`, sites acceptés pour ENNA** : OpenTelemetry, UIT-T, Chrome DevTools.
- **`lib/vendors.ts`, sites acceptés pour SDSI** : CAPEC, CWE, SLSA, SPDX, CycloneDX, Trivy, ISA, Commission européenne et EIOPA ; Microsoft Defender for Office 365, Microsoft Graph, postes d'administration protégés et Amazon CloudFront.
- **`tests/unit/vendors-cisco.test.ts`** : ordre du catalogue et nouvelles pages acceptées.
- **`factory/cisco_tasks.py`** : poids par sujet et consignes propres aux deux certifications.

La branche contient aussi le début de la vague 13 (300-615 DCIT et 300-610 DCID).

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.

### 4.1 À relire en priorité : ENNA

- **Banque** :
  - `enna-1a-` : `path-beyond-proxy`, `hops-hidden-by-nat` ;
  - `enna-1c-` : `int-stream-stays-silent` (réécrite), `plat-review-of-proposal` ;
  - `enna-2a-reinstallation-key-revoked` ;
  - `enna-2c-` : `timeout-and-target`, `zscaler-end-to-end` ;
  - `enna-2d-one-session-at-a-time` ;
  - `enna-3a-duplex-mismatch`, `enna-3b-vpn-pool-overlay`, `enna-3c-media-fallback-to-tls` ;
  - `enna-3d-` : `bgp-ios-allow-invalid`, `bgp-ios-invalid-longest`, `ddos-ticket-sale` ;
  - `enna-4a-two-severities` (réécrite), `enna-4b-syslog-history-level`, `enna-4c-partner-page-false-alerts` ;
  - `enna-4d-` : `temporary-rule` (réécrite), `priority-class-too-large`, `branch-to-branch-through-hub`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 14 | Sources du score de santé des applications (Catalyst Center 3.2.x) |
| 21 | BrowserBot sur Ubuntu : deux pages de ThousandEyes diffèrent |
| 25 | Deux définitions de Response Time |
| 26 | Tableau sur Zscaler |
| 29 | NTLM, à retirer après janvier 2027 |
| 38 | Route BGP invalide sur IOS XE : deux pages de Cisco se contredisent sur le comportement par défaut |
| 43 | `logging history` et `logging snmp-trap` |

- **Quiz** : questions 13-06 et 42-09.

### 4.2 À relire en priorité : SDSI

- **Banque** :
  - `sdsi-1a-` : `ep-isolation-keep-support`, `ep-supplier-no-local-copy`, `ep-analyzer-stations`, `em-similar-domain`, `id-or-passkey-rollout`, `id-duo-push-variant` ;
  - `sdsi-1b-` : `servers-that-call-out` (réécrite), `identical-machine-addresses`, `setpoints-need-a-return-path` ;
  - `sdsi-1c-` : `scoring-service-customers`, `pat-pairs-hub-load`, `private-ip-vpn-over-circuit` ;
  - `sdsi-1d-` : `injection-in-stock-application`, `outbound-any` (réécrite), `source-server-controlled` ;
  - `sdsi-2a-` : `from-records-to-enforcement`, `booking-form-requests`, `database-outbound` (réécrite), `other-tenant-of-the-waf` ;
  - `sdsi-2b-ledger-on-virtual-machine`, `sdsi-2d-guardrail-hospital-placement` ;
  - `sdsi-3a-` : `quarantine-by-nac`, `password-reset-session`, `flood-over-capacity`, `remote-host-memory` (réécrites), `order-database-online` ;
  - `sdsi-3b-` : `unused-published-service` (réécrite), `lockout-as-weapon` ;
  - `sdsi-3c-` : `acquired-company-trust`, `sensor-without-traffic`, `deployment-needs-two`, `metadata-credentials-stolen`, `from-facts-to-tested-change` ;
  - `sdsi-3d-eighty-shops-one-shelf` ;
  - `sdsi-3e-` : `data-set-for-analysts`, `company-in-eu-foreign-patients`, `mailing-service-own-ads`, et les questions sur le périmètre PCI DSS (guide de mai 2017, écrit pour la version 3.2) ;
  - `sdsi-4a-` : `ai-verdicts-for-training`, `api-which-control-can-act` (réécrites) ;
  - `sdsi-4b-` : `base-image-corrected` (réécrite), `rule-that-never-fires`, `flapping-interface`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 12 | Duo et le NIST classent différemment la notification avec vérification de proximité |
| 13 | Cas où la politique DMARC `reject` convient |
| 14 | Cinq besoins des applications SaaS, ordre de la migration vers ZTNA |
| 15 | IPS en coupure pour un appareil qui ne peut pas être corrigé |
| 17 | Réglages IPsec, réseaux qui se chevauchent, un DMVPN par VRF |
| 21 | Fuite par le DNS, certificat client pour un WAF cloud partagé |
| 22 | Déchiffrement de QUIC : fonction expérimentale de Secure Firewall 7.7 |
| 25 | Les deux réglages qui réservent des nœuds |
| 26 | Droit d'appeler une fonction, limite de concurrence d'une file |
| 31 | Ordre « désactiver le compte, puis révoquer les sessions », deux protections de l'isolation automatique |
| 33 | Cinq nouvelles lignes du tableau, approbation par une seconde personne |
| 36 | Champ du RGPD, fournisseur qui a son propre but, périmètre PCI DSS |
| 42 | Limites d'une analyse d'image, fichier d'état de Terraform |
| 43 | Séparation des quatre éléments (la nôtre), période d'amortissement sur IOS XE 17.18 |
| 44 | Publication en deux temps quand le format des données change |
| 110 | Comportement en cas de panne |
| 111 | Commutateur intelligent, NX-OS 10.6(x) |

- **Quiz** : questions 33-05, 44-05, 110-02 et 110-08.
- **Droit et conformité** : EUR-Lex (RGPD, NIS2, DORA) a renvoyé des pages vides et le site du PCI a refusé l'accès pendant la passe de correction. Les questions `sdsi-3e-` qui citent ces textes sont à relire sur le texte officiel. La Commission a proposé des modifications de NIS2 le 20 janvier 2026 : aucune question n'en dépend.

### 4.3 Autres points

- Les sections « Not confirmed / left as is » des rapports `FIX-enna-*` et `FIX-sdsi-*` listent les points que la documentation ne tranche pas.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides.
- **Faits datés à revoir avant publication** : limites de ThousandEyes marquées « December 2026 », versions de Secure Firewall, de Duo et de NX-OS, lois et règlements de `sdsi-3e`.
- **À corriger à part**, dans des certifications déjà au catalogue (signalé, non modifié) :
  - CBRCOR, chapitre 12 : le champ du RGPD oublie les organisations établies dans l'Union européenne ;
  - `enarsi-4b-log-history-snmp-severity` : ne tient pas compte de `logging snmp-trap` ;
  - SCOR, chapitre 13 : « Signatures can migrate later than key exchange… », à nuancer avec NIST IR 8547 ;
  - les points de `docs/SPECS-CISCO-7.md`, `docs/SPECS-CISCO-9.md` et `docs/SPECS-CISCO-10.md`, section 4.

## 5. Procédure de vérification

Pour `enna` puis `sdsi` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 684 fichiers pour la banque ENNA, 683 pour la banque SDSI.
- `check-cert` : 0 problème ; ENNA 35 objectifs sur 35 couverts, SDSI 36 sur 36.
- `check-quiz` : 0 problème, 0 avertissement ; 30 quiz et 300 questions pour ENNA, 29 quiz et 290 questions pour SDSI.
- Relecture : les 1 367 questions des banques et les chapitres numérotés ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 591 sur 684 pour ENNA, 591 sur 683 pour SDSI.
- `content:check` sur la branche entière : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` de la branche entière sur une base de test, supprimée ensuite :
  - `enna` se charge avec 4 domaines, 35 objectifs, 684 questions, 31 chapitres, 235 sections et 30 quiz ;
  - `sdsi` se charge avec 4 domaines, 36 objectifs, 683 questions, 30 chapitres, 236 sections et 29 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

`content:check` et le chargement de la branche entière couvrent aussi la vague 11 (ENCC et SSCA), comme le demandait la section 6 de `docs/SPECS-CISCO-11.md`.

Longueur : 9 chapitres ENNA et 21 chapitres SDSI dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris ; 2 459 au plus). Le validateur ne signale rien.

Résultats obtenus le 23/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
