# Task C-ssca-7 — role COURSE, certification SSCA (professional)

Read `factory/BRIEF.md`, then `factory/BRIEF-CISCO.md` and `factory/BRIEF-EN-ONLY.md` (they override the Microsoft-specific rules) (rules + role COURSE), `factory/profiles/ssca.md`, `content/ssca/objectives.yaml` and `content/ssca/course/course.yaml` (chapter titles).

Write these chapters, **in English only** (`content/ssca/course/chapters/<id>.en.md`, no `.fr.md`):

- `48-experience-monitoring` — objectives: 4.6.2
- `49-zero-trust-access` — objectives: 4.6.3, 4.6.4
- `51-visibility-tools-telemetry` — objectives: 5.1.1, 5.2.1
- `52-secure-access-dashboards` — objectives: 5.3.1

Every listed objective must appear in the `objectives:` of at least one section marker of its chapter. Check with:
`npx tsx factory/check-cert.ts ssca 48-experience-monitoring 49-zero-trust-access 51-visibility-tools-telemetry 52-secure-access-dashboards`

**English only**: localized fields `{ en: … }` only, no `fr` key, no `.fr.md` file (see `factory/BRIEF-EN-ONLY.md`).

Read `factory/reports/A-ssca.md` first (facts checked, doubts, which chapter owns a shared subject) and the names and versions of `factory/reports/R-cisco-22.md` (quotes marked [WF] or [WS]: check them on the page). SCOR and SISE teach the basics of cloud security, SSE, Duo, certificates and posture (grep `content/{scor,sise}/`): go to the configuration of each function, and do not copy their text or their questions. Secure Access, Duo, Secure Workload, XDR and Splunk are configured in a GUI: describe the steps in prose with option names in bold, without depending on a menu path, a licence name or a product version; show settings, rules, logs and reports as small tables with documented fields only. Defensive content only: no working phishing or exploit material. If a site refuses access, don't work around it: use another accepted source and note it.

Current names and retired products: last bullet of `factory/profiles/ssca.md`. Verify facts on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch (today is 2026-12-22); before writing questions, grep the stems already in `content/ssca/questions/` and test different decisions. Report doubts in `factory/reports/<task id>.md`. **Final answer: ONE line** (count or files, check result, main doubt).
