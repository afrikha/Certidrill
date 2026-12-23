# Specs — Cisco, onzième vague : ENCC (CCNP Enterprise) et SSCA (CCNP Security)

## 1. Objectif

Ajouter les deux concentrations Cisco consacrées au cloud :

- **Designing and Implementing Secure Cloud Connectivity (300-440 ENCC v1.0)**, concentration du CCNP Enterprise. Seul, il donne le titre Cisco Certified Specialist – Enterprise Cloud Connectivity.
- **Designing and Implementing Secure Cloud Access for Users and Endpoints (300-740 SSCA v2.0, anciennement SCAZT)**, concentration du CCNP Security. Seul, il donne le titre Cisco Certified Specialist – Security Secure Cloud Access (la page de l'examen écrit « Secure Cloud Access »).

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco11-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Enterprise Cloud Connectivity | `content/encc/` | 300-440 v1.0 (sujets reformulés en juillet 2025) ; 90 min ; 55 à 65 questions | en | `architecture` 15 %, `design` 15 %, `ipsec` 25 %, `sdwan` 25 %, `operation` 20 % | 38 | 29 chapitres, 217 sections, ≈ 64 800 mots | 683 | 28 (280 questions) |
| CCNP Security Secure Cloud Access | `content/ssca/` | 300-740 v2.0 (en vigueur depuis le 27/08/2026) ; 90 min ; 55 à 65 questions | en | `concepts` 10 %, `identity` 20 %, `policies` 30 %, `access` 30 %, `operations` 10 % | 44 | 29 chapitres, 219 sections, ≈ 68 500 mots | 683 | 28 (280 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| ENCC | 496 | 115 | 47 | 25 |
| SSCA | 498 | 115 | 48 | 22 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| ENCC | 166 | 346 | 171 |
| SSCA | 169 | 345 | 169 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (configuration, sortie de commande, tableau de règles, journal).

Propre à cette vague :

- **ENCC, versions visées** : IOS XE 17.15 et suivantes, Catalyst SD-WAN 20.15 et 26.x. La passerelle internet sécurisée de référence est Cisco Secure Access ; Umbrella, en fin de vente, n'est jamais une bonne réponse.
- **ENCC, découpage** : cinq sujets lourds des domaines 3, 4 et 5 sont partagés avec les mots de Cisco. L'en-tête d'`objectives.yaml` le dit.
- **SSCA, numérotation** : le PDF de Cisco numérote mal quatre sous-sujets (2.5.a et b, 3.5.a et b). Ils sont rattachés à 2.6 et 3.6, sans changer leur texte.
- **Les valeurs qui changent** (limites des fournisseurs, licences, versions) sont données dans l'énoncé quand elles décident de la réponse.
- **Aucune configuration n'a été essayée sur un équipement ou dans un compte cloud** : tout vient de la documentation.

## 3. Autres changements

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `encc` après `ensld`, `ssca` après `sncf`.
- **`docsHosts`** et chemins, ENCC : VPN, Direct Connect, Transit Gateway et pare-feu d'AWS ; VPN Gateway, Virtual WAN, ExpressRoute et pare-feu d'Azure ; connectivité, VPC et pare-feu de Google Cloud ; Megaport et Equinix ; pages de conformité d'AWS et de Google Cloud.
- **`docsHosts`** et chemins, SSCA : Cilium, Tetragon, VMware, Cisco Identity Intelligence, FIDO, SAML (OASIS) ; WAF, DDoS, gestion des clés et supervision des trois clouds.

La branche contient aussi le début de la vague 12 : `enna` et `sdsi` dans `catalogOrder`, et leurs sites de documentation.

### 3.2 Tests et fabrique

- `tests/unit/vendors-cisco.test.ts` : ordre du catalogue et nouvelles pages acceptées.
- `factory/cisco_tasks.py` : poids par sujet et consignes propres aux deux certifications.
- Fichiers de la vague : file d'attente `factory/cisco11queue.txt`, profils `factory/profiles/encc.md` et `factory/profiles/ssca.md`.

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.

### 4.1 À relire en priorité : ENCC

- **Banque** :
  - `encc-1a-` : `gcp-scale-gateway` (mauvaise réponse corrigée), `azure-several-service-vpns` ;
  - `encc-2b-aws-same-prefix-dx-and-vpn` ;
  - `encc-3a-` : `az-apipa-passive`, `az-apipa-design`, `az-bgp-source` ;
  - `encc-3b-` : `sig-same-hub-second-tunnel`, `c8k-encapsulation-differs`, `c8k-proposal-commands`, `c8k-dpd-idle` ;
  - `encc-4a-gcp-one-vpn-many-tags`, `encc-4b-sig-source-only-after-failure` ;
  - `encc-4d-` : `cp-vpc-to-vpc-scope`, `cp-second-topology-activation` ;
  - `encc-5b-ospf-forwarding-address` ;
  - `encc-5c-` : `prefix-list-exact`, `vpn-membership-reject`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 11 | Nombre de VPN de service sur un hub Azure |
| 15 | Deux moteurs de déchiffrement de Secure Access |
| 23 | Route statique vers l'attachement VPN |
| 33 | Sélecteurs de trafic vers Azure |
| 35 | Inspection obligatoire avec des routes d'hôte (non essayée) |
| 36 | Route de secours, `local-as`, `multipath-relax` |
| 41 | Même méthode de configuration pour les passerelles cloud et d'interconnexion |
| 46 | Temps de réaction du routage applicatif : deux pages de Cisco diffèrent |
| 52 | Tableau des états de Google Cloud, PFS avec Azure |
| 55 | Audit de Cloud OnRamp selon le fournisseur |

- **Quiz** : question 53-04, nouvel énoncé.

### 4.2 À relire en priorité : SSCA

- **Banque** :
  - `ssca-2a-` : `zta-upn-precedence`, `zta-cert-wrong-store` ;
  - `ssca-3a-spa-global-decryption-off` ;
  - `ssca-3b-` : `source-code-rule`, `branch-posture`, `copilot-direction`, `mcp-inspected-flow` ;
  - `ssca-3c-` : `meraki-hybrid-spoke-path`, `cat-geolocation-ipv6`, `ms-aws-vpc-open` ;
  - `ssca-4a-` : `suffix-import`, `ips-decrypts-exempt-site` ;
  - `ssca-4b-` : `dlp-onedrive-revoke-limit`, `dlp-email-notification-identity` ;
  - `ssca-4d-` : `posture-check-cancelled`, `redirect-acl-name`, `mac-users-no-agent`, `limited-acl-missing-line`, `posture-session-sequence`, `ise-user-not-found` ;
  - `ssca-4e-` : `cb-dns-steering-setup`, `cb-srv-resolution-path`, `cb-quic-firewall-rule` ;
  - `ssca-5a-hubble-one-node` ;
  - `ssca-5b-` : `alert-action-wrong-org`, `app-role-incidents`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 13 | Limites de permissions (*permissions boundaries*) |
| 21 | Actions de remédiation selon la source |
| 23 | Motif `bypass_user` dans les journaux de Duo |
| 26 | Limites d'Entra ID |
| 33 | Limite de Copilot, inspection de l'IA |
| 34 | Spoke hybride de Meraki : la page est un brouillon |
| 35 | Surveillance du pare-feu local par l'agent de Secure Workload : exception possible en mode WFP sous Windows |
| 36 | Assistant d'application des politiques : guide 3.9, celui de la 4.0 est illisible |
| 42 | Listes d'exclusion de déchiffrement |
| 43 | Révocation d'accès dans OneDrive, à vérifier dans un compte réel |
| 45 | Numéros d'AS par défaut, ECMP avec NAT |
| 46 | Réseaux internes comme source d'une règle |
| 47 | Posture avec ISE : notes techniques d'avril 2024 |
| 49 | Domaines, ports et durée des verdicts en cache |
| 53 | Rôles et portées de l'application Splunk |

### 4.3 Autres points

- Les sections « Not confirmed / left as is » des rapports `FIX-encc-*` et `FIX-ssca-*` listent les points que la documentation ne tranche pas.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides.
- **Faits datés à revoir avant publication** : limites et routes des trois clouds, versions de Catalyst SD-WAN et de Secure Client, fonctions d'IA de Secure Access et d'AI Defense, versions de Windows citées dans `ssca-2b`.
- **À corriger à part**, dans des certifications déjà au catalogue : les points de `docs/SPECS-CISCO-7.md`, `docs/SPECS-CISCO-9.md` et `docs/SPECS-CISCO-10.md`, section 4. Cette vague n'en ajoute pas.

## 5. Procédure de vérification

Pour `encc` puis `ssca` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 683 fichiers pour chaque banque.
- `check-cert` : 0 problème ; ENCC 38 objectifs sur 38 couverts, SSCA 44 sur 44.
- `check-quiz` : 0 problème, 0 avertissement ; 28 quiz et 280 questions pour chaque certification.
- Relecture : les 1 366 questions des banques et les chapitres numérotés ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 591 sur 683 pour ENCC, 591 sur 683 pour SSCA.
- `content:check` : 0 erreur (voir la remarque ci-dessous).
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `encc` se charge avec 5 domaines, 38 objectifs, 683 questions, 29 chapitres, 217 sections et 28 quiz ;
  - `ssca` se charge avec 5 domaines, 44 objectifs, 683 questions, 29 chapitres, 219 sections et 28 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

**Remarque.** `content:check` et le chargement ont été lancés sur une copie de la branche sans `content/enna` ni `content/sdsi` : ces deux certifications de la vague 12 étaient en cours d'écriture, et leurs chapitres manquants arrêtaient les deux commandes. Les deux contrôles sont à refaire sur la branche entière à la fin de la vague 12.

Longueur : 13 chapitres ENCC et 25 chapitres SSCA dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris ; 2 633 au plus). Le validateur ne signale rien.

Résultats obtenus le 22/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
