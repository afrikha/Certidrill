# QZ-ccna-cyber-53-nist-phases-stakeholders — report

File: `content/ccna-cyber/quizzes/53-nist-phases-stakeholders.yaml`, 10 questions, English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 53-nist-phases-stakeholders` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Coverage

| Pos. | Objective | Type | Diff. | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 5.4.2 | single | 1 | Rogue access point imitating the corporate SSID → impersonation vector |
| 2 | 5.4.1 | single | 1 | Tabletop exercise with a simulated incident → preparation |
| 3 | 5.5.2 | single | 2 | Handlers work in pairs: one does the technical work, one records with timestamps |
| 4 | 5.4.4 | single | 2 | Internal information passed on late → lessons learned question "What information was needed sooner?" |
| 5 | 5.5.1 | single | 2 | Users afraid to report → at least one anonymous reporting mechanism |
| 6 | 5.4.2 | single + exhibit (access log) | 3 | Scan = precursor, successful admin logon from the same address = indicator |
| 7 | 5.4.3 | single + exhibit (case notes) | 3 | No ping/traceroute reply does not prove spoofing; attacker identification must not delay containment |
| 8 | 5.5.4 | multi (2 of 5) | 3 | Post-incident plan: grouping incidents in one lessons learned meeting, correcting a missing procedure step |
| 9 | 5.5.2 | dragdrop | 3 | Stakeholder activities → life-cycle phase (HR and public affairs notifications are detection and analysis) |
| 10 | 5.5.3 | dragdrop | 3 | Stakeholder concerns → the six containment criteria (time/resources vs effectiveness vs duration) |

All eight objectives are tested; positions 6–10 use multi and dragdrop. No question relies on CVSS, ATT&CK, PSI, password length or a version difference.

## Sources

Fetched and read: NIST SP 800-61 Rev. 2 (nvlpubs PDF, sections 2.3.4.1, 2.4.4, 3.1.1, 3.2.1–3.2.7, 3.3.1–3.3.4, 3.4.1–3.4.3, Table 3-5) and NIST SP 800-171 Rev. 2 (section 3.6). Every reference in the quiz is the SP 800-61 Rev. 2 PDF.

The CMMC page `https://dodcio.defense.gov/cmmc/About/` returned HTTP 403 (curl and WebFetch), so the statement that CMMC Level 2 takes its IR practices from SP 800-171 Rev. 2 is unverified by me. No quiz question depends on it.

## Overlap avoided (worth knowing for the chapter's other users)

The mock-exam questions of objective 5.3.1 (`ccnacyber-5a-ih-*`) already test several 5.4.x decisions of this chapter: `5a-ih-handling-order` (checklist order, evidence before containment), `5a-ih-disconnect-trigger` (malware that wipes the disk when its pings fail), `5a-ih-delayed-containment`, `5a-ih-log-facts-only`, `5a-ih-snapshot-first`, `5a-irp-media-poc` (single media point of contact), and `5c-met-incident-count` (number of incidents handled is not a quality measure); `3b-ioc-precursor-indicator` covers the basic precursor/indicator examples. My first draft repeated three of them (the checker flagged the ordering one); I replaced them, so the quiz has no ordering question.

## Doubts and points on the chapter (not edited)

- Chapter section "CMMC and the incident response requirements": the table says 3.6.1 covers "All four" phases. The requirement text lists "preparation, detection, analysis, containment, recovery, and user response activities". It doesn't name eradication or post-incident activity. "All four" is a fair reading but not the wording.
- Chapter stakeholder table: SP 800-61 Rev. 2 (2.4.4) doesn't tie HR's disciplinary role or public affairs' media statements to a phase. The chapter places them in containment, eradication and recovery, which is an interpretation. Question 9 avoids both and tests only what the guide places clearly: notifications (3.2.7, detection and analysis), management policy, budget and staffing (preparation), recovery by IT support, and the owner's subjective assessment (3.4.2).
- Chapter notification list: "US-CERT for federal agencies" is the Rev. 2 wording, and US-CERT is now part of CISA. That's fine as a description of Rev. 2. No question uses it.
- SP 800-61 Rev. 2 notes that its checklist "does not dictate the exact sequence of steps". Mock `5a-ih-handling-order` relies on the checklist order (evidence before containment). It is defensible because the stem names the checklist, but the chapter itself doesn't present the checklist.
