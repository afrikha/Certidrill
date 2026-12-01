# C-gcp-cdl-4 — COURSE gcp-cdl, chapters 61-cost-control and 62-operations-reliability (2026-11-30)

## Output
- `content/gcp-cdl/course/chapters/61-cost-control.{en,fr}.md` — 5 sections (6.1.1 to 6.1.5, one each) + key points; about 1,200 English words (table syntax excluded).
- `content/gcp-cdl/course/chapters/62-operations-reliability.{en,fr}.md` — 5 sections (6.2.1 to 6.2.5, one each) + key points; about 1,170 English words.
- No code block (foundational exam: no command). `content:validate` and `check-cert.ts` → 0 problems for both chapters.
- BRIEF-GCP / BRIEF-EN-ONLY say English only; the task and `blueprint.yaml` (`languages: [en, fr]`) say EN + FR: French files written.

## Facts verified (WebFetch, 2026-11-30)
- Resource hierarchy, IAM union of allow policies, organization policy (what vs who), project ID/number/name: docs.cloud.google.com/resource-manager, /iam/docs/resource-hierarchy-access-control, organization-policy overview.
- Budgets (alerts only, actual vs forecasted, default 50/90/100 % of actual, Pub/Sub): billing/docs/how-to/budgets. Spend cap budgets (one project + one service; Gemini API, Gemini Enterprise Agent Platform, Cloud Run, Cloud Run functions; persistent resources keep running): budgets-spend-caps; GA per the Google Cloud blog title "spend caps now generally available".
- Quotas (allocation/rate/concurrent, lowering a quota caps API usage): docs/quotas/overview, apis/docs/capping-api-usage.
- Spot VMs (up to 91 %, preemptible any time, no SLA): compute/docs/instances/spot.
- Dynamic Workload Scheduler: DWS pricing page (AI Hypercomputer, GPUs/TPUs, Flex-start and Calendar mode), GKE DWS page (Flex-start up to seven days), blog (Calendar mode GA 2025-12-17, up to 90 days — figure not put in the course).
- FinOps definition, people/process/technology, central FinOps team that enables, workload owners: cloud.google.com/learn/what-is-finops and the "Cloud FinOps getting started" whitepaper; cost management tools page; FinOps hub page.
- Observability components (Monitoring and Logging on by default): stackdriver/docs. Golden signals: sre.google SRE book. SLI/SLO/error budget, SLO tighter than public commitments, 100 % SLO bad practice: slo-monitoring page. DevOps vs SRE: sre.google workbook. Reliability and operational excellence pillars: Well-Architected Framework pages. Backup and DR Service (immutable vaults).

## Doubts
- "Committed use discounts, one- or three-year commitment" (6.1.1) and "Multi-region Cloud Storage, Spanner multi-region, Cloud SQL high availability" (6.2.3) written from known product facts, not re-fetched in this task.
- RTO/RPO definitions are generic industry terms, not from a fetched page.
- "Stackdriver" as the name before "operations suite" is inferred from the docs URL path (`/stackdriver/docs`), not stated on a fetched page.
- FinOps hub: the page labels some widgets Preview (potential wasted usage, Carbon Footprint); the hub itself carries no stage label. Recommendations/FinOps hub shown only as a tool, not as a decisive answer.
- Google's FinOps sources don't name a "cloud center of excellence"; the course says "central FinOps team".
- French terms taken from Google's French docs: « hiérarchie des ressources », « dossiers », « libellés » (labels; the FR navigation also shows « étiquettes »), « stratégies d'autorisation », « règles d'administration » (organization policies), « marge d'erreur » (error budget), « indicateur/objectif de niveau de service ». Not verified on a French Google page, my choices: « quatre signaux clés (golden signals) », « toil » kept in English, « post-mortem sans reproche », « budgets avec plafond de dépenses » (spend cap budgets), « remises sur engagement d'utilisation » (CUD), « reprise après sinistre ». Worth adding to a `content/gcp-cdl/glossary.yaml`.
- The CDL profile says "no price or quota figure" for questions; the course keeps two figures (Spot "up to 91 %", budget defaults 50/90/100 %) as context.
