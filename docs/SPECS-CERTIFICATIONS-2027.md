# Certifications ajoutées fin décembre 2026 : PL-300, MD-102, MLA-C02, Terraform Associate (004), PSM I, GitHub (3), SnowPro Core, CISM, CISA, PMP

Les sections 1 à 5 portent sur les cinq premières, la section 6 sur les sept autres.

Complète `docs/ETAT-CONTENU-MULTI-CERTIFICATIONS.md`, `docs/SPECS-AWS.md` et le README (« Plusieurs éditeurs »). Tout est en brouillon : `status: draft` pour les questions, les quiz et les cours, `active: false` pour les certifications.

## 1. Contenu

| Certification | Éditeur | Langues | Programme suivi | Chapitres | Mots EN | Objectifs | Questions | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `pl-300` | Microsoft | EN, FR | 20/04/2026 | 15 | 31 800 | 78 | 611, dont 11 études de cas (58) et 11 séries Oui/Non (33) | 14 (140 questions) |
| `md-102` | Microsoft | EN, FR | 27/10/2026 | 14 | 32 600 | 83 | 613, dont 11 études de cas (58) et 11 séries Oui/Non (33) | 13 (130 questions) |
| `mla-c02` | AWS | EN | MLA-C02 | 13 | 31 600 | 107 | 683 (567 `single`, 116 `multi`) | 12 (120 questions) |
| `terraform-004` | HashiCorp | EN | 004, Terraform 1.12 | 12 | 24 500 | 38 | 610 (469 `single`, 141 `multi`) | 11 (110 questions) |
| `psm-i` | Scrum.org | EN | Scrum Guide 2020 | 14 | 29 700 | 54 | 690 (564 `single`, 126 `multi`) | 13 (130 questions) |

`hashicorp` et `scrum` sont deux nouveaux éditeurs de `lib/vendors.ts`. Les fiches (`lib/certification-data/`) sont remplies avec des faits lus sur une page officielle ; le reste est à `null`.

## 2. Contrôles

| Certification | `content:validate` et `check-cert` | Relecture à l'aveugle de la banque | Relecture à l'aveugle des quiz |
| --- | --- | --- | --- |
| `pl-300` | 0 problème | 603 / 611 ; 8 écarts tranchés avec Microsoft Learn, corrigé juste | 136 / 140 ; écarts tranchés avec Microsoft Learn, corrigé juste, une question précisée |
| `md-102` | 0 problème | 596 / 613 ; 15 écarts et 2 doutes tranchés avec Microsoft Learn, corrigé juste | 123 / 130 ; 4 écarts et 2 doutes tranchés avec Microsoft Learn, corrigé juste (le septième vient du format de la réponse) |
| `mla-c02` | 0 problème | 681 / 683 ; écarts tranchés avec la documentation AWS | 120 / 120 |
| `terraform-004` | 0 problème | 608 / 610 ; écarts reproduits avec Terraform 1.12.2 | 109 / 110 ; écart tranché, corrigé juste |
| `psm-i` | 0 problème | première série 419 / 420, seconde série 270 / 270 ; écart tranché avec le Scrum Guide | 130 / 130 |

Dix examens simulés par certification, sans question répétée. Exception : `psm-i`, dont la banque en permet sept et à laquelle la CI en demande sept (décision du propriétaire, 29/12/2026) ; la seule source, le Scrum Guide, ne donne pas assez de décisions différentes pour les 800 questions que dix examens demandent. Ces contrôles ne remplacent pas la relecture humaine.

## 3. Valeurs supposées par Certidrill

- **MLA-C02** : durée de 130 minutes, reprise de la MLA-C01. AWS ne l'a pas publiée.
- **Terraform 004** : 54 à 58 questions, seuil d'entraînement à 70 %, poids des domaines. HashiCorp ne publie que la durée (1 heure) et le programme.
- **PSM I** : poids des domaines. Le seuil de 85 %, les 80 questions et les 60 minutes viennent de la page de l'examen.
- **PL-300 et MD-102** : nombre de questions, études de cas et formats, comme pour les autres certifications Microsoft.

## 4. À vérifier avant publication

1. **MLA-C02** : date de sortie (14/01/2027 d'après le blog AWS, « TBD » sur la page de la certification), prix et durée, à partir du 14/01/2027. Fonctions en préversion : Advanced Prompt Optimization, tests A/B d'AgentCore, `LOG_ONLY`. Évaluation humaine de Bedrock (objectif 2.3.7).
2. **PL-300** : aucun menu, aucune mesure DAX ni requête M n'a été exécuté dans Power BI Desktop. Une douzaine de libellés français sont à confirmer (`factory/reports/F-pl-300.md`). L'option Q&A demandée par Copilot est à relire après février 2027.
3. **MD-102** : rien n'a été essayé dans un locataire Intune. Les questions des objectifs 5.1.2 et 5.1.4 portent sur un agent Security Copilot en préversion, et le disent. Contradictions relevées sur Learn : `factory/reports/F-md-102.md`.
4. **Terraform 004** : les questions discutées ont été reproduites avec Terraform 1.12.2 ; les écrans de HCP Terraform n'ont pas été ouverts.
5. **Fiches du site** : prix de PL-300, MD-102 et MLA-C02, organisme d'examen de Terraform, tout sauf le seuil pour PSM I (`factory/reports/SITE-2027.md`).
6. `npm run check:cert-pages`, qui lit un site en marche, après l'activation.

## 5. Marques et textes juridiques : décisions du propriétaire

- **Mentions légales et CGV, Cisco** : elles ne nomment pas Cisco, alors que ses 35 certifications étaient en ligne le 24/12/2026. La non-affiliation à Cisco ne figure que dans les textes de l'éditeur (`vendors.cisco.trademark`). À compléter avec la même mise à jour.
- **Mentions légales et CGV** : elles ne nomment pas encore HashiCorp ni Scrum.org. À compléter avant d'activer `terraform-004` ou `psm-i`, avec une nouvelle `TERMS_VERSION`.
- **HashiCorp** : l'usage du nom pour désigner l'examen est admis par sa politique de marques.
- **Scrum.org** : sa politique restreint l'usage commercial de ses marques. Une confirmation écrite est conseillée avant la vente. Son site interdit l'extraction automatique : la seule source du contenu est le Scrum Guide (CC BY-SA 4.0).

## 6. Sept certifications écrites sans accord écrit des éditeurs

Le propriétaire a demandé de les produire malgré les réserves sur les marques (« je prends mes responsabilités », 28/12/2026). Contenu original, en anglais seul, en brouillon et inactif.

### 6.1 Contenu

| Certification | Éditeur | Programme suivi | Chapitres | Mots EN | Objectifs | Questions | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `gh-900` GitHub Foundations | GitHub | Guide d'étude, janvier 2026 | 13 | 17 100 | 58 | 569 (426 `single`, 143 `multi`) | 12 (120 questions) |
| `gh-200` GitHub Actions | GitHub | Guide d'étude sur Microsoft Learn | 15 | 31 100 | 62 | 601 (451 `single`, 150 `multi`) | 14 (140 questions) |
| `gh-300` GitHub Copilot | GitHub | Guide d'étude sur Microsoft Learn | 14 | 30 000 | 58 | 563 (423 `single`, 140 `multi`) | 13 (130 questions) |
| `snowpro-core` SnowPro Core (COF-C03) | Snowflake | Plan de Certidrill, d'après des tiers | 16 | 33 700 | 89 | 1 000 (770 `single`, 230 `multi`) | 15 (150 questions) |
| `cism` CISM | ISACA | Plan de Certidrill | 16 | 35 200 | 66 | 1 510 (`single`) | 15 (150 questions) |
| `cisa` CISA | ISACA | Plan de Certidrill | 18 | 41 200 | 75 | 1 500 (`single`) | 17 (170 questions) |
| `pmp` PMP | PMI | Plan de Certidrill | 18 | 40 700 | 75 | 1 804 (1 487 `single`, 204 `multi`, 113 `dragdrop`) | 17 (170 questions) |

### 6.2 Contrôles

Deux relectures par un lecteur qui n'a pas le corrigé : la première avec les options seules (une question à quatre options se devine une fois sur quatre au hasard ; objectif : 65 % au plus), la seconde avec l'énoncé (objectif : plus de 95 %).

| Certification | Banque, options seules (par lot) | Banque, avec l'énoncé (par lot) | Quiz, options seules | Quiz, avec l'énoncé |
| --- | --- | --- | --- | --- |
| `gh-900` | 42 à 65 % sur les lots mesurés | voir `factory/batch-2027-pipeline.md` | non mesuré | 119 / 120, une question corrigée |
| `gh-200` | 50 à 85 %, un lot à 92 % réécrit en partie | 94 % ou plus | 70 % | 139 / 140 |
| `gh-300` | 31 à 78 %, deux lots à 75 et 93 % réécrits en partie | 96 % ou plus | 59 % | 129 / 130 |
| `snowpro-core` | 26 à 58 % | 93 % ou plus | 47 % | 149 / 150 |
| `cism` | 30 à 61 % | 98 % ou plus | 45 % | 149 / 150 |
| `cisa` | 23 à 57 % | 100 % | 35 % | 170 / 170, deux énoncés précisés |
| `pmp` | 13 à 51 % | 97 % ou plus | 26 % | 169 / 170, corrigé recalculé et juste |

Chaque écart a été tranché avec la documentation, ou l'énoncé a été précisé. Pour GitHub Actions, la part devinée reste haute : les bonnes réponses sont des syntaxes et des réglages réels, que le lecteur connaît sans l'énoncé.

**Seconde série.** Sept banques étaient trop petites pour dix examens sans question répétée, ce que la CI vérifie. Elles ont été agrandies fin décembre 2026, avec les deux mêmes relectures. Les parts devinées sont celles de la version finale de chaque lot.

| Certification | Questions ajoutées | Options seules (par lot) | Avec l'énoncé | Marge de la banque |
| --- | --- | --- | --- | --- |
| `gh-900` | 130 | 67 à 78 % | 129 / 130 | 28 |
| `gh-300` | 44 | 64 % | 42 / 44 | 22 |
| `snowpro-core` | 400 | 48 à 74 % | 395 / 400 | 0 |
| `cisa` | 900 | 48 à 65 % | 900 / 900 | 0 |
| `cism` | 910 | 43 à 64 % | 905 / 910 | 10 |
| `pmp` | 1 084 | 35 à 59 % | 1 074 / 1 084 | 4 |
| `psm-i` | 270 | 61 à 84 % | 270 / 270 | sept examens seulement |

- « Marge » : questions au-delà du nombre nécessaire à dix examens. À zéro, toute question rejetée à la relecture humaine doit être remplacée, sinon la CI échoue.
- Une seconde réponse défendable, signalée par un lecteur, a conduit à préciser l'énoncé. Les énoncés précisés de la CISA, du CISM, du PMP et de SnowPro Core ont été relus une nouvelle fois.
- **PSM I** : la part devinée reste haute, parce que les options énoncent des règles du Guide qu'un lecteur averti connaît. La cible de 65 % ne s'applique pas à cet examen.

### 6.3 Valeurs supposées par Certidrill

- **GitHub** : 50 à 60 questions. Officiels : 100 minutes, 700 sur 1000, domaines et poids. Un point par élément juste : règle générale de la page « Exam scoring and score reports » de Microsoft, à laquelle renvoie le guide d'étude GH-900 (lue le 30/12/2026 ; elle ne nomme pas les examens GitHub).
- **SnowPro Core** : 100 questions, 115 minutes et poids des domaines viennent de tiers. Officiel : 750 sur 1000.
- **CISM et CISA** : seuil d'entraînement à 70 %. L'ISACA note sur une échelle de 200 à 800, avec un seuil de 450.
- **PMP** : seuil d'entraînement à 70 % (le PMI n'en publie pas), part de chaque format. Les 10 questions non notées et les pauses ne sont pas simulées.
- **Fiches du site** : tout est à `null` pour `snowpro-core`, `cism`, `cisa` et `pmp`, faute d'avoir lu une page officielle.

### 6.4 À vérifier avant publication

1. **Programmes officiels** de SnowPro Core, du CISM, de la CISA et du PMP : à comparer avec nos objectifs. isaca.org interdit l'accès automatique et pmi.org l'a refusé : aucun agent ne les a ouverts, ni les sites de Snowflake autres que sa documentation.
2. **SnowPro Core** : aucune requête n'a été exécutée dans un compte. Les questions dont le résultat est déduit de la documentation : quiz 11-06, 11-09, 11-10, 14-03, 14-06, 14-07, 22-09, 22-10, 31-06, 31-10, 32-08, 32-09, 51-07 à 51-10 et 52-04 ; `snowprocore-4a-two-notes-for-a-larger-size` (deux pages de Snowflake divergent).
3. **CISM, CISA et PMP** : une partie des réponses repose sur le jugement professionnel, pas sur une phrase d'une source. Elles sont signalées dans les rapports `factory/reports/QZ-*` et `Q-*` ; une personne certifiée devrait les relire en priorité. Pour la CISA : quiz 11, 21 à 23, 31, 41 à 44 et 51 à 55. Pour le PMP : objectifs 1.4.x, 1.5.x et 3.2.4.
4. **GitHub Copilot** : fonctions en préversion et fichiers de prompt à relire en février 2027.
5. Le journal complet est dans `factory/batch-2027-pipeline.md`, les ajouts de cours dans `factory/course-fixes-2027b.md`.

### 6.5 Marques et textes juridiques : décisions du propriétaire

- **GitHub** : sa politique de marques demande un accord écrit.
- **ISACA** : permission nécessaire pour l'usage de ses marques.
- **Snowflake et PMI** : règles de marque non lues, ou connues par extraits seulement.
- **Mentions légales et CGV** : GitHub, Snowflake, l'ISACA et le PMI sont à ajouter, avec HashiCorp, Scrum.org et Cisco, avant d'activer ces certifications, avec une nouvelle `TERMS_VERSION`.

## 7. Mise en ligne du 30/12/2026

Le propriétaire a demandé la publication des douze certifications : elles sont publiées et actives depuis le back-office (les fichiers restent en `draft` et `active: false`). Elles n'ont pas eu de relecture humaine.

- **Textes juridiques** : les mentions légales et les CGV nomment désormais Cisco, HashiCorp, Scrum.org, GitHub, Snowflake, l'ISACA et le PMI (CGV du 30/12/2026). Les accords de marque des sections 5 et 6.5 restent à obtenir.
- **Langues** : la CISA, le CISM (isaca.org) et le PMP (pmi.org) sont proposés en français, lu le 30/12/2026. Snowflake propose la COF-C03 en plusieurs langues, le français n'est pas confirmé. Leurs pages disent que la préparation est en anglais « pour l'instant ». La règle du 23/11/2026 (contenu dans les langues de l'examen) demanderait une version française : décision du propriétaire.
- **Poids du PMP** : 33, 41 et 26 % figurent sur pmi.org. Les titres des domaines sont les nôtres.
- **Pages publiques** : `lib/certification-data/page-notes.json` règle les phrases sur la langue, les domaines et l'origine des questions. Sans seuil officiel dans `exam-facts.json`, la page affiche « Seuil d'entraînement Certidrill », aussi pour Google Cloud et Cisco.
