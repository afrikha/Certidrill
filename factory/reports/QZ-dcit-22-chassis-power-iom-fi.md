# QZ-dcit-22-chassis-power-iom-fi (2026-12-23)

`content/dcit/quizzes/22-chassis-power-iom-fi.yaml`: 10 questions, objectives 2.2.1 (6), 2.4.3 (1), 2.4.4 (3). `check-quiz.ts dcit 22-chassis-power-iom-fi`: 0 problem, 0 warning.

- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Positions 6 to 10: single, multi, dragdrop, ordering, single.
- Right answers of the `single` questions: c, a, d, b, a, c. The right answer is the longest option in 1 of 6 (by one character).
- Decisions: links used after the discovery, roles of the cluster, amber LED of an I/O module, acknowledgement of one I/O module at a time, Grid against N+2, 10G breakout on a 6536, input fault against unit fault, causes of five discovery problems, reuse of the ports of a rack server, pair and release for a new fabric interconnect.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text), one fetch per message, with the slip below: UCS Manager infrastructure guide 6.0, equipment policies (two reads); UCS faults reference 4.3 (whole page, in five parts); UCS troubleshooting guide, I/O modules; Ethernet switching modes white paper.
- intersight.com/help, with Playwright: domain policies, chassis policies, Intersight Managed Mode configuration guide, supported systems, troubleshooting.
- **Rule slip, once:** the fetch of the UCS troubleshooting guide (I/O modules) was sent in the same message as a local command. No effect on the facts.
- No page refused access, and no text read contained an instruction addressed to an AI. No git command, no sub-agent.

## Doubts

- Exhibits are summary tables with fictional values, except the cluster state, copied from the extract of the chapter.
- Question 2: the white paper says that the two fabric interconnects are "completely independent from the perspective of the data plane". The page doesn't use the words primary and subordinate; the link between the two facts is the one of the chapter.
- Question 3: the troubleshooting guide is an old edition (2019). It says that the health LED blinks amber if the kernel can't be booted, and gives "re-seat", then "remove and replace". The stem says that reseating has been done.
- Question 6: the page says that server roles aren't supported on 10G breakout ports. It doesn't say what the user sees, so the stem calls the exhibit a plan and gives no error.
- Question 9: the page gives three steps for this change of cables (unconfigure and deploy, move the cables, configure and deploy). The wait and the chassis profile are added. The troubleshooting page asks to decommission the rack server before the I/O module is connected; the stem says that this is done.
- Question 10: the exhibit doesn't mention the 6652 behind the UCSX-I-9108-100G (doubt of C-dcit-4). The support of the 25G module behind the 6400, 6500 and 6600 Series comes from the table of chapter 22 and, for the 6600, from the supported systems page.
- Not used: behavior after a re-acknowledgement with too few links, older I/O modules with UCS Manager 6.0, valid link counts.

## Chapter to complete / correct

- `22-chassis-power-iom-fi`, section `io-modules`, row "Status **Peer Comm Problem** | The two part numbers differ | Two IOM models in one chassis": this status wasn't found in the extract of the I/O module chapter of the troubleshooting guide, which speaks only of a module that doesn't connect to its peer and says to reseat both. To confirm, or to describe in words. No question uses it. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ts/guide/UCSTroubleshooting/UCSTroubleshooting_chapter_01001.html
- `22-chassis-power-iom-fi`, section `chassis-discovery`, row "New links carry nothing | F0400 ... | Re-acknowledge": name the I/O module, one at a time, as the exam trap below the table does (already noted by Q-dcit-2a). https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_011.html
- `22-chassis-power-iom-fi`, section `fabric-interconnects`, sentence "On a 6536, a port broken out to 10G can't be a server port.": correct; add that its server ports support only 25G, 40G and 100G, and that the 6664 has no breakout ports. https://intersight.com/help/saas/resources/domain_policies
- No mock-exam question of 2.2.1, 2.4.3 or 2.4.4 was found wrong.
