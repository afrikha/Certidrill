# QZ-dcit-33-npv-npiv-fcid (2026-12-23)

`content/dcit/quizzes/33-npv-npiv-fcid.yaml`: 10 questions. `check-quiz.ts dcit 33-npv-npiv-fcid`: 0 problem, 0 warning.

- Objectives: 3.1.3 six questions (1, 3, 5, 6, 8, 10), 3.2.1 four questions (2, 4, 7, 9). Types: 7 single, 2 multi, 1 dragdrop.
- Right answers of the `single` questions: a 2, b 2, c 1, d 2. The right answer is never longer than all the others (question 4 has four values of the same length).

## Sources read on 2026-12-23

- www.cisco.com with WebFetch (extracts, not full text), each fetch alone in its message: MDS 9.x guides, chapters on NPV, FLOGI and name server, and domain parameters; note 217690 on trunks and port channels (read, not cited).
- No page refused access, and none showed an instruction addressed to an AI. No sub-agent.

## Doubts

- **NPV state strings**: as the pipeline notes ask, no question prints the strings of the SAN-OS 3.x guide. The 9.x NPV chapter shows only the state "Up". Questions 6 and 8 describe the states in words ("waits for an external interface", "still waits for its FLOGI"), and the exhibit of question 6 is a summary table, not a command output.
- Exhibits are built by hand from documented layouts, with fictional values. The columns of `show npv flogi-table` are shortened in question 9 (no node name).
- Question 1: the `show feature` line with "disabled" isn't printed by any page read, so the stem says it in prose. In question 10, it is in the exhibit, with the layout of the enabled state.
- Question 3: the guide recommends F port channels between NPV and NPIV switches and says that the devices of a failed uplink are logged out. That the login survives the loss of one member comes from the chapter.
- Question 9: the two cores are in the same fabric. The guide doesn't describe this case step by step. The answer follows from two documented facts: the logins are redistributed over the remaining uplinks, and the FCID comes from the core.
- Question 10: the need for the same FCIDs is a requirement of the stem.

## Chapter to complete / correct

- `33-npv-npiv-fcid`, section `np-uplink-failures`: the state strings of the table remain confirmed only by the SAN-OS 3.x guide. The 9.x NPV chapter, read again today, doesn't print them. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html
- Same chapter, section `server-side-failures`, row "Servers log out when a new uplink is added", to add: Cisco recommends to enable the disruptive load balancing once and then to disable it. Same source.
- Same chapter, section `npiv-logins`, table: add that with `no fcns reject-duplicate-pwwn` the first login stays visible in the FLOGI database of its switch, although its name server entry is deleted, and that a duplicate on the same switch is accepted (already reported by Q-dcit-3b). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/managing_flogi.html
