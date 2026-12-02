# C-gcp-psoe-3 — course chapters 42, 43, 51, 52 (2026-12-01)

## Result
- Written (English only): `content/gcp-psoe/course/chapters/42-risk-scc-detectors-coverage.en.md` (2,199 words), `43-threat-intel-detection.en.md` (1,860), `51-containment-investigation.en.md` (2,398, slightly above 2,200 because of code), `52-response-playbooks.en.md` (2,130).
- `npx tsx factory/check-cert.ts gcp-psoe 42-… 43-… 51-… 52-…`: 0 course problems for these chapters (44 in all chapters = chapters of other tasks not written yet). `npm run content:validate -- --cert gcp-psoe --course --chapters …`: 0 problem(s).
- All 28 assigned objectives are in section markers.

## Verified on the documentation (2026-11-30/12-01)
- Risk Analytics overview: base score formula, weighting default 0.2, normalized 1–1000, default detection score 15 / alert 40, closed alert coefficient, `risk_entity_to_score`, Behavioral Analytics and Watchlist views, licenses (Enterprise, Enterprise Plus, add-on), global scope under data RBAC, 30-minute settings delay.
- Risk Analytics for UEBA rule sets and log types; entity risk score rule windows 24 h / 7 d, outcome risk score 0.
- SCC "Configure security services": Enable/Disable/Inherit, Inherit = Disable for Container and Cloud Run Threat Detection; tier availability (Web Security Scanner on Standard-legacy and Premium; ETD/CTD/CRTD/VMTD Premium).
- Cloud Run Threat Detection overview (second-generation requirement, default-off detectors, control plane via ETD).
- Compliance Manager overview (concepts, 16 h / 38 h scans, near-real-time Premium, AI Essentials framework name, cannot be disabled).
- SecOps "Ingest Google Cloud logs" (SCC Premium findings toggle, roles, no backfill, Cloud Storage v2 alternative); SCC parser log types list.
- MITRE ATT&CK Matrix page (location, `technique` metadata, filters, 30-day log sources, Navigator JSON export).
- ATI curated detections (rule set names, Enterprise Plus, enabled by default with alerting off, Medium alerting off advice); Emerging Threats Center overview (Enterprise Plus, campaigns/operations/reports, badges, filters, one-year recency).
- Triage Agent page (disposition, confidence, delay 5–20 min, ~60 s / 20 min, log-type triggers, SIEM-only, Case Summary Enterprise/Enterprise+, not FedRAMP); Agentic Automation page (AI Agents step, async states, error handling, `verdict`/`confidence_level`, 5 automatic investigations per hour, **Pre-GA**).
- Custom transformers and logical operators page (**Pre-GA**; extension packs, parameters, SDK calls, timeouts, not in triggers/webhooks).
- SCC SOAR integration actions (google.github.io/mcp-security mirror; the docs page was too large to fetch): Ping, Get Finding Details, List Asset Vulnerabilities, Update Finding (mute and state parameters), Push Finding to Pub/Sub (Enterprise only).
- GTI DTM alerts guide (statuses, severities, alert types, Add Analysis → Escalated).

## Doubts and deviations
- **Pre-GA features named by the exam guide**: agentic automation (playbook step invoking the Triage and Investigation Agent, objective 5.2.8) and custom transformers/logical operators (5.2.9) are documented as Pre-GA. The course says so; question writers must not make them the correct answer per BRIEF-GCP rule 2, which conflicts with objectives that name them — needs a human decision (questions could test built-in Expression Builder behavior instead). The Triage Agent page itself shows no launch stage.
- **Gemini Summary widget** (5.1.9): not verified on a docs page; described generically (case view widget with a generated summary).
- **YARA-L code not verified against a docs page** (outcome-syntax and examples pages exceed the fetch window): `$e.graph.risk_score.risk_window_size.seconds` / `normalized_risk_score` field names in the entity risk rule, `$ioc.graph.metadata.threat.severity` in the IOC scoring rule (nested `if()` in an outcome), data table syntax `in %table.column`, `technique` metadata (verified). A reviewer should check these fields.
- Not fetched, from general knowledge: ETD custom module templates ("configurable bad IP/domain"), Web Security Scanner finding examples and managed vs custom scans, Container/VM Threat Detection detail, Vulnerability Assessment for Google Cloud (described as agentless VM scanning, Premium, per the architect report), GTI private scanning, curated "rule exclusions" and Precise/Broad rules, SOAR trigger/flow/block vocabulary, Content Hub contents, remote agent, DTM integration name (from a docs search result title "Integrate Mandiant Digital Threat Monitoring with Google SecOps").
- Web Security Scanner findings mapped to `GCP_SECURITYCENTER_VULNERABILITY` by finding class (not stated explicitly on the fetched page).
- No questions written (course task); `content/gcp-psoe/questions/` does not exist yet.
