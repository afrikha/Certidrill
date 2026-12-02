# C-gcp-cdl-1 — course GCP-CDL, chapters 00, 11, 12, 21 (EN + FR)

Files: `content/gcp-cdl/course/chapters/{00-getting-started,11-cloud-revolution,12-cloud-concepts,21-data-value}.{en,fr}.md`.
Check: `npx tsx factory/check-cert.ts gcp-cdl 00-getting-started 11-cloud-revolution 12-cloud-concepts 21-data-value` → 0 problems for these chapters; `npm run content:validate -- --cert gcp-cdl --course --chapters …` → 0 problem(s).
No question bank exists yet for gcp-cdl (`content/gcp-cdl/questions/` absent), so no stems to compare.

## Verified on 2026-11-30 / 2026-12-01 (WebFetch)

- Certification page: 90 min, 50–60 questions, 99 USD, EN/JA/ES/PT/FR, online or Pearson VUE, 3 years, no prerequisite; renewal exam 45 min, 20 questions, 60 USD, EN/JA; renewal learning path on Google Skills.
- Exam guide (launched 2026-08-12): section weights ~18/18/18/18/18/10 %.
- cloud.google.com/about/locations: 43 regions, 130 zones, 200+ network edge locations, 10 million km of fiber.
- Geography and regions doc: zone = single failure domain; region normally ≥ 3 zones (Stockholm, Osaka, Montreal have fewer data centers); multi-regional services; resource scopes.
- Network Service Tiers: Premium Tier is the default; traffic enters Google's network at the PoP closest to the sender.
- Cloud DNS overview: anycast, public/private zones (no SLA figure on that page, so none written).
- AI Hypercomputer docs: "integrated supercomputing system"; hardware / open software / flexible consumption (Spot, reservations, flex-start, Dynamic Workload Scheduler).
- Renames: BigLake → **Lakehouse** (2026-04-20, "borderless Lakehouse"); Dataplex Universal Catalog → **Knowledge Catalog** (2026-04-10); Analytics Hub → **BigQuery sharing**. Google Distributed Cloud (connected / air-gapped).
- BigQuery Omni: AWS and Azure (East US 2). Google definitions of cloud computing, digital transformation and agentic AI (cloud.google.com/learn and /discover pages).

## Doubts

1. **Lakehouse naming**: the docs say "BigLake is now called Lakehouse" and title the page "borderless Lakehouse"; the exact marketed name (e.g. "Google Cloud Lakehouse") is not certain. Chapters write "Lakehouse (formerly BigLake)". The 2026-08-12 exam guide predates neither rename visibly; check whether exam questions may still say BigLake/Dataplex.
2. **Renamed-products table in chapter 00** relies on the profile for Agent Platform, Agent Studio, AutoML on Agent Platform, Managed Service for Apache Spark, Google Cloud Observability and GKE single offering (not re-fetched); Knowledge Catalog, Lakehouse and BigQuery sharing were fetched.
3. **BigQuery Omni** page carries no GA label; kept as an example of cross-cloud analytics because the exam guide names it (4.2.5).
4. **Data supply chain** (2.1.4) and first/second/third-party definitions (2.1.3) follow the usual Google Cloud Digital Leader training wording; no official documentation page defines these terms — written from general knowledge, consistent with the guide's stage list.
5. **Service-model examples**: Cloud Run is presented with App Engine as PaaS/serverless; Looker deliberately not used as a SaaS example (classification debatable).
6. **French exam wording** for multiple-select instructions ("Choose two.") not verified in the French exam; the FR chapter says the number of answers is stated at the end of the stem and quotes the English form.
7. Infrastructure figures (43 regions, 130 zones, 200+ edge locations, 10 million km) are dated "November 2026" in chapter 11 and will drift; the profile forbids such figures in questions.
8. Chapter 00 English prose (~1,180 words) is longer than the AZ-900 model (~570) because of the renamed-products and confusing-pairs tables; within the 600–1,200 fundamentals range.
