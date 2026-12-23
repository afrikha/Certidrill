# QZ-wlsi-54-connectors-high-availability — report (2026-12-23)

10 questions: single 7, multi 1, dragdrop 1, ordering 1. Objectives: 5.1.5 (4: questions 1, 3, 7, 10), 5.4.1 (6). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 2 of the 7 `single` questions (question 3: four options of equal length; question 2: by one character).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the full text:

- Connector 3 configuration guide: High Availability, Connector on Cisco Spaces, Catalyst 9800 controllers (not cited)
- Connector 3 command reference, High Availability
- CMX 11.1.1, System Settings; CMX 11.1.0 command reference, High Availability; support note 213664

## Doubts and choices

- The connector guide now has a third mode, cross data center pairing. No question asks how many modes exist, and question 10 places the two machines in one server room and asks for IoT services, which the guide reserves for the VIP-paired mode.
- No question on two connectors that are both `ACTIVE`: the symptom isn't described by Cisco (doubt of C-wlsi-5). Question 2 asks only for the normal states.
- Question 4: the guide says that a manual failover is started from the web page or the command line, without naming the server on which the command is entered when the primary is down. The question doesn't ask for it.
- Question 6: the failover test on the active primary and the warning about `cmxos shutdown` are in the CMX guide. The page gives no sample output for `use-primary`.
- Question 8: that the pair in two subnets has no virtual address is in note 213664. That an application with the address of the primary gets no answer is the consequence, and the address is shown in the exhibit.
- Question 9: the order is the one of note 213664 (written for CMX 10.6). The CMX 11.1.1 page read doesn't describe a restart of both servers.
- An extract of the page on the 9800 seemed to advise against the wireless management interface for the connectivity test, while chapter 54 and the certificate condition use this interface. No question depends on it.

## Chapter to complete / correct

Chapter `54-connectors-high-availability`:

- section `connector-ha`, "Two ways to double the connector": the page describes three modes (already reported by Q-wlsi-5a and Q-wlsi-5b; confirmed). In the table, "After a failure | The virtual address moves": add that the services don't have to be provisioned again. Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m-vip-paired.html
- section `add-controller`, "Use the address of the **wireless management interface**": to reread on the page, see the last doubt above. Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m_ewlc_9800.html
- section `cmx-states`: to complete the replacement of a dead primary with "make a backup on the secondary first, and install the certificates on the new server while it is a primary". Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/managing_cisco_cmx_system_settings.html

No mock-exam question of 5.1.5 or 5.4.1 was found wrong.

## Access and rules

- Every www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
