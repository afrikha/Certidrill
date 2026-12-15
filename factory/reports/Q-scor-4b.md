# Q-scor-4b — SCOR questions, domain sse (4.4.1, 4.5.1), English only

Date: 2026-12-15. 44 standalone questions in `content/scor/questions/sse/`, prefix `scor-4b-`, all `status: draft`.

- Per objective: 4.4.1 = 22 (`scor-4b-dlp-*`, `scor-4b-ai-*`), 4.5.1 = 22 (`scor-4b-inv-*`).
- Types: single 32, multi 7 (one "Choose three"), dragdrop 3, ordering 2. Difficulty: 11 easy / 22 medium / 11 hard.
- Exhibits in 12 questions: Secure Access rule summaries (field names taken from the rule wizard pages), a regex list, Investigate API JSON (risk-score, security/name and categorization layouts as on developer.cisco.com). No command-output exhibit.
- Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-4b-` → 44 files, 0 problem(s); `npm run content:validate -- --cert scor --prefix scor-4b-` → 0 problem(s), 0 warning(s).
- Before writing, the SCOR bank had no DLP or Investigate stems (only 1.x AI and prompt-injection items, which test OWASP, not Secure Access). Q-scor-4a wrote no sse files during this run, so there was nothing to compare with. A possible overlap: `scor-4b-ai-control-match` and `scor-4b-ai-guardrails-chatbot-pii` name the tenant control profile and AI supply chain blocking as wrong options (topic 4.2.1). Neither is the answer of a 4.4.1 question.

## Sources fetched (2026-12-15)

- securitydocs.cisco.com (Secure Access help, HTML at `/docs/csa/olh/<id>.dita`). DLP: 118847, 120078, 120079, 119014, 118846, 120042, 120033, 118736, 119427, 119431, 120039, 120040, 118873, 120075, 120084, 119349, 118993, 161417–161425 (Real Time rule steps), 168772, 168773, 168743. AI: 120077, 118838, 168690–168694, 168697, 169800, 169914, 121180, 118877. Investigate: 160424–160455.
- developer.cisco.com/docs/cloud-security: Get Risk Score for Domain, Get Security Score Information for Domain, Get Domain Status and Categorization, Create Authorization Token, Secure Access API Authentication.

## Pipeline constraints respected

- No answer depends on how many built-in DLP classifications there are (4 or 5), the IPS list order, a dga_score value, or the 40/90 risk-score band boundaries. Risk scores used are 95 and 100 (blocked domains), and no question asks for a band.
- No retired names. Umbrella is never presented as renamed.

## New doubts (no question depends on them)

1. **Proximity distance**: "Best Practices for the Data Loss Protection Policy" says identifiers must match within **10** terms of a proximity word. "Copy and Customize a Data Identifier" says within **20** terms. Chapter 43 states 10. The questions use proximity terms without a number. FIX-course: settle this or remove the number from ch43.
2. **Discovery scan depth**: "Discovery Scan" says files up to 50 MB with only the **first 5 MB** of plain text scanned. "Manage the DLP Policy" says DLP scans the plain text of files up to 50 MB. Chapter 43 gives 50 MB only. No question uses either figure.
3. **SaaS API Delete action**: the step 9 text says Delete is available only for Webex Teams, but its table also ticks Slack. Chapter 43 says "Webex only". `scor-4b-dlp-saas-revoke-access` only says Delete is offered on some messaging platforms and not on OneDrive.
4. **Smart Search input**: "Smart Search Best Practices" accepts a URL. "About Investigate View Types" and "About the Investigate Domain Summary" forbid protocol or URL information. `scor-4b-inv-smart-search-input` offers no URL option.
5. **Sample retention**: the Sample view page says data from the last two years, and the IP Address view says Secure Malware Analytics keeps checksum samples for one year. Not used.
6. **Categorization example**: Cisco's example response pairs `"status":1` (safe) with the security categories Malware and Phishing Attacks. The question uses status -1 with Malware, which matches the documented meanings.
7. **Exhibit values are invented** (indicator scores, security fields, domain names under example.com/.net/.org, 203.0.113.80). `scor-4b-inv-pattern-search-old-domain` uses lookalikes of example.com (exomple.com, exumple.com) as Pattern Search results. They are fictional, but they are not reserved names.
8. The rule-summary exhibits are prose renderings of the Secure Access GUI. They are not a Cisco CLI or report layout.
