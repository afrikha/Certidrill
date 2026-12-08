# Q-ccna-cyber-5c — questions, CCNA Cybersecurity, domain `policies`

## Result
- 54 questions in `content/ccna-cyber/questions/policies/`, prefix `ccnacyber-5c-`, English only, `status: draft`.
- Per objective: 5.8.2–5.8.5 and 5.9.1–5.9.4: 3 each; 5.10.1: 15; 5.11.1: 15.
- Types: single 39, multi 9 (one "Choose three."), dragdrop 4, ordering 2. Difficulty: 16 easy, 27 medium, 11 hard. Exhibits in 18 questions. Positions of correct single answers: a 9, b 10, c 9, d 11.
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-5c-` → 0 problem(s); `npm run content:validate -- --cert ccna-cyber --prefix ccnacyber-5c-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)
- NIST SP 800-61 Rev. 2 (PDF, text extracted): profiling definition, initial analysis to determine scope, containment strategies and criteria, eradication "identify all affected hosts", §3.4.2 metrics (number of incidents "not necessarily better", time per incident, initial vs final impact assessment, footnote on comparing organizations), phase names.
- NIST SP 800-122 (PDF): linked/linkable, credit-score footnote, impact level factors (context of use example), de-identification.
- CSRC glossary: PII, PHI (exclusions: FERPA records, employment records held as employer), intellectual property, DLP, insider threat, authenticator.
- PCI SSC glossary page: sensitive authentication data (card verification codes, track data, PINs, PIN blocks; "transmitted or processed (but not stored)"), cardholder data.
- Lockheed Martin Cyber Kill Chain page (reachable today) and, for verification only, its two linked PDFs (Intelligence-Driven CND paper: phase definitions, courses of action matrix; "Gaining the Advantage" guide: internal reconnaissance, privilege escalation and lateral movement listed under Actions on Objectives, web shell under Installation, blocked intrusions worth analyzing).
- Cisco Talos blog "Defining a new methodology for modeling and tracking compartmentalized threats" (WebFetch; curl gets a Cloudflare 403): Diamond Model four features, centered approaches/pivoting.
- man7.org: ss(8), ps(1), last(1), who(1), crontab(5), systemctl(1), shadow(5). Microsoft Learn: schtasks query, tasklist, query user, winget list, event 4624 (logon types 3, 5, 10), Service Accounts in Windows Server.

## Doubts and points for review
1. **Diamond Model details from memory.** The paper (apps.dtic.mil) answered 403 and the Talos page only covers the four features and pivoting. Two questions rest on unfetched details: `dm-relay-partner-server` (Type 2 infrastructure = intermediary-controlled, often an earlier victim) and `dm-sociopolitical-axis` (socio-political axis adversary–victim, technology axis capability–infrastructure, result meta-feature). High confidence; both match chapter 56.
2. **Talos reference title**: taken from WebFetch (the HTML title could carry a site suffix that curl could not see).
3. **PCI DSS "even if encrypted"** (`psi-card-codes`): the fetched glossary says SAD is not stored; "not retained after authorization even if encrypted" is PCI DSS v4.0 requirement 3.3.1, not fetched (the standard PDF needs a licence click-through). PCI glossary page title is the site's generic title.
4. **PSI**: no question depends on the expansion. `psi-card-codes` defines the company's PSI category in the stem by its content; the two other 5.9.2 items describe the data (recovery answers, /etc/shadow hashes) and test the response. PSI is never used as a distractor (under the "umbrella" reading it would also be correct).
5. **SOC time metrics**: no standard defines time to respond/contain/control. Calculation items state the definition in the stem (`met-ttd-calc`, `met-contain-last-host`); `met-required-timestamps` uses SP 800-61 Rev. 2's own wording; `met-match-improvements`, `met-order-milestones` and `met-scope-reinfection` follow chapter 56's T0–T4 model (natural order, but they depend on the course's meaning of "time to control").
6. **No ATT&CK, no CVSS** in this batch; SP 800-61 named as Rev. 2 wherever the life cycle matters (`met-containment-phase` explanation mentions Rev. 3 as context).
7. **Command outputs** (`query user`, `last -n 5`, `ps -ef`, `schtasks /query /fo LIST /v`) are short, built from the documented columns/fields; exact column spacing and the `last` kernel string are illustrative, not captured from a live system. `last` trailer line ("wtmp begins …") omitted.
8. **Course note (chapter 56, not my file)**: the Lockheed matrix lists NIDS (detect) and NIPS (deny) against weaponization artifacts, and for delivery: detect = vigilant user, deny = proxy filter, disrupt = in-line AV, degrade = queuing. The chapter says weaponization leaves "nothing on the network" and gives "detected by a sandbox, denied by an email filter" for delivery; harmless but slightly off the paper. No question here depends on those cells (only "patch = deny at exploitation").
