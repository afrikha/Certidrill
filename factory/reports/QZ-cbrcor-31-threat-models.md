# QZ-cbrcor-31-threat-models — quiz, CBRCOR chapter 31 (2026-12-22)

10 questions: single 6 (01 to 05, 09), multi 2 (07, 10), dragdrop 1 (06), ordering 1 (08). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objective 3.1.1 in all of them. The correct answer is the longest option in 0 of the 6 single questions.

## Sources read

- NIST SP 800-154 (page and full text of the draft: sections 2.1 and 4). SP 800-175B Rev. 1 (page, and section 4.2 of the text). WebFetch could not read the SP 800-175B PDF: the text comes from an extraction of the same file.
- OWASP: Threat Modeling Cheat Sheet, Threat Modeling, Threat Modeling Process (Historical).
- No page of www.cisco.com was needed. No site refused access.

## Differences from the mock-exam questions of 3.1.1

- 01, 02: elements of the diagram and list of assets (not in the bank).
- 03: LINDDUN as the answer. The bank has it only as a wrong option of `tm-abuse-valid-workflow`.
- 04: a false elimination (the function still answers). `tm-mitigation-status` classifies planned or tested controls.
- 05: an incident on a path missing from the model. `tm-change-new-entry` asks which change makes an update necessary.
- 06: the SP 800-154 terms side by side. `tm-vector-parts` splits one vector, `tm-paths-without-controls` asks what completes a threat model.
- 07: threats that remain after a MAC with one shared key.
- 08: vectors to chain, with controls that stop some of them. `tm-tree-remaining-paths` asks for one measure on an attack tree.
- 09: the flows of the model used to find the data that an intruder could change.
- 10: review of a complete model against verified facts.

## Choices and doubts

- 04: "Not mitigated" is the OWASP status "Non mitigated". The chapter gives the three statuses.
- 06: SP 800-154 says that an attack model has one or more vectors, so note t3 alone could also be an attack model with a single vector. Each term is used once and only t4 is a path with several vectors: the matching stays unique.
- 07: the stem says that all the sensors share the key and that the counter is covered by the MAC. The answer follows from these facts. SP 800-175B Rev. 1 (4.2.2) says that the source is not assured when several entities know the key.
- 08: the stem says what opening the false invoice gives to the attacker. No technique is described.
- 09: the conclusion rests on the exhibit (writable scripts run by another account). It is reasoning, not a quoted rule.
- 10: a change to the booking of another customer is classified as Tampering because of its effect, as the chapter teaches.
- All systems, vectors, accounts and figures are invented.

## Mock-exam questions

- No error noticed in the stems, options and keys of the 25 `cbrcor-3a-tm-*` questions on 3.1.1. Their explanations were not reviewed.

## Chapter to complete / correct

No error found in `31-threat-models`; the totals and scores of its table were recalculated and are right. Additions that would help the hard questions:

- Section `attack-vectors`, after "**Attack model**: one scenario and one path, that is, one or more vectors in sequence.": add "In a sequence, the processor of one vector often becomes the source of the next." (question 08; https://csrc.nist.gov/pubs/sp/800/154/ipd, example in 2.1.3)
- Same section, sentence "**Vulnerability**: the weakness it uses.": add "SP 800-154 defines it as a trust assumption, about people, processes or technology, that can be violated." (question 06; same source, 2.1.1)
- Section `stride`, row Tampering, "Signature or MAC, authorization": add after the table "A MAC does not hide the content. If several parties hold the same key, it does not show which of them sent the message." (question 07; https://csrc.nist.gov/pubs/sp/800/175/b/r1/final, 4.2.2)
- Section `controls-analysis`, row "Eliminate": add "Test that the function no longer answers: a hidden button removes nothing." (question 04; https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html, "remove the feature or component")
- Section `keep-alive`, sentence "The diagram says which systems a compromised account could reach, so where to look next.": add "Follow the indirect paths too: a file or script written by one account and run by another." (question 09; reasoning on the diagram, no source to cite)
- Section `four-questions`, sentence "NIST SP 800-154 (a draft of 2016, never finalized)": still true, but the NIST page now carries a planning note of 23 January 2025 that announces the final version. Recheck before publication. (https://csrc.nist.gov/pubs/sp/800/154/ipd)
