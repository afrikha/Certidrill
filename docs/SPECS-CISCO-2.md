# Specs — Cisco, deuxième vague : trois CCST et deux CCNA spécialisés

## 1. Objectif

Compléter le catalogue Cisco ouvert avec le CCNA (`docs/SPECS-CISCO.md`) par cinq certifications :

- les trois **CCST** (Cisco Certified Support Technician), niveau d'entrée : IT Support, Networking, Cybersecurity ;
- deux **CCNA spécialisés** : CCNA Automation (ex-DevNet Associate) et CCNA Cybersecurity (ex-CyberOps Associate).

Le contenu suit la chaîne de `factory/PROCEDURE-FABRIQUE.md`, comme pour le CCNA : architecte, cours, banque, quiz de fin de chapitre, correction de la banque contre la documentation, puis correction du cours et des quiz. Le suivi de la vague est dans `factory/cisco2-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langues | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCST IT Support | `content/ccst-it/` | 100-140 (programme du 05/04/2024) ; 50 min ; 40 à 50 questions | en, fr | `helpdesk` 15 %, `hardware` 20 %, `connectivity` 20 %, `software` 30 %, `threats` 10 %, `tools` 5 % | 79 | 14 chapitres, ≈ 30 700 mots (en) | 525 | 13 (130 questions) |
| CCST Networking | `content/ccst-net/` | 100-150 (programme du 23/01/2023) ; 50 min ; 40 à 50 questions | en, fr | `concepts` 20 %, `addressing` 10–15 %, `endpoints` 15 %, `infrastructure` 20 %, `diagnostics` 20 %, `security` 10–15 % | 25 | 16 chapitres, ≈ 27 000 mots (en) | 526 | 15 (150 questions) |
| CCST Cybersecurity | `content/ccst-cyber/` | 100-160 (programme du 23/01/2023) ; 50 min ; 40 à 50 questions | en, fr | `principles` 10 %, `network` 20 %, `endpoint` 30 %, `risk` 25 %, `incident` 15 % | 83 | 17 chapitres, ≈ 32 200 mots (en) | 525 | 16 (160 questions) |
| CCNA Automation | `content/ccna-auto/` | 200-901 v1.1 ; 120 min ; 95 à 105 questions | en | `software` 15 %, `apis` 20 %, `platforms` 15 %, `deployment` 15 %, `automation` 20 %, `network` 15 % | 65 | 26 chapitres, ≈ 54 600 mots | 1 102 | 25 (250 questions) |
| CCNA Cybersecurity | `content/ccna-cyber/` | 200-201 v1.2 ; 120 min ; 95 à 105 questions | en | `concepts` 20 %, `monitoring` 25 %, `host` 20 %, `intrusion` 20 %, `policies` 15 % | 118 | 26 chapitres, ≈ 57 900 mots | 1 104 | 25 (250 questions) |

Répartition des types dans les banques :

| Certification | `single` | `multi` | `dragdrop` | `ordering` | Difficulté 1 / 2 / 3 |
| --- | --- | --- | --- | --- | --- |
| CCST IT Support | 380 | 90 | 38 | 17 | 182 / 264 / 79 |
| CCST Networking | 382 | 90 | 37 | 17 | 184 / 266 / 76 |
| CCST Cybersecurity | 380 | 89 | 38 | 18 | 182 / 264 / 79 |
| CCNA Automation | 802 | 184 | 75 | 41 | 331 / 552 / 219 |
| CCNA Cybersecurity | 803 | 185 | 77 | 39 | 329 / 554 / 221 |

Points communs :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien (`multi`, `dragdrop`), comme pour le CCNA.
- Les deux premiers chapitres de chaque cours sont gratuits (`free: true`).
- Le nombre de questions des CCST (40–50) et les poids de domaine de CCST Networking sont des hypothèses de Certidrill : Cisco ne les publie pas. Les sources et le raisonnement sont en tête de chaque `blueprint.yaml`.
- **Langues** :
  - les CCST sont bilingues, car Cisco les propose en français : chaque question, chapitre et quiz existe en anglais et en français, et toute correction est faite dans les deux langues ;
  - les CCNA spécialisés sont en anglais seulement, comme le CCNA.

Choix de rédaction propres à cette vague (`factory/BRIEF-CISCO.md`, section « Other Cisco certifications », et `factory/profiles/<cert>.md`) :

- **Pas de simulation** : les tâches pratiques deviennent des énoncés avec pièce (sortie de commande, journal, extrait de configuration ou de code). Une sortie de commande suit une mise en page vue sur une page consultée ; sinon, elle devient une note de technicien ou une description.
- **Cybersécurité** :
  - CVSS v3.1 et NIST SP 800-61 Rev. 2 sont enseignés tels que l'examen les cite ; CVSS 4.0 et Rev. 3 ne sont que du contexte ;
  - aucune bonne réponse ne dépend d'un écart entre versions, ni du nombre de tactiques ATT&CK, ni d'un identifiant de technique.
- **TLS** : le RFC 9846 (juillet 2026) remplace les RFC 8446, 5246 et 8422. Les RFC 5246 et 8422 ne restent cités que là où eux seuls définissent un élément de TLS 1.2.
- **Faits ambigus contournés** : aucune question ne dépend :
  - du sens du clignotement alterné vert et orange d'un port de Catalyst 9200 ;
  - du classement d'un détecteur de fumée ou d'eau en mesure préventive ou détective ;
  - d'une échelle de risque qui n'est pas donnée dans l'énoncé.

## 3. Adaptations du code

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`docsHosts`** : ajout des sources que ces examens citent. Les commentaires du fichier les regroupent :
  - documentation développeur et produits Cisco : DevNet hors developer.cisco.com, Talos, Snort, Webex, Intersight ;
  - systèmes et logiciels des postes clients : support Microsoft, Apple, Google, AWS, Dropbox, Box, TeamViewer, RealVNC ;
  - interfaces matérielles et sécurité au travail : USB-IF, VESA, HDMI, OSHA, EPA ;
  - programmation et automatisation : Python, requests, PyYAML, Git, Docker, GNU, W3C, SDK Cisco, DORA, GitLab ;
  - normes et outils de sécurité : NIST, CVE, FIRST, MITRE ATT&CK, CISA, OWASP, Wireshark, tcpdump, Lockheed Martin ;
  - réglementations : HIPAA, PCI DSS, RGPD, FERPA, CMMC.
- **`docsPaths`** : sur les hôtes partagés, seuls les chemins utiles sont admis. Exemples : sur learn.microsoft.com, les commandes Windows, le dépannage, Entra, Defender, Intune, PowerShell ; sur support.microsoft.com, Windows, Office, OneDrive et Outlook ; sur support.google.com, Android, Drive, la recherche et Google Play ; sur github.com, `meraki/dashboard-api-python` et `ciscodevnet`. Une URL learn.microsoft.com ou docs.aws.amazon.com reste attribuée à son éditeur par `vendorOfUrl`.
- **`localizeDocsUrl`** : en français, les articles d'assistance Microsoft et Apple (`/en-us/`) pointent vers leur version `fr-fr`. La documentation Cisco reste en anglais.
- **`catalogOrder`** : `ccst-it`, `ccst-net`, `ccst-cyber`, `ccna`, `ccna-auto`, `ccna-cyber`.

### 3.2 Textes et page de résultats

- `messages/en.json` et `messages/fr.json` : le `scoreNote` de Cisco et celui de Google prennent le seuil en paramètre (`{n}`) au lieu de l'écrire en dur.
- `app/(app)/results/[id]/page.tsx` passe `r.passScore` à ce paramètre.

### 3.3 Tests

- `tests/unit/vendors-cisco.test.ts` : nouveaux hôtes et chemins admis ou refusés, liens d'assistance traduits en français, ordre du catalogue.
- `tests/unit/vendors-google.test.ts` : texte de score paramétré.

### 3.4 Fabrique

- `factory/cisco_tasks.py` génère les tâches des cinq certifications : poids par sujet propres au CCNA, consignes bilingues pour les CCST, règles de vérification par type de contenu.
- Les files et la mise en attente de cette vague sont dans `factory/cisco2queue.txt` et `factory/cisco2hold.txt`.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider :
  - nombre de questions des CCST (40–50) et des CCNA spécialisés (95–105) ;
  - seuil de 80 % ;
  - poids des domaines de CCST Networking (Cisco ne les publie pas).
- **Titres de référence** : forme unique décidée par le propriétaire le 08/12/2026 : titre de la page sans le nom du site (« - Cisco », « | Microsoft Learn », « - Apple Support », « | CSRC », « | CISA », « | MITRE ATT&CK® »…), comme le CCNA et les certifications Microsoft. 1 892 titres retouchés dans 1 405 fichiers. Seules les pages de manuel Linux (man7.org) gardent « - Linux manual page », qui fait partie du nom de la page (« ip(8) - Linux manual page »).
- **Termes français** des CCST non vérifiés sur une page Cisco ou Microsoft en français ; ils sont listés dans les rapports `FIX-ccst-*`. Exemples : libellés de l'Observateur d'événements (le libellé anglais est donné entre parenthèses), « transceiver », « logement », « serveur de rebond (jump host) ».
- **Sources faibles ou absentes** (aucune bonne réponse n'en dépend, ou la règle est donnée dans l'énoncé) :
  - **CCST Networking** : 20 questions de concepts citent encore un ancien glossaire Cisco en PDF (de l'époque CCNA v3.0), seule source trouvée sur un site accepté pour les topologies et les couches OSI (liste dans `factory/reports/FIX-ccst-net-bank-concepts.md`). Taille du préambule Ethernet ; quelques faits de connaissance courante (altitude géostationnaire, débit d'un flux TCP en gigabit, longueur d'une phrase secrète WPA2).
  - **CCST IT Support** : tableau « autorisations de partage contre NTFS » du chapitre 31 (pages non acceptées, plus testé) ; pratiques du support (forums, base de connaissances) sans source sur un site accepté ; quelques libellés Windows ; talonnage (tailgating) et espionnage par-dessus l'épaule (shoulder surfing) ; consignes de sécurité physique.
  - **CCST Cybersecurity** : ordre du Top 10 IoT de l'OWASP ; libellés français de l'Observateur d'événements.
  - **CCNA Cybersecurity** : arborescence des processus Windows (chapitre 32), mises en page des journaux Cisco ASA, cellules de la matrice Kill Chain, méta-attributs du modèle Diamond cités sur le blog Talos.
  - **CCNA Automation** : quelques détails de SD-WAN Manager, Intersight et Unified CM venaient de résumés de recherche lors de l'écriture du cours (rapports `C-ccna-auto-*`) ; la correction du cours les a repris (rapport `FIX-ccna-auto-course`), ce qui reste non confirmé y est listé.
- **Longueur** : quelques chapitres dépassent 2 200 mots. En anglais : CCST IT Support (jusqu'à 3 055), CCST Cybersecurity (2 707), CCNA Automation et CCNA Cybersecurity (≈ 2 600). En français : les chapitres 12 et 52 de CCST Networking. Le validateur ne signale rien.

## 5. Procédure de vérification

Pour chaque code `ccst-it`, `ccst-net`, `ccst-cyber`, `ccna-auto` et `ccna-cyber`, lancer :

- `npm run -s content:validate -- --cert <code>`
- `npx tsx factory/check-cert.ts <code>`
- `npx tsx factory/check-quiz.ts <code>`
- `CERT=<code> npx tsx factory/simulate.ts 10`

Puis lancer `npx vitest run`. Enfin, faire un examen blanc de bout en bout par certification :

- un CCST en français, pour vérifier le contenu traduit et les liens d'assistance `fr-fr` ;
- un CCNA spécialisé en anglais avec l'interface en français.

## 6. Critères d'acceptation et résultats

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) pour les cinq certifications.
- `check-cert` : 0 problème ; objectifs couverts : 79/79 (CCST IT Support), 25/25 (CCST Networking), 83/83 (CCST Cybersecurity), 65/65 (CCNA Automation), 118/118 (CCNA Cybersecurity).
- `check-quiz` : 0 problème, 0 avertissement.
- 10 examens simulés par certification : aucune question répétée, aucune question manquante. Questions distinctes vues : 441/525, 441/526, 441/525, 991/1 102 et 991/1 104.
- Tests unitaires verts (422 réussis, 52 ignorés).
- Aucun identifiant de modèle dans le contenu, les rapports ou les tâches de la vague.

Résultats obtenus le 08/12/2026 : tous les critères ci-dessus sont remplis, sauf les examens de bout en bout dans l'application, qui n'ont pas été lancés.
