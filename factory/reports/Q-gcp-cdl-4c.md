# Q-gcp-cdl-4c — report

22 questions in `content/gcp-cdl/questions/modernization/`, prefix `gcpcdl-4c-` (4.3.2: 11, 4.3.3: 11), EN + FR (blueprint `languages: [en, fr]`).
Types: single 18, multi 4 (no scoring NOTE: `blueprint.scoring.multi` is all_or_nothing). Difficulty: 9 easy / 10 medium / 3 hard.
Check: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-4c-` → 0 problem(s); `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-4c-` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-11-30/12-01)

What is Apigee?; Overview of Apigee monetization; Publishing overview; Introduction to API products; Apigee API Analytics overview; What is Apigee hybrid?; Rate-limiting (SpikeArrest vs Quota); Overview of Advanced API Security; About API Gateway. Titles were read from the HTML `<title>` of each page.

## Doubts and deviations

- **API Gateway as a distractor** (gcpcdl-4c-apg-full-program, gcpcdl-4c-apg-hybrid-own-dc): the "About API Gateway" page does not mention monetization or a developer portal, and does not compare itself with Apigee. The explanation "no monetization rate plans or developer portal" rests on that absence plus general knowledge; recheck if API Gateway gains such features.
- **Advanced API Security** (gcpcdl-4c-apg-security-posture, hard): the overview page shows no Preview label and describes it as an add-on (configuration assessment against security standards, risk assessments, detection of malicious clients and API abuse). Its depth may exceed what the CDL exam tests for 4.3.3; drop it if reviewers find it too specialized.
- **Quota vs Spike arrest** (gcpcdl-4c-apg-quota-contract, hard): policy names may be deeper than the foundational exam; options describe the behavior in business terms. Spike arrest option text kept in English in FR (Apigee policy name).
- **Overlap with gcpcdl-4b- (4.3.1)**: no question here tests the definition of an API; 4.3.2 stays on business models (channels, ecosystems, consumption fees, free tier, revenue share, indirect monetization, partner onboarding, API as a product) and 4.3.3 on Apigee capabilities. gcpcdl-4c-apg-proxy-benefits-multi and gcpcdl-4c-apg-legacy-mainframe both rely on "proxy adds capabilities without changing the backend" but test different decisions (benefit list vs modernization approach).
- **French terms** (no GCP glossary): « forfait » for rate plan (as in course chapter 41), « produit d'API », « proxy d'API », « portail des développeurs », « frais d'activation / récurrents / à la consommation », « partage des revenus », « plan de gestion » (management plane), « module complémentaire » (add-on). Not verified on Google Cloud FR pages.
