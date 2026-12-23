# QZ-cbrcor-22-images-posture-control-gaps — quiz, CBRCOR chapter 22 (2026-12-22)

10 questions: single 6 (01 to 06), dragdrop 1 (07), multi 2 (08 choose two, 10 choose three), ordering 1 (09). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 2.2.1 in 01, 04, 08; 2.3.1 in 02, 05, 06, 09; 2.4.1 in 03, 07, 10. The correct answer is the longest option in 1 of the 6 single questions (06, tied with two other options). `check-quiz`: 0 problem, 0 warning.

## Sources read

- PDF texts saved by WebFetch, relevant sections only: SP 800-115 (4.3, appendix C), SP 800-123 (4.2.1), SP 800-128 (3.4, monitoring and reconciliation of changes), SP 800-40 Rev. 3 (4.1.1, 4.1.2).
- Pages: Cisco "Configure ASA VPN Posture with ISE", AWS "How an instance refresh works in an Auto Scaling group", CISA "#StopRansomware Guide", OWASP Top 10:2025 A01.
- SP 800-53 Rev. 5 and SP 800-53A Rev. 5: only the csrc.nist.gov pages were opened for this quiz, not the text of the controls.

## Differences from the mock-exam questions

- 01: servers already running after a new image. `im-deprecated-still-used` is about new launches.
- 05: laptops that are rarely on the scanned network; the scan has valid credentials. `po-no-credentials` is a failed sign-in.
- 06: complete and valid results that don't cover the logic of a custom application.
- 07: four cases, one gap type each. The bank tests single cases (`ga-agent-coverage`, `ga-alerts-no-reader`).
- 08: reconciliation of the differences between a server and its image. No drift question in the bank.
- 09: full ranking with rating rules. Its excluded finding is a removed package, not a backported fix (`po-backported-fix`).
- 10: smallest set of changes that covers four attack paths. Its jump server with a second factor is the same control as in `ga-compensating-mfa`, for another decision.

## Doubts

- 02: the Cisco page describes limited access for a noncompliant station and remediation actions. The words "remediation servers only" come from the chapter and are not quoted from that page.
- 05: the clearest text on agents for laptops away from the network is SP 800-40 Rev. 3 (4.1.1, 4.1.2), which is withdrawn. It isn't cited. SP 800-115, which is cited, supports only the limit of the network scan (active systems only).
- 07: the four questions are the method of the chapter, not of a standard. The exhibit gives them, so no outside vocabulary is needed.
- 09: the rating rules are those of the invented company. SP 800-115 only says that the assessor must rate the risk and not simply accept the level given by the scanner.
- 10: the unique answer was checked by reasoning on each path: b is the only change that stops path 2, d the only one for path 3, f the only one for path 4.
- All companies, versions, change numbers and findings are invented.

## Mock-exam questions

The 35 questions of 2.2.1, 2.3.1 and 2.4.1 were read to avoid repetition, not reviewed for accuracy. No error was noticed.

## Chapter to complete / correct

No wrong sentence found by this quiz in `22-images-posture-control-gaps`. (The remark of `Q-cbrcor-2a` on the 91% score is still to be applied.) Additions proposed:

- Section `golden-image`, sentence "What an image does **not** do: it does not patch machines that are already running, does not replace network controls or monitoring, and does not stay secure alone.": add that a restart doesn't apply a new image; the machines are replaced in batches or patched in place (question 01). Source for the replacement: https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-overview.html
- Section `golden-image`, table row "Easier detection of drift | Any difference from the image is a question to ask": add that each difference is compared with the approved changes, that host name and agent identity are expected differences, and that an approved patch absent from the image means the image must be updated (question 08). Source: https://csrc.nist.gov/pubs/sp/800/128/upd1/final (3.4)
- Section `posture-process`, table row "Configuration compliance check | Differences from a baseline | Vulnerabilities in custom code, business logic": add that a vulnerability scan has the same limit and that a custom application needs its own security test (question 06). Source: https://csrc.nist.gov/pubs/sp/800/115/final (4.3, appendix C)
- Section `posture-process`, step "6. Rate the risk": add that a planned control lowers the risk only after a test, and that the level given by the scanner isn't the risk for the organization (question 09). Source for the second point: https://csrc.nist.gov/pubs/sp/800/115/final (4.3); the first is a deduction.
- Section `control-gaps`, after "reading it as a **path** shows the real problem": add that one change at a point shared by several paths can be worth more than one at the entry of a single path (question 10). Deduction, no source.
