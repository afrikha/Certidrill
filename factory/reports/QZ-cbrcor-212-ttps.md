# QZ-cbrcor-212-ttps: quiz of chapter 212 (objective 2.25.1)

10 questions: 6 single (1 to 5, 7), 1 dragdrop (6), 1 ordering (8), 2 multi (9, 10). Difficulty 1, 1, 2, 2, 2, then 3. The correct answer is the longest option in 1 of 6 single questions (02, by one character).
Check: `npx tsx factory/check-quiz.ts cbrcor 212-ttps`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 15 questions `cbrcor-2f-tt-*` were read first, with the closest ones of other objectives. Nearest pairs, with the difference:

- 01 and `tt-levels`: here one sentence that can be mapped is separated from indicators and victims.
- 03 and `tt-evidence-tactic`: the same tool moves twice; the internal copy is Lateral Tool Transfer.
- 05 and `tt-brute-force-level`: here the evidence stops at the tactic, not at the technique.
- 07 and `2f-dr-empty-command-line`: the repair isn't asked; the question is which behavior the existing data can show.
- 08 and `tt-mapping-order`, quiz question `28-10`, clock questions of 3.2 and 3.4: no time is usable; the order comes from the files, the process and the account.
- 09 and `tt-copied-or-executed`: the copy is only one wrong option (f); the decision rests on the order of the events.
- 10 and `tt-exfiltration-channel`, `tt-former-tactic`: here a draft with three right and three wrong rows is reviewed.

Attribution to a group was left out: `cbrcor-2c-ati-cluster-actor` already tests it.

## Sources read

- ATT&CK pages of all the techniques used as a correct answer, tactics TA0042 and TA0010, FAQ, detection strategy DET0455.
- CISA, Best Practices for MITRE ATT&CK Mapping (January 2023): text of the PDF. It supports stopping at the tactic when the details are insufficient, and not assuming a technique. It predates v20.1, so it isn't used for tactic names.
- Microsoft, event 4688: Creator Process Name (version 2, Windows 10), command line empty by default.

## Doubts

- 07: the pages of events 4698 and 5145 answered 404 with WebFetch on 2026-12-22 (also at the new address form of event 4688). The exhibit says that these events are not recorded, and they are not cited. What they contain, mentioned in the explanations of b and c and in the exhibit of 09, was not verified again. Questions already in the repository cite these addresses, for example `cbrcor-3d-ep-two-restarts`, five `cbrfir` questions, two `ccna-cyber` questions and `az802-6a-gpo-hotarea-nodes`: recheck them before publication.
- 06: a scheduled task often serves several goals. The stem asks for the detail given in each finding, and each tactic is used once. For t5, the T1685 page mentions tools prevented from updating.
- 08: the order LSASS then SMB depends on the sentence of the stem on the origin of the credentials: keep it in any rewrite.
- 10, row 1: follows the decision of the pipeline notes (several passwords on one account = Password Guessing).
- 10, row 2: Email Forwarding Rule is only under Collection on the page read; the copies do leave the company, which is the trap.
- `AGENTS.md`, imported by `CLAUDE.md`, does not exist in the repository folder: it could not be read.

## Chapter to complete / correct

Chapter `212-ttps`. No contradiction with the quiz. Proposed changes:

- Section `mapping-process`, sentence "If you know that passwords failed in series, but not how they were chosen, map Brute Force, not Password Spraying.": align with the decision of the pipeline notes, for example "Many accounts with one or two attempts each are consistent with Password Spraying; if the log shows neither the accounts nor the number of attempts, stay at Brute Force." Source: https://attack.mitre.org/techniques/T1110/003/
- Same section, same list item, sentence "If you know only the goal, stop at the tactic.": add "and say that the technique is undetermined; a tactic alone isn't enough to write a detection." Source: https://www.cisa.gov/sites/default/files/2023-01/Best%20Practices%20for%20MITRE%20ATTCK%20Mapping.pdf (steps 2 and 4, tested in question 5)
- Section `using-ttps`, table row "Detect", sentence "For PowerShell: process creation (Sysmon event 1) and PowerShell events 4103 and 4104": confirmed by https://attack.mitre.org/detectionstrategies/DET0455/. Add: "Security event 4688 has an empty command line by default." Source: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688 (tested in question 7)
- Section `close-choices`, sentence "**Scheduled Task** belongs to Execution, Persistence and Privilege Escalation.": confirmed. Add one example for each, and "a task with a copied system name is also Masquerade Task or Service (Stealth)". Sources: https://attack.mitre.org/techniques/T1053/005/ and https://attack.mitre.org/techniques/T1036/004/ (tested in question 6)
- Section `fifteen-tactics`, row "Stealth", "system file name in the wrong folder": name the technique, Masquerading. Source: https://attack.mitre.org/techniques/T1036/005/ (question 10)
