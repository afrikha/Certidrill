# Q-scor-6c — questions, SCOR domain `access`, objectives 6.7.1 and 6.8.1 (2026-12-15)

## Result

40 standalone questions in `content/scor/questions/access/`, prefix `scor-6c-`, English only, `status: draft`.

- 6.7.1 (Cisco Duo in zero trust): 20 (`scor-6c-duo-*`); 6.8.1 (Splunk ES and SOAR): 20 (`scor-6c-spl-*`).
- Types: single 29, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 20 medium, 10 hard.
- 10 questions with exhibits: Duo Admin API authentication log excerpts (layout and field values from the example response and enum lists of duo.com/docs/adminapi), SPL searches (stats/where on CIM DNS fields, the documented `sendalert risk` example), SOAR artifact and container JSON excerpts (schema layout of the SOAR "Understanding artifacts/containers" pages).
- Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-6c-` → 40 files, 0 problem(s); `npm run content:validate -- --cert scor --prefix scor-6c-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

duo.com/docs: policy, risk-based-auth, trusted-endpoints, device-health, sso, trust-monitor, identity-security, adminapi, administration-settings. help.splunk.com: ES 8 glossary, detections (8.5), risk scoring (8.6), risk modifiers (8.5), RBA user guide (8.2), Mission Control overview, automation with actions and playbooks, response plans, adaptive response actions (8.6), UEBA overview, get started (8.8); SOAR (Cloud): about, apps and assets, containers, artifacts, playbook list, playbook blocks, playbooks intro; CIM Network Resolution (DNS) 6.1; `stats` reference. www.cisco.com: Cisco Security Cloud App for Splunk User Guide, "Configure Cisco Products" chapter.

## Doubts and decisions

- **Trust Monitor**: taught only as removed (Admin Panel, July 2026; API end of support January 31, 2027) and replaced by Cisco Identity Intelligence (pipeline FIX note). It is never an option presented as current.
- **ES 8 detection outputs**: the 8.5 detections page says both "a single detection cannot create both findings and intermediate findings" and "8.1.0 and higher event-based detections can generate both". No question depends on whether one detection can output both.
- **Dispositions**: Mission Control lists True positive, Benign positive, False positive, Undetermined but does not define them; `scor-6c-spl-disposition-pentest` uses the usual meaning (authorized real activity = benign positive).
- **`sendalert risk`**: the risk-modifiers page shows the example but does not say in so many words that the result is written to the risk index; the explanation relies on the RBA page (the risk analysis adaptive response action writes intermediate findings to the risk index).
- **Fraud report effects** (`scor-6c-duo-fraud-report-effects`): the policy page (remembered-device session revoked on a fraud report) and the RBA page (User marked fraud triggers step-up) support the two answers. The default "muted push" (Duo Mobile hides pushes for 20 minutes after a fraud report, Global Settings page) is a third effect; it is not among the options.
- **Duo reason values**: only reasons whose meaning the Admin API page states were used (location_restricted, anonymous_ip, denied_network, platform_restricted, user_marked_fraud, user_approved, trusted_endpoints_bypassed_by_network_exception, endpoint_is_not_trusted). The health-check denial reason (endpoint_is_not_healthy vs health_requirements_not_met, both undocumented) is left out of the exhibit.
- **Reference titles**: Duo titles written with the " | Cisco Duo" suffix of the current page titles (Q-scor-1b used the title without it, Q-scor-6a with it). help.splunk.com titles are the page heading, without the " | Splunk Cloud Platform… (last updated…)" suffix of the HTML title, as the existing SCOR questions do.
- **Overlap**: 6.6.1 (Q-scor-6b) also covers SIEM/SOAR/XDR; the 6.8.1 questions test Splunk ES and SOAR mechanics (RBA, finding types, playbooks, assets, approvals, prompts, Security Cloud App inputs) rather than the SIEM-vs-SOAR-vs-XDR choice. `scor-6c-spl-csc-xdr-promote` touches XDR only through the Splunk app's input setting. `scor-6a-compliance-source-match` (6.2.1) also maps a requirement to Duo Desktop health checks, as one item among five in `scor-6c-duo-feature-match`.
- "Adaptive Access policies" (topic 6.7) is covered through Duo policy precedence and settings plus Risk-Based Authentication, as in chapter 61; Duo does not define it as a separate feature.
