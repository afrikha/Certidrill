# QZ-dcit-31-fabric-initialization-vsan (2026-12-23)

`content/dcit/quizzes/31-fabric-initialization-vsan.yaml`: 10 questions. `check-quiz.ts dcit 31-fabric-initialization-vsan`: 0 problem, 0 warning.

- Objectives: 3.1.1 five questions (1, 4, 5, 6, 9), 3.1.4 five questions (2, 3, 7, 8, 10). Types: 7 single, 2 multi, 1 dragdrop.
- Right answers of the `single` questions: a 1, b 2, c 2, d 2.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch (extracts, not full text), each fetch alone in its message: MDS 9.x guides, chapters on domain parameters, VSANs, trunking and interfaces (first 100,000 characters of the last one).
- No page refused access, and none showed an instruction addressed to an AI. No sub-agent.

## Doubts

- Exhibits are built by hand from the layouts of the guides and of the chapter, with fictional values. The table of question 3 is a summary, not a command output.
- Question 2: the VSAN guide says that all ports of a suspended VSAN are disabled. That they keep their membership comes from the chapter; the extract read today doesn't contain this sentence.
- Question 6: the guide describes what a switch does with the ID that it receives (static: discarded and interfaces isolated; preferred: accepted). It doesn't show the output of this situation, so the stem says that the principal switch offered another ID.
- Question 9: the guide says that a reconfiguration caused by auto-reconfigure "may affect data traffic". That the engineer doesn't choose the renumbered switch comes from the chapter. The question asks for the work *before* the connection, so it doesn't depend on the sentence of the chapter that is wrong (see below).

## Chapter to complete / correct

- `31-fabric-initialization-vsan`, section `domain-id-failures`, first row of the table ("Change one ID, or enable `fcdomain auto-reconfigure` on **both** switches"), section `worked-case-overlap`, sentence "Enabling auto-reconfigure on both sides would also end the isolation, but you would not choose which switch is renumbered.", and the key point "Domain overlap isolates the link unless auto-reconfigure is enabled on both sides": confirmed, as Q-dcit-3a reports. The option must be enabled on both switches before the connection; enabled later, it doesn't end an isolation that already exists. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/configuring_domain_parameters.html
- Same chapter, section `domain-id-failures`, sentence "`fcdomain restart vsan 10` is nondisruptive: it is enough for a priority change.": the extract of the guide says that a nondisruptive restart is acceptable only when a preferred domain ID becomes a static one. The mock-exam question `dcit-3a-fi-priority-not-running` rests on the sentence of the chapter. To read again in the correction pass; no question of this quiz depends on it (question 4 uses a disruptive restart). Same source.
- Same chapter, section `isolation-reasons`, to align with the 9.x table of reason codes: "Isolation due to the other side of the link E port isolated" (chapter: "domain other side eport isolated"), "Isolation due to VSAN mismatch" (chapter: "port vsan mismatch"). To add: "Isolation due to domain manager disabled" and "Isolation due to domain ID assignment failure". Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interfaces.html
