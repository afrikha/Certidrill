# Specs — Cisco, neuvième vague : CCNP Cybersecurity, CBRCOR et CBRFIR

## 1. Objectif

Ajouter au catalogue Cisco, après SNCF et ENSLD (`docs/SPECS-CISCO-8.md`), un CCNP Cybersecurity complet :

- **Performing Cybersecurity Using Cisco Security Technologies (350-201 CBRCOR v1.2)**, le tronc commun. Seul, il donne le titre Cisco Certified Specialist – Cybersecurity Core.
- **Conducting Forensic Analysis and Incident Response Using Cisco Technologies for Cybersecurity (300-215 CBRFIR v1.2)**, l'examen de concentration. Seul, il donne le titre Cisco Certified Specialist – Cybersecurity Forensic Analysis and Incident Response.

L'autre concentration, 300-220 CBRTHD, n'a pas été retenue : sa version date de 2022 et son programme ne nomme aucun produit Cisco.

Le contenu suit la même chaîne que les vagues précédentes (consignes dans `factory/BRIEF*.md`). Le suivi de la vague est dans `factory/cisco9-pipeline.md`, les rapports des agents dans `factory/reports/`.

## 2. Contenu livré

| Certification | Dossier | Examen | Langue | Domaines (poids) | Objectifs | Cours | Banque | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CCNP Cybersecurity Core | `content/cbrcor/` | 350-201 v1.2 (premier passage le 21/01/2025) ; 120 min ; 95 à 105 questions | en | `fundamentals` 20 %, `techniques` 30 %, `processes` 30 %, `automation` 20 % | 66 | 32 chapitres, 242 sections, ≈ 79 700 mots | 1 104 | 31 (310 questions) |
| CCNP Cybersecurity Forensics | `content/cbrfir/` | 300-215 v1.2 (premier passage le 21/01/2025) ; 90 min ; 55 à 65 questions | en | `fundamentals` 20 %, `techniques` 20 %, `response` 30 %, `processes` 15 %, `playbook` 15 % | 39 | 28 chapitres, 210 sections, ≈ 66 200 mots | 683 | 27 (270 questions) |

Répartition des banques :

| Type | `single` | `multi` | `dragdrop` | `ordering` |
| --- | --- | --- | --- | --- |
| CBRCOR | 801 | 185 | 78 | 40 |
| CBRFIR | 499 | 114 | 47 | 23 |

| Difficulté | 1 | 2 | 3 |
| --- | --- | --- | --- |
| CBRCOR | 279 | 551 | 274 |
| CBRFIR | 171 | 345 | 167 |

Points communs avec les vagues précédentes :

- `vendor: Cisco`, `active: false`, tout en `draft` jusqu'à relecture humaine.
- Seuil de réussite de 80 % et notation tout ou rien. Cisco ne publie que « réussi / échoué ».
- Répartition des difficultés 25 / 50 / 25 (niveau professionnel).
- Anglais seulement, comme les deux examens.
- Pas de simulation : les questions pratiques de Cisco deviennent des énoncés avec une pièce jointe (journal, sortie de commande, règle, extrait de script).

Propre à cette vague :

- **Contenu défensif** : détection, enquête, confinement, reprise. Les extraits de code malveillant sont incomplets et ne fonctionnent pas. Les adresses et noms de domaine suspects sont neutralisés ou pris dans les plages de documentation.
- **Aucune bonne réponse ne repose sur un seuil ou une définition que les sources ne donnent pas** : l'énoncé fournit alors la règle à appliquer (score de Secure Malware Analytics, MTTD et MTTR, indicateur « complexe »).
- **Noms à jour** : ATT&CK v19 et suivantes ont remplacé « Defense Evasion » par deux tactiques ; NIST SP 800-61 est en révision 3 ; la directive CISA BOD 22-01 est remplacée par BOD 26-04.
- **Aucun produit Cisco n'a été essayé** : les écrans et sorties viennent de la documentation.

## 3. Autres changements

### 3.1 Éditeur Cisco (`lib/vendors.ts`)

- **`catalogOrder`** : `cbrcor` et `cbrfir` après `sncf`.
- **`docsHosts`**, outils d'analyse : YARA et YARA-X, Volatility 3, radare2, Hex Fiend, UPX, SANS (page des outils), Apache, NGINX, Orbital.
- **`docsHosts`**, normes et conformité : OASIS (STIX, TAXII, CACAO), Sigma, NIST CSF, FedRAMP, AICPA, PCI SSC, FTC.
- **Chemins ajoutés à des hôtes déjà acceptés** : Microsoft Learn (PowerShell, Windows Server, Azure Monitor, sécurité Azure, conformité, Purview, SharePoint, VBA), AWS (Security Incident Response, CloudTrail, EBS, VPC, EC2, Well-Architected, Auto Scaling), Google Cloud Logging, `kubernetes.io/docs/concepts/`.

### 3.2 Tests et fabrique

- `tests/unit/vendors-cisco.test.ts` : ordre du catalogue avec les nouvelles certifications.
- `factory/cisco_tasks.py` : poids par sujet pour les deux codes et règle « contenu défensif ».
- Fichiers de la vague : file d'attente `factory/cisco9queue.txt`, profils `factory/profiles/cbrcor.md` et `factory/profiles/cbrfir.md`.

Aucun contenu déjà au catalogue n'est modifié.

## 4. Décisions humaines en attente

- **Relecture** de tout le contenu (`status: draft`, `active: false`) avant publication.
- **Hypothèses de Certidrill** à valider : nombre de questions, seuil de 80 %, répartition des types et des difficultés. Les sources et le raisonnement sont en tête des deux fichiers `blueprint.yaml`.
- **Nouvelle version possible au premier trimestre 2027** : Cisco revoit en général ses programmes de cybersécurité à cette période. Relire la page des feuilles de route avant de publier.
- **Pages Microsoft disparues** : 33 pages sur les événements de sécurité Windows répondaient 404 le 22/12/2026. Elles sont citées environ 150 fois dans 104 fichiers de six certifications (`cbrfir`, `ccna-cyber`, `cbrcor`, `az-802`, `ccst-cyber`, `sc-100`). Les liens sont gardés tels quels. À corriger en une seule passe si Microsoft publie une nouvelle adresse.
- **À relire en priorité** :
  - CBRCOR, lots 3e et 3f : scores CVSS recalculés avec deux bibliothèques qui concordent, pas avec le calculateur officiel de FIRST ;
  - CBRCOR, chapitre 12 : définitions de la franchise et du plafond d'une cyberassurance, sans source acceptée ;
  - CBRCOR, chapitres 14 et 15 : l'ordre de collecte des preuves sur AWS vient d'un ancien guide PDF ;
  - `cbrcor-3d-ep-notification-access` : comportement d'Android non vérifié ;
  - `cbrcor-2d-dm-pci-tiers` : cite le texte de PCI DSS sans donner la version ;
  - les phrases marquées comme déductions dans les rapports `FIX-cbrcor-*` et `FIX-cbrfir-*`.
- **NIST SP 800-82** : la révision 4 est un projet. Le cours s'appuie sur la révision 3.
- **Questions proches** à juger par le relecteur : `cbrcor-3d-ep-empty-command-line` et `cbrcor-2f-dr-empty-command-line`. Les rapports `QZ-*` listent les questions de quiz voisines d'une question de la banque.
- **Identifiants qui ne décrivent plus leur question**, après réécriture. L'identifiant n'est pas visible par l'apprenant ; il est gardé pour ne pas perdre le suivi :
  - CBRCOR : `1b-pe-image-before-rebuild`, `1d-wf-backup-choice`, `1d-wf-clean-or-rebuild`, `2a-ga-plan-missing-fields`, `2a-ga-rule-order`, `2c-dso-earliest-check`, `2c-dst-usb-for-home`, `2c-tip-platform-roles`, `3a-ic-acct-app-consent`, `3a-ic-acct-mfa-stopped`, `3a-ic-acct-second-priority`, `3b-ext-short-snapshot`, `3b-ext-lost-segments`, `3b-dyn-compare-clean-run`, `3c-sq-clock-offset`, `3c-sq-camera-group`, `3c-st-import-claim`, `3c-sh-board-sentence`, `3d-ia-stable-value` ;
  - CBRFIR : `3b-mit-beaconing-common-peer`, `4a-af-hinder-1102-session`, `4a-wl-order-timezones`, `5a-g-lessons-timing`, `5a-p-no-answer`, `5b-rep-password-archive`.
- **À corriger à part**, dans des certifications déjà au catalogue :
  - `ccnacyber-3d-url-defanged` cite la RFC 3986, qui ne traite pas de la neutralisation des liens ; https://docs.xdr.security.cisco.com/Content/pivot-menu.htm en traite ;
  - `content/kcsa` et `content/sc-200` emploient encore « Defense Evasion » ;
  - les points de `docs/SPECS-CISCO-7.md`, section 4.

## 5. Procédure de vérification

Pour `cbrcor` puis `cbrfir` :

- `npm run -s content:validate -- --cert <code>`
- `npx tsx factory/check-cert.ts <code>`
- `npx tsx factory/check-quiz.ts <code>`
- `CERT=<code> npx tsx factory/simulate.ts 10`

Puis, pour l'ensemble :

- `npm run content:check`
- `npx vitest run`
- `npm run seed` sur une base PostgreSQL de test, deux fois, puis suppression de la base.
- Examen blanc de bout en bout dans l'application, interface en français.

La branche contient aussi la vague 10, en cours d'écriture (`content/dcnauto` et `content/dcai`). Les trois contrôles d'ensemble ont donc été lancés sur une copie de la branche sans ces deux dossiers.

## 6. Critères d'acceptation et résultats

- `content:validate` : 0 problème et 0 avertissement (banque, cours, quiz) ; 1 104 fichiers pour CBRCOR, 683 pour CBRFIR.
- `check-cert` : 0 problème ; CBRCOR 66 objectifs sur 66 couverts, CBRFIR 39 sur 39.
- `check-quiz` : 0 problème, 0 avertissement ; 31 quiz et 310 questions pour CBRCOR, 27 quiz et 270 questions pour CBRFIR.
- Relecture : les 1 787 questions des banques et les chapitres numérotés ont eu une passe de correction.
- 10 examens simulés par certification :
  - aucune question répétée dans un examen, aucune manquante ;
  - questions distinctes vues : 991 sur 1 104 pour CBRCOR, 591 sur 683 pour CBRFIR.
- `content:check` : 0 erreur.
- Tests unitaires : 561 réussis, 52 ignorés.
- `npm run seed` sur une base de test :
  - `cbrcor` se charge avec 4 domaines, 66 objectifs, 1 104 questions, 32 chapitres, 242 sections et 31 quiz ;
  - `cbrfir` se charge avec 5 domaines, 39 objectifs, 683 questions, 28 chapitres, 210 sections et 27 quiz ;
  - un nouveau passage ne modifie rien.
- Aucun identifiant de modèle dans les fichiers de la vague.

Longueur : 31 chapitres CBRCOR et 23 chapitres CBRFIR dépassent la cible de 2 200 mots (comptés avec `wc -w`, balisage et code compris ; 2 983 au plus). Le validateur ne signale rien.

Résultats obtenus le 22/12/2026. L'examen de bout en bout dans l'application n'a pas été lancé.
