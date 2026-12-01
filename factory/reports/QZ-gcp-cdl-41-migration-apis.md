# QZ-gcp-cdl-41-migration-apis — report

File: `content/gcp-cdl/quizzes/41-migration-apis.yaml` (10 questions, EN + FR). Check: `npx tsx factory/check-quiz.ts gcp-cdl 41-migration-apis` → 0 problem(s), 0 warning(s).

Objectives: 4.1.1 (q1, q6, q10), 4.1.2 (q3, q5, q7), 4.3.1 (q2), 4.3.2 (q8), 4.3.3 (q4, q9). Hard positions: q6 and q8 are `multi`.

## Verified (docs fetched 2026-12-01)
- "Migrate to Google Cloud: Get started" (assess = inventory, dependencies, TCO, benchmarks; plan; deploy; optimize; rehost/replatform/refactor/re-architect/rebuild/repurchase), Spot VMs (preempted at any time, no SLA, fault-tolerant/batch), Cloud SQL overview (fully managed; backups, HA, maintenance and OS patching), Cloud Load Balancing overview, Apigee ResponseCache policy (fewer backend requests, data that changes periodically), Apigee monetization overview (setup, recurring, consumption-based fees; prepaid vs postpaid; revenue sharing), "What Is API Management?", Google Cloud APIs overview.

## Chapter issues against current docs
- Migration terms: the Architecture Center page has no retain/retire, calls replatform "lift and optimize", refactor "move and improve", and puts "split a monolith into microservices" under **re-architect**, not refactor; it also has **repurchase** (move to SaaS) separate from rebuild. The chapter follows the exam guide's labels and has an Exam trap on this; the quiz uses the exam guide's terms (q6, q10). The chapter's example "splitting a monolith into microservices" for refactor is re-architect in the Architecture Center.
- The chapter says "Many organizations rehost first … then modernize later"; the Architecture Center only says legacy apps often need multiple migration steps and rehosted workloads are not cloud-optimized. q10's explanation follows the docs wording.
- Apigee monetization postpaid: Apigee does not generate invoices; the provider handles settlement. The chapter's "prepaid or postpaid" is correct but could add this. q9 is worded accordingly.
- Not verified: the free-tier ("freemium") pricing model of q8 is not on the fetched Apigee monetization page (it is a general business model from the chapter); the reference covers recurring and consumption-based fees only.
- No page defining "API" as a contract was found on Google Cloud docs (cloud.google.com/learn/what-is-an-api returns 404); q2 references "What Is API Management?" and the Google Cloud APIs overview.
