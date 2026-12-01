# Q-gcp-cdl-6b — report

30 questions in `content/gcp-cdl/questions/operations/` (prefix `gcpcdl-6b-`), EN + FR, all `status: draft`.

- Per objective: 6.2.1 ×6, 6.2.2 ×6, 6.2.3 ×6, 6.2.4 ×6, 6.2.5 ×6.
- Types: single 24, multi 6 (one or two per objective, "Choose two." / « Choisissez deux réponses. », no scoring NOTE since `blueprint.scoring.multi` is `all_or_nothing`).
- Difficulty: 12 easy / 14 medium / 4 hard.
- Checks: `CERT=gcp-cdl npx tsx factory/validate.ts --prefix gcpcdl-6b-` → 0 problem(s); `npm run content:validate -- --cert gcp-cdl --prefix gcpcdl-6b-` → 0 problem(s), 0 warning(s).

## Overlap checks

Existing stems in `transformation/` already test "high availability as a cloud benefit" (1a-benefit-high-availability), "single VM in one zone is not HA" (1a-benefit-ha-design) and "Spanner for region loss" (1c-spanner-region-loss). This batch tests different decisions: HA vs disaster recovery (term), multi-zone MIG + Cloud SQL HA (design), replication vs backup, immutable backup vault, RPO, graceful degradation.

## Doubts / unverified points

- **Implicit errors** (`signals-implicit-errors`, HTTP 200 with wrong content counted as errors): this comes from the Google SRE book (sre.google), which is not a Google Cloud documentation page. The referenced Application Monitoring page defines the error signal as the 5xx rate only. The concept is in the course chapter 62; keep or drop the question at review.
- **Golden signals reference**: the only Google Cloud docs page found that lists the four signals is "Application Monitoring supported infrastructure" (it names them traffic, server error rate, P95 latency, saturation). No Architecture Center page names "golden signals".
- **SRE/DevOps reference**: `cloud.google.com/sre` is a product overview page; it doesn't define toil or "class SRE implements DevOps". Blameless postmortems are supported by the Architecture Center postmortems page.
- **SLO page title**: fetched as "Concepts in service monitoring"; the suffix "| Google Cloud Observability | Google Cloud Documentation" is assumed from sibling pages.
- `terms-three-nines` explanation says 99.9% ≈ 43 minutes of downtime in a 30-day month (computed, not from docs).
- French terms follow chapter `62-operations-reliability.fr.md` (« marge d'erreur », « signaux clés », « dégradation progressive », « post-mortem sans reproche », « toil » kept in English); there is no GCP French glossary to check against.
