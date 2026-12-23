# QZ-cbrfir-51-incident-response-playbooks — quiz, CBRFIR chapter 51 (2026-12-22)

10 questions: single 5 (01, 02, 03, 04, 09), multi 3 (05, 07, 10), dragdrop 1 (06), ordering 1 (08). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 5.1.1 (01, 04, 05, 07), 5.2.1 (02, 03, 06, 08, 09, 10). The correct answer is never the only longest option of a single question (tie with one other option in 01).

## Sources read

- NIST SP 800-61 Rev. 2 (2.3, 3.3, 3.4.2) and Rev. 3 (2.3, RS.MA, RS.AN, RS.CO, RS.MI, RC.RP). WebFetch could not summarize these PDFs: the text comes from the files it saved.
- CACAO Security Playbooks 2.0, sections 3.1 and 4.1 to 4.9, through WebFetch extracts (steps, `timeout`, `on_failure`, `workflow_exception`). The rest of the page was not read.
- AWS Well-Architected SEC10-BP03 (framework edition).
- No page of www.cisco.com was needed: the two objectives are not about a product.

## Differences from the mock-exam questions of 5.1.1 and 5.2.1

- 03: complete escalation entry (threshold, recipient, time limit). `p-vague-entries` asks which entries are vague, `p-elevation` tests the vocabulary.
- 04: duration of a containment measure. `g-containment-criteria` recognizes other criteria, `g-clinic-availability` compares delay and availability.
- 05: choice of measures. `g-metrics-meaning` interprets figures. Both say that closed tickets measure activity: this is the nearest pair.
- 07: false declaration of containment (open session, cleared host still used, host never searched).
- 08: the standby server must be corrected and take over before the isolation. `p-phishing-order` is another scenario and another logic.
- 09: path of a failed step that leads to a destructive step. `p-cacao-exception` tests the exception handler alone; here it is the reason of one wrong option.
- 10: faults of the playbook against errors in applying it. Not tested in the bank.

## Choices and doubts

- 06: the list of elements is that of the chapter, which says that NIST prints no mandatory list. Each problem is described so that it points to one element only.
- 09: the step table is a condensed form of a CACAO workflow, not its JSON. Property names and units are those of the specification.
- 04: the condition for removal is deduced from the "duration of the solution" criterion. NIST names the duration only.
- 07: that a password reset leaves a session open is a fact given by the exhibit, not a general statement about a product.
- 08: the rules of the stem make each step depend on the one before. The order is not a NIST sequence.
- No question depends on a point listed as unsettled in `factory/cisco9-pipeline.md`.

## Mock-exam questions

No error found in the stems and keys of the 42 questions of 5.1.1 and 5.2.1. Their explanations were not all checked.

## Chapter to complete / correct

No error found in `51-incident-response-playbooks`. Additions proposed:

- `51-incident-response-playbooks`, section `goals-in-conflict`, table row "Duration of the solution", "Emergency workaround of a few hours, temporary measure of two weeks, or permanent fix": add that the team also writes the condition for removal and who removes the measure (helps question 04). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.MI, note N1)
- `51-incident-response-playbooks`, section `goals`, table row "Limit damage", "Contain before the attacker expands": add that containment covers hosts, accounts and open sessions, and that a host is not cleared by an earlier search if it shows new activity (helps question 07). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.MI-01, RS.AN-08)
- `51-incident-response-playbooks`, section `evaluate-example`, sentence "**Scope.** The search for other hosts comes at the end.": add that a search limited to one file hash misses a variant, so the addresses and signs of persistence are searched too (helps question 10). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.AN-08, recommendation R1)
