# Q-cism-4c — questions, CISM, domain `incident` (2026-12-28)

## Result
- 45 `single` questions in `content/cism/questions/incident/cism-4c-*.yaml`, English only, draft: 9 each for 4.3.1, 4.3.2, 4.3.3, 4.3.4 and 4.3.5.
- Difficulty (my estimate): 9 easy, 23 medium, 13 hard (20 / 51 / 29 %). Right answers: a 11, b 11, c 12, d 11. The right answer is the longest option in about a third of the questions, by a few characters.
- `validate.ts --prefix cism-4c-`: 45 files, 0 problem. `dups.py cism 0.6 40`: 0 close pair with the 600 questions present, batches 4a, 4b and 4d included.
- I also read the stems of 4a, 4b, 4d and of the insider, supplier and cloud questions of 3c. Five first drafts tested the same decision as 3a, 3c or 4a and were replaced.

## Sources
- Extracts read, by search in the text, not whole documents: SP 800-61 Rev. 3 (Respond, Recover, DE.AE), 800-86 (ch. 3), 800-184 (ch. 2), 800-34 Rev. 1 (ch. 4), 800-122 (ch. 5), 800-161 Rev. 1 (IR-4), 800-53 Rev. 5 (IR-4, PM-12, PS-4), IR 8374 Rev. 1. NCSC: incident processes, technical response, ransom payment, malware, insiders, and the new pages on disruptive attacks (July to October 2026).
- NIST references point to the csrc.nist.gov page of the publication, not to the paragraph.
- isaca.org and the refused hosts were not opened. No access was refused. One NCSC address that I guessed answered 404 and isn't used.

## Professional judgement, for the human reviewer
The principle has a source; the choice for the case is our reasoning.
- `isolated-but-deleting`: switch off and lose the memory. The NCSC page says that disconnection may not stop activity already under way, and that a shutdown may stop it but lose evidence. It gives no rule for choosing.
- `patient-attacker`: observe within limits, then close all accesses together. SP 800-61 Rev. 3 asks for a discussion with the legal department; the management decision and the time limit are ours.
- `access-and-interview`: SP 800-53 PS-4 says that access may be disabled before the person is notified. Removing it when the interview begins follows from the facts of the stem.
- `alarms-stay-on`: the narrowest effective containment, from the general advice not to overreact and to consider the effect on operations.
- `lost-encrypted-laptop`: SP 800-122 lists the controls that protected the lost data among the facts to collect; the emphasis on the key is ours. No legal exemption for encrypted data is stated.
- `salaries-wrong-recipient`: asking the recipient to delete the file is common practice, no page states it.
- `custody-for-every-case`: SP 800-61 Rev. 3 says that formal evidence handling may not be needed for every incident; the criteria belong to the organization.

## Doubts
- SP 800-122 (2010), 800-86 (2006), 800-184 (2016) and 800-34 Rev. 1 are old. Only lasting principles were used, and no US deadline or federal duty appears in a question.
- `supplier-with-remote-access` is near `cism-3c-supplier-announces-intrusion` (same situation, other decision: access against exposure).
- `lost-encrypted-laptop` and `cism-4d-encrypted-laptop-no-notice` follow each other: facts before the decision, then the record of the decision.
- No EU article, legal deadline, product or clause number is used. All organizations and figures are invented.

## Deviations
None.
