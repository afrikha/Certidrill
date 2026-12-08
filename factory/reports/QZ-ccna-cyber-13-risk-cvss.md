# QZ-ccna-cyber-13-risk-cvss — end-of-chapter quiz, CCNA Cybersecurity, chapter 13-risk-cvss

File: `content/ccna-cyber/quizzes/13-risk-cvss.yaml`, 10 questions `ccnacyber-qz-13-01` to `-10`, English only, all `draft`.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 13-risk-cvss` → 1 quiz file, 0 problem(s), 0 warning(s) (run after writing and again after the candidate reread).

## Plan

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.4.1 | 1 | single | NIST risk = likelihood × adverse impact |
| 2 | 1.4.3 | 1 | single | What a CVE identifier names (vs CVSS score, KEV, exploit) |
| 3 | 1.4.2 | 2 | single | After patching, the threat remains, the vulnerability is gone |
| 4 | 1.4.4 | 2 | single | An exploit for a flaw no asset has creates no risk for current assets |
| 5 | 1.7.1 | 2 | single | Reading Temporal/Environmental values: E:U, RL:O, CR set by the organization, AR:X = Medium |
| 6 | 1.4.1 | 3 | dragdrop | Effect of four changes on likelihood/impact (reuse, one effect unused) |
| 7 | 1.4.1 | 3 | multi (2 of 5) | Risk treatment register: valid acceptance and mitigation vs "eliminated" by insurance, ignored risk, patch recorded as "avoid" |
| 8 | 1.7.1 | 3 | multi (2 of 5) | Scope Changed: single edge firewall affecting downstream servers, URL redirection in browsers; Unchanged: SSH crash, SQLi with shared credentials, PDF reader |
| 9 | 1.7.1 | 3 | dragdrop | Local setuid tool after phishing + SSH: AV:L, PR:L, UI:N, S:U |
| 10 | 1.7.1 | 3 | multi (2 of 5) | "Reasonable final impact": remote password disclosure with no sign-in path → I:N, A:N (7.5, not 9.8) |

Mock-exam questions of 1.4.1–1.4.4 and 1.7.1 (40 files, prefixes `ccnacyber-1b-` and `ccnacyber-1c-`) were read first. None of their decisions is repeated with the same answer: they test RL:O, CR:H, MAV:A, PR:L/PR before attack, AV values, AC:H (race, secret), VM escape, browser sandbox, reflected XSS, severity bands, E:H ceiling, SP 800-30 steps, risk avoidance, threat-driven likelihood, public exploit → likelihood. Q9's PR trap (root obtained ≠ PR:H) overlaps `ccnacyber-1c-cvss-pr-before-attack`, but the item decides four metrics together, with AV:L after a remote SSH sign-in, UI:N and S:U as the new traps.

Settled points applied: every CVSS stem names v3.1; no answer depends on a v3.1/v4.0 difference; no SP 800-61, password length, PSI or ATT&CK content.

## Sources fetched (2026-12-08)

- FIRST CVSS v3.1 Specification Document (AV/AC/PR/UI/Scope definitions, E/RL/RC values, CR/IR/AR with Not Defined = Medium, Modified metrics, vector string rules, weights).
- FIRST CVSS v3.1 User Guide (full text read: 2.1 severity not risk; 3.1 reasonable final impact with the two root-password examples, 7.5 and 7.8; 3.2 C/I vs A; 3.3 document parsers; 3.4 chaining; 3.5 Scope examples).
- NIST SP 800-39 (PDF, text extracted): risk responses; acceptance when within tolerance; avoidance; transfer "reduces neither the likelihood ... nor the consequences".
- CSRC glossary: risk, threat, vulnerability, common vulnerabilities and exposures (CVE).
- www.cve.org/About/Overview: renders with JavaScript only, nothing usable; the CVE definition comes from the CSRC glossary instead.

## Doubts and points for review

1. **Q9 Scope.** The user guide says a flaw that lets a program "running in a lower privilege level" break out to a higher *microprocessor* privilege level is a Scope change. Q9 is a setuid-root user-space tool, so the guide's other example applies (local low-privileged user gaining root on the OS, scored S:U, and chain example A, AV:L/AC:L/PR:L/UI:N/S:U). A reviewer could read the CPU-ring sentence more broadly. The stem keeps it to an OS-level setuid tool for that reason.
2. **Q8 option d (URL redirection → S:C)** relies on the user guide's sentence naming XSS and URL redirection. The chapter only names XSS. Option a (a single firewall with no redundancy) relies on the guide's router/firewall/authentication-manager example. Both go beyond the chapter's three examples, which is acceptable at position 8 but worth a check.
3. **Q10** follows the user guide's section 3.1 example closely (remote disclosure of the admin password, no known path to a login → C:H/I:N/A:N, 7.5). The scenario, the AI-assistant draft and the options are original.
4. **Q6** classifies segmentation (C4) and backups (C3) as lowering impact, and exposure reduction (C2) as lowering likelihood. This follows the chapter's "lower likelihood, impact or both" and the NIST risk definition. No fetched page lists these particular controls by factor.
5. **Chapter remark (not edited).** The chapter's Remediation Level table does not define Workaround. The spec defines RL:W as "an unofficial, non-vendor solution", so a workaround that the vendor publishes (for example "disable the module" in an advisory) does not match that value exactly. No quiz item depends on it, but the chapter could add the definition.
6. The chapter's SLE/ALE formulas still have no fetched source (as `Q-ccna-cyber-1b.md` already notes), so the quiz has no ALE arithmetic.
