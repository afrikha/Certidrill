# Specs — Certifications AWS dans Certidrill

19/11/2026 · complète « Specs — Programme multi-certifications Azure » (`docs/SPECS-MULTI-CERTIFICATIONS.md`) et « État du contenu multi-certifications » (`docs/ETAT-CONTENU-MULTI-CERTIFICATIONS.md`)

## 1. Objectif

Ajouter un deuxième éditeur, AWS, avec le même produit que pour Azure : cours anglais et français, examens blancs réalistes, correction expliquée, suivi de progression. Première certification : **AWS Certified Solutions Architect – Associate (SAA-C03)**, la plus demandée sur le marché. Suivront Cloud Practitioner (CLF-C02) puis AI Practitioner (AIF-C01).

Règle inchangée : une certification = des fichiers dans `content/<code>/`, jamais de code propre à une certification. Ce qui varie selon l'éditeur se lit dans `certification.vendor` (`Microsoft`, `AWS`) et dans une petite table de configuration par éditeur (§3.1), pas dans des `if (code === …)`.

**Prérequis** : les adaptations du §3 des specs multi-certifications (option `--cert` des outils, glossaire partagé, blueprints sans étude de cas ni série, certification inactive invisible, Pass par certification, seed et CI sur toutes les certifications) sont faites ou faites en même temps.

## 2. Contenu livré

`content/saa-c03/` suit exactement le modèle des certifications Azure :

| Fichier | Contenu |
| --- | --- |
| `blueprint.yaml` | `vendor: AWS`, `active: false`, 130 minutes, 65 questions, score 720/1000, types `single` et `multi` uniquement, aucune étude de cas ni série (`count: 0`), 4 domaines pondérés comme le guide d'examen |
| `objectives.yaml` | Un groupe par « task statement » du guide d'examen ; objectifs = puces « Knowledge of » puis « Skills in », anglais mot pour mot, français du guide fr_fr |
| `course/` | Un chapitre par task statement + `00-getting-started`, anglais et français |
| `questions/<domaine>/` | Banque pour dix examens blancs sans répétition (≈ 680 questions), toutes `draft` |

État au 19 novembre 2026 : 23 chapitres (environ 54 500 mots en anglais, autant en français), 684 questions (567 `single`, 117 `multi`), 0 problème au validateur et à `check-cert`, aucun identifiant en double sur l'ensemble du dépôt, et 10 examens blancs simulés sans aucune question répétée (650 questions distinctes utilisées). Ce contenu n'a été relu par personne : il reste en `draft` tant qu'il n'a pas été relu. Huit rapports sur vingt (`factory/reports/*saa-c03*.md`) listent des points rédigés à partir de connaissances générales sur AWS, sans vérification sur une page récupérée : ce sont eux à relire en premier.

**CLF-C02 (AWS Certified Cloud Practitioner)**, livré ensuite dans `content/clf-c02/` sur le même modèle : guide d'examen v1.3 (29 octobre 2026), 90 minutes, 65 questions, 700/1000, 4 domaines (`concepts` 24 %, `security` 30 %, `technology` 34 %, `billing` 12 %), 135 objectifs, 22 chapitres (environ 27 700 mots en anglais), 683 questions (603 `single`, 80 `multi`, préfixe `clfc02-`). Résultats : 0 problème au validateur et à `check-cert`, 10 examens simulés sans répétition. Sept rapports sur dix-sept (`factory/reports/*clf-c02*.md`) signalent des points non vérifiés sur une page. Points d'actualité intégrés : nouveaux plans AWS Support de 2026 (Basic, Business Support+, Enterprise, Unified Operations), Amazon AppStream 2.0 désormais documenté sous le nom Amazon WorkSpaces Applications (le guide garde l'ancien nom), AWS Migration Hub et Application Discovery Service fermés aux nouveaux clients. Le travail de code décrit plus bas vaut pour les deux certifications sans adaptation particulière.

**AIF-C01 (AWS Certified AI Practitioner)**, dans `content/aif-c01/` : guide d'examen v1.2 (29 octobre 2026), 90 minutes, 65 questions, 700/1000, 5 domaines (`aiml` 20 %, `genai` 24 %, `foundation` 28 %, `responsible` 14 %, `governance` 14 %), 69 objectifs, 15 chapitres (environ 20 500 mots en anglais), 684 questions (préfixe `aifc01-`) : 526 `single`, 85 `multi`, 32 `ordering` (mise en ordre AWS) et 41 `dragdrop` (association AWS, « matching »). Le guide ne prévoit pas d'étude de cas. Résultats : 0 problème au validateur et à `check-cert`, 10 examens simulés sans répétition. Quatre rapports sur seize signalent des points non vérifiés sur une page. Points d'actualité intégrés : SageMaker Clarify et SageMaker Model Monitor fermés aux nouveaux clients (jamais bonne réponse pour un nouveau projet), Amazon Q Business et Amazon Q Developer fermés (successeurs Amazon Quick et Kiro), le guide écrit « Amazon Quick », la documentation « AWS Quick ».

**DVA-C03 (AWS Certified Developer – Associate)**, dans `content/dva-c03/` : nouvelle version qui remplace la DVA-C02 à partir du 1er décembre 2026 (la DVA-C02 est utilisée jusqu'au 30 novembre 2026, d'après la page de comparaison AWS). Guide sans numéro de version (`blueprint.version: 'DVA-C03'`), 130 minutes, 65 questions, 720/1000, 4 domaines (`development` 30 %, `security` 26 %, `deployment` 22 % « Testing and Deployment », `troubleshooting` 22 %), 72 objectifs, 13 chapitres (environ 30 800 mots en anglais), 683 questions (567 `single`, 116 `multi`, préfixe `dvac03-`), avec du code Python/JavaScript dans certaines questions. Il n'existe pas de guide en français : les objectifs français sont une traduction à faire relire. Résultats : 0 problème au validateur et à `check-cert`, 10 examens simulés sans répétition. Onze rapports sur dix-huit signalent des points non vérifiés sur une page. Points d'actualité : Amazon Q Developer fermé (successeur Kiro), Cloud9 fermé, SDK X-Ray en maintenance (fin de support février 2027, OpenTelemetry), AWS Copilot CLI hors support depuis juin 2026 (encore cité par le guide), CodeCommit de nouveau ouvert.

**SOA-C03 (AWS Certified CloudOps Engineer – Associate, anciennement SysOps Administrator – Associate)**, dans `content/soa-c03/` : guide v1.2 (29 octobre 2026), version en vigueur depuis le 30 septembre 2025, 130 minutes, 65 questions, 720/1000, 5 domaines (`monitoring` 22 %, `reliability` 22 %, `deployment` 22 %, `security` 16 %, `networking` 18 %), 53 objectifs, 14 chapitres (environ 32 900 mots en anglais), 682 questions (567 `single`, 115 `multi`, préfixe `soac03-`). Plus d'atelier pratique (les labs de la SOA-C02 ont disparu). Pas de guide en français : objectifs traduits par nos soins. Résultats : 0 problème au validateur et à `check-cert`, 10 examens simulés sans répétition. Quatorze rapports sur dix-huit signalent des points non vérifiés sur une page. Statut des services : OpsWorks en fin de vie, Cloud9 fermé, Amazon Q Developer fermé (Kiro), SDK X-Ray en maintenance (fin de support le 25 février 2027), CodeCommit de nouveau ouvert. Le catalogue doit afficher le nouveau nom de la certification.

**SAP-C03 (AWS Certified Solutions Architect – Professional)**, dans `content/sap-c03/` : nouvelle version en vigueur depuis le 17 novembre 2026 (la SAP-C02 était utilisée jusqu'au 16 novembre 2026, d'après la page de comparaison AWS). Guide sans numéro de version (`blueprint.version: 'SAP-C03'`), 180 minutes, 75 questions (65 notées + 10 non notées), 720/1000, 5 domaines entièrement nouveaux (`architecture` 25 %, `security` 25 %, `cost` 15 %, `resilience` 15 %, `operations` 20 %), 115 objectifs, 23 chapitres (environ 54 100 mots en anglais), 788 questions (654 `single`, 134 `multi`, préfixe `sapc03-`), niveau professionnel (`difficultyMix` 15 / 50 / 35 %, scénarios longs). Pas de guide en français : objectifs traduits par nos soins. Résultats : 0 problème au validateur et à `check-cert`, 10 examens de 75 questions simulés sans répétition. Seize rapports sur vingt-trois signalent des points non vérifiés sur une page. Aucune bonne réponse ne repose sur un service fermé aux nouveaux clients (Migration Hub, Application Discovery Service, appareils Snow, OpsWorks, Amazon Q Developer, SageMaker Clarify et Model Monitor, Systems Manager Incident Manager) ; Application Migration Service s'appelle désormais AWS Transform MGN. Les pages d'examen doivent gérer 75 questions et 180 minutes (le blueprint les porte déjà).

**SCS-C03 (AWS Certified Security – Specialty)**, dans `content/scs-c03/` : guide v1.0 (26 mars 2026), version en vigueur depuis le 2 décembre 2025 (SCS-C02 jusqu'au 1er décembre 2025), 170 minutes, 65 questions, 750/1000, 6 domaines (`detection` 16 %, `incident` 14 %, `infrastructure` 18 %, `identity` 20 %, `data` 18 %, `governance` 14 %), 70 objectifs, 17 chapitres (environ 39 400 mots en anglais), 684 questions (préfixe `scsc03-`) : 534 `single`, 100 `multi`, 25 `ordering`, 25 `dragdrop`, le guide listant aussi la mise en ordre et l'association (même notation tout ou rien qu'AIF-C01 : `scoring.dragdrop: all_or_nothing`). Pas de guide en français : objectifs traduits par nos soins. Résultats : 0 problème au validateur et à `check-cert`, 10 examens simulés sans répétition. Treize rapports sur vingt signalent des points non vérifiés sur une page. Aucune bonne réponse ne repose sur un service arrêté ou fermé aux nouveaux clients (CodeGuru Security, Amazon Q Developer, protection des données des messages SNS, Audit Manager, CloudTrail Lake, Simple AD, Amazon Q Business, Incident Manager, Change Manager, coffres Glacier) ; l'ancien Security Hub s'appelle Security Hub CSPM. Intégré le 22/11/2026 : remarque « chaque sélection correcte vaut un point » retirée de 125 questions (règle `all_or_nothing`), terminologie française alignée sur le glossaire AWS (invite, gestion des versions, compartiment…), 0 problème et 0 avertissement ; tests d'intégration (170 minutes, `ordering` et `dragdrop` notés tout ou rien) et e2e (affichage et saisie) sur SCS-C03 et AIF-C01.

**DEA-C01 (AWS Certified Data Engineer – Associate)**, dans `content/dea-c01/` : guide v1.1 (12 décembre 2025), seule version en vigueur (aucune date de retrait annoncée), 130 minutes, 65 questions, 720/1000, 4 domaines (`ingestion` 34 %, `datastore` 26 %, `operations` 22 %, `governance` 18 %), 120 objectifs, 18 chapitres (environ 40 200 mots en anglais, exemples Python en blocs `python`, SQL en blocs `sql`), 683 questions (567 `single`, 116 `multi`, préfixe `deac01-`). Pas de guide en français : objectifs traduits par nos soins. Résultats avec les outils de `main` au 23/11/2026 : 0 problème et 0 avertissement (`content:validate`), après alignement sur le glossaire AWS le 23/11/2026 de 17 avertissements de terminologie (12 dans les questions, 5 dans les chapitres) : « vectorisation (embedding) » au lieu de « embedding(s) » et « plongement(s) », « génération à enrichissement contextuel » au lieu de « génération augmentée par récupération », « vérification de l'intégrité » au lieu de « contrôle d'intégrité », et `bucket` (transformation Iceberg) et `dynamodb.throughput.read.percent` mis en code, `check-cert` sans problème, 10 examens simulés sans répétition. Onze rapports sur vingt signalent des points non vérifiés sur une page. Aucune bonne réponse ne repose sur un service fermé, arrêté ou en maintenance (CloudTrail Lake, Kendra, Amazon Q Business, tâches Glue Ray, S3 Select, coffres Glacier, Timestream for LiveAnalytics, Kinesis Data Analytics for SQL, Snowball Edge, Governed Tables de Lake Formation, QLDB, Data Pipeline, Amazon Q Developer) ; noms actuels : Amazon Data Firehose, Managed Service for Apache Flink, AWS Quick. Fait le 23/11/2026 : `sql` ajouté à `COURSE_CODE_LANGUAGES` et à la coloration Shiki ; les 24 blocs SQL des chapitres DEA-C01 sont passés de `text` à `sql` (même bloc en EN et en FR). Restent en `text` les requêtes CloudWatch Logs Insights, les règles DQDL, le pseudo-code LF-TBAC et un fichier `~/.aws/config`.

**DOP-C02 (AWS Certified DevOps Engineer – Professional)**, dans `content/dop-c02/` : guide sans numéro de version (`blueprint.version: 'DOP-C02'`), version en vigueur (aucune DOP-C03 annoncée au 23/11/2026), 180 minutes, 75 questions (65 notées + 10 non notées), 750/1000, 6 domaines (`sdlc` 22 %, `config` 17 %, `resilience` 15 %, `monitoring` 15 %, `incident` 14 %, `security` 17 %), 140 objectifs, 25 chapitres (environ 58 600 mots), 787 questions (656 `single`, 131 `multi`, préfixe `dopc02-`), niveau professionnel (15 / 50 / 35 %). **Anglais seulement** (`languages: [en]` : examen proposé en anglais, japonais, coréen et chinois simplifié). Résultats : 0 problème et 0 avertissement (`content:validate`), `check-cert` sans problème, 10 examens de 75 questions simulés sans répétition. Aucune bonne réponse ne repose sur un service arrêté, fermé ou en maintenance (OpsWorks, CodeStar, Proton, modèles d'évaluation d'Inspector Classic, App Runner, App2Container, Copilot CLI, CodeGuru Reviewer et Security, Cloud9, Incident Manager, Change Manager, Application Manager, CloudTrail Lake, SDK et démon X-Ray) ; noms actuels : Amazon Data Firehose, AWS Fault Injection Service, AWS Security Hub (CSPM). Points non vérifiés sur une page : `factory/reports/*dop-c02*.md`.

**AIP-C01 (AWS Certified Generative AI Developer – Professional)**, dans `content/aip-c01/` : bêta terminée le 31 mars 2026, examen standard ouvert depuis ; guide sans numéro de version (`blueprint.version: 'AIP-C01'`), 180 minutes, 75 questions (65 + 10), 750/1000, 5 domaines (`foundation` 31 %, `implementation` 26 %, `safety` 20 %, `operations` 12 %, `testing` 11 %), 98 objectifs, 22 chapitres (environ 50 200 mots), 789 questions (656 `single`, 133 `multi`, préfixe `aipc01-`). **Anglais seulement** (anglais, japonais, coréen, chinois simplifié). Résultats : 0 problème et 0 avertissement, `check-cert` sans problème, 10 examens simulés sans répétition. Fermés aux nouveaux clients depuis le 30 juillet 2026 et jamais bonne réponse pour une nouvelle conception : Bedrock Agents Classic (successeur AgentCore), Kendra, Amazon Q Business, SageMaker Clarify, Model Monitor, Ground Truth, Augmented AI ; aussi Amazon Q Developer (Kiro), la classification de sécurité des invites de Comprehend, CloudWatch Evidently, App Runner. Les tâches d'évaluation humaine de Bedrock ne départagent aucune question (disponibilité incertaine depuis la fermeture d'A2I). Prompt Flows s'appelle Amazon Bedrock Flows. Points non vérifiés : `factory/reports/*aip-c01*.md`.

**Correctifs du 23/11/2026 sur le contenu existant** : SAP-C03, chapitre 13 : Amazon Bedrock Agents présenté comme Bedrock Agents Classic fermé aux nouveaux clients (aucune question SAP, SAA, CLF, AIF, DVA, SOA, SCS ou DEA n'en faisait une bonne réponse, vérifié). SOA-C03, chapitre 11 : cinq filtres d'abonnement par groupe de journaux CloudWatch Logs (et non deux), d'après la page des quotas.

**Certifications AWS écartées** : Advanced Networking – Specialty (ANS-C01, retirée le 31 décembre 2026), AI Business Strategist (bêta). À reprendre quand leur nouvelle version sera disponible. **MLA-C02 (Machine Learning Engineer – Associate)**, d'abord écartée, est écrite depuis le 28/12/2026 dans `content/mla-c02/` : voir `docs/SPECS-CERTIFICATIONS-2027.md`.

**Durée maximale d'une fonction Lambda** : la page des quotas Lambda indique 30 minutes (90 minutes pour certaines invocations de Lambda Managed Instances), la FAQ et la référence de l'API encore 15 minutes. Aucune question des quatre banques AWS ne dépend de cette valeur (scénarios d'au moins 2 heures) ; les cours donnent les deux valeurs. Détail : `factory/reports/F-lambda-timeout.md`.

Préfixe des identifiants de questions : `saac03-` (les identifiants restent une clé primaire globale, toutes certifications confondues).

Points propres à AWS dans le contenu :

- **Références** : pages `https://docs.aws.amazon.com/...` ou FAQ `https://aws.amazon.com/<service>/faqs/`, toujours l'URL anglaise.
- **Énoncés** : scénario de 2 à 5 phrases et un critère qui départage les réponses (« with the LEAST operational overhead », « MOST cost-effective »...). Choix multiple : 4 options. Réponse multiple : « Choose two. » sur 5 options ou « Choose three. » sur 6 options, avec `choose: 2` ou `3`.
- **Terminologie française** : noms de services et de fonctionnalités en anglais, noms communs comme dans la documentation AWS fr_fr (compartiment, groupe de sécurité, passerelle NAT, zone de disponibilité, Région). Les règles de rédaction sont dans `factory/BRIEF-AWS.md`.

## 3. Adaptations du code

### 3.1 Configuration par éditeur

Créer `lib/vendors.ts` : une entrée par éditeur, choisie à partir de `certification.vendor`.

| Clé | Microsoft | AWS |
| --- | --- | --- |
| `docsName` (libellé du lien « En savoir plus ») | Microsoft Learn | AWS Documentation |
| `docsHosts` (hôtes autorisés pour les références) | `learn.microsoft.com` | `docs.aws.amazon.com`, `aws.amazon.com` |
| `localizeDocsUrl(url, locale)` | `/en-us/` ↔ `/fr-fr/` (existant) | `docs.aws.amazon.com/...` → `docs.aws.amazon.com/fr_fr/...` en français ; `aws.amazon.com` inchangé |
| `trademark` (mention en pied de page) | texte actuel | « AWS, Amazon Web Services et les noms de services AWS sont des marques d'Amazon.com, Inc. ou de ses filiales. » |
| `scoreNote` (texte sous le score) | texte actuel (« Microsoft uses a scaled score… ») | « AWS publie un score pondéré de 100 à 1 000 (720 pour réussir) dont la formule n'est pas publique ; l'examen réel contient aussi 15 questions non notées. Ici, score = 1 000 × points obtenus / points possibles. » |
| `multiScoring` | `per_option` (existant) | `all_or_nothing` (voir §3.3) |

### 3.2 Références et liens

| Endroit | Aujourd'hui | À faire |
| --- | --- | --- |
| `lib/content/course.ts` | `LEARN` : les références de chapitre doivent être sur Learn | Vérifier contre `docsHosts` de l'éditeur de la certification |
| `lib/content/course.ts` (empreinte EN/FR des liens) | Normalise seulement `/en-us/`, `/fr-fr/` de Learn | Normaliser aussi `docs.aws.amazon.com/fr_fr/` ; le contenu AWS livré utilise déjà la même URL anglaise dans les deux langues |
| `lib/markdown.ts` `localizeUrl` | Learn seulement | Passer par `localizeDocsUrl` de l'éditeur |
| `lib/questions/schema.ts` | Message « at least one Microsoft Learn reference » | Message neutre (« at least one documentation reference ») et, dans `tools/validate-questions.ts`, avertissement si l'hôte n'est pas dans `docsHosts` |
| Écran de correction | Lien « Microsoft Learn » | Libellé `docsName` |

### 3.3 Notation des réponses multiples et des associations

L'examen AWS ne donne aucun point partiel sur une question à réponses multiples : il faut cocher toutes les bonnes réponses, et seulement elles. Aujourd'hui, `lib/exam/scoring.ts` donne un point par bonne option (règle Microsoft).

- Ajouter dans `blueprint.yaml` une clé facultative `blueprint.scoring.multi: per_option | all_or_nothing`, `per_option` par défaut. Le blueprint SAA-C03 livré contient déjà `all_or_nothing` (le schéma actuel l'ignore sans erreur).
- En `all_or_nothing`, une question `multi` compte pour 1 point, obtenu seulement si la réponse est exacte. Adapter `maxPoints`, `scoreItem`, les ventilations par domaine et par type, et le rapport.
- Même règle pour les questions d'association (matching) de l'AIF-C01, modélisées en `dragdrop` : clé `blueprint.scoring.dragdrop: per_element | all_or_nothing` (`per_element` par défaut, règle Microsoft actuelle : 1 point par élément bien placé). Le blueprint AIF-C01 contient `dragdrop: all_or_nothing`. Les questions `ordering` sont déjà notées tout ou rien dans `scoring.ts` : rien à changer.
- Écrire le code de façon générique (une règle par type lue dans `blueprint.scoring`) plutôt qu'un cas particulier AWS.
- Tests : une même question notée selon les deux règles (`multi` et `dragdrop`), et non-régression sur AZ-104.

### 3.4 Interface et textes

- **Catalogue** : regrouper les certifications par éditeur (accueil, tarifs, sélecteur du tableau de bord, menu des cours), avec un filtre éditeur s'il y a plus d'une certification active. Aucun logo AWS ou Microsoft, aucun badge officiel : on nomme seulement l'éditeur et l'examen.
- **Textes `messages/*.json`** : remplacer les mentions en dur de Microsoft ou Azure par des paramètres (`{vendor}`, `{docsName}`), ou par des clés propres à chaque éditeur. Sont concernés `common.disclaimer`, `home.learnText`, la FAQ « dumps », `report.approx`, `correction.learnMore`, `meta.homeDescription`. `homeDescription` cite les études de cas et les séries Oui/Non : ne les mentionner que si la structure de l'examen en contient.
- **Pied de page** : la mention de marque liste les éditeurs des certifications actives.
- **Examen** : rien de nouveau. L'interface sait déjà afficher `single` et `multi` (« Choose two. » est dans l'énoncé, `choose` dans le corps). L'écran de revue et le marquage des questions existent déjà, comme dans l'examen AWS.
- **SEO** : page d'accueil et page de tarifs de la certification ; `sitemap.ts` et l'image OG prennent l'éditeur en compte.

### 3.5 Outils et guides de rédaction

- `tools/questions/WRITING_GUIDE.md` : ajouter une section AWS reprenant `factory/BRIEF-AWS.md` (types, style des énoncés, références, terminologie).
- Glossaire : créer `content/_shared/glossary-aws.yaml` avec les termes AWS fr_fr retenus (compartiment, groupe de sécurité, passerelle NAT, sous-réseau, zone de disponibilité, Région, point de terminaison, politique…), puis l'utiliser dans les contrôles de terminologie.
- Langages de code : la DVA-C03 (Developer) montre du code applicatif. Ajouter `python`, `javascript`, `typescript` et `java` à `COURSE_CODE_LANGUAGES` (`lib/content/course.ts`) et à `LANGUAGES` (`lib/markdown.ts`, coloration Shiki), avec les alias `py`, `js`, `ts`. Fait le 20/11/2026 : les exemples Python et JavaScript des chapitres DVA-C03, auparavant dans des blocs `text`, sont passés au bon langage (même bloc en EN et en FR ; un bloc qui mêlait les deux est coupé en un bloc `python` et un bloc `javascript`). Les questions utilisent déjà des blocs `python` et `javascript`.
- `export-blind` / `compare-blind` / `simulate` : aucun changement en dehors de `--cert`. Vérifier que `simulate` respecte `all_or_nothing` pour le calcul de score.

### 3.6 Offres

Le Pass reste vendu par certification. Le prix SAA-C03 est à fixer (examen associate, même niveau qu'AZ-104). La page de tarifs regroupe les Pass par éditeur.

### 3.7 Langues proposées par certification (décision du 23/11/2026)

Règle produit : Certidrill ne propose une certification que dans les langues de l'examen officiel, parmi l'anglais et le français. Un examen que l'éditeur ne propose pas en français est proposé en anglais seulement.

- **Donnée** : nouvelle clé `certification.languages` dans `blueprint.yaml`, valeurs `en` et `fr`, par défaut `[en, fr]` (toutes les certifications Microsoft actuelles, sauf vérification contraire). Les blueprints AWS la portent déjà : `[en, fr]` pour SAA-C03, CLF-C02 et AIF-C01 (examens proposés en français), `[en]` pour DVA-C03, SOA-C03, SAP-C03, SCS-C03 et DEA-C01, et pour toutes les nouvelles certifications anglaises (DOP-C02, AIP-C01, KCNA, KCSA…).
- **Format du contenu anglais seul** : les champs localisés gardent la forme objet avec la seule clé `en` (`stem: { en: "…" }`, `title: { en: "…" }`, objectifs sans `fr`), les chapitres n'existent qu'en `<id>.en.md`. Les fichiers français déjà écrits pour DVA-C03, SOA-C03, SAP-C03, SCS-C03 et DEA-C01 restent dans le dépôt mais ne sont plus proposés (les supprimer ou les garder est une décision du propriétaire ; les garder ne coûte rien et servirait si l'éditeur ajoute le français).
- **Schéma** : `fr` devient facultatif dans `localizedSchema` et dans les objectifs, avec une règle : obligatoire pour toute certification dont `languages` contient `fr` (le contrôle doit rester aussi strict qu'aujourd'hui pour les certifications bilingues). Le chargeur de cours ne demande le fichier `.fr.md` que si `fr` est dans `languages` ; un `.fr.md` présent reste vérifié (parité) mais n'est pas servi si `fr` n'est pas proposé.
- **Interface** : pour une certification anglaise seule, le cours, l'examen, la correction et le rapport s'affichent en anglais même quand l'interface est en français (les libellés de l'interface restent en français), avec une mention courte : « Cet examen n'existe qu'en anglais : le contenu est en anglais. » Le catalogue et la page de la certification indiquent les langues proposées. Le SEO de la version française de la page pointe vers le contenu anglais sans le traduire.
- **Référence** : `factory/en-only-local.diff` est le correctif minimal utilisé localement par l'atelier de contenu pour valider le contenu anglais seul (schéma `fr` facultatif, `certification.languages`, lecture des chapitres selon les langues). Il ne vérifie pas la règle « `fr` obligatoire si proposé » : à ajouter.

## 4. Procédure

| Étape | Terminé quand |
| --- | --- |
| A. Committer `content/saa-c03/`, `docs/SPECS-AWS.md`, `factory/BRIEF-AWS.md` et les rapports sur une branche | `content:validate` passe (le blueprint et le cours se chargent) |
| B. Configuration par éditeur, références et liens (§3.1, §3.2) | Les tests des URL localisées passent pour Learn et pour AWS ; liens AWS en français vers `fr_fr` |
| C. Notation `all_or_nothing` (§3.3) | Tests verts ; rapport SAA-C03 correct sur une tentative de test |
| D. Interface et textes (§3.4) | Aucune mention de Microsoft sur les pages SAA-C03 ; AZ-104 inchangé |
| E. Simulation et vérification à l'aveugle de SAA-C03 | 10 examens de 65 questions sans répétition ; écarts de la vérification à l'aveugle classés avec `factory/reports/*saa-c03*` |
| F. Relecture humaine, puis `reviewed` et `active: true` | Décision du propriétaire |

## 5. Critères d'acceptation

- SAA-C03 apparaît dans le catalogue sous « AWS » seulement quand `active: true`.
- Un examen blanc SAA-C03 dure 130 minutes, compte 65 questions de types `single` et `multi` uniquement, sans section d'étude de cas ni de série, et respecte les pondérations des domaines.
- Le rapport affiche un score sur 1 000 avec la note AWS (§3.1) ; une réponse multiple partiellement juste vaut 0.
- Les liens de correction et de cours ouvrent la documentation AWS en français pour un lecteur francophone.
- La mention de marque AWS figure dans le pied de page dès qu'une certification AWS est active.
- Aucune régression sur les certifications Microsoft (tests existants, notation `per_option`).
