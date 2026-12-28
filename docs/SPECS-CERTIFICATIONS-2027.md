# Certifications ajoutées fin décembre 2026 : PL-300, MD-102, MLA-C02, Terraform Associate (004), PSM I

Complète `docs/ETAT-CONTENU-MULTI-CERTIFICATIONS.md`, `docs/SPECS-AWS.md` et le README (« Plusieurs éditeurs »). Tout est en brouillon : `status: draft` pour les questions, les quiz et les cours, `active: false` pour les certifications.

## 1. Contenu

| Certification | Éditeur | Langues | Programme suivi | Chapitres | Mots EN | Objectifs | Questions | Quiz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `pl-300` | Microsoft | EN, FR | 20/04/2026 | 15 | 31 800 | 78 | 611, dont 11 études de cas (58) et 11 séries Oui/Non (33) | 14 (140 questions) |
| `md-102` | Microsoft | EN, FR | 27/10/2026 | 14 | 32 600 | 83 | 613, dont 11 études de cas (58) et 11 séries Oui/Non (33) | 13 (130 questions) |
| `mla-c02` | AWS | EN | MLA-C02 | 13 | 31 600 | 107 | 683 (567 `single`, 116 `multi`) | 12 (120 questions) |
| `terraform-004` | HashiCorp | EN | 004, Terraform 1.12 | 12 | 24 500 | 38 | 610 (469 `single`, 141 `multi`) | 11 (110 questions) |
| `psm-i` | Scrum.org | EN | Scrum Guide 2020 | 14 | 29 700 | 54 | 420 (339 `single`, 81 `multi`) | 13 (130 questions) |

`hashicorp` et `scrum` sont deux nouveaux éditeurs de `lib/vendors.ts`. Les fiches (`lib/certification-data/`) sont remplies avec des faits lus sur une page officielle ; le reste est à `null`.

## 2. Contrôles

| Certification | `content:validate` et `check-cert` | Relecture à l'aveugle de la banque | Relecture à l'aveugle des quiz |
| --- | --- | --- | --- |
| `pl-300` | 0 problème | 603 / 611 ; 8 écarts tranchés avec Microsoft Learn, corrigé juste | 136 / 140 ; écarts tranchés avec Microsoft Learn, corrigé juste, une question précisée |
| `md-102` | 0 problème | 596 / 613 ; 15 écarts et 2 doutes tranchés avec Microsoft Learn, corrigé juste | 123 / 130 ; 4 écarts et 2 doutes tranchés avec Microsoft Learn, corrigé juste (le septième vient du format de la réponse) |
| `mla-c02` | 0 problème | 681 / 683 ; écarts tranchés avec la documentation AWS | 120 / 120 |
| `terraform-004` | 0 problème | 608 / 610 ; écarts reproduits avec Terraform 1.12.2 | 109 / 110 ; écart tranché, corrigé juste |
| `psm-i` | 0 problème | 419 / 420 ; écart tranché avec le Scrum Guide | 130 / 130 |

Dix examens simulés par certification. Ces contrôles ne remplacent pas la relecture humaine.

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

## 6. Sept certifications lancées le 28/12/2026 sans accord écrit

Le propriétaire a demandé de les produire (« je prends mes responsabilités »). Contenu original, en anglais, en brouillon et inactif.

| Certification | Sources du contenu | À confirmer |
| --- | --- | --- |
| GitHub Foundations (`gh-900`), Actions (`gh-200`), Copilot (`gh-300`) | Guides d'étude sur Microsoft Learn, docs.github.com | Accord écrit de GitHub, dont la politique de marques l'exige |
| SnowPro Core (`snowpro-core`) | docs.snowflake.com | Guide officiel : domaines, poids, nombre de questions et durée viennent de tiers. Règles de marque non lues |
| CISM (`cism`), CISA (`cisa`) | Normes et guides publics (NIST, GAO, FFIEC, ENISA...) | Permission de l'ISACA pour l'usage de ses marques. Liste officielle des tâches non lue |
| PMP (`pmp`) | Guides publics (GAO, NASA, PM², Praxis, Scrum, Kanban) | Programme officiel non lu ; règles de marque connues par extraits seulement |

isaca.org interdit l'accès automatique et pmi.org l'a refusé : aucun agent ne les ouvre. Même règle pour scrum.org, comptia.org, isc2.org, databricks.com et les sites de Snowflake autres que sa documentation.

**Mentions légales et CGV** : GitHub, Snowflake, l'ISACA et le PMI sont à ajouter, avec HashiCorp, Scrum.org et Cisco, avant d'activer ces certifications.
