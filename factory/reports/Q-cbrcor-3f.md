# Q-cbrcor-3f: questions, CBRCOR domain `processes` (2026-12-22)

61 questions, prefix `cbrcor-3f-`: 3.9.1 = 28 (`mit-`), 3.10.1 = 33 (`tri-`). Types: single 45, multi 10, dragdrop 4, ordering 2. Difficulty: 16 easy, 30 medium, 15 hard. Exhibits in 32: the topic (vulnerability lists, vectors, rules) needs more than a third. Correct letters of the single questions: a 12, b 11, c 12, d 10. The correct answer is the longest option in 11 of 45 single questions, by a few characters, and tied for the longest in 11 more (often one-word options of the same length). Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-3f-` gives 0 problem; `content:validate` gives no warning.

## Sources read

- FIRST: CVSS v4.0 specification, user guide and FAQ; CVSS v3.1 specification; EPSS FAQ and "Using EPSS" (mostly through extracts returned by the tool).
- CISA: KEV catalog, SSVC page, SSVC guide (PDF text, tables 1 to 9 read in full), BOD 26-04.
- NIST SP 800-40 Rev. 4: PDF text of section 2, 3.3, 3.4 and 3.5 read; the landing page is cited.
- OWASP cheat sheets (dependencies, virtual patching, secrets, authorization, SQL injection, TLS, sessions) and OWASP Top 10:2025 A02, read through extracts returned by the tool.
- No page of www.cisco.com was needed. The CISA page on VEX has no detail on the statuses: no question uses VEX. The NVD page on CVSS returned no text: not cited.

## Checked by calculation

- Every CVSS v4.0 score that goes with a full vector was computed with the Python package `cvss` (9.3, 9.2, 8.9, 8.7, 8.4, 7.9, 6.9). The scores of worksheets without a vector are invented.
- Dates of `tri-first-due-date` and sums of `tri-expected-exploitations` were recalculated.

## Choices and doubts

- `tri-threshold-for-capacity`: the percentages are invented company data, not the performance of EPSS.
- `tri-ssvc-new-exploitation` uses four rows of table 9 of the CISA guide (November 2022). The BOD 26-04 deadlines are not tested.
- `tri-attacked-value`: `E:A` also covers a tool that simplifies the attack, and failed attacks. This rests on the specification.
- `mit-ipv6-path-open`: the end of the `nc` timeout message is shortened. This output was not run.
- `mit-update-in-audit-mode`: product, update number and setting are invented; the principle (a change of configuration can be necessary for a patch to take effect) is in SP 800-40 Rev. 4, 2.3.2.
- `mit-sessions-survive-patch`: that a patch doesn't end stolen sessions is a deduction from the OWASP pages; the stem gives the facts that decide.
- Tables of findings, WAF and IPS states are composed for the questions, not the output of a product.
- Close to other batches, with a different decision: `cbrcor-2c-dso-key-in-history` (revoke first; `mit-token-after-revocation` starts after the revocation), `cbrcor-2b-pat-already-exploited` (search after the patch; `tri-finding-is-incident` has evidence on the asset), `cbrcor-1c-three-linked-findings` (rate one scenario; `tri-break-the-chain` chooses the link to cut), `cbrcor-1c-medium-score-treated-first` and `cbrcor-2b-pat-exposed-kev-first` (one priority; `tri-two-can-wait` chooses what waits).

## Chapter to complete / correct

No contradiction found with chapter 39. Points tested, or worth adding, that are missing or incomplete in `39-vulnerability-mitigation-triage`:

- Section `read-cvss`, table row "Exploit Maturity: Attacked (A), Proof-of-Concept (P), Unreported (U)": add "Attacked covers attempted or successful attacks, and also a tool that simplifies the attack, such as an exploit kit." (https://www.first.org/cvss/v4.0/specification-document; `tri-attacked-value`)
- Section `read-cvss`, after "Use it for a control that you have **verified**, not for an old diagram.": add "The base score of a library assumes a reasonable worst case: evaluate it again for each application that includes it." (https://www.first.org/cvss/v4.0/user-guide; `tri-library-code-used`)
- Section `other-signals`, after "Never multiply EPSS by CVSS: a probability times a rank has no meaning.": add "The sum of the EPSS scores of a group gives the expected number of exploited vulnerabilities: 400 flaws at 0.01 count for 4, two flaws at 0.90 for 1.8." (https://www.first.org/epss/using-epss; `tri-expected-exploitations`)
- Section `other-signals`, "Its catalog also shows...": add before it "EPSS and KEV cover only vulnerabilities with a CVE identifier: a factory password on a public console appears in neither." (https://www.first.org/epss/faq; `tri-finding-without-cve`)
- Section `other-signals`, SSVC table: add the timelines "Track and Track\*: standard timelines; Attend: sooner than standard; Act: as soon as possible". (https://www.cisa.gov/stakeholder-specific-vulnerability-categorization-ssvc; `tri-ssvc-attend-meaning`)
- Section `general-mitigations`, row "Virtual patch (IPS or WAF rule that blocks)": add "Start in log-only mode, then block; prefer a rule that describes valid input; make sure that all traffic passes through the filter." (https://cheatsheetseries.owasp.org/cheatsheets/Virtual_Patching_Cheat_Sheet.html; `mit-rule-log-only`, `mit-accept-known-formats`, `mit-waf-not-on-path`)
- Section `general-mitigations`, row "Weak protocol or cipher", "Limit it to the clients that need it": add "on a separate endpoint without sensitive data". (https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Security_Cheat_Sheet.html; `mit-old-scanners-tls`)
- Section `verify-close`, "The patch is installed **and** active (service or system restarted)": add "or configuration changed, if the vendor requires it. After a flaw that exposes sessions or secrets, end the sessions and replace the secrets too." (https://csrc.nist.gov/pubs/sp/800/40/r4/final, https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html; `mit-update-in-audit-mode`, `mit-sessions-survive-patch`)
- Section `verify-close`, "For a control, test that the blocked access is really blocked.": add "over IPv4 and IPv6". (deduction; `mit-ipv6-path-open`)
