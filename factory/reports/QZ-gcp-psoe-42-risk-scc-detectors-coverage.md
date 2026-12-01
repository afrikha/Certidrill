# QZ-gcp-psoe-42-risk-scc-detectors-coverage — end-of-chapter quiz (2026-12-01)

## Result
- `content/gcp-psoe/quizzes/42-risk-scc-detectors-coverage.yaml`: 10 questions, English only. Objectives: 4.1.6 (x2), 4.1.11 (x2), 4.1.5 (x3), 4.1.10 (x2), 4.1.7. Types: 8 single, 2 multi (positions 9–10, "Choose two.", no scoring NOTE). Difficulty 1,1,2,2,2,3,3,3,3,3.
- `npx tsx factory/check-quiz.ts gcp-psoe 42-risk-scc-detectors-coverage`: 0 problem(s), 0 warning(s).
- Mock questions of the 5 objectives (4a-risk/posture, 4b-wss/etd/ctd/crtd/mitre) and related platform stems were read; the quiz tests other decisions (cloud control definition, Search by log type, global scope for Risk Analytics, Inherit = Disable for Container Threat Detection, Web Security Scanner absent from the Standard tier, risk window length, `risk_entity_to_score`, ETD modules showing Enabled under a disabled service, custom CEL cloud control in a custom framework, live + alerting filters for coverage).

## Pages fetched (docs.cloud.google.com, 2026-12-01)
- Risk Analytics overview: licenses, global scope under data RBAC, formula and defaults, `risk_entity_to_score` (by default every entity in sampled events, match and outcome is scored), RESOURCE/GROUP not scored, shorter window for brute force / longer for long-term activity, Behavioral Analytics vs Watchlist, closed alert coefficient, 30-minute delay.
- Compliance Manager overview: component definitions, detective mode takes no preventive action, scans 16 h / 38 h, near-real-time Premium, frameworks per tier, up to 6 h after deployment, custom cloud controls and frameworks with CEL, audits Premium, SHA duplicates.
- Configure Security Command Center services (`/security-command-center/docs/how-to-cloud-scc-tools`): Enable/Disable/Inherit, Inherit = Disable for Container and Cloud Run Threat Detection, tier table (Web Security Scanner: Standard-legacy, Premium, Enterprise; not Standard), ETD/VMTD modules keep showing previous statuses when the service is disabled, Compliance Manager and DSPM can't be disabled once enabled.
- MITRE ATT&CK matrix page (heading "Monitor threat coverage (MITRE)"): location, `technique` meta key, Rule type / Live status / Alerting status, Search by rule name / log type / MITRE data source, log types = detection opportunity, 30-day log sources, custom log types not shown, Display sub-techniques, Export JSON for Navigator, ATT&CK v19.1.
- Ingest Google Cloud logs (checked, not referenced): Cloud Storage path needed for pre-ingestion filtering, namespaces/labels and independent organizations.

## Chapter issues (content/gcp-psoe/course/chapters/42-risk-scc-detectors-coverage.en.md)
- "Compliance Manager cannot be disabled once enabled" is confirmed by the Configure services page (resolves the doubt raised in Q-gcp-psoe-4a).
- The chapter's table says the weighting value 1 "simply adds everything"; the Risk Analytics page wording fetched says "a weighting of 1 has no effect". Ambiguous; worth a reviewer's look.
- Compliance Manager page is internally inconsistent on Standard: batch scans every 38 hours, but "Standard batch scans run every 96 hours, so initial latency can be 96 hours". The chapter only gives 38 h; it could add the 96-hour initial latency.

## Unverified or inferred
- `risk_entity_to_score` syntax (value format) is not on the overview page; Q7 names the variable and the entity only.
- Risk window lengths available in settings are not on the page; Q6 says only "lengthen".
- Whether custom cloud controls need Premium is not stated; Q9's company has Premium.
- That Compliance Manager findings reach Google SecOps through the SCC Premium findings toggle follows the mock bank and chapter, not a page I fetched.
- Reference title for the MITRE page: WebFetch showed the heading "Monitor threat coverage (MITRE)"; the mock bank uses "Understand threat coverage with the MITRE ATT&CK matrix". The quiz uses the fetched heading with the usual suffix; a reviewer should align titles.
- Q8 assumes ETD malware-domain detection reads Cloud DNS logs (chapter: ETD signal sources include DNS); not re-fetched.
