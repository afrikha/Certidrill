# Q-gcp-gwa-4b — QUESTIONS gcp-gwa, domain security (4.1.7, 4.2.1–4.2.4, 4.3.1), 2026-12-01

## Result
- 48 files in `content/gcp-gwa/questions/security/`, prefix `gcpgwa-4b-`, English only, status draft: 8 questions for each of 4.1.7, 4.2.1, 4.2.2, 4.2.3, 4.2.4 and 4.3.1.
- Types: single 43, multi 5. Each multi has 5 options and ends with "Choose two.". There is no scoring NOTE because the blueprint scores multi all or nothing. One multi uses the stem "Which two actions…", so it also has "Each correct answer presents part of the solution.". Difficulty: 14 easy, 24 medium, 10 hard. Correct single answers by position: a 11, b 10, c 11, d 11.
- `CERT=gcp-gwa npx tsx factory/validate.ts --prefix gcpgwa-4b-` gives 0 problem(s). `npm run content:validate -- --cert gcp-gwa --prefix gcpgwa-4b-` gives 0 problems and 0 warnings.

## Sources fetched (knowledge.workspace.google.com, 2026-12-01)
- Set session length for Google services
- Sign a user out of a managed Google Account
- About the security investigation tool
- About the audit and investigation tool
- Use the security dashboard
- Get started with the security health page
- Create and manage activity rules
- About the alert center (read only, not cited)
- Manage the Marketplace app allowlist for your organization

Reference titles are the pages' H1 headings, the same convention Q-gcp-gwa-1a used. The full `<title>` adds a suffix, for example "| Security & data protection | Google Workspace Help".

## Overlap checks
I grepped the stems of the 1a/1b/1c, 2b, 3a/3b, 4a, 4c and 5b questions already in the bank.
- Replaced one question that duplicated `gcpgwa-4a-caa-not-session` (web session every 12 hours, answer Google session control).
- Replaced one question that duplicated `gcpgwa-4a-2sv-track-enrollment` (users not enrolled in 2SV, answer the Security user report).
- `gcpgwa-4b-mkt-any-apps` and `gcpgwa-4c-mkt-sales-allowlist-internal` are close but test different decisions. Mine is a diagnosis: the allowlist has no effect on users allowed to install any app. 4c's question designs the install settings. Worth a look at bank review.

## Doubts
- **Log event names**: "User log events" (sign-ins) and "OAuth log events" come from the sidebar of the audit and investigation page, as summarized by the fetch, not from the log pages themselves. "Admin log events", "Drive log events", "SAML log events" and "Groups log events" are the standard names but were not fetched one by one.
- **Investigation tool Gmail actions**: the fetched page lists delete, mark as spam or phishing, and send to inbox. `audit-gmail-actions` treats "add to blocked senders", "create content compliance rule" and "Vault hold" as not available from the tool. That is general knowledge; the page doesn't explicitly exclude them.
- **Dashboard privilege**: the page names the "Security center administrator privilege" and a "Dashboard privilege". The options say "Security Center Dashboard privilege". The exact console label wasn't verified.
- **Admin console session**: the docs say it is "fixed at one hour". `sess-admin-console` reads this as "administrators sign in again at least every hour".
- **Health page Gmail section** (`health-frontline-gmail`): the page lists Gmail settings for Frontline Plus, Enterprise Plus, Education and Enterprise Essentials Plus. I read this as no Gmail section in Frontline Standard. The page also says Frontline Standard gets "a subset".
- **Health page settings not listed** (`health-checked-settings` distractors: Vault retention rules, data regions, context-aware access levels): based on their absence from the fetched list.
- **Activity rules**: "can't add actions for Drive log events" is in the page summary and is used only in an explanation. The page doesn't list severity levels; I didn't use them.
- **API controls "Trusted"** appears only as a distractor (`mkt-allowlist-path`). The API controls page wasn't fetched.
