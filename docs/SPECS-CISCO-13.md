# Specs — Cisco, treizième vague : DCIT et DCID (CCNP Data Center)

## 1. Objectif

Ajouter deux concentrations au parcours CCNP Data Center :

- **Troubleshooting Cisco Data Center Infrastructure (300-615 DCIT v1.2)**. Seul, il donne le titre Cisco Certified Specialist – Data Center Operations.
- **Designing Cisco Data Center Infrastructure for Traditional and AI Workloads (300-610 DCID v1.2)**. Seul, il donne le titre Cisco Certified Specialist – Data Center Design.

Avec DCCOR (350-601), déjà au catalogue, chacun donne le CCNP Data Center.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco13-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Data Center, dépannage | `content/dcit/` | 300-615 v1.2 ; 90 min ; 55 à 65 questions | en | `network` 25 %, `compute` 25 %, `storage` 15 %, `automation` 15 %, `operations` 20 % | 55 | 31 chapitres, 202 sections, ≈ 68 300 mots | 683 | 30 (300 questions) |
| CCNP Data Center, conception | `content/dcid/` | 300-610 v1.2 ; 90 min ; 55 à 65 questions | en | `network` 35 %, `compute` 25 %, `storage` 20 %, `automation` 20 % | 55 | 32 chapitres, 243 sections, ≈ 70 800 mots | 684 | 31 (310 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| DCIT | 494 | 116 | 48 | 25 |
| DCID | 500 | 113 | 46 | 25 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| DCIT | 163 | 349 | 171 |
| DCID | 171 | 341 | 172 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (sortie de commande, faute, journal, configuration, réponse d'API, tableau d'exigences).

Propre à cette vague :

- **DCIT, examen de dépannage** : une question part d'un symptôme et de preuves. Une ligne de la pièce jointe désigne la cause et écarte les autres.
- **DCIT, sujets 2.5 et 5.1** : Cisco leur donne le même texte. Notre choix : 2.5 couvre les logiciels d'UCS ; 5.1 couvre NX-OS, ACI et MDS.
- **DCIT, découpage** : 1.2 et 5.2 sont partagés avec les mots de Cisco. L'en-tête de `objectives.yaml` le dit. Aucun sujet de DCID n'est partagé.
- **DCID, examen de conception** : la question donne les exigences ; chaque mauvaise réponse en manque une. Les chiffres d'un calcul sont tous dans l'énoncé.
- **UCS** : les sujets d'examen emploient les mots d'UCS Manager, qui ne sera plus vendu après le 31/12/2027. Le cours les enseigne et donne l'équivalent dans Intersight.
- **Aucune configuration n'a été essayée sur un équipement** : tout vient de la documentation.

## 3. Autres changements

- **`lib/vendors.ts`, `catalogOrder`** : `dcit` et `dcid` après `dcai`.
- **`lib/vendors.ts`, sites acceptés pour DCID** : InfiniBand Trade Association et Fibre Channel Industry Association. Aucun ajout pour DCIT.
- **`tests/unit/vendors-cisco.test.ts`** : ordre du catalogue.
- **`factory/cisco_tasks.py`** : poids par sujet et consignes propres aux deux certifications.

La branche contient aussi le début de la vague 14 (350-101 WLCOR et 300-120 WLSI).

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.

### 4.1 À relire en priorité : DCIT

- **Banque** :
  - `dcit-1a-pim-ssm-range-overlap`, `dcit-1c-fw-stale-remote-entry` ;
  - `dcit-2a-rk-mu-legacy-boot` (réécrite) ;
  - `dcit-2b-san-login-vanishes-masking`, `dcit-2b-boot-actual-order-differs` ;
  - `dcit-2c-fi-` : `6454-breakout-chassis`, `secure-fpga-alarm` (réécrites) ;
  - `dcit-2c-iom-` : `2304-new-fabric-interconnect`, `2408-device-connector`, `inaccessible-after-upgrade` (réécrites), `green-led-not-recognized`, `link-pinning-odd-slots` ;
  - `dcit-2c-vic-100g-on-6454` ;
  - `dcit-3a-fi-priority-not-running` ;
  - `dcit-5a-nd-aaa-snmpv3-attributes`, `dcit-5a-up-aci-contracts-after-reboot`, `dcit-5b-ldap-map-no-match`.

  L'identifiant de certaines questions réécrites nomme encore l'ancien sujet.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 12 | Cas pratique sur le prochain saut (réécrit) |
| 13 | VRRP : paquets adressés à l'adresse virtuelle |
| 15 | État de la détection de double actif selon la version |
| 17 | Cas pratique Leaf103 : quel lien garder |
| 19 | Multicast dans un seul bridge domain |
| 22 | Deux nouveaux cas pratiques, tableau des paires de matériel |
| 24 | Serveur qui se connecte puis disparaît, chargeur UEFI : une seule source chacun |
| 31 | Redémarrage de domaine pour un changement de priorité : deux phrases du guide diffèrent |
| 33 | États NPV tirés d'un ancien guide : les garder ou non |
| 44 | Nouveau cas pratique : format de l'en-tête `Date` |
| 51 | Fautes ACI à corriger avant le redémarrage |
| 54 | Compteur `DHCP Drops` |
| 55 | Rôle et locale, mauvais identifiants du serveur de clés |

- **Quiz** : questions 22-06 et 22-10.

### 4.2 À relire en priorité : DCID

- **Banque** :
  - `dcid-1a-rv-senders-never-slow` ;
  - `dcid-1b-mob-third-data-center`, `dcid-1c-mob-remote-host-routes` ;
  - `dcid-1d-dci-` : `legacy-gateway`, `order-legacy-migration` ;
  - `dcid-2a-mo-usable-uplinks`, `dcid-2b-das-ord-cross-fabric-path` ;
  - `dcid-3a-isc-fabric-failover-off`, `dcid-3b-iq-independent-of-lan-policy` ;
  - `dcid-4b-vn-monthly-vlan-chain`, `dcid-4c-wf-two-subsidiaries`.
- **Cours** :

| Chapitre | Point à relire |
| --- | --- |
| 16, 110 | HSRP et passerelle anycast : les livres blancs excluent la coexistence, le guide 10.6(x) l'admet pendant une migration |
| 18 | Que fait la redirection quand tous les équipements sont en panne |
| 22 | Limites qui diffèrent entre deux pages (ports d'appliance, SAN port channel du 9108 100G) |
| 31 | Port binding iSCSI : FlashStack et VMware ne disent pas la même chose |
| 42 | Télémétrie sur changement, commit confirmé de gNMI |
| 44 | Politiques partagées et modèles initiaux |
| 111 | Exemple complet, exigence 3 |

- **Quiz** : question 16-10.

### 4.3 Autres points

- Les sections « Not confirmed / left as is » des rapports `FIX-dcit-*` et `FIX-dcid-*` listent les points que la documentation ne tranche pas.
- **Sujets de la banque DCIT que le cours n'enseigne pas**, faute de place : liste dans `factory/reports/FIX-dcit-course-3.md`.
- **Pages Cisco lues par extraits** : l'outil de lecture ne rend pas le texte complet des longs guides.
- **Faits datés à revoir avant publication** : versions de NX-OS, de Nexus Dashboard et d'Intersight, compatibilité et fin de vente du matériel UCS.
- **À corriger à part**, dans des certifications déjà au catalogue (signalé, non modifié) :
  - DCCOR, chapitre 26 : ancienne limite d'UCS X-Series Direct dans Intersight. Un second châssis et des serveurs rack sont acceptés depuis la version 6.0(1.250198) ;
  - DCACI, chapitre 55 : retour à une version antérieure à APIC 6.2(1), à vérifier ;
  - les points de `docs/SPECS-CISCO-7.md`, `docs/SPECS-CISCO-9.md`, `docs/SPECS-CISCO-10.md` et `docs/SPECS-CISCO-12.md`, section 4.

## 5. Procédure de vérification

Pour `dcit` puis `dcid` :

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

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 683 fichiers pour la banque DCIT, 684 pour la banque DCID.
- `check-cert` : 0 problème ; 55 objectifs sur 55 couverts dans les deux certifications.
- `check-quiz` : 0 problème, 0 avertissement ; 30 quiz et 300 questions pour DCIT, 31 quiz et 310 questions pour DCID.
- Relecture : les 1 367 questions des banques et les chapitres numérotés ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 591 sur 683 pour DCIT, 591 sur 684 pour DCID.
- `content:check` sur la branche entière : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` de la branche entière sur une base de test, supprimée ensuite :
  - `dcit` se charge avec 5 domaines, 55 objectifs, 683 questions, 31 chapitres, 202 sections et 30 quiz ;
  - `dcid` se charge avec 4 domaines, 55 objectifs, 684 questions, 32 chapitres, 243 sections et 31 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 10 chapitres DCIT et 15 chapitres DCID dépassent la cible de 2 200 mots (balisage et code compris ; 2 372 au plus). Le validateur ne signale rien.

Résultats obtenus le 23/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
