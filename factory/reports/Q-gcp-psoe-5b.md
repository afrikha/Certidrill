# Q-gcp-psoe-5b — questions 5.1.8, 5.1.9, 5.2.1–5.2.5 (2026-12-01)

## Result
- 41 files in `content/gcp-psoe/questions/response/gcppsoe-5b-*.yaml`, English only: 5.1.8–5.2.4 six each, 5.2.5 five.
- Types: single 33, multi 8 (all "Choose two.", 5 options, no scoring NOTE since multi is all_or_nothing). Difficulty: 8 easy / 21 medium / 12 hard. Single answers: a 5, b 9, c 9, d 10; multi answers spread over b–e.
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-5b-`: 41 files, 0 problem(s).
- Overlap check: existing TIN questions (`3c-tin-*`: low confidence, burst/no queue, dashboard feedback, contradicting evidence, FP tuning, SOAR connector alerts, summary section, timeline), DTM (`2c-dtm-*`, `3c-dtm-leaked-creds-multi`) and SOAR questions (`1a-playbook-approval-exec`, `1a-automate-low-risk-steps`, `1a-hub-*`, `1b-soar-*`) were read; this batch tests other decisions (custom criteria, start delay, FedRAMP, Admin Read audit logs, Gemini Summary widget behaviour, DTM statuses/Add Analysis/severity targets/SOAR integration/shop listing, approval links, Time to respond, entity scope, short-circuit enrichment, Playbook Simulator Simulate mode, gap prioritization). No overlap with `5a-*` (written in parallel).

## Verified on the documentation (fetched 2026-12-01)
- Triage agent page (`secops/triage-investigation-agent`): outputs, custom criteria fields and operators, 5-minute default delay up to 20 minutes, ~60 s / 20 min max, Run Investigation, SIEM data only, not FedRAMP compliant, Admin Read for the Chronicle API with `InvestigationService.TriggerInvestigation`/`GetInvestigation`, thumbs feedback.
- Gemini case summary page: inputs (TIN findings, raw JSON, entities, graph, similar cases), three sections, Case Overview tab, default in layout, no automatic regeneration on enrichment, not for manual or Workdesk request cases, 2 cases/min, 100/hour.
- GTI DTM Alerts guide (statuses, Add Analysis → Escalated + Has Analysis, email notifications) and DTM severity page (High 24 h/7 days, Medium 72 h/21 days, Low 1 month/3 months).
- SOAR: Manage playbook actions (Manual type, Assign To user or role, message in Pending Actions widget, Time to respond, If previous action fails, entities per action), Assign approval links in actions (Approve/Decline placeholders, portable to Slack), Work with the Playbook Simulator (live by default, Simulate mode, test case isolation only inside SecOps, built-in actions can't be simulated, active-playbook warning, Pin Results only after a run, block simulation turned off separately), Content Hub overview, Remote agents overview.

## Doubts
- Mandiant DTM integration page: only the title and description were readable (body beyond the fetched part); `dtm-soar-cases` relies on the description "ingests and manages external threat alerts and leaked credentials" and the course chapter.
- Content Hub overview says Content Hub is a pre-GA feature for the unified platform. Questions avoid making "Content Hub" itself the correct answer (they say "packaged/supported integration"), but the page is used as a reference for 5.2.3 questions; the profile's Preview rule may need a decision for the whole bank (other batches use Content Hub as correct answers).
- Ping action / "Test" of an integration instance (`instance-test-ping`) and building a custom integration in the IDE (`custom-integration-inventory`): standard SOAR behaviour from the course chapter, not seen on a fetched page.
- `tin-audit-admin-read`: the page tells to select Admin Read for the Chronicle API; whether Data Read is also needed for some methods wasn't stated.
- `gemini-summary-handover` distractor "Entity Explorer" and "Case Wall filtered on comments": real SOAR features, names not re-checked this session.
- Conceptual 5.2.x questions (enrichment priorities, gap signals, metrics, prioritization by volume × time) cite the playbook actions or simulator page for lack of a dedicated methodology page.
- `auto-disable-active-breach` assumes the playbook can branch on the ATI priority (rule/rule set of the alert); not verified on a SOAR page.
