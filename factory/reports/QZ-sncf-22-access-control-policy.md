# QZ-sncf-22-access-control-policy — end-of-chapter quiz, SNCF, chapter `22-access-control-policy`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/22-access-control-policy.yaml`, objective 2.2.1, all `status: draft`. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering.

| Position | Type | Difficulty | What is tested |
| --- | --- | --- | --- |
| 1 | single | 1 | Conditions that a prefilter rule can use |
| 2 | single | 1 | Why a Block rule logs only the beginning of a connection |
| 3 | single | 2 | All conditions must match, first match wins |
| 4 | single | 2 | Decrypt - Known Key for an inbound server |
| 5 | single | 2 | Rezoned tunnel: security zone conditions no longer match |
| 6 | single | 3 | Early packets in a deployment without intrusion inspection: No Rules Active |
| 7 | dragdrop | 3 | Rule or default action that decides, with policy inheritance |
| 8 | multi | 3 | Monitor rule with an application condition, two ways to block the first packet |
| 9 | ordering | 3 | Order of five rules derived from five requirements |
| 10 | multi | 3 | Prefilter, Security Intelligence, decryption, rules and default action combined |

Check: `npx tsx factory/check-quiz.ts sncf 22-access-control-policy`: 0 problem(s), 0 warning(s).

## Sources

- WebFetch, 2026-12-22, one `www.cisco.com` call per message, no refusal. 10.x device guide: Access Control Rules, Access Control Policies, Prefilter Policies, Advanced Settings for Access Control, Intrusion Prevention, Security Intelligence, Traffic Decryption Overview. 10.x administration guide: Connection Logging. Snort 3 guide: Inspection of packets that pass before traffic is identified, and its parent page.
- WebFetch returns a summary with short quotes and only the first 100,000 characters of a page. Exact wording was checked in the full-text copies of five of these pages (access rules, access policies, prefilter, Security Intelligence, decryption overview) that an earlier task downloaded on 2026-12-15 (scratchpad `QZ-scor-25/txt`).

## Doubts

1. **Q8**: that a normal handshake triggers no intrusion rule is reasoning, not a Cisco sentence.
2. **Q9**: the order is derived from first match, the Monitor action and the early-packet behavior. Cisco does not publish this example.
3. **Q10**: the outcomes combine documented rules; no Cisco page shows the scenario as a whole.
4. **Close to the bank, with another decision**: Q6 and `sncf-2a-acp-pending-packets` use the same advanced setting (the bank asks which policy inspects, Q6 asks how to stop the events). One of the five connections of Q7 uses the parent's Mandatory section, like `sncf-2a-acp-parent-mandatory`. Q9 is driven by requirements, `sncf-2a-acp-rule-order` by performance.
5. The exhibits are tables in our own layout, not screens or CLI output.

## Pipeline note that can be settled

`factory/cisco8-pipeline.md` lists "Fastpath and Trust skip discovery" as unconfirmed. Two 10.x pages say it: Prefilter Policies (discovery is in the list of what Fastpath bypasses; Trust is exempt from intrusion inspection and discovery) and Access Control Rules (Trust passes traffic without deep inspection or network discovery). The quiz does not depend on it.

## Mock-exam questions

No error found in the 22 `sncf-2a-acp-*` questions.

## Chapter to complete / correct

Chapter `22-access-control-policy` (`content/sncf/course/chapters/22-access-control-policy.en.md`).

1. **To complete**, section `early-packets`, sentence "A Block rule on an application lets the TCP handshake complete.": the guide gives an exception. If the rule uses the application default ports, it can be enforced without letting the first packets pass. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-rules.html
2. **To complete**, section `inspection-logging`, table row "Allow, Trust, Interactive Block | Beginning or end": a TCP connection that matches a Trust rule on its first packet generates only an end-of-connection event, and an Interactive Block rule generates a beginning-of-connection event when the warning page appears. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-connect-logging.html
3. **To make more precise**, section `rule-actions`, sentence "The system shows **no** response page when an access control rule blocks an encrypted connection that was not decrypted, when the connection is reset, or when the block happens before the URL is identified.": the guide says that Block with reset resets the connection except for web requests that receive an HTTP response page, and also that the page can't be displayed if the connection is reset immediately. No question depends on it. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-rules.html
4. **To complete**, section `prefilter`, sentence "Every access control policy has exactly one prefilter policy; one prefilter policy can serve several access control policies.": the default action of the prefilter policy (analyze or block) applies only to plaintext tunnels. Other connections that match no prefilter rule go on to the next policies. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/advanced-access-prefilter.html
