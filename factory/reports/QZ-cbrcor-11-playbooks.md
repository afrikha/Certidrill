# QZ-cbrcor-11-playbooks — quiz, CBRCOR chapter 11 (2026-12-22)

10 questions: `1.1.1` 3 (01, 04, 06), `1.2.1` 3 (02, 03, 09), `1.3.1` 4 (05, 07, 08, 10). Types: single 6, multi 2 (07, 09), dragdrop 1 (06), ordering 1 (08). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. The correct answer is the longest option in 1 of the 6 single questions (04). `check-quiz.ts`: 0 problem, 0 warning.

## Sources read

- As text extracted from the PDF: CISA/FBI/MS-ISAC DDoS guide (March 2024), CISA response playbooks (2021), NIST SP 800-61 Rev. 3, SP 800-86, SP 800-94.
- Full page: Windows events 4624, 4672, 4732.
- Through a WebFetch answer (extracts): CACAO 2.0 (sections 4.1 to 4.10), RFC 7011, ATT&CK T1491.002, Splunk SOAR (Cloud) playbooks, Apache httpd log files, inode(7).
- `www.cisco.com/site/us/en/learn/topics/security/what-is-soar.html`: 404. Splunk SOAR is cited for question 02.

## Differences from the nearest mock-exam questions

- 01: the owner after the approval; `1a-pb-approval-deputy` asks for the deputy after a delay.
- 03: who made the change; `1a-tl-integrity-web` asks for the tool that detects it.
- 04: definition against execution record; `1a-pb-cacao-timeout` computes a timeout on a similar step.
- 06: choice of a step type; `1a-pb-parallel-wait` and `1a-pb-loop-no-exit` ask about the behavior of one step.
- 07: conclusions that seven events support; `1b-pe-logon-source` asks for the event to search. Both use the Logon ID.
- 08: no ordering question on DDoS in the bank.
- 09: coverage, encryption and retention combined; `1a-tl-data-names` and `1a-tl-inventory-gaps` are the nearest.
- 10: three candidate requests and two time zones; `1b-def-dns-record` asks where to act when the web server is intact.

## Choices and doubts

- 02: no NIST or Cisco page read defines SOAR in one sentence; the stem describes the need.
- 05: "normal" rests on the Microsoft sentence "every logon of SYSTEM (Local System) account triggers this event". The exhibit adds that nothing else happened on the server.
- 07 and 10: condensed exhibits, not raw tool output. The two `stat` times appear with plain labels.
- 08: the four rules in the stem fix the order. It is compatible with the CISA list (identify, activate the plan, notify the provider, gather evidence, mitigation service), which CISA presents as steps to consider, not as a mandatory order.
- 09: flow records and the capture are assumed to see the laptop's address, as the stem gives it and the exhibit places flow records on the core switches.
- No question depends on `on_completion`, on the word "runbook" or on another point listed as unsettled in `factory/cisco9-pipeline.md`.

## Mock-exam questions

No error found in the stems, options and keys of 1.1.1, 1.2.1 and 1.3.1 (explanations not reviewed).

## Chapter to complete / correct

- `11-playbooks`, section `playbook-logic`, table row "`on_success`, `on_failure`, `on_completion` | The next step when this one succeeds, fails, or finishes whatever the result": still wrong. `on_completion` is "The ID of the next step to be processed upon completion of the defined commands"; "whatever the result" is not in the specification (already reported by Q-cbrcor-1a). Source: https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html
- Same section, table row "Step types | `start`, `end`, `action`, …": question 06 needs one line of behavior per type. Add: an `action` step processes its commands in the listed order; `parallel` waits for all its branches; `if-condition` has two outcomes; `switch-condition` compares one variable with several values; `while-condition` repeats while its condition is true. Same source.
- Section `website-defacement`, sentence "that the two facts are linked (compare the file's modification time)": add "after converting both times to the same time zone". Question 10 rests on this. Sources: https://httpd.apache.org/docs/2.4/logs.html (`%t` includes the zone) and https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf (time zone settings)
