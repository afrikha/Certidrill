# QZ-cbrcor-14-incident-response-metrics — quiz, CBRCOR chapter 14 (2026-12-22)

10 questions: single 5 (01, 02, 03, 04, 06), multi 3 (05, 09, 10), ordering 1 (07), dragdrop 1 (08). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 1.7.1 in 01, 04, 05, 07, 08; 1.8.1 in 02, 03, 06, 09, 10. The correct answer is the longest option in 1 of the 5 single questions (04, by three characters); in 06, all options have the same length.

## Sources read

- NIST SP 800-61 Rev. 2 (3.2.5, 3.2.6, 3.3.1, 3.4.2), SP 800-61 Rev. 3 (RS.MA, RS.AN, RS.MI, RC.RP), SP 800-55 Vol. 1 (2.3, 4.3, 4.4). WebFetch could not summarize these PDFs: the text comes from the files it saved.
- No Cisco page was needed: both objectives are product-neutral.

## Differences from the mock-exam questions of 1.7.1 and 1.8.1

- 07: complete ranking of five tickets with written rules, where a very short recovery is the trap. `wf-queue-one-handler` asks only for the first ticket.
- 05: what to do with an incident that is not recoverable. `wf-recoverability-match` only names the category.
- 08: four cases, one step each. Its phishing case is close in idea to `wf-scope-before-close` (scope still open), with other facts.
- 02: the moment when the time to detect can be calculated. `met-older-trace` asks which values change after a discovery.
- 09: evaluation of one change by incident type. `met-median-outlier` and `met-mttc-hides-slower` test one of the calculations each.
- 10: two changes combined on a chain with a parallel step. `met-dwell-projects` compares gains one by one.

## Choices and doubts

- Rev. 2 is withdrawn. It is cited for what Rev. 3 does not repeat (logbook from the first suspicion, pings and overwritten disk, impact and recoverability categories, time per incident). The stems or explanations that depend on it name the revision.
- No NIST page defines the time to acknowledge or the time to contain. The stem or exhibit gives the two end points each time (03, 06, 09, 10), as the pipeline notes require.
- 04: it doesn't choose between isolation and power-off, which is an unsettled point. The answer is only to verify the process after isolation.
- 07: the priority rules are those of the invented company. The rule "same impact, shortest predictable recovery first" is consistent with Rev. 2 (high impact with low effort is a good candidate for immediate action), but NIST gives no strict ranking.
- 08: the strict order of the five steps is a rule of the company, stated in the stem. Rev. 3 also puts disabling breached accounts under eradication; the case with the API key rests on the attacker's activity still in progress.
- 09 and 10: the arithmetic was checked by script. In 10, all ten pairs were calculated: only one is within 3 hours (2 h 40), the next best takes 3 h 30.
- All timelines, tickets and figures are invented.

## Mock-exam questions

The 51 questions of 1.7.1 and 1.8.1 were read to avoid repetition, not reviewed: stems and beginning of the explanations of the correct answer, without the wrong options and without the exhibits of the workflow questions. No error was noticed in what was read.

## Chapter to complete / correct

No error found in `14-incident-response-metrics`; the intervals of the INC-1187 timeline were recalculated and are right. Additions proposed:

- `14-incident-response-metrics`, section `apply-workflow`, sentence "Two tasks run through every step: recording actions and preserving evidence with its integrity and provenance, and communicating with the people who need to know.": add that recording starts as soon as an incident is suspected (helps question 01). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf (3.2.5)
- `14-incident-response-metrics`, section `contain-decisions`, sentence "Do not assume that isolation ends the damage: Rev. 2 describes a malicious process that destroys data when its regular pings fail.": add "After isolation, check what still runs on the host." (helps question 04; the check is deduced from the warning, not quoted). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf (3.3.1)
- `14-incident-response-metrics`, section `areas-of-improvement`, after "The recommendation is to tune and group the noisy new rules and automate enrichment": add that the gains of two changes don't simply add up when steps run in parallel, so the timeline must be recalculated (helps question 10). This is arithmetic, with no source to cite.
