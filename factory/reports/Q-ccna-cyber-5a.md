# Q-ccna-cyber-5a — questions, CCNA Cybersecurity, domain `policies` (5.1.1–5.4.3)

## Result

- 57 standalone questions in `content/ccna-cyber/questions/policies/`, prefix `ccnacyber-5a-`, English only, `status: draft`.
- Per objective: 5.1.1–5.1.5 three each; 5.2.1 fifteen; 5.3.1 fifteen; 5.4.1, 5.4.2, 5.4.3 four each.
- Types: single 41, multi 10, dragdrop 4, ordering 2. Difficulty: 17 easy / 29 medium / 11 hard. 19 questions have a `text` exhibit (log lines, NetFlow, case notes, compliance report, EMM record, scan summaries, sandbox extract, paging log).
- `CERT=ccna-cyber npx tsx factory/validate.ts --prefix ccnacyber-5a-`: 57 files, 0 problem(s). `npm run content:validate -- --cert ccna-cyber --prefix ccnacyber-5a-`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08, once each, text extracted locally)

- NIST SP 800-61 Rev. 2 PDF (nvlpubs): definitions 2.1, policy/plan/procedure elements 2.3.1–2.3.3, outside parties 2.3.4, team and staffing models 2.4.1–2.4.2, personnel 2.4.3, dependencies 2.4.4, services 2.5, preparation 3.1, attack vectors 3.2.1, analysis recommendations 3.2.4, documentation 3.2.5 (footnote 36: facts only, no opinions), prioritization tables 3-2/3-3/3-4 and escalation, notification and out-of-band methods 3.2.7, containment criteria and wipe-on-disconnect example 3.3.1, evidence 3.3.2, attacking host 3.3.3, eradication/recovery and phased approach 3.3.4, checklist Table 3-5.
- NIST SP 800-40 Rev. 4 PDF: risk responses, vulnerability management life cycle, validate/verify/monitor steps, four risk response scenarios, maintenance groups, KEV catalog mention.
- NIST SP 800-128 PDF: CM, CI, baseline configuration, CCB, four SecCM phases.
- NIST SP 800-124 Rev. 2 PDF: EMM/UEM, MAM without enrollment, EMM policy capabilities (rooted/jailbroken, auto-lock), full vs enterprise wipe, native wipe needs power and network, remote wipe unreliable.
- NIST CSWP 29 (CSF 2.0) PDF: ID.AM-01 to ID.AM-08.
- FIRST CVSS v3.1 specification page: severity scale, Base score as intrinsic severity, supplement with environment and other factors.

## Settled rules applied

- Every incident-response question names NIST SP 800-61 Rev. 2; no correct answer depends on a Rev. 2 / Rev. 3 difference. CVSS appears only in `vm-prioritize-kev`, named v3.1; the answer depends on KEV listing and exposure, not on a version difference.
- No ATT&CK content, no PSI, no product commands or invented APIs. Exhibit formats are generic (fictional tools) except real ones: OpenSSH `auth.log` failure lines, RADIUS `Access-Accept`, HTTP status codes.

## Doubts and choices to review

1. **CVSS reference title.** The fetched page's `<title>` is "CVSS v3.1 Specification Document"; existing ccna-cyber questions use the H1 "Common Vulnerability Scoring System v3.1: Specification Document" for the same URL. I used the `<title>`; harmonize if the bank prefers the H1.
2. **`ih-handling-order` (ordering).** SP 800-61 says the Table 3-5 checklist "does not dictate the exact sequence". The stem asks for the checklist order (analysis → evidence → contain → eradicate → recover), which is the guide's numbering.
3. **`ih-strategic-queue` (hard).** Answer relies on the guide's statement that a high-functional-impact, low-effort incident is "an ideal candidate for immediate action" while publicly posted exfiltrated data "may need to be queued for a more strategic-level response". The wrong option "privacy breach always outranks" keeps the word "always" deliberately; a reviewer may judge it a hint.
4. **`patch-restart-pending` (hard).** Assumes that a patch reported "Installed / Restart pending" has not taken effect (SP 800-40 Rev. 4: some patches need a restart to take effect; verification confirms the patch "has taken effect"). The stem states the restart is pending.
5. **`am-discovery-limits` (dragdrop).** The limits of agents, active scans, passive monitoring and cloud APIs are general knowledge (chapter 51 table); CSF 2.0 is cited for the inventory outcomes, not for those limits.
6. **`mdm-wipe-pending`.** The stem says the console uses the phone's native wipe, so the SP 800-124 Rev. 2 statement (native iOS/Android wipe needs the device on and connected; some third-party EMMs can wipe offline) decides the answer.
7. **`ih-event-classes`.** Every incident is also an adverse event; the stem asks for "the most specific term that the facts establish" to keep one answer per target.
8. US-CERT appears only in one wrong-option explanation (`irp-isp-ddos`), as Rev. 2 wording; no answer depends on it.
9. Overlap avoided with existing `ccnacyber-3b-*` questions (precursor/indicator matching, chain-of-custody fields, attacker identification vs containment, asset criticality priority): the 5.4.2 questions test clock synchronization, attack vectors, filtering risk and research workstations instead. 5.4.4 and 5.5.x were left to the other batches; stakeholder mapping is not tested here.
