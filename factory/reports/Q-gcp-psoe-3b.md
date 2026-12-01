# Q-gcp-psoe-3b — 44 questions, hunting (3.1.6, 3.1.7, 3.2.1, 3.2.2, 3.2.3) (2026-12-01)

## Result
- 44 files in `content/gcp-psoe/questions/hunting/gcppsoe-3b-*.yaml`, English only, `status: draft`.
- Per objective: 3.1.6 = 9, 3.1.7 = 9, 3.2.1 = 9, 3.2.2 = 9, 3.2.3 = 8.
- Types: single 35, multi 9 (5 options, 2 correct, "Choose two."; no scoring NOTE because the blueprint scores multi all-or-nothing).
- Difficulty: 10 easy / 22 medium / 12 hard (23 / 50 / 27 %).
- `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-3b-`: 0 problem(s). `npm run content:validate -- --cert gcp-psoe --prefix gcppsoe-3b-`: 0 problem(s), 0 warning(s).

## Pages fetched (docs.cloud.google.com)
Generate search queries with Gemini; Conduct entity context searches; Explore the security graph using queries (SCC); Toxic combinations and chokepoints overview; Publish data profiles to Security Command Center (SDP); Manage alerts and IOC matches; View IOCs using Applied Threat Intelligence; Applied Threat Intelligence curated detections; Use data tables; Risk Analytics overview; Enable risk-based alerting; Emerging Threats Center overview; Use the Google SecOps MCP server (not used: launch stage not visible).

## Overlap avoided
Checked the existing gcp-psoe stems (1a, 1b, 2a–2c, 3a). Dropped planned questions that repeated a decision already in the bank: chokepoint prioritization (3a), DHCP IP-to-host aliasing (2c), Gemini drafted rule testing (1a), ATI medium non-alerting (1a/2b), IoC matches timing (2c). `gcppsoe-3b-ati-alerting-default` is the inverse case of the ATI medium non-alerting questions (alerting off by default at provisioning), and `gcppsoe-3b-gemini-pane-followups` distinguishes the Gemini pane from the search bar, unlike `gcppsoe-1a-gemini-nl-search`.

## Doubts
- **Objective 3.1.7 vs Preview**: SCC graph search (the "security graph") is still Preview (Pre-GA terms, Premium/Enterprise, organization-level activation only). It is never a correct answer; the 3.1.7 questions test ECG use cases, GA SCC alternatives (Findings filters, SDP `PUBLIC_SENSITIVE_DATA` findings) and graph search limits (project activation, scope, 1,000-row CSV, update lag) as statements or wrong options.
- **Course conflict (chapter 31)**: the course table says entity context `graph.` fields allow "one join" in search; the fetched "Conduct entity context searches" page says you can't join entity context and event queries. No question relies on either; the chapter should be checked.
- **Gemini search bar vs pane**: the doc describes the results summary, suggested actions and follow-up questions only for the Gemini pane; `gemini-pane-followups` relies on that difference.
- **Gemini MCP server**: the launch stage isn't shown on the fetched part of the page, so no question uses it.
- **Reference titles**: built as "<H1> | Google Security Operations | Google Cloud Documentation". The data tables page shows "Use data tables" in search results; the fetched excerpt showed the H1 "Search data tables". "Enable risk-based alerting" vs "Risk-based alerting with entity-only rules" have the same ambiguity. A reviewer should confirm both titles.
- **Not verified on a fetched page (general knowledge, low risk)**: the SCC Vulnerability finding class and Compute Engine instance resource-type filter on the Findings page (`scc-project-activation-cves`); `$risk_score` as the outcome variable that sets a rule's risk score (the overview says only that rule-level scores override the defaults); `target.file.sha256` / `target.process.file.sha256` as the hash fields for file creation and process launch; the claim that a `meta` severity doesn't drive Risk Analytics.
- **IoC matches retention**: the page gives "typically one year" for retroactive matching and "six months" for the data lake. No question uses either figure.
