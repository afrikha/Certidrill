# Specs — Cisco, seizième vague : SPCOR et SPRI (CCNP Service Provider)

## 1. Objectif

Ouvrir le parcours CCNP Service Provider (réseaux d'opérateurs) avec deux examens :

- **Implementing and Operating Cisco Service Provider Network Core Technologies (350-501 SPCOR v1.1)**, l'examen principal. Seul, il donne le titre Cisco Certified Specialist – Service Provider Core. Il compte aussi pour le CCIE Service Provider.
- **Implementing Cisco Service Provider Advanced Routing Solutions (300-510 SPRI v1.1)**, une concentration.

Les deux ensemble donnent le CCNP Service Provider.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco16-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Service Provider, examen principal | `content/spcor/` | 350-501 v1.1 ; 120 min ; 95 à 105 questions | en | `architecture` 15 %, `networking` 30 %, `mplssr` 20 %, `services` 20 %, `automation` 15 % | 99 | 44 chapitres, 356 sections, ≈ 95 500 mots | 1 103 | 43 (430 questions) |
| CCNP Service Provider, routage avancé | `content/spri/` | 300-510 v1.1 ; 90 min ; 55 à 65 questions | en | `unicast` 35 %, `multicast` 15 %, `policy` 25 %, `mplssr` 25 % | 77 | 36 chapitres, 263 sections, ≈ 77 500 mots | 683 | 35 (350 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| SPCOR | 805 | 183 | 75 | 40 |
| SPRI | 499 | 113 | 47 | 24 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| SPCOR | 282 | 552 | 269 |
| SPRI | 167 | 349 | 167 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement, comme les deux examens.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (configuration, sortie `show`, politique de routage, petite topologie).

Propre à cette vague :

- **Deux systèmes** : IOS XR d'abord, IOS XE ensuite. Chaque question avec une commande ou une sortie dit lequel est utilisé.
- **SPCOR décrit, SPRI configure et dépanne.** Le cours SPCOR introduit IS-IS, IOS XR, RPL et le segment routing, que le catalogue n'enseignait pas encore. SPRI rappelle ce qu'il utilise.
- **Aucune question ne se décide sur une version ou un modèle de routeur.** Si un comportement dépend du système ou d'une valeur par défaut contestée, l'énoncé le donne.
- **Techniques anciennes mais au programme** (6to4, ASM entre domaines) : enseignées, et présentées comme dépassées.
- **Rien n'a été essayé** sur un routeur : tout vient de la documentation et des RFC. Les sorties sont composées, pas copiées d'un équipement.

## 3. Autres changements

- **`lib/vendors.ts`, `catalogOrder`** : `spcor` et `spri` après `clhct`.
- **`lib/vendors.ts`, sites acceptés** : `www.o-ran.org` et `www.3gpp.org`, avec les chemins ETSI et IEEE utiles au transport 5G.
- **`tests/unit/vendors-cisco.test.ts`** : ordre du catalogue et nouveaux sites.
- **`factory/cisco_tasks.py`** : poids par sujet et consignes propres aux deux certifications.

La branche contient aussi le début de la vague 17 (810-110 AITECH et 300-110 WLSD).

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.
- **Version des examens** : Cisco publie d'habitude les nouveaux programmes de cette filière au quatrième trimestre. Aucune nouvelle version n'était annoncée le 23/12/2026. Revoir la page de la filière avant publication.

### 4.1 À relire en priorité : SPCOR

- **Banque** (préfixe `spcor-`) :
  - `architecture` : `1b-accept-filter-after-change` ;
  - `networking` : `2d-attr-third-party-next-hop`, `2d-rpl-isis-leak-attachment` (réécrite), `2f-gr-ldp-sync-lost`, `2f-nsr-only-where-needed`, `2f-nsr-redundancy-mode` ;
  - `mplssr` : `3a-sync-lan-one-session-enough`, `3b-oam-sweep-and-vpn-size`, `3b-oam-reply-lost-in-hardware`, `3d-tilfa-neighbor-without-segment` (réécrite) ;
  - `services` : `4a-evpn-isolated-pe`, `4a-evpn-anycast-gateway-mac`, `4a-evpn-segment-two-names`, `4a-csc-ip-only-site`, `4a-csc-unlabeled-packet-lost`, `4b-oam-one-direction-lost`, `4b-ring-vlan-not-protected` (nouvel énoncé), `4c-pim-v6-static-over-embedded`, `4d-igmp-querier-changes`, `4d-cls-empty-class-removed`, `4d-cls-two-negative-lines`, `4d-pol-parent-drops-conforming` ;
  - `automation` : `5b-gnmi-replace-omits-mtu`, `5b-gnmi-delete-before-update`, `5b-gnmi-change-plus-proof-of-life` (sources : brouillon gNMI expiré), `5b-mdt-source-in-wrong-vrf`, `5c-snmp-cloned-router`, `5c-nf-addresses-under-labels`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 16 | `ttl-security` : la RFC 5082 et le guide IOS XE diffèrent |
| 17 | `local-install` de FlowSpec, facultatif dans le guide IOS XR |
| 18, 51 | Codes 401 et 403 avec RESTCONF : la RFC 8040 n'est pas uniforme |
| 21, 26 | Contrôle du sous-réseau IPv4 par IS-IS sur IOS XE ; nouvelle évaluation des routes sur IOS XR ; tableau des conditions RPL |
| 27, 211 | Prochain saut tiers ; adresse de retransmission d'une route OSPF externe |
| 213 | NSR de BGP avec SSO sur IOS XE : la page de Cisco se contredit |
| 31 | Synchronisation LDP et IGP sur un réseau local à plusieurs voisins (déduit d'une phrase) |
| 32 | Panne déplacée à la relecture (lien P2–P3) ; limites d'un LSP ping ; routeurs d'accès sans étiquettes |
| 33, 35 | Protection de nœud par LFA, préemption douce ; délégation d'une politique créée par le PCE |
| 42, 45 | VPN de gestion ; étiquettes de l'aliasing et isolement du cœur |
| 47, 48, 49 | Assert, RP statique ou embarqué ; partage des data MDT ; policers à deux niveaux |
| 54, 55 | gNMI et télémétrie sortante sur IOS XE ; vue d'écriture SNMP par défaut sur IOS XR (deux pages se contredisent) |

- **Quiz** : questions 32-02, 32-09, 42-09, 42-10, 44-10, 45-08, 46-10, 52-10, 54-03, 54-04, 54-06 et 54-07.

### 4.2 À relire en priorité : SPRI

- **Banque** (préfixe `spri-`) :
  - `unicast` : les `1a-isum-*` (résumés IS-IS, ancienne référence), `1b-xr-same-as-two-sites`, `1c-comm-xr-keeps-no-export`, `1c-dyn-persistent-restart-timer` (réécrite), `1d-lfa-enable-protected-interface`, `1d-pic-border-link-next-hop-self` (réécrite) ;
  - `multicast` : `2a-igmpv3-include-asm-range`, `2a-rp-failure-spt`, `2a-register-stop-lost` (RFC 7761 seule), `2b-autorp-no-dense` (corrigée), `2b-md-mcast-prefix-missing` ;
  - `policy` : `3b-set-reference-count`, `3d-steer-med-by-neighbor-group` et `3d-filt-xe-redistribute-map-removed` (corrigées), `3d-filt-xe-received-only` ;
  - `mplssr` : `4a-te-path-not-valid-causes`, `4b-order-ldp-to-sr`, `4b-choose-the-release-node` et `4b-border-router-changes-next-hop` (réécrites), `4c-gw-one-way-routes`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 11, 13 | Bit de surcharge d'IS-IS sans autre chemin ; zones L1 supplémentaires (nouveauté d'IOS XR 26.4.1) ; `ge 25` accepte aussi les longueurs 25 à 31 |
| 19 | `local-install` : facultatif dans le guide IOS XR, présent dans la configuration du chapitre |
| 113 | État par défaut de LFA sur IOS XR : deux pages de Cisco se contredisent |
| 114 | `bgp recursion host` avec PIC : la source qui tranche date de 2011 |
| 23 | Phantom RP : aucune page de Cisco |
| 36, 37 | Départage par le router ID sur IOS XR (deux pages différentes) ; forme IPv4 de `bestpath-compare` |
| 42 | `next-hop-self all` sur IOS XE, sans page de Cisco lue |

- **Quiz** : questions 21-10, 25-07, 32-05 et 114-06.

### 4.3 Autres points

- **Mots que Cisco ne définit pas** dans ses programmes : « BGP prefix suppression » et « Traceback » (SPCOR), « Phantom RP » (SPRI). Le contenu prend le sens le plus courant et le dit dans l'énoncé.
- **IOS XR change de forme de commande selon le guide** : `eq 32` dans un ensemble de préfixes est permis par la grammaire de RPL, mais aucun exemple de Cisco ne le montre. Le contenu écrit `ge 25`, `le 32` ou les adresses /32.
- **Validation de l'origine (RPKI)** : le comportement par défaut d'IOS XR diffère d'une page à l'autre. L'énoncé donne toujours la règle.
- Les sections « Not confirmed / left as is » des rapports `FIX-spcor-*` et `FIX-spri-*` listent les points que la documentation ne tranche pas.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides. Plusieurs lectures ont été envoyées avec un autre appel, contre la règle de la vague ; les rapports le disent.
- **À corriger à part**, dans des certifications déjà au catalogue : les points de `docs/SPECS-CISCO-14.md`, section 4.3, et des documents qu'elle cite. S'y ajoute une mise à jour : l'OWASP a publié en septembre 2026 une nouvelle édition du Top 10 des applications LLM, avec un autre ordre. Environ 200 mentions des numéros de 2025 dans `autocor`, `scor`, `enauto`, `dcnauto`, `sdsi` et `dcai` restent justes si l'année est écrite ; elles sont à revoir.

## 5. Procédure de vérification

Pour `spcor` puis `spri` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 1 103 fichiers pour la banque SPCOR, 683 pour la banque SPRI.
- `check-cert` : 0 problème ; 99 objectifs sur 99 couverts pour SPCOR, 77 sur 77 pour SPRI.
- `check-quiz` : 0 problème, 0 avertissement ; 43 quiz et 430 questions pour SPCOR, 35 quiz et 350 questions pour SPRI.
- Relecture : les 1 786 questions des banques et les 80 chapitres ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 991 sur 1 103 pour SPCOR, 591 sur 683 pour SPRI.
- `content:check` sur la branche entière : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test, supprimée ensuite :
  - `spcor` se charge avec 5 domaines, 99 objectifs, 1 103 questions, 44 chapitres, 356 sections et 43 quiz ;
  - `spri` se charge avec 4 domaines, 77 objectifs, 683 questions, 36 chapitres, 263 sections et 35 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 13 chapitres SPCOR et 8 chapitres SPRI dépassent la cible de 2 200 mots (balisage et code compris ; 2 334 au plus, chapitre 26 de SPCOR). Le validateur ne signale rien.

Résultats obtenus le 23/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
