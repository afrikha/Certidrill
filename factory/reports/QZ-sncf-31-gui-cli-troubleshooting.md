# QZ-sncf-31-gui-cli-troubleshooting — end-of-chapter quiz, SNCF, chapter `31-gui-cli-troubleshooting`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/31-gui-cli-troubleshooting.yaml`, objective 3.1.1, all `status: draft`. Types: 4 single, 3 multi, 1 dragdrop, 2 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | Task of Snort, not of Lina |
| 2 | single | 1 | Validation error vs warnings before a deployment |
| 3 | single | 2 | Quotation marks in an output filter |
| 4 | ordering | 2 | From expert mode to the privileged diagnostic CLI |
| 5 | single | 2 | File policy absent from `show running-config` |
| 6 | multi | 3 | Two readings of `show asp drop` with the NAT rules |
| 7 | dragdrop | 3 | Results of temporary tests, responsible component |
| 8 | ordering | 3 | Permanent repair from the deployment history, without rollback |
| 9 | multi | 3 | What is still true on the device when the management connection is down |
| 10 | multi | 3 | Port Block rule below an application rule: effect of the move on Lina and Snort |

Check: `npx tsx factory/check-quiz.ts sncf 31-gui-cli-troubleshooting`: 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

Command reference: CLI use, sa–show a (first 100,000 characters), show p–show r. Device guide 10.x: deployment (last 7,000 characters not read). Tech notes 212321, 214572, 214576, 214577, 215540, 116388, 222464. WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Q10**: no page read describes an application rule above a port-only Block rule in Lina. Deduced from three facts: the application rule is a permit entry in Lina (212321), the session waits for the application (214577, with a Trust rule), and Lina uses the first matching entry. To confirm on a device if possible.
2. **Q9**: no Cisco page read says that a device goes on forwarding traffic when the management connection is lost (215540 and 222464 are silent). The question does not depend on it: the last hit time in the exhibit proves it. 222464 confirms that connection events and policy deployments stop. That the health monitor then shows only old values is deduced.
3. **Q6**: tech note 116388 is about ASA and does not name VPN exemption. It covers the reverse path check and a broad rule listed before a specific one; the application to the exemption is deduced. The exhibits are summaries, not raw output.
4. **Q7**: that a Trust rule does not avoid Security Intelligence is taken from 212321 (with Security Intelligence enabled, Trust is a permit entry in Lina). The certificate symptom of decryption is general knowledge, not read on a page here.
5. **Q3, Q9**: line formats of `show access-list` and `show rule hits` as in 212321, the command reference and the mock-exam questions, with invented values.

## Mock-exam questions

No factual error found in the 34 questions of objective 3.1.1. Page title only: 3 bank questions name tech note 212321 "Clarify the Firepower Threat Defense Access Control Policy Rule Actions", 21 name it "Clarify FTD Access Control Policy Rule Actions", which is the title WebFetch reported.

## Chapter to complete / correct

Chapter `31-gui-cli-troubleshooting` (`content/sncf/course/chapters/31-gui-cli-troubleshooting.en.md`).

CLI = https://www.cisco.com/c/en/us/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense/using_the_FTD_CLI.html
DEP = https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/get-started-deployment.html
SPR = https://www.cisco.com/c/en/us/td/docs/security/firepower/command_ref/b_Command_Reference_for_Firepower_Threat_Defense/s_7.html
RUL = https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/212321-clarify-the-firepower-threat-defense-acc.html
ACP = https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/214577-firepower-data-path-troubleshooting-phas.html

1. **To correct**, section `cli-modes`, sentence "The prompt `firepower#` looks like an ASA, but you cannot configure policies, NAT or routes from it: configuration comes from the manager.", and section `key-points`, "No policy configuration at the CLI.": since version 7.7, `configure recovery-config` opens a recovery mode from this prompt for selected configuration changes. Source: CLI. No question depends on it; Q5 and Q8 concern access control policy and a permanent correction.
2. **To correct**, section `cli-commands`, sentence "If `acl-drop` does not increase but the blocked packets in `show snort statistics` do, the block comes from Snort: go to the events, then to the engine debug.": already reported by Q-sncf-3a; not tested here.
3. **To complete**, section `lina-snort`, table row "| Access control **Block** with network and port conditions only | Drops the first packet | Never sees it |": true only when no rule with an application or URL condition placed above can match the same connection (tested in Q10, see doubt 1). Sources: RUL, ACP.
4. **To complete**, section `lina-snort`, table row "| **Trust** | Permits | Little or no inspection |": with Security Intelligence enabled, the Trust rule is a permit entry and the first packets are still checked; without it, Lina has a trust entry and Snort sees nothing (tested in Q7). Source: RUL.
5. **To complete**, section `gui-tools`, table row "| Deployment history | See who deployed what and when, open the **transcript** of a failed job, compare versions, roll back |": the list covers the last 30 days. Source: DEP.
6. **To complete**, section `cli-modes`, sentence "`show running-config` displays what the manager deployed to the data plane; it does not contain intrusion or file policies.": name `show access-control-config` as the command that lists them (tested in Q5). Source: SPR.
7. **To check**, section `cli-modes`, sentence "Do not run it **during a deployment**: Cisco warns that it can make the deployment fail.": the CLI page gives this warning for long-running commands such as a very long ping, and SPR does not give it. The mock-exam question `sncf-3a-deployment-fails-monitoring-script` cites DEP for it; the answers obtained here did not mention it, but they are not the full page. Sources: CLI, DEP.
8. **To check**, section `management-connection`, sentence "When it fails, the device goes on forwarding traffic with its last deployed policy, but you cannot deploy to it and its events do not arrive.": the first part has no source among the pages read (see doubt 2).
